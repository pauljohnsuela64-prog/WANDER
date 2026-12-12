import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pages } from '../node_modules/.wander-render/render.js';

const template = await readFile('dist/index.html', 'utf8');
for (const { file, metadata, content } of pages) {
  const target = join('dist', file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, template.replace('<!-- metadata -->', () => metadata).replace('<!-- page -->', () => content));
}

