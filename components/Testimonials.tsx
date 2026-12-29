import React, { useRef, useState } from 'react';
import { trackCTAClick } from '../services/tracking';
import { useDragSwipe } from './useDragSwipe';
import { IMAGENES, srcSet, type Imagen } from './fotosArea';

// "Materias de trabajo" (antes "Casos tipo y enfoque de trabajo"): carrusel con profundidad.
// La tarjeta activa queda al frente; las vecinas se ven detrás, más pequeñas
// e inclinadas. Hecho a mano, sin librerías (inspirado en el "Depth Carousel"
// de React Bits). Todo el contenido queda en el HTML, también para Google.

interface CaseLink {
    text: string;
    href: string;
    /** 'articulo' = artículo del blog; 'area' = página de servicio. */
    kind: 'articulo' | 'area';
}

interface CaseType {
    title: string;
    situation: string;
    approach: string;
    links: CaseLink[];
    /** Nombre de seguimiento (`Caso ${tag} - Articulo`): no cambiar. */
    tag: string;
    /** Etiqueta visible del área. */
    label: string;
    /** Foto de public/. Encuadre con `imagePosition` (object-position). */
    image: Imagen;
    imagePosition: string;
}

// Navegación interna, mismo patrón que el resto del sitio (SPA sin router).
const navigateToArticle = (href: string) => {
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo(0, 0);
};

const cases: CaseType[] = [
    {
        title: 'Incumplimiento Contractual',
        situation: 'Un proveedor no entregó lo pactado en un contrato, o un cliente de la empresa dejó de pagar lo convenido.',
        approach: 'Análisis del contrato y de la prueba disponible, requerimiento formal a la contraparte y, de no obtenerse el cumplimiento, interposición de acciones judiciales.',
        links: [
            { text: 'Qué hacer ante un incumplimiento de contrato', href: '/blog/incumplimiento-de-contrato', kind: 'articulo' },
            { text: 'Cómo cobrar una factura, un pagaré o un cheque', href: '/blog/juicio-ejecutivo-cobro-de-deudas', kind: 'articulo' },
        ],
        tag: 'Civil',
        label: 'Litigios Comerciales',
        image: IMAGENES.tribunales,
        imagePosition: '50% 12%',
    },
    {
        title: 'Constitución de Sociedades',
        situation: 'Dos o más socios van a formar una empresa y deben decidir qué tipo de sociedad conviene y qué dejar por escrito entre ellos.',
        approach: 'Elección del tipo de sociedad y redacción del estatuto, con reglas para la salida de un socio y para resolver los desacuerdos entre ellos.',
        links: [
            { text: 'Cómo constituir una empresa en Chile', href: '/blog/como-constituir-una-empresa-en-chile', kind: 'articulo' },
            { text: 'Área de Derecho Corporativo', href: '/abogado-corporativo-puerto-montt', kind: 'area' },
        ],
        tag: 'Corporativo',
        label: 'Corporativo',
        image: IMAGENES.torresVidrio,
        imagePosition: '60% center',
    },
    {
        title: 'Reestructuración Societaria',
        situation: 'La empresa creció o cambió de socios y su estructura societaria ya no responde a su situación actual: empresas relacionadas, régimen tributario por revisar y retiro de utilidades sin criterio definido.',
        approach: 'Revisión de la estructura vigente, del régimen tributario y del retiro de utilidades; regulación de la relación entre las empresas relacionadas y representación ante la Dirección del Trabajo.',
        links: [
            { text: 'Área de Derecho Corporativo', href: '/abogado-corporativo-puerto-montt', kind: 'area' },
        ],
        tag: 'Reestructuracion',
        label: 'Corporativo',
        image: IMAGENES.esquinaVidrio,
        imagePosition: '58% center',
    },
    {
        title: 'Capacitación y Asesoría Laboral Preventiva',
        situation: 'La empresa debe aplicar nuevas obligaciones del empleador para prevenir reclamos y fiscalizaciones.',
        approach: 'Capacitación de introducción para gerencias, jefaturas y equipos de recursos humanos, y revisión del reglamento interno, del protocolo de prevención y de los contratos.',
        links: [
            { text: 'Ley Karin: obligaciones del empleador', href: '/blog/ley-karin-obligaciones-del-empleador', kind: 'articulo' },
            { text: 'Derecho Laboral para Empresas', href: '/abogado-laboral-puerto-montt', kind: 'area' },
        ],
        tag: 'Laboral',
        label: 'Derecho Laboral',
        image: IMAGENES.aerea,
        imagePosition: '55% 60%',
    },
    {
        title: 'No Pago de Rentas',
        situation: 'El arrendatario de un local comercial, o de una de las propiedades de un mismo dueño, adeuda varias rentas y no restituye el inmueble.',
        approach: 'Se calcula lo adeudado según el contrato y se demanda la restitución del inmueble y el cobro de las rentas por el procedimiento que corresponda.',
        links: [
            { text: 'Qué hacer si el arrendatario no paga', href: '/blog/arrendatario-no-se-quiere-ir-que-hacer', kind: 'articulo' },
            { text: 'Área de Arriendos', href: '/abogado-arriendo-puerto-montt', kind: 'area' },
        ],
        tag: 'Arriendo',
        label: 'Arriendos',
        image: IMAGENES.balcones,
        imagePosition: '0% 55%',
    },
    {
        title: 'Liquidación de la Empresa Deudora',
        situation: 'La empresa no puede continuar su actividad ni pagar sus deudas, y sus socios necesitan poner término a la operación conforme a la ley.',
        approach: 'Representación de la empresa deudora ante el tribunal en el procedimiento concursal de liquidación, hasta la realización de sus activos.',
        links: [
            { text: 'Liquidación de empresas: Derecho Concursal', href: '/abogado-insolvencia-puerto-montt', kind: 'area' },
        ],
        tag: 'Liquidacion',
        label: 'Derecho Concursal',
        image: IMAGENES.puerto,
        imagePosition: '25% 60%',
    },
];

