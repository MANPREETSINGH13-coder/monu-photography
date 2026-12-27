import { cp, mkdir, readdir, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public');
const output = path.join(root, 'dist');
const marker = '.monu-generated';
const markerText = 'Monu Photography generated static build\n';

async function walk(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const relative = prefix ? prefix + '/' + entry.name : entry.name;
    if (entry.isDirectory()) files.push(...await walk(path.join(dir, entry.name), relative));
    else if (entry.isFile()) files.push(relative);
    else throw new Error('Unsupported source entry: ' + relative);
  }
  return files;
}

const files = await walk(source);
if (!files.includes('index.html')) throw new Error('Missing public/index.html');
if (files.includes(marker) || files.includes('build-manifest.json')) throw new Error('Reserved build filename in public/');
const known = new Set(files);
// Check literal local asset references in the static HTML and JavaScript data.
for (const file of files.filter(f => f.endsWith('.html') || f.endsWith('.js'))) {
  const content = await readFile(path.join(source, file), 'utf8');
  for (const match of content.matchAll(/(?:["'])(assets\/[\w./-]+)(?:["'])/g)) {
    if (!known.has(match[1])) throw new Error(file + ' references missing ' + match[1]);
  }
}
let exists = false;
try { await stat(output); exists = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
if (exists) {
  let previous;
  try { previous = await readFile(path.join(output, marker), 'utf8'); } catch { /* refuse unknown output */ }
  if (previous !== markerText) throw new Error('Refusing to overwrite non-generated dist/');
  await rm(output, { recursive: true });
}
await mkdir(output);
await writeFile(path.join(output, marker), markerText);
await cp(source, output, { recursive: true });
const manifest = [];
for (const file of files) {
  const data = await readFile(path.join(output, file));
  manifest.push({ file, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
}
await writeFile(path.join(output, 'build-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Built ' + files.length + ' static files in dist/ (' + manifest.reduce((sum, f) => sum + f.bytes, 0) + ' bytes)');
