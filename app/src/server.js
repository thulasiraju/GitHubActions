const http = require('node:http');

const VERSION = process.env.APP_VERSION || 'dev';
const ENVIRONMENT = process.env.APP_ENV || 'local';

function handler(req, res) {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from GH-200 demo', version: VERSION, environment: ENVIRONMENT }));
}

function createServer() {
  return http.createServer(handler);
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`listening on ${port}`));
}

module.exports = { createServer };
