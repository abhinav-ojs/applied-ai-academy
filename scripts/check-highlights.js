const fs = require('node:fs');

const source = fs.readFileSync('data/curriculum.js', 'utf8');
const payload = source.slice(source.indexOf('=') + 1).trim().replace(/;$/, '');
const academy = JSON.parse(payload);
const errors = [];

function inspect(value, path = 'curriculum', inCode = false) {
  if (typeof value === 'string') {
    if (inCode) return;
    const outsideCode = value.split('`').filter((_, index) => index % 2 === 0).join('');
    const markers = outsideCode.match(/==/g) || [];
    if (markers.length % 2 !== 0) {
      errors.push(path + ': unmatched == focus-highlight marker');
    }
    if (/==\s*==/.test(outsideCode)) {
      errors.push(path + ': empty focus highlight');
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => inspect(item, path + '[' + index + ']', inCode));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      const codeField = inCode || ['code', 'solution', 'commands', 'runCommand'].includes(key);
      inspect(item, path + '.' + key, codeField);
    }
  }
}

inspect(academy);
if (errors.length) {
  console.error('Focus-highlight validation failed:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('Focus-highlight markers are balanced; inline-code content is excluded.');
