# Containerized CMS

Express/EJS CMS with create, view, update and delete post operations. Posts are stored in `docker-data/posts.json` and survive container recreation.

## Technologies

Node.js 20, Express.js, EJS, JSON storage and Docker.

## Local setup

Run `npm install`, then `npm start`, and open `http://localhost:3000`.

## Docker

From `LAB/cms-lab`, build with `docker build -t cms-app:v1 .`.

Run on Linux/macOS: `docker run -d --name cms-app -p 8080:3000 -v "$(pwd)/docker-data:/app/data" cms-app:v1`.

Run in PowerShell: `docker run -d --name cms-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" cms-app:v1`.

Open `http://localhost:8080`. The host `docker-data` directory maps to `/app/data`, where the application writes `posts.json`.

## Persistence test

Create a post, run `docker stop cms-app` and `docker rm cms-app`, then run the same `docker run` command again. The post remains available.

## Useful commands

`docker images`, `docker ps`, `docker logs cms-app`, `docker exec -it cms-app sh`, `docker stop cms-app`, `docker rm cms-app`.

## Report

[Open the Docker containerization assignment report](DOCKER-ASSIGNMENT-REPORT.md).
