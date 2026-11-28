const test = require('node:test');
const assert = require('node:assert');
const { trier } = require('../src/inventaire');

test('trier classe les articles par nom', () => {
  const entree = [{ nom: 'Souris' }, { nom: 'Clavier' }];
  assert.deepStrictEqual(trier(entree).map((a) => a.nom), ['Clavier', 'Souris']);
});