/** Posición relativa a la tarjeta activa, con vuelta: -1 izquierda, 0 frente, 1 derecha. */
const relativeOffset = (i: number, active: number, n: number) => {
    let off = (i - active) % n;
    if (off > n / 2) off -= n;
    if (off < -n / 2) off += n;
    return off;
};

const CaseCard: React.FC<{ c: CaseType; isActive: boolean; conFoto: boolean }> = ({ c, isActive, conFoto }) => (
    <article className="relative bg-white rounded-md shadow-xl overflow-hidden grid md:grid-cols-[1.15fr_1fr] md:min-h-[30rem] text-left">
        {/* Foto: arriba en el teléfono, a la derecha en PC */}
        <div className="relative h-44 sm:h-56 md:h-auto md:order-2 bg-brand-black">
            {conFoto && (
                <img
                    src={c.image.src}
                    srcSet={srcSet(c.image)}
                    alt={c.image.alt.es}
                    width={c.image.width}
                    height={c.image.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: c.imagePosition }}
                />
            )}
        </div>

        {/* Texto */}
        <div className="p-6 sm:p-10 flex flex-col">
            <h3 className="text-2xl sm:text-3xl font-bold text-brand-black font-baskerville tracking-tight leading-tight mb-2">
                {c.title}
            </h3>
            <p className="text-[15px] font-semibold text-[#8A6707] mb-6">{c.label}</p>

            <div className="space-y-4 mb-8 text-[15px] text-gray-700 leading-relaxed">
                <p>
                    <strong className="font-bold text-brand-black">Situación habitual:</strong> {c.situation}
                </p>
                <p>
                    <strong className="font-bold text-brand-black">Cómo lo abordamos:</strong> {c.approach}
                </p>
            </div>

            <ul className="mt-auto">
                {c.links.map((link, j) => (
                    <li key={link.href} className="border-t border-gray-200 py-3 text-[15px] leading-relaxed">
                        {/* Sin el tipo cuando el enlace ya empieza con «Área de», para no repetirlo. */}
                        {!link.text.startsWith('Área de') && (
                            <span className="text-gray-600">{link.kind === 'articulo' ? 'Artículo destacado:' : 'Área de práctica:'} </span>
                        )}
                        <a
                            href={link.href}
                            tabIndex={isActive ? 0 : -1}
                            onClick={(e) => {
                                e.preventDefault();
                                navigateToArticle(link.href);
                                trackCTAClick(j === 0 ? `Caso ${c.tag} - Articulo` : `Caso ${c.tag} - Articulo ${j + 1}`);
                            }}
                            className="font-semibold text-brand-black underline underline-offset-4 hover:text-[#8A6707] transition-colors"
                        >
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </article>
);

// Flecha en blanco, de 28 × 44 con zona de clic de 44 × 64.
const Flecha: React.FC<{ lado: 'izq' | 'der'; onClick: () => void }> = ({ lado, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        aria-label={lado === 'izq' ? 'Materia anterior' : 'Materia siguiente'}
        className="flex items-center justify-center w-11 h-16 text-white hover:text-white/70 transition-colors cursor-pointer"
    >
        <svg width="28" height="44" viewBox="0 0 28 44" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d={lado === 'izq' ? 'M21 4 7 22l14 18' : 'M7 4l14 18L7 40'} />
        </svg>
    </button>
);

const Testimonials: React.FC = () => {
    const conFoto = useRef(new Set<number>());
    const [active, setActive] = useState(0);
    const n = cases.length;
    const go = (step: number) => setActive((i) => (i + step + n) % n);
    const drag = useDragSwipe((dir) => go(dir));


    return (
        <section id="testimonios" className="py-20 sm:py-28 bg-brand-black overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Sin subtítulo: repetía el título. */}
                <h2 className="mb-12 sm:mb-16 text-3xl sm:text-4xl md:text-[2.75rem] font-normal text-white tracking-tight font-baskerville not-italic">
                    Materias de trabajo
                </h2>

                {/* Escenario: todas las tarjetas comparten la misma celda; la profundidad la dan las transformaciones. */}
                <div
                    role="region"
                    aria-roledescription="carrusel"
                    aria-label="Materias de trabajo"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
                        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
                    }}
                    {...drag.bind}
                    className={`grid [--shift:90%] md:[--shift:58%] touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/50 rounded-md ${
                        drag.dragging ? 'cursor-grabbing' : 'md:cursor-grab'
                    }`}
                >
                    {cases.map((c, i) => {
                        const off = relativeOffset(i, active, n);
                        const isActive = off === 0;
                        const isSide = Math.abs(off) === 1;
                        // Solo descarga la foto de la tarjeta a la vista y de sus vecinas; una vez cargada, se queda.
                        if (isActive || isSide) conFoto.current.add(i);
                        // Mientras se arrastra, todo el carrusel sigue al puntero.
                        const follow = `translateX(${drag.dx}px)`;
                        const transform = isActive
                            ? `${follow} translateX(0) scale(1)`
                            : isSide
                                ? `${follow} translateX(calc(${off} * var(--shift))) scale(0.8)`
                                : `${follow} translateX(0) scale(0.6)`;
                        return (
                            <div
                                key={c.title}
                                aria-hidden={!isActive}
                                onClick={isSide ? () => setActive(i) : undefined}
                                className={`[grid-area:1/1] w-full max-w-4xl mx-auto transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,0.8,0.2,1)] motion-reduce:transition-none ${
                                    isActive ? 'z-30' : isSide ? 'z-20 cursor-pointer' : 'z-10 pointer-events-none'
                                }`}
                                style={{
                                    transform,
                                    transition: drag.dragging ? 'none' : undefined,
                                    opacity: isActive ? 1 : isSide ? 0.55 : 0,
                                }}
                            >
                                <div className={isActive ? '' : 'pointer-events-none select-none'}>
                                    <CaseCard c={c} isActive={isActive} conFoto={conFoto.current.has(i)} />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Controles */}
                <div className="flex items-center justify-center gap-6 mt-10">
                    <Flecha lado="izq" onClick={() => go(-1)} />
                    <div className="flex items-center gap-2">
                        {cases.map((c, i) => (
                            <button
                                key={c.title}
                                type="button"
                                onClick={() => setActive(i)}
                                aria-label={`Ver materia ${i + 1} de ${n}: ${c.title}`}
                                aria-current={i === active}
                                className="py-2 cursor-pointer"
                            >
                                <span className={`block h-0.5 transition-all duration-300 ${i === active ? 'w-10 bg-brand-gold' : 'w-5 bg-white/40 hover:bg-white/70'}`} />
                            </button>
                        ))}
                    </div>
                    <Flecha lado="der" onClick={() => go(1)} />
                </div>
                <p className="sr-only" aria-live="polite">
                    {active + 1} de {n}
                </p>
            </div>
        </section>
    );
};

export default Testimonials;
