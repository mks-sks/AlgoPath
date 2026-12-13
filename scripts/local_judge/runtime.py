"""Compile C++ in a virtual filesystem and execute each case in a fresh WASI store."""
import base64
from functools import lru_cache
import json
import math
import re
import shutil
import subprocess
import tempfile
import threading
import time
from pathlib import Path

import wasmtime as wasm

ASSETS = Path(__file__).resolve().parents[2] / ".data" / "wasm"
COMPILER = Path(__file__).with_name("compile.mjs")
WASM_LANGUAGES = {71: "python-3.11.3.wasm", 63: "wasmedge_quickjs.wasm"}
CPP_LANGUAGE_ID = 54
LANGUAGES = {**WASM_LANGUAGES, CPP_LANGUAGE_ID: "cpp17-wasi"}
OUTPUT_LIMIT = 32_000
TICK = 0.05


def encoded(data):
    return base64.b64encode(data).decode("ascii")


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
        self.node = shutil.which("node")
        if not self.node or not (COMPILER.parent / "node_modules/@yowasp/clang/gen/bundle.js").is_file():
            raise RuntimeError("Missing WASI compiler. Run npm run judge:setup with Node.js installed.")
        self._compile_lock = threading.Lock()
        threading.Thread(target=self._tick, daemon=True).start()

    def _tick(self):
        while True:
            time.sleep(TICK)
            self.engine.increment_epoch()

    @lru_cache(maxsize=8)
    def _compile_cpp(self, source):
        # Only the fixed compiler driver runs in Node. Never execute a native
        # submission or grant the compiler guest a host directory or credentials.
        try:
            proc = subprocess.run(
                [self.node, "--max-old-space-size=128", "--wasm-max-mem-pages=4096",
                 "--wasm-num-compilation-tasks=1", "--no-wasm-tier-up", "--expose-gc", str(COMPILER)],
                input=source.encode("utf-8"), capture_output=True,
                env={"MALLOC_ARENA_MAX": "2", "MALLOC_TRIM_THRESHOLD_": "65536"}, timeout=25,
            )
        except subprocess.TimeoutExpired:
            return None, b"Compilation timed out."
        if proc.returncode or not proc.stdout.startswith(b"\0asm"):
            return None, proc.stderr[:OUTPUT_LIMIT] or b"Compilation failed."
        try:
            return wasm.Module(self.engine, proc.stdout), None
        except wasm.WasmtimeError:
            return None, b"Unsupported WebAssembly output."

    def run(self, language, source, stdin, seconds, memory_kb):
        if language == CPP_LANGUAGE_ID:
            # Cases for the same program share compilation, never memory or handles.
            with self._compile_lock:
                module, error = self._compile_cpp(source)
            if error:
                return {"status": {"id": 6}, "compile_output": encoded(error)}
            linker = wasm.Linker(self.engine)
            linker.define_wasi()
        else:
            module, linker = self.modules[language]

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
        with tempfile.TemporaryDirectory(prefix="algopath-case-") as work, wasm.Store(self.engine) as store:
            root = Path(work)
            wasi = wasm.WasiConfig()
            if language == CPP_LANGUAGE_ID:
                wasi.argv = ["solution.wasm"]
            elif language == 71:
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
            if language != CPP_LANGUAGE_ID:
                (root / entry).write_text(source, encoding="utf-8")
                wasi.preopen_dir(work, "/work", fs_mutable=False)
                wasi.argv = ["python" if language == 71 else "quickjs", "/work/" + entry]
            (root / "stdin").write_text(stdin, encoding="utf-8")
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
            except wasm.WasmtimeError:
                status = 11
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
