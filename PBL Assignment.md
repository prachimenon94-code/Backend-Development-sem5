# PBL Assignment — Containerized FastAPI Notes & To-Do API with CI/CD

- **PBL Repository (GitHub Actions + Docker):** [https://github.com/Ayushydv072/PBL-Assignment](https://github.com/Ayushydv072/PBL-Assignment)
- **CI/CD Workflow:** [`.github/workflows/ci-cd.yml`](https://github.com/Ayushydv072/PBL-Assignment/blob/main/.github/workflows/ci-cd.yml)

---

## Summary of Implementation

This PBL assignment implements the Unit 4 Combined Hands-On Task end-to-end in a dedicated repository ([`Ayushydv072/PBL-Assignment`](https://github.com/Ayushydv072/PBL-Assignment)):

1. **Backend Application (`main.py`) with Database Persistence (FastAPI + PostgreSQL):**
   - Built a **Notes & To-Do REST API** using **FastAPI** and **SQLAlchemy** (`psycopg`), storing notes in **PostgreSQL** (`DATABASE_URL` configured via `.env`, with SQLite fallback for quick local runs).
   - Includes structured JSON request logging middleware (method, path, status, latency in ms) and a `/health` endpoint executing `SELECT 1` to verify database connectivity.
2. **Containerization (`Dockerfile`):**
   - Packaged the FastAPI service using `python:3.12-slim` with `requirements.txt`, `EXPOSE 8000`, and dynamic `${PORT:-8000}` startup.
3. **Multi-Container Orchestration (`docker-compose.yml` + `.env.example`):**
   - Configured `db` (`postgres:16-alpine` with persistent named volume `postgres_data` and `pg_isready` healthcheck) and `api` (built from `Dockerfile`, depending on `db` healthy status).
   - Passes infrastructure configuration (`PORT`, `APP_SECRET`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL`, `DOCKERUSERNAME`, `IMAGE_TAG`) through `.env` (with `.env` excluded in `.gitignore`).
4. **Automated Route Testing (`automationTesting.py`):**
   - Uses Python `requests` (and supports `pytest`) to test every route end-to-end: `GET /`, `GET /health`, `POST /notes`, `GET /notes` (with filters), `GET /notes/{id}`, `PUT /notes/{id}`, `PATCH /notes/{id}/toggle`, `DELETE /notes/{id}`, `422` validation, and `404` error handling.
5. **GitHub Actions CI/CD Pipeline (`.github/workflows/ci-cd.yml`):**
   - **Job 1 (`automated-api-tests`)**: Spins up a `postgres:16-alpine` service container, starts FastAPI, and runs `python automationTesting.py` and `pytest automationTesting.py -v`.
   - **Job 2 (`build-and-push-docker`)**: Runs only after automated tests pass (`needs: automated-api-tests`), verifies the full `docker compose up -d --build` stack with `automationTesting.py`, builds the Docker image (`:v0.1` and `:latest`), and pushes to Docker Hub using `DOCKERUSERNAME` and `DOCKERTOKEN` GitHub Actions secrets.

---

## Implemented API Routes

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/` | Service metadata, database backend, and running status |
| `GET` | `/health` | Health check verifying database connectivity |
| `GET` | `/notes` | List notes (supports `?completed=` and `?category=` filters) |
| `POST` | `/notes` | Create a new note (`201 Created`) |
| `GET` | `/notes/{id}` | Retrieve a single note (`404` if not found) |
| `PUT` | `/notes/{id}` | Update note fields (`title`, `content`, `category`, `completed`) |
| `PATCH` | `/notes/{id}/toggle` | Toggle completion status |
| `DELETE` | `/notes/{id}` | Delete a note |

---

## CI/CD Pipeline Flow

```text
Git Push (main)
  └──► GitHub Actions: automated-api-tests (PostgreSQL 16 + uvicorn + automationTesting.py)
         └──► GitHub Actions: build-and-push-docker
                ├── docker compose up -d --build + automationTesting.py smoke test
                └── docker build & docker push to Docker Hub (DOCKERUSERNAME / DOCKERTOKEN)
```

Back to [Main Repository README](./README.md)
