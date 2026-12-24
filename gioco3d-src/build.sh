#!/bin/bash
# Compila il gioco 3D. Uso: ./build.sh <cartella con node_modules (three 0.188, esbuild)> [prova]
set -e; cd "$(dirname "$0")"; W=${1:?serve la cartella con node_modules}; OUT=../sito/gioco3d/gioco.js; T=false; MIN=--minify
[ "$2" = prova ] && { OUT=$W/prova/gioco3d/gioco.js; T=true; mkdir -p $W/prova/gioco3d $W/prova/fonts; cp ../sito/gioco-3d.html $W/prova/; cp -r ../sito/gioco3d/*.dat ../sito/gioco3d/*.woff2 ../sito/gioco3d/musica $W/prova/gioco3d/; cp -r ../sito/fonts/* $W/prova/fonts/; }
NODE_PATH=$W/node_modules $W/node_modules/.bin/esbuild gioco.js --bundle $MIN --target=es2021 --format=iife --define:__TEST__=$T --legal-comments=none --banner:js="/* Sunser - Difendi la casa 3D. Include three.js r188 (MIT, threejs.org). */" --outfile=$OUT --log-level=warning
ls -la $OUT; gzip -9 -c $OUT | wc -c
