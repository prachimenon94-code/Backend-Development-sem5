/**
 * Unit 1 (Lectures 04, 06, 08):
 * HTTP Request/Response Cycle, Cookies, Server-Side Sessions, and SSR HTML.
 * Run: node Unit1_HTTP_Session_Server.js
 */
const http = require('http');
const crypto = require('crypto');

const sessions = new Map();

function parseCookies(cookieHeader = '') {
  const cookies = {};
  cookieHeader.split(';').forEach((pair) => {
    const [key, ...rest] = pair.trim().split('=');
    if (key) cookies[key] = decodeURIComponent(rest.join('='));
  });
  return cookies;
}

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const cookies = parseCookies(req.headers.cookie);

    // Load or initialize session state
    let sid = cookies.sid;
    if (!sid || !sessions.has(sid)) {
      sid = crypto.randomBytes(12).toString('hex');
      sessions.set(sid, { visits: 0, username: 'Guest' });
    }
    const session = sessions.get(sid);
    session.visits += 1;

    res.setHeader('Set-Cookie', `sid=${sid}; HttpOnly; Path=/; SameSite=Lax`);

    if (req.method === 'GET' && url.pathname === '/') {
      // Server-Side Rendered (SSR) HTML response
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!DOCTYPE html>
<html>
<head><title>Unit 1 SSR &amp; Sessions</title></head>
<body>
  <h1>Welcome, ${session.username}!</h1>
  <p>Session ID: <code>${sid}</code></p>
  <p>Page Visits in Session: <strong>${session.visits}</strong></p>
</body>
</html>`);
      return;
    }

    if (req.method === 'POST' && url.pathname === '/login') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body || '{}');
          session.username = String(parsed.username || 'Student').replace(/[<>&"]/g, '');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'Session updated', username: session.username, visits: session.visits }));
        } catch {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
        }
      });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/session') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ sid, ...session }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
  });
}

if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  createServer().listen(PORT, () => {
    console.log(`Unit 1 HTTP + Session server listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
