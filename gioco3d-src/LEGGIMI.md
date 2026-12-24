# Gioco 3D "Difendi la casa" (pagina /gioco-3d)
Sorgenti del gioco 3D. Il vecchio gioco (/gioco) è indipendente e non va toccato.
- `modelli.py`: modella casa, giardino e personaggi con Blender (`pip install bpy`) e scrive `modelli.bin`; va poi compresso con gzip in `sito/gioco3d/modelli.dat`.
- `mondo.js` scena e luci, `ladri.js` personaggi e pose, `shader.js` cielo, pioggia, fascio e resa finale, `suono.js` suoni e musica generati, `gioco.js` regole, regia e interfaccia. Il bilanciamento è tutto nell'oggetto `R` in cima a `gioco.js`.
- `build.sh <cartella con node_modules>`: compila in `sito/gioco3d/gioco.js` (servono `three@0.188.0` ed `esbuild`). Con `prova` crea la versione di test con `window.G`.
Licenze: three.js MIT; font Lilita One SIL OFL (`sito/gioco3d/lilita-LICENZA.txt`).
