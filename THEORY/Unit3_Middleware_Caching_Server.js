/**
 * Unit 3 (Lectures 25, 28, 31):
 * Middleware Pipeline, Third-Party API Aggregation Pattern, and TTL Caching.
 * Run: node Unit3_Middleware_Caching_Server.js
 */
const http = require('http');

const cache = new Map();
const CACHE_TTL_MS = 15_000;

function runMiddleware(middlewares, req, res, finalHandler) {
  let index = 0;
  function next(err) {
    if (err) {
      res.writeHead(err.status || 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }));
      return;
    }
    const mw = middlewares[index++];
    if (!mw) return finalHandler(req, res, next);
    try {
      mw(req, res, next);
    } catch (e) {
      next(e);
    }
  }
  next();
}

const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`[Unit3] ${req.method} ${req.url} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
};

const cacheMiddleware = (req, res, next) => {
  if (req.method !== 'GET') return next();
  const entry = cache.get(req.url);
  if (entry && entry.expiresAt > Date.now()) {
    res.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': 'HIT' });
    res.end(JSON.stringify(entry.payload));
    return;
  }
  next();
};

function createServer() {
  const middlewares = [requestLogger, cacheMiddleware];

  return http.createServer((req, res) => {
    runMiddleware(middlewares, req, res, (request, response, next) => {
      if (request.method === 'GET' && request.url === '/weather') {
        // Simulates fetching from an external third-party service and caching the result
        const payload = {
          city: 'Dehradun',
          tempC: 24,
          source: 'Simulated Third-Party API',
          generatedAt: new Date().toISOString()
        };
        cache.set(request.url, { payload, expiresAt: Date.now() + CACHE_TTL_MS });
        response.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': 'MISS' });
        response.end(JSON.stringify(payload));
        return;
      }

      if (request.url === '/boom') {
        const err = new Error('Simulated middleware error');
        err.status = 502;
        return next(err);
      }

      response.writeHead(404, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: 'Not Found' }));
    });
  });
}

if (require.main === module) {
  const PORT = process.env.PORT || 3003;
  createServer().listen(PORT, () => {
    console.log(`Unit 3 Middleware + Caching server listening on http://localhost:${PORT}`);
  });
}

module.exports = { createServer, cache };
