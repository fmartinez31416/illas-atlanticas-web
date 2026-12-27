import React, { useEffect } from 'react';
import { X, Clock, Calendar, ArrowLeft, ShieldCheck, MapPin } from 'lucide-react';
import { Article, isoFecha } from '../data/articles';
import { t } from '../i18n/translate';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export function ArticleModal({ article, onClose, onOpenBooking }: ArticleModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (article) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  // Lector de Markdown nativo sin dependencias externas
  const renderFormattedContent = (content: string) => {
    const blocks = content.split(/\n\n+/);
    return blocks.map((block, index) => {
      const trimmed = block.trim();

      // Imagen: ![pie de foto](/ruta.jpg)
      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
      if (imgMatch) {
        return (
          <figure key={index} className="my-6">
            <img src={imgMatch[2]} alt={imgMatch[1]} className="w-full rounded-sm" loading="lazy" />
            {imgMatch[1] && (
              <figcaption className="text-xs text-stone-500 mt-2 italic">
                {imgMatch[1]}
              </figcaption>
            )}
          </figure>
        );
      }
      
      if (trimmed.startsWith('### ')) {
        return (
          <h2 key={index} className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal pt-6 border-t border-stone-200">
            {trimmed.replace('### ', '')}
          </h2>
        );
      }
      
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').map(line => line.replace(/^[-*]\s+/, ''));
        return (
          <ul key={index} className="list-disc pl-5 space-y-2 text-stone-800 my-4">
            {items.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
            ))}
          </ul>
        );
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        const items = trimmed.split('\n').map(line => line.replace(/^\d+\.\s+/, ''));
        return (
          <ol key={index} className="list-decimal pl-5 space-y-2 text-stone-800 my-4">
            {items.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
            ))}
          </ol>
        );
      }

      // Tabla markdown: | a | b | con fila separadora |---|
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        const rows = trimmed
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.startsWith('|') && line.endsWith('|'))
          .filter((line) => !/^\|[\s:\-|]+\|$/.test(line))
          .map((line) => line.slice(1, -1).split('|').map((cell) => cell.trim()));
        if (rows.length >= 2) {
          const [head, ...body] = rows;
          return (
            <div key={index} className="my-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-[15px]">
                <thead>
                  <tr>
                    {head.map((cell, i) => (
                      <th key={i} className="border-b-2 border-stone-300 bg-stone-100 px-3 py-2 font-serif font-semibold text-stone-900">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, ri) => (
                    <tr key={ri} className="odd:bg-white even:bg-stone-50">
                      {row.map((cell, ci) => (
                        <td key={ci} className="border-b border-stone-200 px-3 py-2 text-stone-800">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      }

      return (
        <p
          key={index}
          className="leading-relaxed text-stone-800 text-justify first-letter:text-stone-950"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
        />
      );
    });
  };

  const formatInline = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-stone-900 underline underline-offset-2 decoration-stone-400 hover:decoration-stone-900">$1</a>');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.excerpt,
            datePublished: isoFecha(article.date),
            dateModified: isoFecha(article.date),
            inLanguage: 'es',
            mainEntityOfPage: `https://illasatlanticasatico.es/bitacora/${article.slug ?? ''}`,
            image: article.cover,
            author: { '@type': 'Organization', name: 'Illas Atlánticas Ático' },
            publisher: { '@type': 'Organization', name: 'Illas Atlánticas Ático' },
          }),
        }}
      />
      <div className="min-h-full flex items-start justify-center p-0 sm:p-6 lg:p-8">
        <div className="relative w-full max-w-4xl bg-[#FAF8F5] text-stone-900 shadow-2xl sm:rounded-sm border border-stone-200 my-0 sm:my-8 flex flex-col">
          
          <div className="sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 hover:text-stone-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t("Volver a la bitácora")}</span>
            </button>
            
            <button
              onClick={onClose}
              aria-label={t("Cerrar artículo")}
              className="p-1.5 rounded-full text-stone-500 hover:text-stone-950 hover:bg-stone-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {article.slug && (
            <div className="flex items-center justify-center gap-4 px-6 py-2 bg-stone-100 border-b border-stone-200 text-[11px] uppercase tracking-[0.15em] text-stone-500">
              <span>{t("Leer en")}:</span>
              <a href={`/bitacora/${article.slug}`} lang="es" className="hover:text-amber-800 text-stone-700 font-semibold">ES</a>
              <a href={`/en/bitacora/${article.slug}`} lang="en" className="hover:text-amber-800 text-stone-700">EN</a>
              <a href={`/gl/bitacora/${article.slug}`} lang="gl" className="hover:text-amber-800 text-stone-700">GL</a>
            </div>
          )}

          <article className="px-6 sm:px-12 md:px-16 py-10 sm:py-14 space-y-8 max-w-3xl mx-auto pb-16">
            {article.cover && (
              <figure className="rounded-sm overflow-hidden border border-stone-200 shadow-sm">
                <img
                  src={article.cover}
                  alt={article.title}
                  className="w-full h-auto max-h-[62vh] object-contain mx-auto"
                />
              </figure>
            )}
            <header className="space-y-4 border-b border-stone-200 pb-8">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-stone-500">
                <span className="font-semibold text-amber-800">{article.category}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-stone-900 leading-tight">
                {article.title}
              </h1>

              <p className="text-stone-600 text-base sm:text-lg font-serif italic leading-relaxed pt-2">
                "{article.excerpt}"
              </p>
            </header>

            <div className="prose prose-stone max-w-none text-stone-800 font-light space-y-6 text-sm sm:text-base">
              {renderFormattedContent(article.content)}
            </div>

            {article.related && (
              <div className="mt-10 border-t border-stone-200 pt-8">
                <div className="prose prose-stone max-w-none text-stone-800 font-light space-y-6 text-sm sm:text-base">
                  {renderFormattedContent(article.related)}
                </div>
              </div>
            )}

            <div className="mt-14 p-8 bg-stone-900 text-white rounded-sm space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-amber-200 text-xs uppercase tracking-[0.2em] font-semibold">
                <MapPin className="w-4 h-4 text-amber-300" />
                <span>{t("Experiencia Directa desde el Ático")}</span>
              </div>
              
              <h3 className="font-serif text-xl sm:text-2xl font-light text-white leading-snug">
                {t("Vive el Atlántico en primera línea desde nuestra terraza privada")}
              </h3>

              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                {article.footer ?? t("Desde el salón y la terraza privada de")}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-800">
                <div className="flex items-center gap-2 text-xs text-stone-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{t("Reserva directa con anfitrión · Licencia VUT-CO-007656")}</span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-stone-200 text-stone-950 text-xs font-semibold uppercase tracking-[0.15em] transition-all shadow-md"
                >
                  {t("Consultar Disponibilidad")}
                </button>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  );
}
