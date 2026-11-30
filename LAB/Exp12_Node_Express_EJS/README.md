# Experiment 12: Node.js, Express.js, EJS Templating, and Nodemon

Implements Node.js scripts, Express.js routing (route params, query params, JSON/POST bodies), EJS server-side templates, and Nodemon configuration.

## Setup & Run

```bash
npm install
node script.js
npm run dev   # or npm start
```

## Key Endpoints

- `GET /`, `/text`, `/html`, `/json`, `/status`
- `GET /info/text`, `/info/html`, `/info/json`
- `GET /user/:id`, `/product/:category/:id`, `/search?q=&page=&limit=`
- `GET /calculate?num1=10&num2=5&operation=add` (`add`, `subtract`, `multiply`, `divide`, `modulus`, `power`)
- `POST /register`, `POST /login`
- `GET /students`, `GET /students/:id`, `POST /students/add`
- `GET /home`, `/users`, `/profile/:id`, `/timetable`, `GET/POST /student-register`
