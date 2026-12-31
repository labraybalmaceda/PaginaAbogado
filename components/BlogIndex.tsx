import React, { useMemo, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import Seo from './Seo';
import { listedPosts } from '../content/blog';
import { SERVICES } from '../content/blog/services';
import type { ServiceKey } from '../content/blog/types';
import { navigateTo, BASE_URL, formatDate } from './blogUtils';
import CabeceraFoto, { Raya } from './CabeceraFoto';
import { FOTOS } from './fotosArea';

// Nombre corto de cada área para los botones de filtro.
const ETIQUETA_CORTA: Record<ServiceKey, string> = {
    arriendos: 'Arriendos',
    familia: 'Familia',
    civil: 'Civil',
    insolvencia: 'Concursal',
    corporativo: 'Corporativo',
    inmobiliario: 'Inmobiliario',
    laboral: 'Laboral',
};

/** Artículo que va arriba en /blog (slug). Si no existe, va el más reciente. Elegido el 29-12-2026: es la materia por la que más interesa que consulten las empresas. */
const DESTACADO = 'incumplimiento-de-contrato';

// Orden de los filtros: el mismo de las áreas en la portada.
const ORDEN_AREAS: ServiceKey[] = ['civil', 'corporativo', 'inmobiliario', 'insolvencia', 'laboral', 'arriendos', 'familia'];

/** Minúsculas y sin tildes, para que "particion" encuentre "partición". */
const normalizar = (texto: string): string =>
    texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Clic normal: navegación interna. Ctrl, Cmd, Shift o clic central: el navegador abre otra pestaña. */
const abrirArticulo = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateTo(`/blog/${slug}`);
};

