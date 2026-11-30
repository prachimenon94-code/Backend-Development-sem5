"""
Unit 4 (Combined Hands-On Task, Lectures 37-41):
Container-Ready Backend Service with Structured JSON Logging and /health Endpoint.
Uses Python standard library so it runs without third-party dependencies.

Run: python Unit4_Health_Logging_Service.py
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import time
from datetime import datetime, timezone

STUDENTS = [
    {"id": 1, "name": "Prachi Menon", "sapid": "590015329", "branch": "CSE"},
    {"id": 2, "name": "Meera Nair", "sapid": "590015901", "branch": "IT"},
]


def log_structured(method: str, path: str, status: int, duration_ms: float) -> None:
    event = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "method": method,
        "path": path,
        "status": status,
        "duration_ms": round(duration_ms, 2),
    }
    print(json.dumps(event), flush=True)


class ServiceHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        # Suppress default Apache-style log in favor of structured JSON logs
        return

    def _send_json(self, status_code: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        start = time.perf_counter()
        if self.path == "/":
            status = 200
            self._send_json(status, {
                "application": "Student API",
                "status": "running",
                "location": "Dehradun",
            })
        elif self.path == "/health":
            status = 200
            self._send_json(status, {"status": "healthy"})
        elif self.path == "/students":
            status = 200
            self._send_json(status, {"students": STUDENTS})
        else:
            status = 404
            self._send_json(status, {"error": "Not found"})
        log_structured("GET", self.path, status, (time.perf_counter() - start) * 1000)

    def do_POST(self):
        start = time.perf_counter()
        if self.path != "/students":
            status = 404
            self._send_json(status, {"error": "Not found"})
            log_structured("POST", self.path, status, (time.perf_counter() - start) * 1000)
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            name = str(data["name"]).strip()
            branch = str(data["branch"]).strip()
        except (ValueError, KeyError):
            status = 400
            self._send_json(status, {"error": "Invalid payload: name and branch required"})
            log_structured("POST", self.path, status, (time.perf_counter() - start) * 1000)
            return

        new_student = {
            "id": len(STUDENTS) + 1,
            "name": name,
            "sapid": str(data.get("sapid", "N/A")),
            "branch": branch,
        }
        STUDENTS.append(new_student)
        status = 201
        self._send_json(status, {"student": new_student})
        log_structured("POST", self.path, status, (time.perf_counter() - start) * 1000)


def create_server(host: str = "127.0.0.1", port: int = 8000) -> ThreadingHTTPServer:
    return ThreadingHTTPServer((host, port), ServiceHandler)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    server = create_server("0.0.0.0", port)
    print(f"Unit 4 service running on http://0.0.0.0:{port}", flush=True)
    server.serve_forever()
