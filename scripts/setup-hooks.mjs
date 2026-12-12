#!/usr/bin/env node
// Registers the Git hooks from .husky/ for this clone.
//
// Husky only points core.hooksPath at .husky/_ when it runs, and a fresh clone
// has no hooks until then. This helper runs automatically after `npm install`
// via the "prepare" script and can be called by hand as `npm run hooks:setup`.

import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function skip(reason) {
  console.log(`setup-hooks: ${reason}, skipping`);
  process.exit(0);
}

if (process.env.HUSKY === '0') skip('HUSKY=0 is set');
if (!existsSync(path.join(root, '.git'))) skip('no .git directory');

const husky = path.join(root, 'node_modules', 'husky', 'bin.js');
if (!existsSync(husky)) skip('husky is not installed');

const { status } = spawnSync(process.execPath, [husky, '.husky'], {
  cwd: root,
  stdio: 'inherit',
});

if (status !== 0) {
  console.error('setup-hooks: husky could not install the hooks');
  process.exit(status ?? 1);
}

console.log('setup-hooks: Git hooks registered from .husky/');
