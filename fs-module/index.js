const fs = require('fs');
const path = require('path');

const writeSync = (p, d) => fs.writeFileSync(p, d);
const writeAsync = (p, d) => fs.promises.writeFile(p, d);

const readSync = (p) => fs.readFileSync(p, 'utf-8');
const readAsync = (p) => fs.promises.readFile(p, 'utf-8');

const replace = (p, d) => fs.writeFileSync(p, d);
const clear = (p) => fs.writeFileSync(p, '');

const cleanNoise = (p) => {
  const t = fs.readFileSync(p, 'utf-8').replace(/\d/g, '').toLowerCase();
  fs.writeFileSync(p, t);
};

const copy = (a, b) => fs.copyFileSync(a, b);

const mkdir = (p) => fs.mkdirSync(p, { recursive: true });
const rmdir = (p) => fs.rmSync(p, { recursive: true, force: true });

const list = (dir) =>
  fs.readdirSync(dir).flatMap(f => {
    const full = path.join(dir, f);
    if (['node_modules', '.git'].includes(f)) return [];
    return fs.statSync(full).isDirectory() ? list(full) : full;
  });

const cleanProject = (dir) =>
  fs.readdirSync(dir).forEach(f => {
    if (!['node_modules', '.git', 'package.json'].includes(f)) {
      fs.rmSync(path.join(dir, f), { recursive: true, force: true });
    }
  });

module.exports = {
  writeSync,
  writeAsync,
  readSync,
  readAsync,
  replace,
  clear,
  cleanNoise,
  copy,
  mkdir,
  rmdir,
  list,
  cleanProject
};
