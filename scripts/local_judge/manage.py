"""Install and manage the optional AlgoPath development judge on macOS or Linux."""
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
from urllib import request

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / ".data" / "wasm"
PYTHON = DATA / "venv" / "bin" / "python"
URL = "http://127.0.0.1:55440"
ORIGIN = "https://raw.githubusercontent.com/taybenlor/runno/af05728f02d907210d28587b4c32a306e79e312e/langs/"
FILES = {
    "python-3.11.3.wasm": "658cb6add2bbf8dfe84d67fb85430956d5a8b2b1d694d33432d654cdf048f813",
    "python-3.11.3.tar.gz": "8c42694e45f2f1162114c70507c3da4c7cf983663e2b95660af521a9685d2a0c",
    "wasmedge_quickjs.wasm": "85922baafd4385bc908d766989948df9ab28f8f0c8afd2ab6b35a4950570d0f6",
}


def install():
    if sys.version_info < (3, 12):
        raise SystemExit("Use Python 3.12+ to install the local judge.")
    if not PYTHON.exists():
        subprocess.run([sys.executable, "-m", "venv", str(DATA / "venv")], check=True)
    subprocess.run([str(PYTHON), "-m", "pip", "install", "--only-binary=:all:", "wasmtime==51.0.0"], check=True)
    for name, digest in FILES.items():
        dest = DATA / name
        if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest() == digest:
            continue
        with tempfile.NamedTemporaryFile(dir=DATA, delete=False) as tmp:
            with request.urlopen(ORIGIN + name, timeout=90) as source:
                shutil.copyfileobj(source, tmp)
        download = Path(tmp.name)
        if hashlib.sha256(download.read_bytes()).hexdigest() != digest:
            download.unlink()
            raise SystemExit("Checksum mismatch for " + name)
        download.replace(dest)
    with tarfile.open(DATA / "python-3.11.3.tar.gz") as archive:
        archive.extractall(DATA / "stdlib", filter="data")
    token = DATA / "token"
    if not token.exists():
        with token.open("x") as output:
            output.write(secrets.token_hex(32))


def control(path, method="GET"):
    token = (DATA / "token").read_text().strip()
    req = request.Request(URL + path, method=method, headers={"X-Auth-Token": token})
    with request.urlopen(req, timeout=2) as response:
        return json.load(response)


def healthy():
    try:
        return control("/health").get("service") == "algopath-wasi"
    except (OSError, ValueError):
        return False


def start():
    if not healthy():
        if not PYTHON.exists() or not (DATA / "token").exists():
            raise SystemExit("Install the judge with npm run judge:setup.")
        with (DATA / "service.log").open("ab") as log:
            process = subprocess.Popen(
                [str(PYTHON), "-EsB", str(Path(__file__).with_name("service.py"))],
                cwd=DATA, env={"PATH": os.environ.get("PATH", os.defpath)}, stdout=log, stderr=log,
                stdin=subprocess.DEVNULL, start_new_session=True,
            )
        for _ in range(150):
            if healthy():
                break
            if process.poll() is not None:
                raise SystemExit("Judge failed to start. Inspect .data/wasm/service.log.")
            time.sleep(0.2)
        else:
            process.terminate()
            raise SystemExit("Judge startup timed out. Inspect .data/wasm/service.log.")
    print("Local WebAssembly judge ready on loopback port 55440.")


def configure():
    env = ROOT / ".env"
    contents = env.read_text()
    settings = {"JUDGE0_URL": URL, "JUDGE0_API_KEY": (DATA / "token").read_text().strip()}
    for key, value in settings.items():
        pattern = "^" + key + r"\s*=.*$"
        line = key + '="' + value + '"'
        if re.search(pattern, contents, flags=re.M):
            contents = re.sub(pattern, line, contents, flags=re.M)
        else:
            contents += "\n" + line + "\n"
    with tempfile.NamedTemporaryFile(mode="w", dir=env.parent, delete=False) as tmp:
        tmp.write(contents)
    Path(tmp.name).replace(env)


def main():
    os.umask(0o077)
    action = sys.argv[1] if len(sys.argv) == 2 else ""
    if action == "stop":
        if healthy():
            control("/control/stop", "POST")
            for _ in range(100):
                if not healthy():
                    return
                time.sleep(0.1)
            raise SystemExit("Judge did not stop in time.")
        return
    if action == "start":
        return start()
    if action != "setup":
        raise SystemExit("Expected setup, start or stop.")
    env = ROOT / ".env"
    if not env.exists():
        raise SystemExit("Run npm run setup:local first.")
    # Parse dotenv with the same Node parser used by the database setup.
    settings = json.loads(subprocess.check_output([
        "node", "-e",
        "const e=require('node:util').parseEnv(require('node:fs').readFileSync('.env','utf8'));"
        "console.log(JSON.stringify([e.JUDGE0_URL||'',!!e.JUDGE0_API_HOST,!!e.JUDGE0_API_KEY]))"
    ], cwd=ROOT))
    if settings[0] not in ("", URL) or settings[1] or (settings[2] and not settings[0]):
        raise SystemExit("An external judge is already configured. Its settings were preserved.")
    DATA.mkdir(mode=0o700, parents=True, exist_ok=True)
    subprocess.run(
        ["npm", "ci", "--ignore-scripts", "--no-fund", "--no-audit"],
        cwd=Path(__file__).parent, check=True,
    )
    install()
    if healthy():
        control("/control/stop", "POST")
        for _ in range(100):
            if not healthy():
                break
            time.sleep(0.1)
    start()
    configure()
    print("Restart the application to load its local judge settings.")


if __name__ == "__main__":
    main()
