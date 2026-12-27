// Worker di sunser.it.
// Serve i file statici della cartella sito/ e un solo indirizzo dinamico:
// POST /api/evento  → registra nei log di Cloudflare un evento anonimo del gioco
// POST /api/modulo  → registra nei log di Cloudflare che è stato inviato il modulo preventivi (solo esito,
//                      tipo di lavoro scelto dall'elenco e pagina; nessun dato personale)
// GET  /api/pvgis    → produzione fotovoltaica stimata (PVGIS, Commissione Europea) per 1 kWp, per il simulatore
// GET  /api/geocode  → indirizzo → coordinate (OpenStreetMap Nominatim), per il simulatore
// (partita iniziata, ondata raggiunta, vittoria, fine partita, clic sul preventivo).
// Non salva dati personali: solo il nome dell'evento e il numero dell'ondata.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/evento') {
      if (request.method !== 'POST') return new Response('Non è una pagina del sito.', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
      let d = {};
      try { d = JSON.parse((await request.text()).slice(0, 500)); } catch (e) {}
      const evento = String(d.e || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
      const ondata = Number.isFinite(+d.w) ? Math.min(999, Math.max(0, Math.round(+d.w))) : null;
      if (evento) console.log(JSON.stringify({ gioco: evento, ondata }));
      return new Response(null, { status: 204 });
    }
    if (url.pathname === '/api/modulo') {
      if (request.method !== 'POST') return new Response('Non è una pagina del sito.', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
      let d = {};
      try { d = JSON.parse((await request.text()).slice(0, 500)); } catch (e) {}
      const esito = d.esito === 'errore' ? 'errore' : 'inviato';
      const tipo = TIPI_LAVORO.includes(d.tipo) ? d.tipo : (d.tipo ? 'Altro' : 'Non indicato');
      const pagina = PAGINE.includes(d.pagina) ? d.pagina : 'altra';
      console.log(JSON.stringify({ modulo: esito, tipo, pagina }));
      return new Response(null, { status: 204 });
    }
    if (url.pathname === '/api/pvgis') return pvgis(url, request);
    if (url.pathname === '/api/geocode') return geocode(url, request);
    return env.ASSETS.fetch(request);
  }
};

// Solo valori da questi elenchi finiscono nei log: niente testo libero scritto dal visitatore.
const TIPI_LAVORO = ['Finestre e portefinestre', "Porte d'ingresso e blindate", 'Porte interne', 'Scorrevoli e grandi vetrate', 'Inferriate e lavori in ferro', 'Cancelli, portoni e scale in ferro', 'Tapparelle, persiane e zanzariere', 'Tende da sole e tende per interni', 'Pergole, serre bioclimatiche e vetrate panoramiche', 'Lamiere pressopiegate (anche conto terzi)', 'Matrimoni ed eventi su misura', 'Arredi su misura', 'Fotovoltaico', 'Assistenza e riparazioni', 'Altro'];
const PAGINE = ['/', '/serramenti', '/ferro-vetro', '/tende-pergole-vetrate', '/energia-pulita', '/lavori', '/infissi-alluminio-schueco-roma', '/assistenza-schueco-roma'];

const J = (o, st = 200, extra = {}) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex', ...extra } });
const num = (v, lo, hi) => { const n = Number(v); return Number.isFinite(n) && n >= lo && n <= hi ? n : null; };

// Produzione per 1 kWp in un punto d'Italia, con inclinazione e orientamento dati.
// PVGIS non accetta chiamate dirette dal browser: passa da qui. Risultati in cache 30 giorni.
async function pvgis(url, request) {
  if (request.method !== 'GET') return J({ errore: 'metodo' }, 405);
  const lat = num(url.searchParams.get('lat'), 35, 48), lon = num(url.searchParams.get('lon'), 6, 19.5);
  const angle = num(url.searchParams.get('angle'), 0, 60), aspect = num(url.searchParams.get('aspect'), -180, 180);
  if (lat === null || lon === null || angle === null || aspect === null) return J({ errore: 'parametri' }, 400);
  const q = `lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}&peakpower=1&loss=14&angle=${Math.round(angle)}&aspect=${Math.round(aspect)}&outputformat=json`;
  const cache = caches.default, key = new Request('https://sunser.it/cache/pvgis?' + q);
  let hit = await cache.match(key);
  if (hit) return hit;
  let d;
  try {
    const r = await fetch('https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?' + q, { headers: { 'User-Agent': 'sunser.it simulatore fotovoltaico' } });
    if (!r.ok) return J({ errore: 'pvgis ' + r.status }, 502);
    d = await r.json();
  } catch (e) { return J({ errore: 'pvgis non raggiungibile' }, 502); }
  const f = d && d.outputs && d.outputs.totals && d.outputs.totals.fixed;
  const m = d && d.outputs && d.outputs.monthly && d.outputs.monthly.fixed;
  if (!f || !m) return J({ errore: 'risposta pvgis' }, 502);
  console.log(JSON.stringify({ simulatore: 'calcolo' }));
  const res = J({ fonte: 'PVGIS 5.3', annuo: f.E_y, mesi: m.map(x => x.E_m) }, 200, { 'Cache-Control': 'public, max-age=2592000' });
  await cache.put(key, res.clone());
  return res;
}

// Indirizzo → coordinate con OpenStreetMap (solo Italia, un risultato). Gli indirizzi non vengono salvati né messi in cache.
async function geocode(url, request) {
  if (request.method !== 'GET') return J({ errore: 'metodo' }, 405);
  const q = String(url.searchParams.get('q') || '').trim().slice(0, 150);
  if (q.length < 4) return J({ errore: 'indirizzo' }, 400);
  let d;
  try {
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=it&q=' + encodeURIComponent(q), { headers: { 'User-Agent': 'sunser.it simulatore fotovoltaico (info@sunser.it)', 'Accept-Language': 'it' } });
    if (!r.ok) return J({ errore: 'geocode ' + r.status }, 502);
    d = await r.json();
  } catch (e) { return J({ errore: 'geocode non raggiungibile' }, 502); }
  if (!d || !d.length) return J({ trovato: false });
  return J({ trovato: true, lat: +d[0].lat, lon: +d[0].lon, nome: d[0].display_name }, 200, { 'Cache-Control': 'no-store' });
}
