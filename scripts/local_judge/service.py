"""WebAssembly judge implementing the two Judge0 calls AlgoPath uses."""
import base64
import binascii
import hmac
import json
import math
import os
import secrets
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

from runtime import ASSETS, LANGUAGES, Runtime


def decode(value, limit):
    data = base64.b64decode(value, validate=True)
    if len(data) > limit:
        raise ValueError("input too large")
    return data.decode("utf-8")


class Judge(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

    def __init__(self):
        host = os.environ.get("JUDGE_HOST", "127.0.0.1")
        port = int(os.environ.get("PORT") or os.environ.get("JUDGE_PORT", "55440"))
        workers = max(1, min(8, int(os.environ.get("JUDGE_WORKERS", "2"))))
        super().__init__((host, port), Handler)
        env_token = (os.environ.get("JUDGE_API_KEY") or os.environ.get("JUDGE0_API_KEY") or "").strip()
        token_file = ASSETS / "token"
        if env_token:
            self.token = env_token
        elif token_file.exists():
            self.token = token_file.read_text().strip()
        else:
            raise RuntimeError("Missing judge token: set JUDGE_API_KEY or run npm run judge:setup")
        if not self.token:
            raise RuntimeError("Empty judge token")
        self.runtime = Runtime()
        self.worker = ThreadPoolExecutor(max_workers=workers)
        self.jobs = {}
        self.jobs_lock = threading.Lock()


class Handler(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(5)

    def log_message(self, *_):
        pass  # Never log sources, case data or job tokens.

    def reply(self, status, payload):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def authorized(self):
        token = self.headers.get("X-Auth-Token", "")
        if not hmac.compare_digest(token.encode(), self.server.token.encode()):
            self.reply(403, {"error": "Access denied"})
            return False
        return True

    def do_POST(self):
        if not self.authorized():
            return
        path = urlsplit(self.path).path
        if path == "/control/stop":
            self.reply(200, {"stopping": True})
            threading.Thread(target=self.server.shutdown, daemon=True).start()
            return
        if path != "/submissions":
            return self.reply(404, {})
        try:
            length = int(self.headers.get("Content-Length", 0))
            if not 0 < length <= 200_000:
                return self.reply(413, {})
            req = json.loads(self.rfile.read(length))
            lang = req["language_id"]
            if lang not in LANGUAGES or req.get("enable_network") is not False:
                raise ValueError("unsupported job")
            source = decode(req["source_code"], 140_000)
            stdin = decode(req["stdin"], 48_000)
            seconds, memory = float(req["cpu_time_limit"]), int(req["memory_limit"])
            if not math.isfinite(seconds) or not 0.1 <= seconds <= 10 or not 16000 <= memory <= 256000:
                raise ValueError("invalid bounds")
        except (ValueError, KeyError, TypeError, binascii.Error, RecursionError):
            return self.reply(400, {"error": "Invalid job"})
        now = time.monotonic()
        jobs = self.server.jobs
        with self.server.jobs_lock:
            for key, (created, future) in list(jobs.items()):
                if future.done() and now - created > 300:
                    del jobs[key]
            if len(jobs) >= 256 or sum(not f.done() for _, f in jobs.values()) >= 32:
                return self.reply(503, {"error": "Judge is busy"})
            token = secrets.token_urlsafe(24)
            jobs[token] = now, self.server.worker.submit(self.server.runtime.run, lang, source, stdin, seconds, memory)
        self.reply(201, {"token": token})

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/health":
            token = self.headers.get("X-Auth-Token", "")
            payload = {"service": "algopath-wasi", "status": "ok"}
            if token and hmac.compare_digest(token.encode(), self.server.token.encode()):
                payload["languages"] = list(LANGUAGES)
                payload["cpp"] = LANGUAGES[54]
            return self.reply(200, payload)
        if not self.authorized():
            return
        job = self.server.jobs.get(path.removeprefix("/submissions/")) if path.startswith("/submissions/") else None
        if not job:
            return self.reply(404, {})
        future = job[1]
        if not future.done():
            return self.reply(200, {"status": {"id": 2 if future.running() else 1}})
        if future.exception() is not None:
            return self.reply(200, {"status": {"id": 13}})
        self.reply(200, future.result())


if __name__ == "__main__":
    os.umask(0o077)
    with Judge() as server:
        try:
            server.serve_forever()
        finally:
            server.worker.shutdown(cancel_futures=True)
