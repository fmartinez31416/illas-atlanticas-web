import { useEffect, useState } from 'react';
import { t } from '../i18n/translate';

const STORAGE_KEY = 'ia_consent'; // 'accepted' | 'necessary' | null

function applyConsent(accepted: boolean) {
  try {
    window.dispatchEvent(new CustomEvent('ia-consent', { detail: { accepted, rejected: !accepted } }));
  } catch {
    /* sin listener de gtag: no pasa nada */
  }
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'accepted') {
        applyConsent(true);
      } else if (!stored) {
        setVisible(true);
      } else {
        applyConsent(false); // 'necessary': consentimiento denegado, se mantiene denegado
      }
    } catch {
      setVisible(true); // localStorage bloqueado: mostramos el aviso igualmente
    }
    // El pie de la web («Cookies») reabre el banner para cambiar la elección
    const abrir = () => setVisible(true);
    window.addEventListener('ia-consent-open', abrir);
    return () => window.removeEventListener('ia-consent-open', abrir);
  }, []);

  const choose = (choice: 'accepted' | 'necessary') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      /* almacenamiento bloqueado: el aviso se volverá a mostrar */
    }
    setVisible(false);
    applyConsent(choice === 'accepted');
  };

  if (!visible) return null;

  return (
    <div role="dialog" aria-live="polite" className="fixed bottom-0 inset-x-0 z-50 px-3 pb-3 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-zinc-700 bg-zinc-900/95 backdrop-blur p-4 shadow-xl shadow-black/50 text-sm text-zinc-200">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <p className="flex-1 leading-snug">
            {t('consent.text')}{' '}
            <a href="/legal" className="underline decoration-zinc-500 underline-offset-2 hover:text-amber-300">
              {t('consent.more')}
            </a>
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => choose('necessary')}
              className="px-4 py-2 rounded-lg border border-zinc-600 text-zinc-300 hover:bg-zinc-800 transition-colors"
            >
              {t('consent.reject')}
            </button>
            <button
              onClick={() => choose('accepted')}
              className="px-4 py-2 rounded-lg bg-amber-500 text-zinc-950 font-medium hover:bg-amber-400 transition-colors"
            >
              {t('consent.accept')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsentBanner;
