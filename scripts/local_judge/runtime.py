"""Execute a single case inside an isolated WebAssembly or native C++17 sandbox."""
import base64
import ctypes
import hashlib
import json
import math
import os
import platform
import re
import resource
import shutil
import signal
import subprocess
import tempfile
import threading
import time
from pathlib import Path

import wasmtime as wasm

ASSETS = Path(__file__).resolve().parents[2] / ".data" / "wasm"
CPP_INCLUDE = Path(__file__).resolve().with_name("cpp_include")
CPP_CACHE = Path(__file__).resolve().parents[2] / ".data" / "cpp_cache"
WASM_LANGUAGES = {71: "python-3.11.3.wasm", 63: "wasmedge_quickjs.wasm"}
CPP_LANGUAGE_ID = 54
LANGUAGES = {71: "python-3.11.3.wasm", 63: "wasmedge_quickjs.wasm", 54: "cpp17"}
OUTPUT_LIMIT = 32_000
TICK = 0.05

ALLOWED_CPP_HEADERS = {
    "algorithm", "array", "assert.h", "bitset", "bits/stdc++.h", "cassert", "cctype",
    "cerrno", "cfloat", "chrono", "cinttypes", "climits", "cmath", "complex", "cstddef",
    "cstdint", "cstdio", "cstdlib", "cstring", "ctime", "ctype.h", "deque", "errno.h",
    "exception", "float.h", "forward_list", "functional", "initializer_list", "inttypes.h",
    "iomanip", "ios", "iosfwd", "iostream", "istream", "iterator", "limits", "limits.h",
    "list", "map", "math.h", "memory", "new", "numeric", "optional", "ostream", "queue",
    "random", "ratio", "regex", "set", "sstream", "stack", "stdexcept", "stdint.h",
    "stdio.h", "stdlib.h", "string", "string.h", "string_view", "time.h", "tuple",
    "type_traits", "unordered_map", "unordered_set", "utility", "valarray", "variant",
    "vector",
}

INCLUDE_RE = re.compile(r'^\s*#\s*include\s*(?:<([^>]+)>|"([^"]+)"|(.*))', re.M)
FORBIDDEN_DIRECTIVE_RE = re.compile(r'^\s*#\s*(?:embed|import)\b|__has_include\b', re.M)

SEATBELT_TEMPLATE = """(version 1)
(deny default)
(allow process-exec (literal "{exe}"))
(allow sysctl-read)
(allow file-read*
  (literal "{exe}")
  (literal "/dev/null")
  (literal "/dev/urandom")
  (subpath "/usr/lib")
  (subpath "/System/Library")
  (subpath "/System/Cryptexes")
  (subpath "/Library/Apple")
  (subpath "{work}"))
(allow file-map-executable
  (literal "{exe}")
  (subpath "/usr/lib")
  (subpath "/System/Library")
  (subpath "/System/Cryptexes")
  (subpath "/Library/Apple"))
(deny network*)
(deny process-fork)
(deny file-write*)
"""


def encoded(data):
    return base64.b64encode(data).decode("ascii")


def find_cpp_compiler():
    for candidate in ("/usr/bin/clang++", "/usr/bin/g++", shutil.which("clang++"), shutil.which("g++")):
        if candidate and os.path.isfile(candidate) and os.access(candidate, os.X_OK):
            return candidate
    return None


def validate_cpp_source(source):
    if FORBIDDEN_DIRECTIVE_RE.search(source):
        return "Disallowed preprocessor directive in C++ source."
    for match in INCLUDE_RE.finditer(source):
        angle, quoted, other = match.groups()
        if quoted or other or not angle:
            return "Only standard library angle-bracket #include <...> headers are allowed."
        header = angle.strip()
        if ".." in header or header not in ALLOWED_CPP_HEADERS:
            return f"Header <{header}> is not in the allowed C++17 standard library set."
    return None


