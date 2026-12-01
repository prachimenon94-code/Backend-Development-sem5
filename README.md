# Backend Development — Semester 5 (`CSFS3008P`)

Comprehensive coursework repository by **Prachi Menon**, covering frontend fundamentals, JavaScript & AJAX, Node.js/Express, MongoDB & PostgreSQL databases, Django MVT, and Docker containerization.

> **Live GitHub Pages Portal & Experiment Reports:** [https://prachimenon94-code.github.io/Backend-Development-sem5/](https://prachimenon94-code.github.io/Backend-Development-sem5/)  
> **Final Examination Report (Containerized CMS):** [Open CMS Docker Report](https://prachimenon94-code.github.io/Backend-Development-sem5/cms-docker-report.html)

---

## Repository Overview

| Section | Description | Links |
|---|---|---|
| **Final Project — Dockerized CMS** | Containerized Node.js + Express + EJS CMS with full CRUD & persistent `docker-data/` volume storage | [LAB/cms-lab](./LAB/cms-lab/README.md) · [Dockerfile](./LAB/cms-lab/Dockerfile) · [Pages Report](https://prachimenon94-code.github.io/Backend-Development-sem5/cms-docker-report.html) |
| **Laboratory Experiments (`LAB/`)** | Practical implementations across HTML5, CSS, Responsive Design, Bootstrap/Tailwind, JS, ES6/DOM, AJAX/XML/JSON/jQuery, Express/EJS, MongoDB, PostgreSQL, Django & JWT Todo API | [LAB Directory](./LAB/README.md) · [All Lab Reports](https://prachimenon94-code.github.io/Backend-Development-sem5/#lab-reports) |
| **Theory & Units (`THEORY/`)** | Written assignments (LocalStorage Notes App, PostgreSQL JSONB vs MongoDB) and 8 executable Unit 1–5 backend programs | [THEORY Directory](./THEORY/README.md) · [Theory Reports](https://prachimenon94-code.github.io/Backend-Development-sem5/#theory-reports) |
| **PBL Project** | Production-oriented FastAPI Student API with Docker Compose, two API replicas, Nginx load balancing, health checks & CI/CD | [PBL-Project Repository](https://github.com/prachimenon94-code/PBL-Project) |

---

## Final Examination Project — Containerized CMS (`LAB/cms-lab`)

- **Base Image & Runtime:** `node:20-alpine` listening on `0.0.0.0:3000`
- **CRUD Operations:** Create (`POST /posts`), View (`GET /`, `GET /posts/:id`), Update (`POST /posts/:id/edit`), Delete (`POST /posts/:id/delete`), plus `GET /health`
- **Volume Persistence:** Host `./docker-data` mounted to `/app/data` (`docker-data/posts.json`) survives `docker stop`, `docker rm`, and container recreation
- **Documentation & Evidence:** [LAB/cms-lab/README.md](./LAB/cms-lab/README.md) · [GitHub Pages Report](https://prachimenon94-code.github.io/Backend-Development-sem5/cms-docker-report.html)

```bash
cd LAB/cms-lab
docker build -t cms-app:v1 .
docker run -d --name cms-app -p 8080:3000 -v "$(pwd)/docker-data:/app/data" cms-app:v1
```

---

## Repository Structure

```text
Backend-Development-sem5/
├── LAB/                    # 15+ lab experiments, JWT Todo API & Dockerized CMS
├── THEORY/                 # Assignments 01–02 & Units 1–5 backend programs
├── assets/                 # Shared portal stylesheet & verified Docker screenshots
├── reports/                # Clean HTML reports for every lab & theory module
├── cms-docker-report.html  # Final CMS Docker containerization report (GitHub Pages)
├── index.html              # Main GitHub Pages coursework portal & repository report
├── _config.yml             # GitHub Pages Jekyll configuration
└── README.md               # Main repository report & navigation hub
```

## Technologies Covered

HTML5 · CSS3 · Bootstrap 5 · Tailwind CSS · JavaScript (ES6+) · DOM & AJAX · XML & JSON · jQuery · Node.js · Express.js · EJS · MongoDB · Mongoose · PostgreSQL (`JSONB`) · Django · FastAPI · Docker · Nginx · GitHub Actions

## Author

**Prachi Menon** (`@prachimenon94-code`)
