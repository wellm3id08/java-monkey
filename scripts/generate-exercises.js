#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data');

// Load every lesson file into one sandbox, in the same order as index.html.
const sandbox = { JM: { content: {} } };
for (const file of ['en.js', 'es.js', 'exams.js', 'thinking.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(dataDir, file), 'utf8'), sandbox);
}

for (const lang of ['en', 'es']) {
  const outDir = path.join(root, 'exercises', lang);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  for (const lesson of sandbox.JM.content[lang].lessons) {
    fs.writeFileSync(path.join(outDir, lesson.filename), `${lesson.starter}\n`);
  }
}
