import React from 'react';
import { getPostsByService, getPost } from '../content/blog';
import type { ServiceKey } from '../content/blog/types';
import { navigateTo } from './blogUtils';

/**
 * Enlaces desde una página de servicio hacia los artículos de esa misma área.
 * Refuerza la autoridad temática de la "money page".
 * Si todavía no hay artículos publicados de esa área, no renderiza nada; si hay uno solo, ocupa las dos columnas.
 */
const RelatedPosts: React.FC<{ service: ServiceKey; primero?: string[]; extraSlugs?: string[] }> = ({ service, primero = [], extraSlugs = [] }) => {
    // primero: artículos del área que van adelante, en ese orden; los demás siguen por fecha, hasta completar seis.
    const lugar = (slug: string) => (primero.includes(slug) ? primero.indexOf(slug) : primero.length);
    const delArea = getPostsByService(service, Infinity).sort((a, b) => lugar(a.slug) - lugar(b.slug)).slice(0, 6);
    // extraSlugs: artículos de otra área que también sirven aquí (ej. promesa de compraventa
    // en Inmobiliario). Los que no existan o sean borrador o noindex se omiten solos.
    const extra = extraSlugs
        .map((slug) => getPost(slug))
        .filter((p): p is NonNullable<typeof p> => !!p && !p.noindex);
    const posts = [...delArea, ...extra.filter((p) => p.service !== service)];
    if (posts.length === 0) return null;

    return (
        <section>
            <h2 className="titulo-seccion">
                Artículos sobre este tema
            </h2>
            <div className="grid lg:grid-cols-2 lg:gap-x-12">
                {posts.map((post) => (
                    <a
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        onClick={(e) => { e.preventDefault(); navigateTo(`/blog/${post.slug}`); }}
                        className="group block border-t border-gray-200 py-5 lg:py-6 lg:only:col-span-2"
                    >
                        <h3 className="font-bold font-baskerville text-brand-black text-[17px] lg:text-[19px] leading-snug underline-offset-4 decoration-1 transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1 group-hover:underline">{post.title}</h3>
                        <p className="mt-2 max-w-[42rem] text-[15px] lg:text-base text-gray-600 leading-relaxed">{post.excerpt}</p>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default RelatedPosts;
