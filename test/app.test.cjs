const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const mongoose = require('mongoose');

test('the Express app serves its API entry point without a database connection', async (t) => {
    t.mock.method(mongoose, 'connect', async () => mongoose);
    const app = require('../app');
    const server = app.listen(0, '127.0.0.1');
    t.after(() => new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    }));
    await once(server, 'listening');
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: 'Express API is running!' });
});
