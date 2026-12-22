import { existsSync, readFileSync, writeFileSync, mkdirSync, realpathSync, renameSync, statSync } from 'node:fs';
import { join, isAbsolute, resolve } from 'node:path';
import ts from 'typescript';

const root = process.env.DATA_ROOT;
if (!root || !isAbsolute(root) || !statSync(root).isDirectory())
  throw Error('Set DATA_ROOT to an existing absolute directory');
const out = join(realpathSync(root), 'personal-style', 'private');
if (out.startsWith(resolve('.') + '/')) throw Error('Choose a data directory outside this checkout');
mkdirSync(out, { mode: 0o700, recursive: true });
if (realpathSync(out) !== out || statSync(out).mode & 0o077)
  throw Error('Use a private directory without symlinks (0700)');
const source = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const code = ['model.ts', 'labels.ts', 'app.ts']
  .map((name) =>
    ts
      .transpileModule(source(name), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
      })
      .outputText.replace(/^import .*?;$/gm, ''),
  )
  .join('\n');
if (/^import /m.test(code)) throw Error('Journal must be standalone');
const marker = '<!-- personal-style journal application -->';
const html = source('layout.html').replace('/*CODE*/', () => code) + marker;
if (!html.includes('showDirectoryPicker')) throw Error('Missing journal application');
const path = join(out, 'journal.html');
if (existsSync(path) && !readFileSync(path, 'utf8').endsWith(marker))
  throw Error('Refusing to replace an unrecognized journal.html');
const tmp = path + '.' + process.pid;
writeFileSync(tmp, html, { flag: 'wx', mode: 0o600 });
renameSync(tmp, path);
console.log('Built', path);
