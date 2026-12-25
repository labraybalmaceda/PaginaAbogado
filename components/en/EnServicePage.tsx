import React, { useMemo } from 'react';
import ServiceShell from '../ServiceShell';
import Seo from '../Seo';
import FaqAccordion from '../FaqAccordion';
import { navigateTo } from '../blogUtils';
import type { EnServiceKey } from '../i18n';
import { EN_SERVICES } from '../../content/en/services';

// Área que viene marcada en el formulario del final (mismos valores que en español).
const AREA: Record<EnServiceKey, string> = {
    corporate: 'Corporativo',
    litigation: 'Civil',
    insolvency: 'Insolvencia',
    realestate: 'Inmobiliario',
    labor: 'Laboral',
};

// Página de servicio en inglés (/en/...). El contenido está en content/en/services.ts.
// Mismo marco que las páginas en español (ServiceShell). Sin artículos relacionados:
// el blog está solo en español.

const BASE = 'https://labraybalmaceda.cl';
const linkClass = 'text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition';

/** Enlaces dentro del texto: [texto](url). Internos con navegación de la SPA; externos en otra pestaña. */
const renderLinks = (text: string): React.ReactNode => {
    const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
    const parts: React.ReactNode[] = [];
    let last = 0;
    let k = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        if (m.index > last) parts.push(text.slice(last, m.index));
        const href = m[2];
        parts.push(
            href.startsWith('/') ? (
                <a key={k++} href={href} hrefLang={href.startsWith('/en') ? undefined : 'es'} onClick={(e) => { e.preventDefault(); navigateTo(href); }} className={linkClass}>{m[1]}</a>
            ) : (
                <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{m[1]}</a>
            )
        );
        last = m.index + m[0].length;
    }
    if (last === 0) return text;
    if (last < text.length) parts.push(text.slice(last));
    return parts;
};

/** Quita la marca de enlace para el JSON-LD (texto plano). */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');

const EnServicePage: React.FC<{ serviceKey: EnServiceKey }> = ({ serviceKey }) => {
    const d = EN_SERVICES[serviceKey];
    const url = `${BASE}${d.path}`;

    const jsonLd = useMemo(() => {
        const graph: object[] = [
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: d.seoTitle,
                inLanguage: 'en',
                isPartOf: { '@id': `${BASE}/#website` },
                about: { '@id': `${url}#service` },
                breadcrumb: { '@id': `${url}#breadcrumb` },
                mainEntity: { '@id': `${url}#service` },
            },
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: d.serviceName,
                serviceType: d.serviceName,
                description: d.serviceDescription,
                url,
                inLanguage: 'en',
                provider: { '@id': `${BASE}/#estudio` },
                areaServed: d.areaServed,
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${url}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/en` },
                    { '@type': 'ListItem', position: 2, name: d.breadcrumbName, item: url },
                ],
            },
        ];
        if (d.faqs) {
            graph.push({
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                inLanguage: 'en',
                mainEntity: d.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: plain(f.answer) },
                })),
            });
        }
        return { '@context': 'https://schema.org', '@graph': graph };
    }, [d, url]);


    // Mismas clases que las páginas de servicio en español.
    const intro = 'space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700';
    const bloque = 'materias text-[15px] sm:text-base leading-[1.8] text-gray-700';

    return (
        <>
            <Seo title={d.seoTitle} description={d.seoDescription} path={d.path} jsonLd={jsonLd} />
            <ServiceShell area={AREA[serviceKey]} title={<>{d.h1Before}{d.h1Gold}{d.h1After}</>} intro={
                <div className={intro}>
                    {d.intro.map((p, i) => <p key={i}>{renderLinks(p)}</p>)}
                </div>
            }>
                <h2 className="titulo-seccion">{d.sectionsTitle}</h2>
                <div className={bloque}>
                    {d.sections.map((s) => (
                        <p key={s.heading}><strong>{s.heading}</strong> {renderLinks(s.body)}</p>
                    ))}
                </div>

                {d.extra && d.extraTitle && (
                    <>
                        <h2 className="titulo-seccion">{d.extraTitle}</h2>
                        <div className={bloque}>
                            {d.extra.map((s) => (
                                <p key={s.heading}><strong>{s.heading}</strong> {renderLinks(s.body)}</p>
                            ))}
                        </div>
                    </>
                )}

                {d.faqs && (
                    <>
                        <h2 className="titulo-seccion">Frequently asked questions</h2>
                        <div className="max-w-[50rem]"><FaqAccordion items={d.faqs.map((faq) => ({ question: faq.question, answer: renderLinks(faq.answer) }))} /></div>
                    </>
                )}

                <p className="text-xs text-gray-500 italic mt-12 text-center sm:text-left">
                    Our publications are available in Spanish only.{' '}
                    <a href={d.esPath} hrefLang="es" lang="es" onClick={(e) => { e.preventDefault(); navigateTo(d.esPath); }} className="underline hover:text-[#8A6707] transition">Ver esta página en español</a>
                </p>
            </ServiceShell>
        </>
    );
};

export default EnServicePage;
