/* Baliza de visitas propia (sin cookies): alimenta /root/nia-proxy/hits.jsonl y el informe diario.
   Endpoint: nia.illasatlanticasatico.es/hit?p=<ruta>&r=<referer> — permitido por CSP (connect-src). */
(function () {
  try {
    fetch(
      'https://nia.illasatlanticasatico.es/hit?p=' +
        encodeURIComponent(location.pathname) +
        '&r=' +
        encodeURIComponent(document.referrer || ''),
      { keepalive: true }
    );
  } catch (e) {}
})();
