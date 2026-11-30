const { mkdirSync, writeFileSync } = require('node:fs');

const line = 'I missed the deadline because my toddler locked my laptop in the bathroom and demanded a juice box for its release.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
