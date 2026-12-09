#!/usr/bin/env node
// Converts the Spanish Eclipse templates into a VS Code snippets file: templates/java-daw.code-snippets.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const context = { JM: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'templates-data.js'), 'utf8'), context);
const pack = context.JM.templatePacks.find(item => item.id === 'daw-es');

function convert(pattern) {
  const imports = [];
  const numbers = new Map();
  let body = pattern.replace(/\$\{imp:import\(([^)]+)\)\}/g, (_, name) => {
    imports.push(name);
    return '';
  });
  body = body.replace(/\$/g, '\u0000').replace(/\u0000\{(\w*)\}/g, (_, name) => {
    if (name === 'cursor') return '$0';
    if (!numbers.has(name)) numbers.set(name, numbers.size + 1);
    return name ? `\${${numbers.get(name)}:${name}}` : `$${numbers.get(name)}`;
  }).replace(/\u0000/g, '\\$');
  if (imports.length) body = `// Necesita: ${imports.map(name => `import ${name};`).join(' ')}\n${body}`;
  return body.split('\n');
}

const snippets = {};
for (const template of pack.templates) {
  snippets[template.name] = { scope: 'java', prefix: template.name, description: template.description, body: convert(template.pattern) };
}
const file = path.join(root, 'templates', 'java-daw.code-snippets');
fs.writeFileSync(file, `${JSON.stringify(snippets, null, 2)}\n`);
console.log(`${Object.keys(snippets).length} snippets -> ${path.relative(root, file)}`);
