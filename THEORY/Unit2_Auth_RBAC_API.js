/**
 * Unit 2 (Lectures 18-23):
 * RESTful API Versioning (/api/v1), HMAC Token Authentication, and RBAC Authorization.
 * Run: node Unit2_Auth_RBAC_API.js
 */
const http = require('http');
const crypto = require('crypto');

const SECRET = process.env.TOKEN_SECRET || 'unit2-demo-secret-key';
const users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
  { id: 2, username: 'student', password: 'student123', role: 'student' }
];
const resources = [
  { id: 1, title: 'Unit 2 REST Guide', owner: 'admin' }
];

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  const [data, sig] = (token || '').split('.');
  if (!data || !sig) return null;
  const expected = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  const decoded = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
  return decoded.exp > Date.now() ? decoded : null;
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'POST' && url.pathname === '/api/v1/auth/login') {
      try {
        const { username, password } = await readJsonBody(req);
        const user = users.find((u) => u.username === username && u.password === password);
        if (!user) return sendJson(res, 401, { error: 'Invalid credentials' });

        const token = signToken({ sub: user.id, username: user.username, role: user.role, exp: Date.now() + 3600_000 });
        return sendJson(res, 200, { token, tokenType: 'Bearer' });
      } catch {
        return sendJson(res, 400, { error: 'Malformed JSON' });
      }
    }

    if (url.pathname === '/api/v1/resources') {
      const authHeader = req.headers.authorization || '';
      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
      const claims = verifyToken(token);
      if (!claims) return sendJson(res, 401, { error: 'Unauthorized: valid Bearer token required' });

      if (req.method === 'GET') {
        return sendJson(res, 200, { version: 'v1', user: claims.username, data: resources });
      }

      if (req.method === 'POST') {
        // Role-Based Access Control (RBAC): only 'admin' can create resources
        if (claims.role !== 'admin') {
          return sendJson(res, 403, { error: 'Forbidden: admin role required' });
        }
        try {
          const { title } = await readJsonBody(req);
          if (!title) return sendJson(res, 400, { error: 'title is required' });
          const created = { id: resources.length + 1, title, owner: claims.username };
          resources.push(created);
          return sendJson(res, 201, { data: created });
        } catch {
          return sendJson(res, 400, { error: 'Malformed JSON' });
        }
      }
    }

    return sendJson(res, 404, { error: 'Endpoint not found' });
  });
}

if (require.main === module) {
  const PORT = process.env.PORT || 3002;
  createServer().listen(PORT, () => {
    console.log(`Unit 2 Auth + RBAC API listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer, signToken, verifyToken };
