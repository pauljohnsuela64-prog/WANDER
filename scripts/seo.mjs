import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const raw = process.env.SITE_URL;
const origin = raw ? new URL(raw) : undefined;
if (origin && (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.search || origin.hash)) throw new Error('SITE_URL must be an HTTPS origin');
const routes = ['/', '/destinations/batanes/', '/destinations/banaue/', '/destinations/siquijor/'];
for (const route of routes) {
  const file = 'dist' + route + 'index.html';
  let html = await readFile(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || 'WANDER';
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] || '';
  const url = origin ? new URL(route, origin).href : undefined;
  const tags = [
    '<link rel="icon" href="/favicon.png" type="image/png">',
    '<meta name="theme-color" content="#172820">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="WANDER">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(url ? ['<link rel="canonical" href="' + url + '">', '<meta property="og:url" content="' + url + '">', '<meta property="og:image" content="' + new URL('/og.jpg', origin).href + '">', '<meta property="og:image:alt" content="WANDER — A Philippine travel journal">'] : ['<meta name="robots" content="noindex, nofollow">']),
  ];
  await writeFile(file, html.replace('</head>', tags.join('\n') + '\n</head>'));
}
await writeFile('dist/robots.txt', origin ? 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', origin).href + '\n' : 'User-agent: *\nDisallow: /\n');
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + (origin ? routes.map(route => '<url><loc>' + new URL(route, origin).href + '</loc></url>').join('') : '') + '</urlset>');
const bundle = [];
for (const file of await readdir('dist/assets')) {
  const bytes = await readFile('dist/assets/' + file);
  bundle.push({ file, bytes: bytes.length, gzip: gzipSync(bytes).length });
}
const js = bundle.filter(item => item.file.endsWith('.js')).reduce((sum,item)=>sum+item.gzip,0);
if(js > 175*1024) throw new Error('Initial JavaScript exceeds budget');
await mkdir('docs/release', {recursive:true});
await writeFile('docs/release/bundle.json', JSON.stringify({jsGzip:js,assets:bundle},null,2)+'\n');
