const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'src', 'views', 'customers', 'panel.jsx');
const text = fs.readFileSync(file, 'utf8');
const importRegex = /import\s+\{([^}]+)\}\s+from\s+['\"][^\"]+['\"]/g;
const imports = [];
let match;
while ((match = importRegex.exec(text)) !== null) {
  match[1].split(',').map(s => s.trim()).forEach(n => imports.push(n));
}
const tags = new Set();
const tagRegex = /<\s*([A-Z][A-Za-z0-9_]*)/g;
while ((match = tagRegex.exec(text)) !== null) {
  tags.add(match[1]);
}
console.log('imports:', imports.sort().join(', '));
console.log('tags:', [...tags].sort().join(', '));
const undefinedTags = [...tags].filter(t => !imports.includes(t));
console.log('undefinedTags:', undefinedTags.join(', '));
