import { useState, useEffect, useId } from 'react';
import { Calendar, Users, ArrowRight, MessageCircle, Ticket, AlertTriangle } from 'lucide-react';
import { t } from '../i18n/translate';
import { useI18n } from '../i18n/LangContext';
import { NIA_API_URL } from '../niaConfig';

interface BookingWidgetProps {
  initialCheckIn?: string;
  initialCheckOut?: string;
}

type DiaCal = { libre: boolean; precio: number | null; min: number };
type CalendarioMap = Record<string, DiaCal>;

function isoLocal(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function sumarDias(iso: string, n: number): string {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return isoLocal(d);
}

/** ¿El rango [checkIn, checkOut) está libre y cumple estancia mínima? */
function rangoLibre(cal: CalendarioMap, checkIn: string, checkOut: string, nights: number): boolean {
  if (!cal || !checkIn || !checkOut) return false;
  let f = checkIn;
  for (let i = 0; i < nights; i++) {
    const d = cal[f];
    if (!d || !d.libre) return false;
    f = sumarDias(f, 1);
  }
  const primera = cal[checkIn];
  if (primera && primera.min > 0 && nights < primera.min) return false;
  return true;
}

/** Alternativa más cercana a `checkIn` con las mismas noches: {c, d, n, total, p} o null. */
function alternativa(cal: CalendarioMap, checkIn: string, nights: number): { c: string; d: string; n: number; total: number; p: number } | null {
  if (!cal) return null;
  const hoy = new Date();
  const inicio = isoLocal(hoy);
  const limite = sumarDias(inicio, 200);
  const origen = new Date(checkIn + 'T12:00:00').getTime();
  let mejor: { c: string; d: string; n: number; total: number; p: number } | null = null;
  let mejorDist = Infinity;
  let f = inicio;
  let guard = 0;
  while (f <= limite && guard < 400) {
    guard++;
    // ventana de `nights` noches desde f
    let ok = true;
    let total = 0;
    let g = f;
    for (let i = 0; i < nights; i++) {
      const d = cal[g];
      if (!d || !d.libre) { ok = false; break; }
      total += d.precio || 0;
      g = sumarDias(g, 1);
    }
    if (ok && cal[f] && (cal[f].min === 0 || nights >= cal[f].min)) {
      const dist = Math.abs(new Date(f + 'T12:00:00').getTime() - origen);
      if (dist < mejorDist) {
        mejorDist = dist;
        mejor = { c: f, d: g, n: nights, total: Math.round(total), p: Math.round(total / nights) };
      }
    }
    f = sumarDias(f, 1);
  }
  return mejor;
}

export function BookingWidget({ initialCheckIn, initialCheckOut }: BookingWidgetProps) {
  const { lang } = useI18n();
  const checkInId = useId();
  const checkOutId = useId();
  const adultsId = useId();
  const childrenId = useId();

  const PROP_ID = '349411';

  const today = new Date();
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 14);
  const nextWeekPlus = new Date(nextWeek);
  nextWeekPlus.setDate(nextWeek.getDate() + 3);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState<string>(initialCheckIn || formatDate(nextWeek));
  const [checkOut, setCheckOut] = useState<string>(initialCheckOut || formatDate(nextWeekPlus));
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [motorAbierto, setMotorAbierto] = useState(false);
  const [codigo, setCodigo] = useState('');
  const [codigoCopiado, setCodigoCopiado] = useState(false);
  const [avail, setAvail] = useState<{ checkIn: string; checkOut: string; price: number; total?: number; noches?: number } | null>(null);
  const [availLoading, setAvailLoading] = useState(true);
  const [calendario, setCalendario] = useState<CalendarioMap>({});
  // El usuario ha tocado las fechas manualmente (hasta entonces rige «primera ventana libre»)
  const [userTouched, setUserTouched] = useState(false);
  const [avisoOculto, setAvisoOculto] = useState(false);
  const [alternativaActiva, setAlternativaActiva] = useState<{ c: string; d: string; n: number; total: number; p: number } | null>(null);

  // Calendario de disponibilidad real (Beds24 vía Nía API): calendario + aviso honesto
  useEffect(() => {
    let vivo = true;
    const buscar = async () => {
      try {
        const r = await fetch(`${NIA_API_URL}api/calendario`, { signal: AbortSignal.timeout(12000) });
        if (!r.ok) return;
        const d = await r.json();
        if (vivo && d && d.fechas) setCalendario(d.fechas);
      } catch { /* silencioso: sin calendario no hay aviso ni cuadrícula */ }
    };
    buscar();
    return () => { vivo = false; };
  }, []);

  // Primera ventana libre con precio: el buscador nunca abre en fechas «No disponible».
  useEffect(() => {
    let vivo = true;
    const buscar = async () => {
      try {
        const r = await fetch(`${NIA_API_URL}api/proxima-libre?n=${nights}`, { signal: AbortSignal.timeout(9000) });
        if (!r.ok) return;
        const d = await r.json();
        if (!vivo) return;
        if (d && d.checkIn && d.checkOut) {
          setCheckIn(d.checkIn);
          setCheckOut(d.checkOut);
          setAvail({ checkIn: d.checkIn, checkOut: d.checkOut, price: Number(d.price) || 0, total: Number(d.total) || 0, noches: Number(d.noches) || 0 });
        }
      } catch { /* silencioso: si no hay respuesta, quedan las fechas por defecto */ }
      finally { if (vivo) setAvailLoading(false); }
    };
    buscar();
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000)
  );

  const libre = rangoLibre(calendario, checkIn, checkOut, nights);
  const alt = userTouched && !libre ? alternativa(calendario, checkIn, nights) : null;
  const mostrarAviso = userTouched && !libre && !avisoOculto;

  // Total real del rango elegido (para el aviso ✓ cuando el usuario toca fechas)
  const totalRango = (() => {
    if (!userTouched || !libre) return null;
    let f = checkIn;
    let total = 0;
    for (let i = 0; i < nights; i++) {
      total += calendario[f]?.precio || 0;
      f = sumarDias(f, 1);
    }
    return total > 0 ? total : null;
  })();

  const formatearFecha = (iso: string) => {
    const d = new Date(iso + 'T12:00:00');
    if (isNaN(d.getTime())) return iso;
    const loc = lang === 'en' ? 'en-GB' : lang === 'gl' ? 'gl-ES' : 'es-ES';
    return d.toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const beds24Url = (() => {
    const params = new URLSearchParams({
      propid: PROP_ID,
      // Beds24 no tiene gallego: en GL se muestra el motor en español (peor sería en inglés)
      lang: lang === 'en' ? 'en' : 'es',
      numadult: String(adults),
      numchild: String(children),
      ...(checkIn ? { firstnight: checkIn } : {}),
      ...(checkIn && checkOut ? { numnight: String(nights) } : {}),
    });
    return `https://beds24.com/booking2.php?${params.toString()}`;
  })();

  const copiarCodigo = () => {
    if (!codigo.trim()) return;
    try {
      navigator.clipboard.writeText(codigo.trim());
      setCodigoCopiado(true);
      setTimeout(() => setCodigoCopiado(false), 4000);
    } catch { /* clipboard no disponible: el texto del campo queda para copiar a mano */ }
  };

  const handleWhatsAppBooking = () => {
    const text = encodeURIComponent(
      t("Hola, me gustaría consultar disponibilidad directa para Illas Atlánticas Ático. Fechas: del {checkIn} al {checkOut} ({nights} noches). Ocupantes: {adults} adultos, {children} niños. ¿Tienen disponibilidad confirmada para estas fechas?", { checkIn, checkOut, nights, adults, children })
    );
    window.open(`https://wa.me/34606025318?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  // Dos toques en el calendario: primero entrada, segundo salida
  const clicDia = (iso: string) => {
    setUserTouched(true);
    setAvisoOculto(false);
    if (!userTouched || checkOut || iso <= checkIn) {
      setCheckIn(iso);
      setCheckOut('');
    } else {
      setCheckOut(iso);
    }
  };

  const locCal = lang === 'en' ? 'en-GB' : lang === 'gl' ? 'gl-ES' : 'es-ES';

  // Noches libres como texto junto al calendario (AgentGrader #2): fechas REALES
  // desde el JSON estático de SOLO LECTURA (/api/availability.json, refresco diario).
  const [proximasLibres, setProximasLibres] = useState<{ texto: string; min: number } | null>(null);
  useEffect(() => {
    let vivo = true;
    fetch(`${import.meta.env.BASE_URL}api/availability.json`)
      .then((r) => r.json())
      .then((d) => {
        if (!vivo || !d?.dias_libres?.length) return;
        const dias: string[] = d.dias_libres.map((x: { fecha: string }) => String(x.fecha));
        const f = (s: string) => new Date(`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T12:00:00`);
        const fmt = (s: string) => f(s).toLocaleDateString(locCal, { day: 'numeric', month: 'short' });
        const grupos: string[] = [];
        let ini = dias[0];
        let prev = dias[0];
        for (let i = 1; i < dias.length; i++) {
          const hoy = dias[i];
          if ((f(hoy).getTime() - f(prev).getTime()) === 86400000) { prev = hoy; continue; }
          grupos.push(fmt(ini) === fmt(prev) ? fmt(ini) : `${fmt(ini)}–${fmt(prev)}`);
          ini = prev = hoy;
        }
        grupos.push(fmt(ini) === fmt(prev) ? fmt(ini) : `${fmt(ini)}–${fmt(prev)}`);
        setProximasLibres({ texto: grupos.slice(0, 3).join(' · '), min: Number(d.estancia_minima_noches) || 2 });
      })
      .catch(() => { /* sin dato, sin línea */ });
    return () => { vivo = false; };
  }, []);
  // Calendario: UN mes visible con navegación (antes 3 meses siempre desplegados)
  const [mesOffset, setMesOffset] = useState(0); // 0 = mes actual … 2 = dentro de dos meses
  const mesActual = (() => {
    const hoy = new Date();
    const primero = new Date(hoy.getFullYear(), hoy.getMonth() + mesOffset, 1);
    const etiqueta = primero.toLocaleDateString(locCal, { month: 'long', year: 'numeric' });
    const offsetInicio = (primero.getDay() + 6) % 7; // lunes primero
    const dias = new Date(primero.getFullYear(), primero.getMonth() + 1, 0).getDate();
    const celdas: (string | null)[] = [];
    for (let i = 0; i < offsetInicio; i++) celdas.push(null);
    for (let d = 1; d <= dias; d++) {
      const fecha = new Date(primero.getFullYear(), primero.getMonth(), d);
      celdas.push(isoLocal(fecha));
    }
    return { etiqueta, celdas };
  })();
  const diasSemana = [1, 2, 3, 4, 5, 6, 0].map((wd) => {
    const d = new Date(2026, 0, 4 + wd); // 4-ene-2026 = lunes
    return d.toLocaleDateString(locCal, { weekday: 'narrow' });
  });

  return (
    <section id="reservas" className="py-10 bg-[#FAF8F5] border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white border border-stone-200 shadow-sm p-4 sm:p-5">

          {/* Aviso honesto: las fechas pedidas no están libres (arreglo n.º 1 auditoría 8-dic) */}
          {mostrarAviso && (
            <div id="aviso-fechas" className="mb-4 border border-red-200 bg-red-50/70 px-4 py-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                <div className="text-[13px] leading-relaxed text-stone-800">
                  <p className="font-semibold">{t("reservas.noLibre.titulo")}</p>
                  {alt ? (
                    <p className="mt-1">
                      {t("reservas.noLibre.cuerpo", {
                        a: formatearFecha(checkIn),
                        b: formatearFecha(sumarDias(checkOut, -1)),
                        c: formatearFecha(alt.c),
                        d: formatearFecha(sumarDias(alt.d, -1)),
                        n: alt.n,
                        total: alt.total,
                        p: alt.p,
                      })}
                    </p>
                  ) : (
                    <p className="mt-1">
                      {t("reservas.noLibre.sinAlt", { a: formatearFecha(checkIn), b: formatearFecha(sumarDias(checkOut, -1)) })}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {alt && (
                      <button
                        onClick={() => { setCheckIn(alt.c); setCheckOut(alt.d); setAlternativaActiva(alt); setAvisoOculto(true); setMotorAbierto(true); }}
                        className="px-3 py-1.5 bg-[#1A3A5C] hover:bg-[#132B44] text-white text-[11px] uppercase tracking-wider font-medium"
                      >
                        {t("reservas.noLibre.ver")}
                      </button>
                    )}
                    <button
                      onClick={() => setAvisoOculto(true)}
                      className="px-3 py-1.5 border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-[11px] uppercase tracking-wider font-medium"
                    >
                      {t("reservas.noLibre.elegir")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-end gap-4">

            {/* Campos: fechas + ocupantes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1">

              <div className="space-y-1">
                <label htmlFor={checkInId} className="text-[10px] uppercase tracking-wider text-stone-500 font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-stone-600" />
                  <span>{t("Entrada")}</span>
                </label>
                <input
                  id={checkInId}
                  type="date"
                  value={checkIn}
                  min={formatDate(today)}
                  onChange={(e) => { setUserTouched(true); setAvisoOculto(false); setCheckIn(e.target.value); }}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-stone-500"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor={checkOutId} className="text-[10px] uppercase tracking-wider text-stone-500 font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-stone-600" />
                  <span>{t("Salida")}</span>
                </label>
                <input
                  id={checkOutId}
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => { setUserTouched(true); setAvisoOculto(false); setCheckOut(e.target.value); }}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-stone-500"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor={adultsId} className="text-[10px] uppercase tracking-wider text-stone-500 font-medium flex items-center gap-1">
                  <Users className="w-3 h-3 text-stone-600" />
                  <span>{t("Adultos")}</span>
                </label>
                <select
                  id={adultsId}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-stone-500"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? t("adulto") : t("adultos")}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor={childrenId} className="text-[10px] uppercase tracking-wider text-stone-500 font-medium flex items-center gap-1">
                  <Users className="w-3 h-3 text-stone-600" />
                  <span>{t("Niños")}</span>
                </label>
                <select
                  id={childrenId}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-stone-500"
                >
                  <option value={0}>{t("Sin niños")}</option>
                  <option value={1}>{t("1 niño")}</option>
                  <option value={2}>{t("2 niños")}</option>
                </select>
              </div>
            </div>

            {/* Botón principal único */}
            <div className="w-full lg:w-auto">
              <button
                id="booking-beds24-confirm-btn"
                onClick={() => {
                  if (mostrarAviso) { setAvisoOculto(false); return; }
                  setMotorAbierto(!motorAbierto);
                }}
                className="w-full px-6 py-3 bg-[#1A3A5C] hover:bg-[#132B44] text-white text-[11px] uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>{motorAbierto ? t('Cerrar reserva') : t('Ver precio y reservar')}</span>
                <ArrowRight className={`w-3.5 h-3.5 text-amber-300 transition-transform ${motorAbierto ? 'rotate-90' : ''}`} />
              </button>
            </div>

          </div>

          {/* Calendario de disponibilidad real (Beds24) — UN mes con navegación */}
          <div className="mt-5 border-t border-stone-200 pt-4">
            <p className="text-[10px] uppercase tracking-wider text-stone-500 font-medium mb-1">{t("reservas.calendario.titulo")}</p>
            <p className="text-[11px] text-stone-500 mb-3">{t("reservas.calendario.ayuda")}</p>
            <div className="flex items-center justify-between gap-2 mb-2">
              <button
                type="button"
                onClick={() => setMesOffset((o) => Math.max(0, o - 1))}
                disabled={mesOffset === 0}
                aria-label={t("Mes anterior")}
                className="w-8 h-8 flex items-center justify-center border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-lg leading-none disabled:opacity-40 disabled:cursor-default"
              >
                ‹
              </button>
              <p className="text-[13px] font-medium text-stone-800">{mesActual.etiqueta}</p>
              <button
                type="button"
                onClick={() => setMesOffset((o) => Math.min(2, o + 1))}
                disabled={mesOffset === 2}
                aria-label={t("Mes siguiente")}
                className="w-8 h-8 flex items-center justify-center border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-lg leading-none disabled:opacity-40 disabled:cursor-default"
              >
                ›
              </button>
            </div>
            <div className="grid grid-cols-7 gap-0.5 mb-0.5">
              {diasSemana.map((dw, di) => (
                <span key={di} className="text-center text-[9px] text-stone-400 uppercase">{dw}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5">
              {mesActual.celdas.map((iso, ci) => {
                if (iso === null) return <span key={ci} />;
                const hoyIso = isoLocal(new Date());
                const diaData = calendario[iso];
                const esPasado = iso < hoyIso;
                const libreDia = !esPasado && !!diaData?.libre;
                const selIn = iso === checkIn;
                const selOut = iso === checkOut;
                const enRango = !!checkIn && !!checkOut && iso > checkIn && iso < checkOut;
                return (
                  <button
                    key={ci}
                    type="button"
                    disabled={!libreDia}
                    onClick={() => clicDia(iso)}
                    title={libreDia && diaData?.precio ? `${diaData.precio} €` : undefined}
                    className={[
                      'h-7 text-[10px] flex items-center justify-center transition-colors',
                      libreDia ? 'bg-white border border-stone-200 text-stone-700 hover:border-[#1A3A5C] hover:text-[#1A3A5C] cursor-pointer' : '',
                      !libreDia && !esPasado ? 'bg-red-100/60 text-red-300 line-through' : '',
                      esPasado ? 'bg-transparent text-stone-300' : '',
                      selIn ? '!bg-[#1A3A5C] !text-white !border-[#1A3A5C]' : '',
                      selOut ? '!bg-[#D4A017] !text-white !border-[#D4A017]' : '',
                      enRango ? 'bg-blue-50' : '',
                    ].join(' ')}
                  >
                    {parseInt(iso.slice(8), 10)}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex items-center gap-4 text-[10px] text-stone-500">
              <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> {t("reservas.calendario.libre")}</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-300" /> {t("reservas.calendario.ocupado")}</span>
            </div>
          </div>

          {/* Código de socio (Club de Huéspedes) — línea propia, no compite con las fechas */}
          <div className="mt-3">
            <p className="text-[12px] text-stone-700 mb-2">
              {t("¿Eres socio del Club de Huéspedes?")} <span className="font-medium text-[#1A3A5C]">{t("Obtén tu 5% de descuento.")}</span>
              {" "}
              <a href="/club" className="text-[#1A3A5C] underline underline-offset-2 hover:text-[#D4A017]">{t("Regístrate gratis →")}</a>
              {" · "}
              <span className="text-stone-500">{t("o introduce tu código si ya lo tienes.")}</span>
            </p>
            <label htmlFor="codigo-club" className="text-[10px] uppercase tracking-wider text-stone-500 font-medium flex items-center gap-1 mb-1">
              <Ticket className="w-3 h-3 text-stone-600" />
              <span>{t("Código de socio (opcional)")}</span>
            </label>
            <div className="flex gap-2 max-w-md">
              <input
                id="codigo-club"
                type="text"
                value={codigo}
                onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                placeholder=""
                maxLength={20}
                className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-stone-500 uppercase"
              />
              <button
                type="button"
                onClick={copiarCodigo}
                disabled={!codigo.trim()}
                className="px-3 py-2 border border-stone-300 hover:border-stone-400 bg-white hover:bg-stone-50 text-stone-700 text-[10px] uppercase tracking-wider font-medium transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {codigoCopiado ? t("¡Copiado!") : t("Copiar")}
              </button>
            </div>
            {codigo && (
              <p className="text-[11px] text-stone-500 leading-snug mt-1">
                {t("Tu código de socio se descuenta en el siguiente paso: pégalo en el campo Voucher del motor de reservas.")}
              </p>
            )}
          </div>

          {/* Pago y cancelación: dentro del formulario, visible sin abrir el motor */}
          <div className="mt-4 px-4 py-3 bg-amber-50/80 border border-amber-200/70 rounded-md text-[12px] leading-relaxed text-stone-700">
            <p className="font-medium text-stone-800">{t("Al reservar:")}</p>
            <p>{t("booking.pago.resumen")}</p>
            <a
              href="/condiciones"
              className="inline-block mt-1 text-[#1A3A5C] underline underline-offset-2 hover:text-[#D4A017]"
            >
              {t("Condiciones de reserva completas")} →
            </a>
          </div>

          {/* Botón secundario: llamada directa */}
          <div className="mt-3">
            <button
              id="booking-llamada-btn"
              onClick={handleWhatsAppBooking}
              className="w-full px-6 py-3 border border-stone-300 hover:border-[#1A3A5C] bg-white hover:bg-stone-50 text-stone-700 hover:text-[#1A3A5C] text-[11px] uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('¿Prefieres que te llamemos? Te confirmamos disponibilidad en 2h')}</span>
            </button>
          </div>

          {/* Motor de reservas embebido (Beds24, sin salir de la web) */}
          {motorAbierto && (
            <div className="mt-4 border border-stone-200 bg-white">
              <div className="flex items-center justify-between px-4 py-2.5 bg-stone-50 border-b border-stone-200">
                <p className="text-[11px] text-stone-600 font-medium uppercase tracking-[0.14em]">
                  {t("Reserva segura · precio y disponibilidad reales")}
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={beds24Url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#1A3A5C] underline underline-offset-2 hover:text-[#D4A017]"
                  >
                    {t("Abrir en ventana nueva ↗")}
                  </a>
                  <button
                    onClick={() => setMotorAbierto(false)}
                    aria-label={t("Cerrar motor de reservas")}
                    className="text-[11px] text-stone-500 hover:text-stone-800"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <iframe
                src={beds24Url}
                title={t("Motor de reservas — Illas Atlánticas Ático")}
                className="w-full h-[720px]"
                loading="lazy"
              />
            </div>
          )}

          {/* Primera ventana libre con precio (si la API responde); con fechas propias, el total real del rango */}
          {(availLoading || avail || (userTouched && totalRango)) && (
            <p className="mt-3 min-h-[2rem] text-[11px] text-stone-500 text-center">
              {userTouched
                ? (totalRango
                  ? t("disponibilidad.hint", { a: formatearFecha(checkIn), b: formatearFecha(checkOut), n: nights, total: totalRango, p: Math.round(totalRango / nights) })
                  : '')
                : availLoading
                  ? t("disponibilidad.buscando")
                  : avail
                    ? t("disponibilidad.hint", { a: formatearFecha(avail.checkIn), b: formatearFecha(avail.checkOut), n: avail.noches || nights, total: avail.total || Math.round((avail.price || 0) * nights), p: avail.price })
                    : ''}
            </p>
          )}

          {/* Noches libres como texto (AgentGrader #2) */}
          {proximasLibres && (
            <p className="mt-3 text-[11px] text-stone-600 text-center">
              {t("Próximas noches libres:")}{' '}
              <span className="font-semibold text-[#1A3A5C]">{proximasLibres.texto}</span>{' '}
              · {t("noches.minimo", { n: proximasLibres.min })}
            </p>
          )}

          {/* Precio: nota final */}
          <p className="mt-2 text-[11px] text-stone-400 text-center">
            {t("booking.precio.nota")}
          </p>
        </div>

      </div>
    </section>
  );
}
