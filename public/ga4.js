// GA4 en consent mode (RGPD, postura pragmática):
// - La medición de analytics está ACTIVA por defecto: cada visita se cuenta
//   desde el primer segundo (procedencia, páginas, duración), como el resto
//   de webs de alquiler. No penalizamos nuestros propios datos.
// - Anonimización: anonymize_ip activo; NO se usa publicidad personalizada
//   (ad_storage/ad_user_data/ad_personalization siempre denegadas).
// - Exclusión voluntaria: si el visitante guardó 'rejected' en localStorage
//   (ia_consent), la medición se apaga y solo salen pings anónimos.
(function () {
  var ID = 'G-5MCCGY5LWW';
  function leido() {
    try { return localStorage.getItem('ia_consent'); } catch (e) { return null; }
  }
  var rechazado = leido() === 'rejected';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: rechazado ? 'denied' : 'granted'
  });
  gtag('config', ID, { anonymize_ip: true });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.addEventListener('ia-consent', function (e) {
    var ok = !(e.detail && e.detail.rejected);
    gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: ok ? 'granted' : 'denied'
    });
  });
})();
