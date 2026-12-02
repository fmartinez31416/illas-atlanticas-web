// GA4 con Consent Mode v2: por defecto todo denegado; el banner de la web
// (React) emite el evento 'ia-consent' con {accepted: true|false} cuando el
// usuario decide. Sin consentimiento no se escriben cookies de GA4.
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied'
});
gtag('config', 'G-4Y03EQFX5H', { anonymize_ip: true });
window.addEventListener('ia-consent', function (e) {
  var ok = !!(e.detail && e.detail.accepted);
  gtag('consent', 'update', { analytics_storage: ok ? 'granted' : 'denied', ad_storage: 'denied' });
});
