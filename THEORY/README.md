# Backend Development Theory (`THEORY/`)

This folder contains the Theory coursework for Backend Development (`CSFS3008P`): **2 Assignments** and **8 Unit Code Files (Units 1–5)**.

> **GitHub Pages Reports:** [Theory & Unit Reports](https://prachimenon94-code.github.io/Backend-Development-sem5/#theory-reports)

## Assignments

| Assignment | Title | Path | Stack / Topics | Pages Report |
|---|---|---|---|---|
| **Assignment 1** | LocalStorage Notes App (Unit 1 L07 Task 12) | [Assignment 01 - Notes App](./Assignment%2001%20-%20Notes%20App/README.md) ([index.html](./Assignment%2001%20-%20Notes%20App/index.html)) | HTML, CSS, JavaScript, `localStorage`, JSON CRUD | [Report](https://prachimenon94-code.github.io/Backend-Development-sem5/reports/assignment01-notes-app.html) |
| **Assignment 2** | PostgreSQL as SQL + NoSQL: Working with JSONB | [Assignment 02 - PostgreSQL JSONB](./Assignment%2002%20-%20PostgreSQL%20JSONB/README.md) · [Comparison MD](./Assignment%202%20PostgreSQL%20JSONB%20vs%20MongoDB.md) | PostgreSQL `JSONB`, GIN Indexing, `EXPLAIN ANALYZE`, MongoDB | [Report](https://prachimenon94-code.github.io/Backend-Development-sem5/reports/assignment02-postgresql-jsonb.html) |

## Unit Code Files (Units 1–5)

See the [Units 1–5 GitHub Pages Report](https://prachimenon94-code.github.io/Backend-Development-sem5/reports/units-1-to-5.html) for the complete overview.

| Unit | File | Topics Covered | How to Run |
|---|---|---|---|
| **Unit 1** | [Unit1_HTTP_Session_Server.js](./Unit1_HTTP_Session_Server.js) | HTTP Request/Response, Cookies, Server-Side Sessions, SSR | `node Unit1_HTTP_Session_Server.js` |
| **Unit 1** | [Unit1_FastAPI_REST.py](./Unit1_FastAPI_REST.py) | RESTful APIs with FastAPI & Pydantic CRUD | `uvicorn Unit1_FastAPI_REST:app --reload` |
| **Unit 2** | [Unit2_Schema_CRUD_Queries.sql](./Unit2_Schema_CRUD_Queries.sql) | 3NF Normalization, Relational CRUD, Joins & Index Optimization | Run in PostgreSQL (`psql`) |
| **Unit 2** | [Unit2_Auth_RBAC_API.js](./Unit2_Auth_RBAC_API.js) | API Versioning (`/api/v1`), HMAC Token Auth, RBAC | `node Unit2_Auth_RBAC_API.js` |
| **Unit 3** | [Unit3_Middleware_Caching_Server.js](./Unit3_Middleware_Caching_Server.js) | Middleware Pipeline, Third-Party API Aggregation, TTL Caching | `node Unit3_Middleware_Caching_Server.js` |
| **Unit 4** | [Unit4_Health_Logging_Service.py](./Unit4_Health_Logging_Service.py) | Structured JSON Logging, `/health` Check & `/students` API | `python Unit4_Health_Logging_Service.py` |
| **Unit 4** | [Unit4_Automation_API_Test.py](./Unit4_Automation_API_Test.py) | Automated API Integration Tests (`unittest`) | `python -m unittest Unit4_Automation_API_Test.py -v` |
| **Unit 5** | [Unit5_WebSocket_Microservice_Profiler.js](./Unit5_WebSocket_Microservice_Profiler.js) | Real-Time Pub/Sub, Circuit Breaker, FaaS Handler & `perf_hooks` | `node Unit5_WebSocket_Microservice_Profiler.js` |

---

Back to [Main Repository README](../README.md) | View [Lab Implementations](../LAB/README.md)
