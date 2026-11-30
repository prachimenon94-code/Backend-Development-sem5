"""
Unit 4 (Lectures 42-45):
Automated Backend API Integration Test Suite (CI/CD test automation pattern).

Run: python -m unittest Unit4_Automation_API_Test.py -v
"""
import json
from pathlib import Path
import sys
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

sys.path.insert(0, str(Path(__file__).resolve().parent))
from Unit4_Health_Logging_Service import create_server


class TestUnit4BackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = create_server("127.0.0.1", 0)
        cls.port = cls.server.server_address[1]
        cls.base_url = f"http://127.0.0.1:{cls.port}"
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def test_root_and_health_endpoints(self):
        with urlopen(f"{self.base_url}/") as resp:
            self.assertEqual(resp.status, 200)
            body = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(body["status"], "running")

        with urlopen(f"{self.base_url}/health") as resp:
            self.assertEqual(resp.status, 200)
            body = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(body["status"], "healthy")

    def test_create_and_list_students(self):
        payload = json.dumps({"name": "Kabir", "sapid": "590015999", "branch": "CSE"}).encode("utf-8")
        req = Request(
            f"{self.base_url}/students",
            data=payload,
            method="POST",
            headers={"Content-Type": "application/json"},
        )
        with urlopen(req) as resp:
            self.assertEqual(resp.status, 201)
            created = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(created["student"]["name"], "Kabir")

        with urlopen(f"{self.base_url}/students") as resp:
            self.assertEqual(resp.status, 200)
            data = json.loads(resp.read().decode("utf-8"))
            self.assertTrue(any(s["name"] == "Kabir" for s in data["students"]))

    def test_missing_route_returns_404(self):
        with self.assertRaises(HTTPError) as ctx:
            urlopen(f"{self.base_url}/unknown")
        self.assertEqual(ctx.exception.code, 404)


if __name__ == "__main__":
    unittest.main(verbosity=2)
