# Final Examination Report: Containerized CMS

The CMS was containerized with Node.js 20, Express, EJS and JSON file storage. It supports create, view, update and delete operations.

The Dockerfile installs dependencies with `npm ci --omit=dev`, exposes port 3000, starts the server on `0.0.0.0`, and uses `/app/data` for persistent storage. The host directory `docker-data/` is mounted to that path.

## Verification

Build with `docker build -t cms-app:v1 .`. Run with `docker run -d --name cms-app -p 8080:3000 -v "$(pwd)/docker-data:/app/data" cms-app:v1`. Verify with `docker ps`, `docker logs cms-app` and `docker exec cms-app ls -l /app/data`.

Open `http://localhost:8080`, create and edit a post, then stop and remove the container. Recreate it with the same volume command. The post remains visible, proving persistence.

## Evidence checklist

Capture screenshots of the image build, `docker ps`, browser, `docker-data/posts.json`, stop/remove output, recreated container and the post after recreation.
