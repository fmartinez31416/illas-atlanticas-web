/* Formulario de descarga guiada de la Guía de Aguiño y Barbanza (Illas Atlánticas Ático) */
(function () {
  'use strict';
  const API = 'https://api.illasatlanticasatico.es/guia/solicitar';
  const f = document.getElementById('f');
  const msg = document.getElementById('msg');
  const btn = document.getElementById('btn');
  if (!f) return;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const acepta = document.getElementById('acepta').checked;
    msg.className = 'msg'; msg.textContent = '';
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
      msg.className = 'msg err'; msg.textContent = 'Revisa tu correo: no parece válido.';
      return;
    }
    if (!acepta) {
      msg.className = 'msg err'; msg.textContent = 'Marca la casilla de consentimiento, por favor.';
      return;
    }
    btn.disabled = true; btn.textContent = 'Enviando…';
    try {
      const r = await fetch(API, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: email, acepta: acepta})
      });
      const d = await r.json().catch(function () { return {}; });
      if (r.ok && d.ok) {
        msg.className = 'msg ok';
        msg.textContent = 'Hecho: revisa tu correo, te hemos enviado el enlace para descargar la guía.';
      } else {
        throw new Error(d.msg || 'error');
      }
    } catch (err) {
      msg.className = 'msg err';
      msg.textContent = 'Algo falló al enviar. Inténtalo de nuevo en un momento.';
    } finally {
      btn.disabled = false; btn.textContent = 'Enviarme la guía';
    }
  });
})();
