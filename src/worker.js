// Worker di sunser.it.
// Serve i file statici della cartella sito/ e un solo indirizzo dinamico:
// POST /api/evento  → registra nei log di Cloudflare un evento anonimo del gioco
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
    return env.ASSETS.fetch(request);
  }
};