class _RusageInfoV2(ctypes.Structure):
    _fields_ = [
        ("ri_uuid", ctypes.c_uint8 * 16),
        ("ri_user_time", ctypes.c_uint64),
        ("ri_system_time", ctypes.c_uint64),
        ("ri_pkg_idle_wkups", ctypes.c_uint64),
        ("ri_interrupt_wkups", ctypes.c_uint64),
        ("ri_pageins", ctypes.c_uint64),
        ("ri_wired_size", ctypes.c_uint64),
        ("ri_resident_size", ctypes.c_uint64),
        ("ri_phys_footprint", ctypes.c_uint64),
        ("ri_proc_start_abstime", ctypes.c_uint64),
        ("ri_proc_exit_abstime", ctypes.c_uint64),
        ("ri_child_user_time", ctypes.c_uint64),
        ("ri_child_system_time", ctypes.c_uint64),
        ("ri_child_pkg_idle_wkups", ctypes.c_uint64),
        ("ri_child_interrupt_wkups", ctypes.c_uint64),
        ("ri_child_pageins", ctypes.c_uint64),
        ("ri_child_elapsed_abstime", ctypes.c_uint64),
        ("ri_diskio_bytesread", ctypes.c_uint64),
        ("ri_diskio_byteswritten", ctypes.c_uint64),
    ]


def _load_darwin_proc_rusage():
    if platform.system() != "Darwin":
        return None
    try:
        lib = ctypes.CDLL("/usr/lib/libSystem.B.dylib")
        fn = lib.proc_pid_rusage
        fn.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_void_p]
        fn.restype = ctypes.c_int
        return fn
    except OSError:
        return None


def _can_use_seatbelt():
    if platform.system() != "Darwin" or not os.path.exists("/usr/bin/sandbox-exec"):
        return False
    try:
        profile = SEATBELT_TEMPLATE.format(exe="/usr/bin/true", work="/tmp")
        probe = subprocess.run(
            ["/usr/bin/sandbox-exec", "-p", profile, "/usr/bin/true"],
            capture_output=True,
            timeout=2,
        )
        return probe.returncode == 0
    except OSError:
        return False


