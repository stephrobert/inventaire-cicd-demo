lint:
	node --check src/inventaire.js

test:
	node --test test/

.PHONY: lint test
