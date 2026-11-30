# Experiments 9, 10 and 11 (Combined): AJAX, XML, JSON, and jQuery

Combined implementation of asynchronous data exchange using Fetch API, `DOMParser` (XML), JSON, and jQuery `$.ajax()`, including client-side name search, course-based filtering, and a JSON course directory.

> **Important:** Serve this folder over HTTP (e.g., VS Code Live Server or `npx serve .` / `python -m http.server`) rather than `file://`, because browsers block `fetch()` / `$.ajax()` requests to local files.

## Files

- [index.html](./index.html) — Student & Course Directory UI (loads jQuery 3.7.1 CDN).
- [style.css](./style.css) — Directory styling.
- [app.js](./app.js) — Fetch API (XML + Courses), jQuery `$.ajax()` (JSON + Course Filter), safe `textContent` DOM rendering, and live search filter.
- [students.json](./students.json) & [students.xml](./students.xml) — Student records (`id`, `name`, `course`, `email`, `semester`).
- [courses.json](./courses.json) — Course directory (5 courses).

## Observation Table: Fetch API vs jQuery AJAX

| Observation | Fetch API | jQuery AJAX |
|---|---|---|
| Library required | No additional library (native browser API) | Requires jQuery CDN (`jquery-3.7.1.min.js`) |
| Request method used | `GET` | `GET` |
| JSON parsing | `await response.json()` | `dataType: "json"` |
| Success handling | `try` / `await` (Promise-based) | `success` callback |
| Error handling | `catch` + explicit `if (!response.ok)` check | `error` callback |
| DOM manipulation | Native DOM (`createElement`, `textContent`) | jQuery `$()` selectors or native DOM |