const BlogIndex: React.FC = () => {
    const posts = listedPosts;

    const jsonLd = useMemo(
        () => [
            {
                '@context': 'https://schema.org',
                '@type': 'Blog',
                '@id': `${BASE_URL}/blog#blog`,
                name: 'Blog legal | Labra & Balmaceda Abogados',
                description:
                    'Artículos sobre contratos, cobro de deudas, sociedades, construcción, insolvencia, derecho laboral, arriendos y herencias, por abogados de Puerto Varas y Puerto Montt.',
                url: `${BASE_URL}/blog`,
                inLanguage: 'es-CL',
                isPartOf: { '@id': 'https://labraybalmaceda.cl/#website' },
                publisher: { '@id': 'https://labraybalmaceda.cl/#estudio' },
                blogPost: posts.map((p) => ({
                    '@type': 'BlogPosting',
                    '@id': `${BASE_URL}/blog/${p.slug}#blogposting`,
                    headline: p.title,
                    url: `${BASE_URL}/blog/${p.slug}`,
                    datePublished: p.date,
                    dateModified: p.updated || p.date,
                    author: { '@id': 'https://labraybalmaceda.cl/#renato-labra' },
                })),
            },
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                '@id': `${BASE_URL}/blog#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/` },
                    { '@type': 'ListItem', position: 2, name: 'Publicaciones', item: `${BASE_URL}/blog` },
                ],
            },
        ],
        [posts]
    );

    const [area, setArea] = useState<ServiceKey | 'todas'>('todas');
    const [query, setQuery] = useState('');

    // Solo se ofrecen como filtro las áreas que tienen artículos publicados.
    const areas = useMemo(
        () => ORDEN_AREAS.filter((key) => posts.some((p) => p.service === key)),
        [posts]
    );

    const visibles = useMemo(() => {
        const q = normalizar(query.trim());
        return posts.filter((p) => {
            if (area !== 'todas' && p.service !== area) return false;
            if (!q) return true;
            return normalizar(`${p.title} ${p.excerpt} ${SERVICES[p.service].label}`).includes(q);
        });
    }, [posts, area, query]);

    // Sin filtro ni búsqueda, el destacado va arriba, a todo el ancho.
    const destacado = area === 'todas' && !query.trim() ? visibles.find((p) => p.slug === DESTACADO) ?? visibles[0] : undefined;

    const limpiarFiltros = () => {
        setArea('todas');
        setQuery('');
    };

    // Filtros como texto: el elegido queda en negro y subrayado en dorado.
    const filtroClass = (activa: boolean) =>
        `py-2 text-[15px] lg:text-base cursor-pointer underline-offset-8 decoration-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brand-black focus-visible:outline-offset-4 ${
            activa
                ? 'font-semibold text-brand-black underline decoration-brand-gold'
                : 'text-gray-600 hover:text-brand-black hover:underline decoration-gray-300'
        }`;

    return (
        <div className="min-h-screen bg-hueso text-brand-black">
            <Seo
                title="Blog legal | Labra & Balmaceda Abogados"
                description="Artículos sobre contratos, cobros, sociedades, construcción, insolvencia, derecho laboral y arriendos, por abogados de Puerto Varas y Puerto Montt."
                path="/blog"
                jsonLd={jsonLd}
            />
            <Header />

            <main className="overflow-x-clip">
                <CabeceraFoto foto={FOTOS.Civil} title="Publicaciones">
                    <p className="mt-5 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                        Artículos y guías sobre las materias en que nos especializamos, elaborados conforme a la legislación actual y a la práctica comercial.
                    </p>
                </CabeceraFoto>

                <div className="abre abre-2 container mx-auto px-4 sm:px-6 max-w-6xl py-12 sm:py-16">
                    {posts.length === 0 ? (
                        <p className="text-gray-600 text-[15px] leading-relaxed">
                            Estamos preparando los primeros artículos. Vuelva pronto.
                        </p>
                    ) : (
                        <>
                            {/* Filtros por área y buscador */}
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-12 mb-8 lg:mb-10">
                            <div role="group" aria-label="Filtrar artículos por área" className="flex flex-wrap gap-x-6">
                                <button type="button" aria-pressed={area === 'todas'} onClick={() => setArea('todas')} className={filtroClass(area === 'todas')}>
                                    Todos
                                </button>
                                {areas.map((key) => (
                                    <button key={key} type="button" aria-pressed={area === key} onClick={() => setArea(key)} className={filtroClass(area === key)}>
                                        {ETIQUETA_CORTA[key]}
                                    </button>
                                ))}
                            </div>

                            <div className="relative lg:w-72 lg:shrink-0">
                                <svg aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="11" cy="11" r="7" />
                                    <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                                </svg>
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    maxLength={80}
                                    aria-label="Buscar artículos"
                                    placeholder="Buscar"
                                    className="w-full bg-white border-b border-gray-300 pl-8 pr-2 py-2.5 text-base text-brand-black placeholder:text-gray-500 focus:outline-none focus:border-brand-black transition-colors"
                                />
                            </div>

                            </div>

                            {visibles.length === 0 ? (
                                <div className="border-t border-gray-200 py-10">
                                    <p className="text-gray-600 mb-5">No hay artículos que coincidan con la búsqueda.</p>
                                    <button type="button" onClick={limpiarFiltros} className={filtroClass(true)}>
                                        Ver todos los artículos
                                    </button>
                                </div>
                            ) : (
                                <>
                                {destacado && (
                                    <article className="group relative border-t border-gray-200 pt-8 pb-10 lg:pt-10 lg:pb-14 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12">
                                        <div>
                                            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-normal font-baskerville tracking-tight leading-tight text-balance underline-offset-[6px] decoration-1 group-hover:underline">
                                                <a
                                                    href={`/blog/${destacado.slug}`}
                                                    onClick={(e) => abrirArticulo(e, destacado.slug)}
                                                    className="text-brand-black after:absolute after:inset-0 focus:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-black"
                                                >
                                                    {destacado.title}
                                                </a>
                                            </h2>
                                            <p className="mt-4 text-sm lg:text-[15px] text-gray-600">
                                                <span className="text-[#8A6707] font-semibold">{SERVICES[destacado.service].label}</span>
                                                <Raya />
                                                {destacado.updated && 'Actualizado el '}
                                                <time dateTime={destacado.updated || destacado.date}>{formatDate(destacado.updated || destacado.date)}</time>
                                            </p>
                                        </div>
                                        <p className="mt-4 lg:mt-1 text-base lg:text-lg text-gray-700 leading-relaxed">{destacado.excerpt}</p>
                                    </article>
                                )}
                                <div className="grid md:grid-cols-2 md:gap-x-12">
                                    {visibles.filter((post) => post !== destacado).map((post) => (
                                        <article key={post.slug} className="group relative border-t border-gray-200 py-6 lg:py-8">
                                            <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold font-baskerville tracking-tight leading-snug underline-offset-4 decoration-1 transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1 group-hover:underline">
                                                <a
                                                    href={`/blog/${post.slug}`}
                                                    onClick={(e) => abrirArticulo(e, post.slug)}
                                                    className="text-brand-black after:absolute after:inset-0 focus:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand-black"
                                                >
                                                    {post.title}
                                                </a>
                                            </h2>
                                            <p className="mt-2 text-sm lg:text-[15px] text-gray-600">
                                                <span className="text-[#8A6707] font-semibold">{SERVICES[post.service].label}</span>
                                                <Raya />
                                                <time dateTime={post.date}>{formatDate(post.date)}</time>
                                            </p>
                                            <p className="mt-3 text-[15px] lg:text-[17px] text-gray-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                                        </article>
                                    ))}
                                </div>
                                </>
                            )}
                        </>
                    )}
                </div>
            </main>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default BlogIndex;
