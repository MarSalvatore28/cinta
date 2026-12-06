#!/bin/sh
# Arma dist/ con solo los archivos de la app y la publica en Cloudflare Pages
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist
cp index.html manifest.webmanifest sw.js _headers og.png dist/
cp -r fonts icons dist/
npx --yes wrangler pages deploy dist --project-name cinta --branch main --commit-dirty=true
