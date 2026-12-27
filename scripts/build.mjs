import { cp, mkdir, readdir, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'public');
const output = path.join(root, 'dist');
const metadata = path.join(root, '.monu-build');
const manifestPath = path.join(metadata, 'manifest.json');

async function walk(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const relative = prefix ? prefix + '/' + entry.name : entry.name;
    if (entry.isDirectory()) files.push(...await walk(path.join(dir, entry.name), relative));
    else if (entry.isFile()) files.push(relative);
    else throw new Error('Unsupported entry: ' + relative);
  }
  return files;
}
const digest = data => createHash('sha256').update(data).digest('hex');
async function manifestFor(dir, files) {
  const result = [];
  for (const file of files) {
    const data = await readFile(path.join(dir, file));
    result.push({ file, bytes: data.length, sha256: digest(data) });
  }
  return result;
}
const files = await walk(source);
if (!files.includes('index.html')) throw new Error('Missing public/index.html');
const known = new Set(files);
for (const file of files.filter(f => f.endsWith('.html') || f.endsWith('.js'))) {
  const content = await readFile(path.join(source, file), 'utf8');
  for (const match of content.matchAll(/(?:["'])(assets\/[\w./-]+)(?:["'])/g)) {
    if (!known.has(match[1])) throw new Error(file + ' references missing ' + match[1]);
  }
}
let exists = false;
try { await stat(output); exists = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
if (exists) {
  // Recognise both the current local manifest and the Phase 8C/8D build.
  let previous;
  let legacy = false;
  try { previous = JSON.parse(await readFile(manifestPath, 'utf8')); }
  catch {
    try {
      const marker = await readFile(path.join(output, '.monu-generated'), 'utf8');
      if (marker !== 'Monu Photography generated static build\n') throw new Error('Unknown build');
      previous = JSON.parse(await readFile(path.join(output, 'build-manifest.json'), 'utf8'));
      legacy = true;
    } catch { throw new Error('Refusing to overwrite unrecognised dist/'); }
  }
  const actual = (await walk(output)).filter(f => !legacy || !['.monu-generated', 'build-manifest.json'].includes(f));
  const expected = new Map(previous.map(item => [item.file, item]));
  if (actual.length !== expected.size) throw new Error('Refusing to overwrite modified dist/');
  for (const file of actual) {
    const entry = expected.get(file);
    const data = await readFile(path.join(output, file));
    if (!entry || entry.bytes !== data.length || entry.sha256 !== digest(data)) {
      throw new Error('Refusing to overwrite modified dist/: ' + file);
    }
  }
  await rm(output, { recursive: true });
}
await cp(source, output, { recursive: true });
await mkdir(metadata, { recursive: true });
const manifest = await manifestFor(output, files);
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log('Built ' + files.length + ' static files in dist/ (' + manifest.reduce((sum, f) => sum + f.bytes, 0) + ' bytes)');
