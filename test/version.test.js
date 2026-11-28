const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('la version est de la forme x.y.z', () => {
  const version = fs.readFileSync('site/version', 'utf8').trim();
  assert.match(version, /^\d+\.\d+\.\d+$/);
});
