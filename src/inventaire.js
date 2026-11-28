const _ = require('lodash');

function trier(articles) {
  return _.sortBy(articles, 'nom');
}

module.exports = { trier };
