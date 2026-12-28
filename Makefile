PREFIX ?= $(HOME)/.local

.PHONY: build test install
build:
	blood build --release -o bloodfetch

test: build
	blood check
	blood lint
	blood test
	python3 verify.py ./bloodfetch

install: build
	install -d "$(PREFIX)/bin"
	install -m 755 bloodfetch "$(PREFIX)/bin/bloodfetch"

.PHONY: optimized
optimized:
	blood build --release --opt z --lto thin -o bloodfetch-opt
	strip bloodfetch-opt
