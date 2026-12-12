import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { preview } from 'vite';

let server;
let base;

before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  base = `http://127.0.0.1:${server.httpServer.address().port}`;
});

after(() => server?.close());

test('serves distinct static entry documents and a real 404', async () => {
  for (const [path, title, heading] of [
    ['/', 'WANDER — A Philippine Travel Journal', 'A little'],
    ['/destinations/banaue/', 'Banaue — WANDER', 'Banaue'],
    ['/destinations/siquijor/', 'Siquijor — WANDER', 'Siquijor'],
    ['/destinations/batanes/', 'Batanes — WANDER', 'Batanes'],
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(html.includes(`<h1${path === '/' ? ' id="cover-title"' : ''}>${heading}`));
    assert.match(html, /<script type="module"/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
  }
  assert.equal((await fetch(base + '/destinations/unknown/')).status, 404);
});

test('serves the referenced CSS, responsive photos, and font notices', async () => {
  const html = await (await fetch(base)).text();
  const styles = /href="(\/assets\/[^"]+\.css)"/.exec(html);
  assert.ok(styles);
  const photos = [...new Set(html.match(/\/media\/[\w-]+\.webp/g))];
  assert.equal(photos.length, 9);
  for (const path of [styles[1], ...photos, '/licenses/Fraunces-OFL.txt', '/licenses/Manrope-OFL.txt']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.arrayBuffer()).byteLength > 0, path);
  }
});
