import React, { useEffect, useRef, useState } from 'react';
import { trackServiceClick } from '../services/tracking';
import { navigateTo } from './blogUtils';
import { FOTOS, srcSet, type Foto } from './fotosArea';
import type { Lang } from './i18n';

// Áreas de Práctica de la portada (español e inglés). El botón de cada área lleva a su página.
// `trackingId` = nombre de seguimiento de siempre; no cambiar.

interface Area {
    title: string;
    path: string;
    promise: string;
    services: string[];
    ctaText: string;
    trackingId: string;
    foto: Foto;
}

const AREAS: Record<Lang, Area[]> = {
    es: [
        {
            title: 'Litigios Civiles y Comerciales',
            path: '/abogado-civil-puerto-montt',
            promise: 'Contratos, cobros y conflictos patrimoniales, desde la negociación hasta la ejecución de la sentencia.',
            services: [
                'Incumplimiento de Contrato e Indemnización de Perjuicios',
                'Juicios Ejecutivos y Embargos',
                'Arbitrajes',
                'Acciones Constitucionales'
            ],
            ctaText: 'Ver Litigios',
            trackingId: 'Derecho Civil',
            foto: FOTOS.Civil
        },
        {
            title: 'Corporativo',
            path: '/abogado-corporativo-puerto-montt',
            promise: 'Definir quién administra la sociedad, cómo ingresa un inversionista y cómo se retira un socio, y resolver los conflictos que surjan entre los socios.',
            services: [
                'Constitución y Modificación de Sociedades',
                'Pactos de Accionistas y Estatutos',
                'Contratos Comerciales',
                'Compraventa de Empresas y Due Diligence'
            ],
            ctaText: 'Ver Derecho Corporativo',
            trackingId: 'Derecho Corporativo',
            foto: FOTOS.Corporativo
        },
        {
            title: 'Inmobiliario y Construcción',
            path: '/abogado-inmobiliario-puerto-montt',
            promise: 'Compraventas, arriendos comerciales y obras: revisar antes de firmar y defender cuando hay conflicto.',
            services: [
                'Compraventa, Promesa y Estudio de Títulos',
                'Arriendos Comerciales',
                'Contratos de Construcción',
                'Litigios por Incumplimiento y Defectos de Construcción'
            ],
            ctaText: 'Ver Inmobiliario y Construcción',
            trackingId: 'Inmobiliario',
            foto: FOTOS.Inmobiliario
        },
        {
            title: 'Derecho Concursal',
            path: '/abogado-insolvencia-puerto-montt',
            promise: 'Alternativas legales para la empresa que no puede cumplir sus obligaciones y para la que debe cobrar a un deudor insolvente.',
            services: [
                'Liquidación de la Empresa Deudora',
                'Reorganización Judicial',
                'Defensa en Juicios Ejecutivos y Remates',
                'Representación de Acreedores y Verificación de Créditos'
            ],
            ctaText: 'Ver Derecho Concursal',
            trackingId: 'Derecho Concursal',
            foto: FOTOS.Insolvencia
        },
        {
            title: 'Derecho Laboral',
            path: '/abogado-laboral-puerto-montt',
            promise: 'Asesoría a la empresa en la relación laboral con sus trabajadores y defensa ante los tribunales y la Inspección del Trabajo.',
            services: [
                'Contratos de Trabajo y Reglamento Interno',
                'Jornada de Trabajo y Ley Karin',
                'Término de la Relación Laboral y Finiquitos',
                'Fiscalizaciones y Juicios Laborales'
            ],
            ctaText: 'Ver Derecho Laboral',
            trackingId: 'Laboral',
            foto: FOTOS.Laboral
        },
        {
            title: 'Arriendos',
            path: '/abogado-arriendo-puerto-montt',
            promise: 'Asesoría a propietarios en el arriendo de sus inmuebles, desde la redacción del contrato hasta el cobro de las rentas y la restitución.',
            services: [
                'Redacción y Revisión de Contratos',
                'Terminación de Contrato y Lanzamiento',
                'Cobro de Rentas Impagas y Perjuicios',
                'Demandas de Precario'
            ],
            ctaText: 'Ver Arriendos',
            trackingId: 'Juicios Arriendo',
            foto: FOTOS.Arriendo
        },
        {
            title: 'Administrativo y Regulatorio',
            path: '/abogado-administrativo-puerto-montt',
            promise: 'Defensa de la empresa ante los organismos que la fiscalizan y en la impugnación de sus decisiones.',
            services: [
                'Denuncias por la Ley de Pesca y Acuicultura',
                'Denuncias de la Dirección General de Aguas',
                'Procedimientos Contenciosos Administrativos',
                'Agentes de Mercados Regulados'
            ],
            ctaText: 'Ver Administrativo y Regulatorio',
            trackingId: 'Administrativo',
            foto: FOTOS.Administrativo
        },
    ],
    en: [
        {
            title: 'Civil and Commercial Litigation',
            path: '/en/litigation',
            promise: 'Contracts, collections and property disputes, from negotiation to enforcement of the judgment.',
            services: [
                'Breach of Contract and Damages',
                'Enforcement Proceedings and Attachments',
                'Arbitration',
                'Constitutional Actions'
            ],
            ctaText: 'Litigation',
            trackingId: 'Derecho Civil EN',
            foto: FOTOS.Civil
        },
        {
            title: 'Corporate Law',
            path: '/en/corporate-law',
            promise: 'Setting up, structuring and protecting the company before any conflict arises.',
            services: [
                'Incorporation and Amendment of Companies',
                'Shareholder Agreements and Bylaws',
                'Commercial Contracts',
                'Purchase and Sale of Companies and Due Diligence'
            ],
            ctaText: 'Corporate Law',
            trackingId: 'Derecho Corporativo EN',
            foto: FOTOS.Corporativo
        },
        {
            title: 'Real Estate and Construction',
            path: '/en/real-estate-and-construction',
            promise: 'Sales, commercial leases and building works: review before signing and defense when there is a dispute.',
            services: [
                'Sales, Promissory Agreements and Title Review',
                'Commercial Leases',
                'Building Contracts',
                'Litigation for Breach and Construction Defects'
            ],
            ctaText: 'Real Estate and Construction',
            trackingId: 'Inmobiliario EN',
            foto: FOTOS.Inmobiliario
        },
        {
            title: 'Insolvency Law',
            path: '/en/insolvency',
            promise: 'Reorganization, liquidation and representation of creditors.',
            services: [
                'Liquidation of the Debtor Company',
                'Judicial Reorganization',
                'Defense in Enforcement Proceedings and Auctions',
                'Representation of Creditors and Filing of Claims'
            ],
            ctaText: 'Insolvency Law',
            trackingId: 'Derecho Concursal EN',
            foto: FOTOS.Insolvencia
        },
        {
            title: 'Labor Law',
            path: '/en/labor-law',
            promise: 'Employment contracts, working hours and harassment prevention, and defense of the employer before the Labor Inspectorate and the courts.',
            services: [
                'Employment Contracts and Internal Regulations',
                'Working Hours and Ley Karin',
                'Termination of Employment and Settlements',
                'Inspections and Labor Lawsuits'
            ],
            ctaText: 'Labor Law',
            trackingId: 'Laboral EN',
            foto: FOTOS.Laboral
        },
    ],
};