class Runtime:
    def __init__(self):
        config = wasm.Config()
        config.consume_fuel = True
        config.epoch_interruption = True
        self.engine = wasm.Engine(config)
        self.modules = {}
        for language, filename in WASM_LANGUAGES.items():
            module = wasm.Module.from_file(self.engine, ASSETS / filename)
            linker = wasm.Linker(self.engine)
            linker.define_wasi()
            # The QuickJS build imports WasmEdge socket extensions. Every socket
            # operation returns WASI ENOTCAPABLE, including standard WASI sockets.
            linker.allow_shadowing = True
            for imp in module.imports:
                if imp.module == "wasi_snapshot_preview1" and imp.name.startswith("sock_"):
                    linker.define_func(imp.module, imp.name, imp.type, lambda *_: 76)
            self.modules[language] = module, linker
        self.cpp_compiler = find_cpp_compiler()
        self.use_seatbelt = _can_use_seatbelt()
        self._proc_rusage = _load_darwin_proc_rusage()
        self._compile_lock = threading.Lock()
        CPP_CACHE.mkdir(mode=0o700, parents=True, exist_ok=True)
        threading.Thread(target=self._tick, daemon=True).start()

    def _tick(self):
        while True:
            time.sleep(TICK)
            self.engine.increment_epoch()

    def _darwin_rss_bytes(self, pid):
        if not self._proc_rusage:
            return 0
        info = _RusageInfoV2()
        if self._proc_rusage(pid, 2, ctypes.byref(info)) != 0:
            return 0
        return max(info.ri_phys_footprint, info.ri_resident_size)

    def _compile_cpp(self, source):
        validation_error = validate_cpp_source(source)
        if validation_error:
            return None, validation_error.encode("utf-8")
        if not self.cpp_compiler:
            return None, b"C++17 compiler is not available on this host."
        digest = hashlib.sha256(source.encode("utf-8")).hexdigest()
        cached = CPP_CACHE / f"prog-{digest}"
        with self._compile_lock:
            if cached.exists() and os.access(cached, os.X_OK):
                os.utime(cached, None)
                return cached, b""
            # Prune cache when exceeding 128 compiled binaries.
            entries = sorted(CPP_CACHE.glob("prog-*"), key=lambda p: p.stat().st_mtime)
            for old in entries[:-127]:
                old.unlink(missing_ok=True)
            with tempfile.TemporaryDirectory(prefix="algopath-cpp-build-") as build_dir:
                build = Path(build_dir)
                src = build / "main.cpp"
                out = build / "main"
                src.write_text(source, encoding="utf-8")

                def compile_limits():
                    resource.setrlimit(resource.RLIMIT_CPU, (12, 12))
                    resource.setrlimit(resource.RLIMIT_FSIZE, (32 * 1024 * 1024, 32 * 1024 * 1024))
                    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))

                cmd = [
                    self.cpp_compiler,
                    "-std=c++17",
                    "-O2",
                    "-Wall",
                    "-Wextra",
                    "-Werror=return-type",
                    "-ftemplate-depth=128",
                    "-fconstexpr-depth=128",
                ]
                if CPP_INCLUDE.exists():
                    cmd.extend(["-isystem", str(CPP_INCLUDE)])
                cmd.extend([str(src), "-o", str(out)])
                try:
                    proc = subprocess.run(
                        cmd,
                        cwd=build_dir,
                        env={"PATH": "/usr/bin:/bin"},
                        capture_output=True,
                        timeout=14,
                        preexec_fn=compile_limits,
                    )
                except subprocess.TimeoutExpired:
                    return None, b"Compilation timed out."
                if proc.returncode != 0:
                    err = proc.stderr.decode("utf-8", "replace")
                    err = err.replace(str(build) + "/", "").replace(str(CPP_INCLUDE) + "/", "")
                    return None, err.encode("utf-8")[:OUTPUT_LIMIT]
                os.chmod(out, 0o500)
                tmp_target = CPP_CACHE / f"tmp-{digest}-{os.getpid()}"
                shutil.copy2(out, tmp_target)
                os.chmod(tmp_target, 0o500)
                tmp_target.replace(cached)
                return cached, b""

    def _run_cpp(self, source, stdin, seconds, memory_kb):
        exe, compile_err = self._compile_cpp(source)
        if exe is None:
            return {
                "status": {"id": 6},
                "stdout": encoded(b""),
                "stderr": encoded(b""),
                "compile_output": encoded(compile_err),
                "time": 0.0,
                "memory": None,
            }

        stdout, stderr = bytearray(), bytearray()
        overflow = False
        memory_bytes_limit = memory_kb * 1024
        cpu_limit = max(1, math.ceil(seconds))
        wall_limit = max(seconds + 0.5, seconds * 1.5)
        is_linux = platform.system() == "Linux"

        with tempfile.TemporaryDirectory(prefix="algopath-cpp-case-") as work:
            work_path = Path(work)
            stdin_path = work_path / "stdin"
            stdin_path.write_text(stdin, encoding="utf-8")
            os.chmod(stdin_path, 0o400)

            # Copy executable into a read-only run location or invoke directly under Seatbelt.
            cmd = [str(exe)]
            if self.use_seatbelt:
                profile = SEATBELT_TEMPLATE.format(exe=str(exe), work=str(work_path))
                cmd = ["/usr/bin/sandbox-exec", "-p", profile, str(exe)]

            def exec_limits():
                resource.setrlimit(resource.RLIMIT_CPU, (cpu_limit, cpu_limit))
                resource.setrlimit(resource.RLIMIT_FSIZE, (0, 0))
                resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
                cur_nofile = resource.getrlimit(resource.RLIMIT_NOFILE)
                nofile = min(32, cur_nofile[1])
                resource.setrlimit(resource.RLIMIT_NOFILE, (nofile, nofile))
                if is_linux:
                    resource.setrlimit(resource.RLIMIT_AS, (memory_bytes_limit, memory_bytes_limit))
                    resource.setrlimit(resource.RLIMIT_NPROC, (1, 1))

            timed_out = False
            oom_killed = False
            peak_bytes = 0
            start_wall = time.monotonic()

            with stdin_path.open("rb") as stdin_file:
                proc = subprocess.Popen(
                    cmd,
                    cwd=work,
                    env={},
                    stdin=stdin_file,
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    close_fds=True,
                    preexec_fn=exec_limits,
                )

                def drain(stream, target):
                    nonlocal overflow
                    while True:
                        chunk = stream.read(4096)
                        if not chunk:
                            break
                        remaining = OUTPUT_LIMIT - len(stdout) - len(stderr)
                        if remaining > 0:
                            target.extend(chunk[:remaining])
                        if len(chunk) > remaining:
                            overflow = True
                            try:
                                proc.kill()
                            except OSError:
                                pass
                            break

                t_out = threading.Thread(target=drain, args=(proc.stdout, stdout), daemon=True)
                t_err = threading.Thread(target=drain, args=(proc.stderr, stderr), daemon=True)
                t_out.start()
                t_err.start()

                exit_status = None
                rusage = None
                while True:
                    pid, st, ru = os.wait4(proc.pid, os.WNOHANG)
                    if pid == proc.pid:
                        exit_status, rusage = st, ru
                        break
                    rss = self._darwin_rss_bytes(proc.pid)
                    if rss > peak_bytes:
                        peak_bytes = rss
                    if rss > memory_bytes_limit:
                        oom_killed = True
                        try:
                            os.kill(proc.pid, signal.SIGKILL)
                        except OSError:
                            pass
                    elif time.monotonic() - start_wall > wall_limit:
                        timed_out = True
                        try:
                            os.kill(proc.pid, signal.SIGKILL)
                        except OSError:
                            pass
                    time.sleep(0.01)

                t_out.join(timeout=1)
                t_err.join(timeout=1)

        cpu_time = (rusage.ru_utime + rusage.ru_stime) if rusage else 0.0
        ru_bytes = (rusage.ru_maxrss * 1024 if is_linux else rusage.ru_maxrss) if rusage else 0
        peak_bytes = max(peak_bytes, ru_bytes)
        memory_used_kb = round(peak_bytes / 1024) if peak_bytes > 0 else None

        if overflow:
            return {
                "status": {"id": 11},
                "stdout": encoded(stdout),
                "stderr": encoded(b"Output limit exceeded (32000 bytes)."),
                "time": round(cpu_time, 6),
                "memory": memory_used_kb,
            }

        if oom_killed or (memory_used_kb is not None and memory_used_kb > memory_kb):
            return {
                "status": {"id": 11},
                "stdout": encoded(stdout),
                "stderr": encoded(f"MemoryError: Memory limit exceeded ({memory_kb} KB).".encode()),
                "time": round(cpu_time, 6),
                "memory": memory_used_kb,
            }

        if timed_out or cpu_time > seconds:
            return {
                "status": {"id": 5},
                "stdout": encoded(stdout),
                "stderr": encoded(b"Time limit exceeded."),
                "time": round(cpu_time, 6),
                "memory": memory_used_kb,
            }

        if exit_status is not None and os.WIFSIGNALED(exit_status):
            sig = os.WTERMSIG(exit_status)
            if sig == signal.SIGXCPU:
                return {
                    "status": {"id": 5},
                    "stdout": encoded(stdout),
                    "stderr": encoded(b"Time limit exceeded (SIGXCPU)."),
                    "time": round(cpu_time, 6),
                    "memory": memory_used_kb,
                }
            sig_names = {
                signal.SIGSEGV: "Segmentation fault (SIGSEGV) — check array bounds or null pointers.",
                signal.SIGABRT: "Aborted (SIGABRT) — assertion failed or bad allocation.",
                signal.SIGFPE: "Arithmetic exception (SIGFPE) — possible division by zero.",
                signal.SIGBUS: "Bus error (SIGBUS) — invalid memory access.",
            }
            msg = sig_names.get(sig, f"Terminated by signal {sig}.")
            if stderr:
                msg = stderr.decode("utf-8", "replace") + "\n" + msg
            return {
                "status": {"id": 11},
                "stdout": encoded(stdout),
                "stderr": encoded(msg.encode("utf-8")),
                "time": round(cpu_time, 6),
                "memory": memory_used_kb,
            }

        exit_code = os.WEXITSTATUS(exit_status) if exit_status is not None and os.WIFEXITED(exit_status) else 1
        if exit_code != 0:
            if not stderr:
                stderr.extend(f"Program exited with non-zero status {exit_code}.".encode())
            return {
                "status": {"id": 11},
                "stdout": encoded(stdout),
                "stderr": encoded(stderr),
                "time": round(cpu_time, 6),
                "memory": memory_used_kb,
            }

        return {
            "status": {"id": 3},
            "stdout": encoded(stdout),
            "stderr": encoded(stderr),
            "time": round(cpu_time, 6),
            "memory": memory_used_kb,
        }

    def run(self, language, source, stdin, seconds, memory_kb):
        if language == CPP_LANGUAGE_ID:
            return self._run_cpp(source, stdin, seconds, memory_kb)

        stdout, stderr = bytearray(), bytearray()
        overflow = False

        def capture(target):
            def write(chunk):
                nonlocal overflow
                remaining = OUTPUT_LIMIT - len(stdout) - len(stderr)
                target.extend(chunk[:remaining])
                overflow |= len(chunk) > remaining
                return len(chunk)
            return write

        status = 3
        module, linker = self.modules[language]
        with tempfile.TemporaryDirectory(prefix="algopath-case-") as work, wasm.Store(self.engine) as store:
            root = Path(work)
            wasi = wasm.WasiConfig()
            wasi.preopen_dir(work, "/work", fs_mutable=False)
            if language == 71:
                entry = "main.py"
                wasi.preopen_dir(str(ASSETS / "stdlib" / "usr"), "/usr", fs_mutable=False)
                wasi.env = [("PYTHONHOME", "/usr/local"), ("PYTHONDONTWRITEBYTECODE", "1")]
            else:
                entry = "main.js"
                # Run the learner script inside QuickJS with the same stdin
                # interface as the templates. Capture exceptions in the guest.
                source = (
                    'import * as std from "std";\n'
                    'console.error = (...values) => std.err.puts(values.map(String).join(" ") + "\\n");\n'
                    'globalThis.require = function(name) { if (name !== "fs" && name !== "node:fs") '
                    'throw new Error("Only the fs stdin adapter is available locally."); '
                    'return {readFileSync(fd) { if (fd !== 0) throw new Error("Expected stdin (0)."); '
                    'return ' + json.dumps(stdin) + '; }}; };\n'
                    'const syntax = SyntaxError, describe = String;\n'
                    'try { (0, eval)(' + json.dumps(source) + '); } catch (error) {\n'
                    'let code = 1; try { if (error instanceof syntax) code = 6;\n'
                    'std.err.puts(describe(error) + "\\n" + describe(error && error.stack || "") + "\\n");\n'
                    '} finally { std.exit(code); } }'
                )
            (root / entry).write_text(source, encoding="utf-8")
            (root / "stdin").write_text(stdin, encoding="utf-8")
            wasi.argv = ["python" if language == 71 else "quickjs", "/work/" + entry]
            wasi.stdin_file = str(root / "stdin")
            wasi.stdout_custom = capture(stdout)
            wasi.stderr_custom = capture(stderr)
            store.set_wasi(wasi)
            store.set_limits(memory_size=memory_kb * 1024, instances=1, memories=1)
            store.set_fuel(int(seconds * 5_000_000_000))
            store.set_epoch_deadline(max(1, math.ceil(seconds / TICK)))
            start = time.thread_time()
            try:
                instance = linker.instantiate(store, module)
                instance.exports(store)["_start"](store)
            except wasm.ExitTrap as exc:
                status = 3 if exc.code == 0 else (6 if language == 63 and exc.code == 6 else 11)
            except wasm.Trap as exc:
                status = 5 if exc.trap_code in (wasm.TrapCode.OUT_OF_FUEL, wasm.TrapCode.INTERRUPT) else 11
            cpu_time = time.thread_time() - start
        error = stderr.decode("utf-8", "replace")
        if language == 71 and status == 11 and re.search(
            r"^(?:SyntaxError|IndentationError|TabError):", error, re.M
        ):
            status = 6
        if overflow:
            status, stderr = 11, b"Output limit exceeded (32000 bytes)."
        return {"status": {"id": status}, "stdout": encoded(stdout), "stderr": encoded(stderr),
                "time": round(cpu_time, 6), "memory": None}
