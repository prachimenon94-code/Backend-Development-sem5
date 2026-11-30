# Backend Development Theory (`THEORY/`)

This folder contains the Theory coursework for Backend Development (`CSFS3008P`): **2 Assignments** and **8 Unit Code Files (Units 1–5)**.

## Assignments

| Assignment | Title | Path | Stack / Topics |
|---|---|---|---|
| **Assignment 1** | LocalStorage Notes App (Unit 1 L07 Task 12) | [Assignment_1_Notes_App](./Assignment_1_Notes_App/README.md) ([index.html](./Assignment_1_Notes_App/index.html)) | HTML, CSS, JavaScript, `localStorage`, JSON CRUD |
| **Assignment 2** | PostgreSQL as SQL + NoSQL: Working with JSONB | [Assignment 2 PostgreSQL JSONB vs MongoDB.md](./Assignment%202%20PostgreSQL%20JSONB%20vs%20MongoDB.md) | PostgreSQL `JSONB`, GIN Indexing, `EXPLAIN ANALYZE`, MongoDB |

## Unit Code Files (Units 1–5)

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


Back to [Main Repository README](../README.md) | View [Lab Implementations](../LAB/README.md)
