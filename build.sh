#!/usr/bin/env bash
# Cloudflare build: fetch the theme, download Hugo, build the site into ./public
set -euo pipefail
HUGO_VERSION="${HUGO_VERSION:-0.152.2}"
git submodule update --init --recursive
curl -sSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz" | tar -xz hugo
./hugo --gc --minify
rm -f ./hugo
