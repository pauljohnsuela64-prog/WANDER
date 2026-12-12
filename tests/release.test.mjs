import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {test} from 'node:test';
test('release assets and safe preview indexing exist',async()=>{
 const html=await readFile('dist/index.html','utf8');
 assert.match(html,/name="robots" content="noindex, nofollow"/);
 assert.match(html,/property="og:title"/);
 assert.ok((await readFile('dist/robots.txt','utf8')).includes('Disallow: /'));
 for(const file of ['dist/favicon.png','dist/og.jpg','dist/sitemap.xml']) assert.ok((await readFile(file)).length>0);
});
