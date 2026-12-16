// GA4 con consentimiento real: la librería SOLO se carga si el usuario acepta
// (evento 'ia-consent' del banner React, o consentimiento guardado en
// localStorage con clave 'ia_consent'). Sin aceptar no se instala ninguna
// cookie de GA4 y no se envía ninguna petición a Google.
(function () {
  var ID = 'G-4Y03EQFX5H';
  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  function consentido() {
    try { return localStorage.getItem('ia_consent') === 'accepted'; } catch (e) { return false; }
  }
  if (consentido()) load();
  window.addEventListener('ia-consent', function (e) {
    if (e.detail && e.detail.accepted) load();
  });
})();