const TITULOS: Record<Lang, string> = { es: 'Áreas de Práctica', en: 'Practice Areas' };

const VER_MAS: Record<Lang, string> = { es: 'Ver más', en: 'See more' };

const ESCRITORIO = '(min-width: 64rem)';
// Tiempo que el mouse debe quedarse en una franja para abrirla: así no se abren todas al pasar de largo.
const ESPERA_MOUSE_MS = 140;
const MOVIMIENTO = 'duration-[600ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] motion-reduce:transition-none';

// Acordeón de fotos. Cada área es una franja horizontal con su foto; la abierta crece y muestra su texto.
// Desde 1024 px siempre hay una abierta y el alto total es fijo, para que la página no se mueva: se abre
// con el mouse, con un clic o con el teclado. Bajo 1024 px se abren y se cierran al tocarlas, cada una por
// separado, y el texto va bajo la foto. Todas quedan en el HTML, también las cerradas, para los buscadores.
const PracticeAreas: React.FC<{ lang?: Lang }> = ({ lang = 'es' }) => {
    const areas = AREAS[lang];
    const [escritorio, setEscritorio] = useState(() => window.matchMedia(ESCRITORIO).matches);
    const [abiertas, setAbiertas] = useState<number[]>([0]);
    const espera = useRef(0);

    useEffect(() => {
        const consulta = window.matchMedia(ESCRITORIO);
        const alCambiar = () => {
            setEscritorio(consulta.matches);
            if (consulta.matches) setAbiertas((a) => [a[a.length - 1] ?? 0]);
        };
        consulta.addEventListener('change', alCambiar);
        return () => {
            consulta.removeEventListener('change', alCambiar);
            window.clearTimeout(espera.current);
        };
    }, []);

    const alPulsar = (i: number) => {
        window.clearTimeout(espera.current);
        setAbiertas((a) => (escritorio ? [i] : a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
    };

    const alEntrar = (e: React.PointerEvent, i: number) => {
        window.clearTimeout(espera.current);
        if (escritorio && e.pointerType === 'mouse') espera.current = window.setTimeout(() => setAbiertas([i]), ESPERA_MOUSE_MS);
    };

    return (
        <section id="practicas" className="pt-20 sm:pt-28 pb-3 bg-white">
            <h2 className="container mx-auto px-4 sm:px-6 mb-8 sm:mb-12 text-3xl sm:text-4xl md:text-[2.75rem] font-normal text-brand-black tracking-tight font-baskerville not-italic">
                {TITULOS[lang]}
            </h2>

            {/* Las franjas van de borde a borde; su texto sigue los márgenes del resto de la página (container).
                Alto en PC: 27rem de la franja abierta más 5.25rem por cada cerrada y 0.75rem entre franjas. */}
            <div
                className="flex flex-col gap-3 lg:h-(--alto)"
                style={{ '--alto': `calc(27rem + ${areas.length - 1} * 6rem)` } as React.CSSProperties}
                onPointerLeave={() => window.clearTimeout(espera.current)}
            >
                {areas.map((area, i) => {
                    const visible = abiertas.includes(i);
                    return (
                        <div
                            key={area.path}
                            onPointerEnter={(e) => alEntrar(e, i)}
                            className={`group relative isolate overflow-hidden lg:shrink-0 lg:basis-21 lg:transition-[flex-grow] ${MOVIMIENTO} ${visible ? 'lg:grow' : 'lg:grow-0'}`}
                        >
                            {/* Foto: mide siempre lo mismo y la franja deja ver más o menos de ella. */}
                            <div className={`absolute inset-x-0 top-0 -z-10 overflow-hidden bg-brand-black transition-[height] ${MOVIMIENTO} ${visible ? 'h-52' : 'h-25'} lg:h-full`}>
                                <img
                                    src={area.foto.src}
                                    srcSet={srcSet(area.foto)}
                                    alt={area.foto.alt[lang]}
                                    width={area.foto.width}
                                    height={area.foto.height}
                                    loading="lazy"
                                    decoding="async"
                                    className={`absolute left-0 top-1/2 w-full h-52 lg:h-[27rem] object-cover transition-[filter,translate] ${MOVIMIENTO} ${visible ? '' : 'saturate-[0.35] group-hover:saturate-100'}`}
                                    style={{ objectPosition: area.foto.posicion, translate: `0 -${visible ? 50 : area.foto.franja ?? 50}%` }}
                                />
                                {/* Dos sombras, porque un degradado no se anima: la de la franja cerrada y la de la abierta. */}
                                <div className={`absolute inset-0 bg-linear-to-r from-brand-black/85 via-brand-black/60 to-brand-black/50 transition-opacity ${MOVIMIENTO} ${visible ? 'opacity-0' : 'group-hover:opacity-80'}`} />
                                <div className={`absolute inset-0 bg-linear-to-t from-brand-black/90 via-brand-black/45 to-transparent lg:bg-[linear-gradient(90deg,rgb(17_17_17/0.95),rgb(17_17_17/0.88)_40%,rgb(17_17_17/0.25)_75%,transparent)] transition-opacity ${MOVIMIENTO} ${visible ? 'opacity-90' : 'opacity-0'}`} />
                            </div>

                            <h3>
                                <button
                                    type="button"
                                    id={`area-${i}`}
                                    aria-expanded={visible}
                                    aria-controls={`area-${i}-detalle`}
                                    onClick={() => alPulsar(i)}
                                    className={`flex flex-col justify-end w-full text-left text-white font-baskerville font-bold text-lg sm:text-xl lg:text-2xl leading-snug cursor-pointer transition-[height] ${MOVIMIENTO} ${visible ? 'h-52' : 'h-25'} lg:h-21 focus-visible:outline-2 focus-visible:outline-white focus-visible:-outline-offset-4`}
                                >
                                    <span className="container mx-auto flex items-center justify-between gap-4 h-25 lg:h-21 px-4 sm:px-6">
                                        {area.title}
                                        <span className={`shrink-0 flex items-center gap-3 font-sans font-normal text-[15px] transition-opacity ${MOVIMIENTO} ${visible ? 'lg:opacity-0' : ''}`} aria-hidden="true">
                                            <span className={`hidden sm:inline ${visible ? 'invisible' : ''}`}>{VER_MAS[lang]}</span>
                                            <svg className={`w-5 h-5 text-[#E8B321] transition-transform ${MOVIMIENTO} ${visible ? '-scale-y-100' : ''}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M3 7l7 7 7-7" />
                                            </svg>
                                        </span>
                                    </span>
                                </button>
                            </h3>

                            <div
                                id={`area-${i}-detalle`}
                                role="region"
                                aria-labelledby={`area-${i}`}
                                inert={!visible}
                                className={`grid transition-[grid-template-rows] ${MOVIMIENTO} ${visible ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'} lg:absolute lg:inset-x-0 lg:top-21 lg:h-[21.75rem] lg:grid-rows-[1fr] lg:text-white lg:transition-opacity ${visible ? 'lg:opacity-100 lg:delay-150' : 'lg:opacity-0 lg:duration-200'}`}
                            >
                                <div className="overflow-hidden container mx-auto px-4 sm:px-6">
                                    <div className="flex flex-col h-full pt-6 pb-8 lg:pt-1 lg:max-w-[44rem]">
                                        <p className="text-base lg:text-lg leading-relaxed text-gray-700 lg:text-white lg:max-w-[38rem]">{area.promise}</p>
                                        <ul className="mt-5 mb-7 lg:mb-0 lg:grid lg:grid-cols-2 lg:gap-x-10 border-b border-gray-200 lg:border-0">
                                            {area.services.map((service) => (
                                                <li key={service} className="border-t border-gray-200 lg:border-white/25 py-3 text-[15px] leading-snug text-gray-700 lg:text-white/90">{service}</li>
                                            ))}
                                        </ul>
                                        <a
                                            href={area.path}
                                            className="lg:mt-auto self-start inline-block py-3.5 px-6 rounded-md font-bold text-sm bg-brand-black text-white lg:ring-1 lg:ring-white/35 hover:bg-brand-gold hover:text-brand-black transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-black lg:focus-visible:outline-white focus-visible:outline-offset-4"
                                            onClick={(e) => { e.preventDefault(); trackServiceClick(area.trackingId); navigateTo(area.path); }}
                                        >
                                            {area.ctaText}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default PracticeAreas;
