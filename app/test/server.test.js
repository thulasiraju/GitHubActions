const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/server');

function get(server, path) {
  return fetch(`http://127.0.0.1:${server.address().port}${path}`).then(async (r) => ({ status: r.status, body: await r.json() }));
}

test('GET /healthz returns ok', async () => {
  const server = createServer().listen(0);
  try {
    const { status, body } = await get(server, '/healthz');
    assert.strictEqual(status, 200);
    assert.deepStrictEqual(body, { status: 'ok' });
  } finally { server.close(); }
});

test('GET / returns greeting with version', async () => {
  const server = createServer().listen(0);
  try {
    const { body } = await get(server, '/');
    assert.match(body.message, /Hello/);
    assert.ok(body.version);
  } finally { server.close(); }
});
