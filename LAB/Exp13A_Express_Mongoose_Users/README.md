# Experiment 13A: Express + Mongoose User Management System

Implements MongoDB + Mongoose schema/model (`User`) and Express routes for registration (`POST /signup`), login (`POST /login`), and listing registered users (`GET /users`).

## Setup & Run

1. Ensure MongoDB is running locally (`mongod` on `mongodb://localhost:27017/userdb`) or set `MONGODB_URI`.
2. Install dependencies and start the server:

```bash
npm install
npm start
```

Open `http://localhost:3000`.
