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
  // Embudo de reserva (auditoría 29-dic): medir cada clic hacia la reserva.
  // begin_checkout = clic en cualquier CTA de reserva (Beds24, #reservas, botones).
  // generate_lead = clic en el WhatsApp del anfitrión (canal de venta alternativo).
  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var a = el.closest('a,button');
    if (!a) return;
    var href = (a.getAttribute && a.getAttribute('href')) || '';
    var texto = ((a.innerText || a.textContent || '') + ' ' + (a.getAttribute('aria-label') || '')).trim();
    var esWhats = /wa\.me|whatsapp/.test(href);
    var esReserva = /beds24\.com/.test(href) || /reserv/i.test(texto) || /reserv/i.test(href) || (a.id === 'reservar');
    if (esReserva) {
      gtag('event', 'begin_checkout', {
        cta: texto.slice(0, 80) || href.slice(0, 80),
        cta_url: href.slice(0, 160),
        page: location.pathname
      });
    } else if (esWhats) {
      gtag('event', 'generate_lead', {
        cta: texto.slice(0, 80) || 'WhatsApp',
        page: location.pathname
      });
    }
  }, true);
})();
