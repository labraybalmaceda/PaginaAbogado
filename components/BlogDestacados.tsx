import React from 'react';
import { indexablePosts } from '../content/blog';
import type { Post } from '../content/blog/types';
import { navigateTo } from './blogUtils';
import { trackNavClick } from '../services/tracking';

// Artículos del giro de la portada (Hero.tsx): la lista, el titular corto y la lámina de cada uno.
// Orden (decisión del 19-11): primero los de empresa (corporativo e insolvencia), luego laboral,
// después civil y arriendos; cada grupo del más nuevo al más antiguo. Sin tope.
// Los artículos de Familia no se promocionan aquí.
const GRUPO_EMPRESA = new Set(['corporativo', 'insolvencia', 'inmobiliario']);
const GRUPO_LABORAL = new Set(['laboral']);
const GRUPO_SIGUIENTE = new Set(['civil', 'arriendos']);

// indexablePosts ya viene del más nuevo al más antiguo: filtrar conserva ese orden.
export const destacados = [
    ...indexablePosts.filter((p) => GRUPO_EMPRESA.has(p.service)),
    ...indexablePosts.filter((p) => GRUPO_LABORAL.has(p.service)),
    ...indexablePosts.filter((p) => GRUPO_SIGUIENTE.has(p.service)),
];

const MAX_PALABRAS = 10;

/** Titular corto: lo que va antes de los dos puntos, o las primeras 10 palabras. */
export const tituloCorto = (title: string): string => {
    const antesDeDosPuntos = title.split(':')[0].trim();
    const palabras = antesDeDosPuntos.split(/\s+/);
    return palabras.length <= MAX_PALABRAS ? antesDeDosPuntos : `${palabras.slice(0, MAX_PALABRAS).join(' ')}…`;
};

/** Contenido de una lámina de artículo: un solo enlace. Quién se ve y cuándo lo decide Hero.tsx. */
export const LaminaArticulo: React.FC<{ post: Post }> = ({ post }) => (
    <a
        href={`/blog/${post.slug}`}
        onClick={(e) => {
            e.preventDefault();
            trackNavClick(`Portada Blog: ${post.slug}`);
            navigateTo(`/blog/${post.slug}`);
        }}
        className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
    >
        <p className="font-baskerville font-normal text-[28px] md:text-[38px] lg:text-[46px] leading-[1.18] tracking-[-0.02em] text-balance">
            {tituloCorto(post.title)}
        </p>
        {/* El corte a 5 líneas es un seguro: a 375 px caben todos; en teléfonos más angostos se cortan los más largos. */}
        <p className="mt-3.5 max-w-[42rem] text-base md:text-lg leading-[1.55] line-clamp-5">
            {post.excerpt}
        </p>
        <span className="inline-block mt-2 py-2.5 text-base underline decoration-1 underline-offset-[6px] group-hover:decoration-2">
            Leer artículo
        </span>
    </a>
);
