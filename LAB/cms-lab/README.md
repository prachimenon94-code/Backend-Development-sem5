# CMS - Content Management System (Dockerized)

A containerized Content Management System built with **Node.js**, **Express.js**, and **EJS**, packaged with **Docker** and backed by **persistent local volume storage** (`docker-data/posts.json`).

> **GitHub Pages Assignment Report:** [Open the Containerized CMS Final Report](https://prachimenon94-code.github.io/Backend-Development-sem5/cms-docker-report.html)

---

## Application Description

Simple CMS allows users to manage blog posts through a clean server-rendered web interface. All CRUD operations (**Create**, **View**, **Update**, and **Delete**) persist posts to `/app/data/posts.json` inside the container, which is bind-mounted to the host `./docker-data` directory so records survive container stops, removals, and recreations.

## Technologies Used

- **Node.js 20 (`node:20-alpine`)** — Container runtime environment
- **Express.js (`^5.2.1`)** — HTTP server, routing, and form/JSON middleware
- **EJS (`^6.0.1`)** — Server-side HTML templating
- **File-System JSON Storage (`fs`)** — Persistent storage in `/app/data/posts.json`
- **Docker** — Container packaging, port mapping, and local volume persistence

## Features & CRUD Routes

| Operation | Method & Route | Description |
|---|---|---|
| **View All Posts** | `GET /` | Lists all posts sorted newest first |
| **Create Post Form** | `GET /posts/new` | Displays form to publish a new post |
| **Create Post** | `POST /posts` | Validates fields and writes a new post to `posts.json` |
| **View Single Post** | `GET /posts/:id` | Displays full post details with Edit and Delete controls |
| **Edit Post Form** | `GET /posts/:id/edit` | Pre-fills the edit form with existing post data |
| **Update Post** | `POST /posts/:id/edit` | Updates title, author, content, and `updatedAt` timestamp |
| **Delete Post** | `POST /posts/:id/delete` | Removes the post from `posts.json` |
| **Health Check** | `GET /health` | Returns JSON status, storage path, and current post count |

---

## Project Structure

```text
cms-lab/
├── docker-data/
│   └── posts.json          # Persistent JSON post store mounted at /app/data
├── public/
│   └── style.css           # Application stylesheet
├── screenshots/
│   ├── cms-screenshot.png
│   ├── docker-cms-home.png
│   ├── docker-cms-post.png
│   └── mongodb-data.png
├── views/
│   ├── edit-post.ejs       # Edit post form
│   ├── new-post.ejs        # Create post form
│   ├── post.ejs            # Single post view with Edit & Delete actions
│   └── posts.ejs           # Home page listing all posts
├── .dockerignore           # Excludes host artifacts from Docker build context
├── .gitignore
├── app.js                  # Express server listening on 0.0.0.0:3000
├── Dockerfile              # Container image definition
├── package.json
├── package-lock.json
└── README.md
```

---

## Local Setup (Without Docker)

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node app.js
```

Open the application in your browser at:

```text
http://localhost:3000
```

When run locally without `DATA_DIR` set, the application stores posts in `./docker-data/posts.json`.

---

## Docker Setup

### 1. Build the Docker Image

From inside `LAB/cms-lab`:

```bash
docker build -t cms-app:v1 .
```

Verify the built image:

```bash
docker images
```

### 2. Run the Container with Persistent Storage

**Bash (Linux / macOS / Git Bash):**

```bash
docker run -d \
  --name cms-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  cms-app:v1
```

**Windows PowerShell:**

```powershell
docker run -d `
  --name cms-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  cms-app:v1
```

*(If host port `8080` is already occupied by another service, map an alternate host port such as `-p 8081:3000`.)*

### 3. Application URL

Open the containerized CMS in your browser at:

```text
http://localhost:8080
```

---

## Volume Mapping Explanation

- Inside the `Dockerfile`, `ENV DATA_DIR=/app/data` configures `app.js` to read and write `/app/data/posts.json`.
- `.dockerignore` excludes `docker-data/` from the Docker image build context so host data is not baked into the image.
- At runtime, `-v "$(pwd)/docker-data:/app/data"` (or `"${PWD}/docker-data:/app/data"` in PowerShell) bind-mounts the local `docker-data/` folder directly to `/app/data` inside the container.
- Every create, update, and delete operation immediately persists to `./docker-data/posts.json` on the host machine.

---

## Data Persistence Test Instructions

1. Start the container and create or update posts via the browser (`http://localhost:8080`) or `curl`.
2. Confirm `docker-data/posts.json` contains the saved JSON records.
3. Stop and remove the running container:

```bash
docker stop cms-app
docker rm cms-app
```

4. Recreate the container using the same volume mount:

```powershell
docker run -d `
  --name cms-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  cms-app:v1
```

5. Refresh `http://localhost:8080` (or check `http://localhost:8080/health`) — all previously saved posts remain intact.

---

## Useful Docker Commands

```bash
# Build image
docker build -t cms-app:v1 .

# Run container in detached mode with volume mount
docker run -d --name cms-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" cms-app:v1

# List running containers
docker ps

# View container startup and request logs
docker logs cms-app

# Inspect persisted data inside the running container
docker exec cms-app ls -la /app/data
docker exec cms-app cat /app/data/posts.json

# Stop and remove the container
docker stop cms-app
docker rm cms-app
```

---

## Verification Evidence

### Containerized CMS Home Page (After Stop, Remove & Recreate)

![Dockerized CMS Home](screenshots/docker-cms-home.png)

### Post Detail View with Edit & Delete Controls

![Dockerized CMS Post View](screenshots/docker-cms-post.png)

---

Back to [LAB Directory](../README.md) | [Main Repository README](../../README.md) | [GitHub Pages Assignment Report](https://prachimenon94-code.github.io/Backend-Development-sem5/cms-docker-report.html)
