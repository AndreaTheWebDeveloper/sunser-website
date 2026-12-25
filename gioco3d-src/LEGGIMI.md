# Gioco 3D "Difendi la casa" (pagina /gioco-3d)
Sorgenti del gioco 3D. Il vecchio gioco (/gioco) è indipendente e non va toccato.
- `modelli.py`: modella casa, giardino e personaggi con Blender (`pip install bpy`) e scrive `modelli.bin`; va poi compresso con gzip in `sito/gioco3d/modelli.dat`.
- `musica.py`: compone la colonna sonora (Python `mido`, poi `fluidsynth` con il soundfont FluidR3 GM, poi `ffmpeg`) e scrive i file in `sito/gioco3d/musica`. `cicli.json` contiene la durata esatta dei brani che girano in tondo.
- `film.js`: l'animazione iniziale (tagli sui colpi della musica: cambiando le durate va cambiata anche `musica.py`) e i filmati di tempesta, gelata, caldo e nebbia.
- `meteo.js`: vento, neve, foglie, fulmini, pali e cavi della rete elettrica.
- `mondo.js` scena e luci, `ladri.js` personaggi e pose, `shader.js` cielo, pioggia, fascio e resa finale, `suono.js` effetti sonori e gestione della musica, `gioco.js` regole, regia e interfaccia. Il bilanciamento è tutto nell'oggetto `R` in cima a `gioco.js`.
- `build.sh <cartella con node_modules>`: compila in `sito/gioco3d/gioco.js` (servono `three@0.188.0` ed `esbuild`). Con `prova` crea la versione di test con `window.G`.
- `giocatore-di-prova.js`: giocatore automatico con una mano sola (sbaglia, reagisce in ritardo, fa una cosa alla volta). Serve a tarare la difficoltà: si carica nella versione di test e si chiama `UMANO('medio')`. Usa i tocchi veri (`premi`), non le funzioni interne: così trova anche i comandi che non rispondono.

Licenze: three.js MIT; soundfont FluidR3 GM MIT; font Lilita One SIL OFL (`sito/gioco3d/lilita-LICENZA.txt`).
