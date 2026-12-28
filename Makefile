PREFIX ?= $(HOME)/.local

.PHONY: build test install
build:
	blood build --release --opt z --lto full -o bloodfetch
	strip bloodfetch

test: build
	blood check
	blood lint
	blood test
	python3 verify.py ./bloodfetch

install: build
	install -d "$(PREFIX)/bin"
	install -m 755 bloodfetch "$(PREFIX)/bin/bloodfetch"

