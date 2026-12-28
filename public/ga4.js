// GA4 en consent mode avanzado (RGPD):
// - La librería de Google carga SIEMPRE, pero sin aceptar el banner no se
//   instala ninguna cookie: Google recibe solo pings anónimos (procedencia,
//   página, duración estimada), sin identificadores persistentes.
// - Al aceptar (evento 'ia-consent' del banner React, o consentimiento ya
//   guardado en localStorage 'ia_consent'), se activa analytics_storage y
//   GA4 mide sesiones completas.
// - Publicidad personalizada: DENEGADA siempre (no se usa).
(function () {
  var ID = 'G-5MCCGY5LWW';
  function leido() {
    try { return localStorage.getItem('ia_consent'); } catch (e) { return null; }
  }
  var aceptado = leido() === 'accepted';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: aceptado ? 'granted' : 'denied'
  });
  gtag('config', ID, { anonymize_ip: true });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.addEventListener('ia-consent', function (e) {
    var ok = !!(e.detail && e.detail.accepted);
    gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: ok ? 'granted' : 'denied'
    });
  });
})();
