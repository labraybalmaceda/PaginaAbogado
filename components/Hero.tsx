import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Lang } from './i18n';
import { isAutomatedAgent } from './automation';
import { useDragSwipe } from './useDragSwipe';
import { destacados, LaminaArticulo, tituloCorto } from './BlogDestacados';

// Portada: un giro cuya primera lámina es la frase del estudio (con el H1) y las siguientes, artículos del blog.
// La foto es una sola y va en la clase .hero-fondo (index.css). En inglés no hay giro, porque el
// blog está solo en español: queda solo la primera lámina.
// Sin botón de consulta (30-12-2026): está en la barra y, en teléfono, en «Menú».

const INTERVALO_MS = 10000;

const TEXTOS = {
    es: {
        h1: <>Abogados en <span className="whitespace-nowrap">Puerto Varas</span> y <span className="whitespace-nowrap">Puerto Montt</span>.</>,
        frase: 'Dedicados a la defensa de sus intereses',
    },
    en: {
        h1: <>Lawyers in <span className="whitespace-nowrap">Puerto Varas</span> and <span className="whitespace-nowrap">Puerto Montt</span>.</>,
        frase: 'Dedicated to defending your interests',
    },
};

// Desde 768 px: flecha, láminas, flecha. Con esos 44 + 12 px el texto queda alineado con el nombre
// de la barra; por eso la versión en inglés usa la misma rejilla, sin flechas.
const REJILLA = 'md:grid md:grid-cols-[44px_minmax(0,1fr)_44px] md:gap-x-3';
const COLUMNA = 'md:col-start-2 max-w-[60rem]';
const FOCO = 'focus-visible:outline-2 focus-visible:outline-white';

// El eslogan va apenas más grande que los títulos del blog (28, 38 y 46 px, en LaminaArticulo).
const LaminaInicial: React.FC<{ lang: Lang }> = ({ lang }) => (
    <>
        <p className="font-baskerville font-normal text-[30px] md:text-[42px] lg:text-[49px] leading-[1.15] tracking-[-0.02em] text-balance">
            {TEXTOS[lang].frase}
        </p>
        <h1 className="mt-4 md:mt-5 font-baskerville font-normal text-[18px] md:text-[24px] lg:text-[28px] leading-[1.35]">
            {TEXTOS[lang].h1}
        </h1>
    </>
);

const Flecha: React.FC<{ lado: 'izq' | 'der'; onClick: () => void; className: string }> = ({ lado, onClick, className }) => (
    <button
        type="button"
        onClick={onClick}
        aria-label={lado === 'izq' ? 'Lámina anterior' : 'Lámina siguiente'}
        className={`shrink-0 items-center justify-center w-11 text-white hover:text-white/70 transition-colors duration-300 cursor-pointer ${FOCO} ${className}`}
    >
        <svg className="h-7 md:h-11 w-auto" viewBox="0 0 28 44" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" d={lado === 'izq' ? 'M20 6 8 22l12 16' : 'M8 6l12 16L8 38'} />
        </svg>
    </button>
);

const prefiereMenosMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const Giro: React.FC = () => {
    const total = destacados.length + 1; // la lámina 0 es el eslogan
    const celda = useRef<HTMLDivElement>(null);
    const focoEnCelda = useRef(false);
    const [actual, setActual] = useState(0);
    // Detenido: ya no rota solo hasta volver a cargar la página. Ocurre al usar las flechas, el teclado o el
    // arrastre. A los buscadores y a quien pidió menos movimiento se les muestra así desde el inicio, en la lámina 1.
    const [detenido, setDetenido] = useState(() => isAutomatedAgent() || prefiereMenosMovimiento());
    // Esperas pasajeras: al terminar, la rotación sigue sola.
    const [mouseEncima, setMouseEncima] = useState(false);
    const [focoDentro, setFocoDentro] = useState(false);
    const [pestanaOculta, setPestanaOculta] = useState(() => document.hidden);
    const [aviso, setAviso] = useState('');

    /** Cambio hecho por la persona (flecha, teclado o arrastre): detiene la rotación y se avisa al lector de pantalla. */
    const mover = (paso: 1 | -1) => {
        const siguiente = (actual + paso + total) % total;
        focoEnCelda.current = celda.current?.contains(document.activeElement) ?? false;
        setActual(siguiente);
        setDetenido(true);
        setAviso(`Lámina ${siguiente + 1} de ${total}: ${siguiente === 0 ? TEXTOS.es.frase : tituloCorto(destacados[siguiente - 1].title)}`);
    };
    const drag = useDragSwipe(mover);

    const enEspera = mouseEncima || focoDentro || pestanaOculta || drag.dragging;
    useEffect(() => {
        if (detenido || enEspera) return;
        const id = window.setTimeout(() => {
            setActual((i) => (i + 1) % total);
            setAviso('');
        }, INTERVALO_MS);
        return () => window.clearTimeout(id);
    }, [actual, detenido, enEspera, total]);

    useEffect(() => {
        const alCambiar = () => setPestanaOculta(document.hidden);
        document.addEventListener('visibilitychange', alCambiar);
        return () => document.removeEventListener('visibilitychange', alCambiar);
    }, []);

    // Si el foco estaba en el enlace que se ocultó, pasa al de la lámina nueva: así las flechas
    // del teclado siguen respondiendo. La del eslogan no tiene enlace y lo recibe la celda.
    useLayoutEffect(() => {
        if (!focoEnCelda.current) return;
        focoEnCelda.current = false;
        const enlace = celda.current?.children[actual]?.querySelector('a');
        (enlace ?? celda.current)?.focus({ preventScroll: true });
    }, [actual]);

    const estiloArrastre: React.CSSProperties = {
        transform: `translateX(${drag.dx}px)`,
        opacity: Math.max(0.3, 1 - Math.abs(drag.dx) / 400),
        transition: 'none',
    };

    return (
        <div
            role="region"
            aria-roledescription="carrusel"
            aria-label="Presentación y artículos del blog"
            className={REJILLA}
            onKeyDown={(e) => {
                if (e.altKey || e.ctrlKey || e.metaKey) return; // Alt + ← es «atrás» en el navegador
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                mover(e.key === 'ArrowRight' ? 1 : -1);
            }}
        >
            <Flecha lado="izq" onClick={() => mover(-1)} className="hidden md:flex h-16 self-center" />

            {/* Todas las láminas ocupan la misma celda, alineadas abajo: no salta el alto. El eslogan, más corto, va al medio desde 768 px, a la altura de las flechas. */}
            <div
                ref={celda}
                tabIndex={-1}
                {...drag.bind}
                // Solo el foco del teclado: el de un toque en el teléfono dejaría la rotación en espera sin salida.
                onFocus={(e) => setFocoDentro(e.target.matches(':focus-visible'))}
                // Al cambiar de ventana el foco sigue aquí aunque se dispare este evento.
                onBlur={(e) => setFocoDentro(e.currentTarget.contains(document.activeElement))}
                className={`${COLUMNA} grid grid-cols-1 touch-pan-y select-none rounded-sm ${FOCO} focus-visible:outline-offset-8 ${drag.dragging ? 'cursor-grabbing' : 'md:cursor-grab'}`}
            >
                {[null, ...destacados].map((post, i) => {
                    const visible = i === actual;
                    return (
                        // La que sale se desvanece antes de que entre la otra: 500 ms en total, sin textos encimados.
                        <div
                            key={post?.slug ?? 'inicio'}
                            inert={!visible}
                            // Solo con mouse. w-fit: la espera no abarca el vacío a la derecha del texto
                            // (salvo si el título ocupa dos líneas, porque entonces el bloque usa todo el ancho).
                            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setMouseEncima(true); }}
                            onPointerLeave={() => setMouseEncima(false)}
                            className={`[grid-area:1/1] ${post ? 'self-end' : 'self-end md:self-center'} w-fit transition-[opacity,transform] motion-reduce:transition-none ${visible ? 'opacity-100 duration-300 delay-200' : 'opacity-0 duration-200 pointer-events-none'}`}
                            style={visible && drag.dragging ? estiloArrastre : undefined}
                        >
                            {post ? <LaminaArticulo post={post} /> : <LaminaInicial lang="es" />}
                        </div>
                    );
                })}
            </div>

            <Flecha lado="der" onClick={() => mover(1)} className="hidden md:flex h-16 self-center" />

            {/* Posición: línea fina con un tramo que se desplaza. */}
            <div className={`${COLUMNA} relative w-full h-px my-5 md:mt-8 md:mb-0 bg-white/30`} aria-hidden="true">
                <div
                    className="absolute -top-px left-0 h-[3px] bg-white transition-transform duration-500 motion-reduce:transition-none"
                    style={{ width: `${100 / total}%`, transform: `translateX(${actual * 100}%)` }}
                />
            </div>

            {/* En teléfono, las flechas van bajo la línea; desde 768 px, a los lados de la lámina. */}
            <div className="flex justify-end -mr-3 md:hidden">
                <Flecha lado="izq" onClick={() => mover(-1)} className="flex h-14" />
                <Flecha lado="der" onClick={() => mover(1)} className="flex h-14" />
            </div>

            <p className="sr-only" aria-live="polite">{aviso}</p>
        </div>
    );
};

// En teléfono el contenido parte a 100 px del borde y, si la pantalla es muy baja, hasta 20 px más
// arriba, para que el aviso de cookies no tape las flechas. Desde 768 px va bajo el centro, fuera de la nieve del volcán.
const Hero: React.FC<{ lang?: Lang }> = ({ lang = 'es' }) => (
    <section
        id="hero"
        className="hero-fondo relative min-h-[100svh] flex items-start md:items-center overflow-x-clip pt-[clamp(80px,100svh-490px,100px)] pb-16 md:pt-[200px] md:pb-[80px] text-white"
    >
        <div className="container mx-auto px-4 sm:px-6">
            {lang === 'es' ? <Giro /> : (
                <div className={REJILLA}>
                    <div className={COLUMNA}><LaminaInicial lang={lang} /></div>
                </div>
            )}
        </div>
    </section>
);

export default Hero;
