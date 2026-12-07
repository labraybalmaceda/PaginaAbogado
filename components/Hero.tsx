import React from 'react';
import { trackCTAClick } from '../services/tracking';
import DepthCard, { depthLayerStyle } from './DepthCard';
import { conIdioma, type Lang } from './i18n';

// Inclinación de los botones: más que en las tarjetas (3°), porque en un botón bajo 3° casi no se ve.
const BUTTON_TILT = 8;

const TEXTOS = {
    es: {
        h1: <>Abogados en <span className="font-light whitespace-nowrap">Puerto Varas</span> y <span className="font-light whitespace-nowrap">Puerto Montt</span>.</>,
        frase: 'Asesoría legal para empresas y personas en el sur de Chile.',
        cta: 'Agendar Consulta',
    },
    en: {
        h1: <>Lawyers in <span className="font-light whitespace-nowrap">Puerto Varas</span> and <span className="font-light whitespace-nowrap">Puerto Montt</span>.</>,
        frase: 'Legal counsel for companies and individuals in southern Chile.',
        cta: 'Book a Consultation',
    },
};

interface HeroProps {
    lang?: Lang;
    /** Franja que se monta sobre el borde inferior de la foto (artículos del blog). */
    bottom?: React.ReactNode;
}

const Hero: React.FC<HeroProps> = ({ lang: langProp, bottom }) => {
    const lang: Lang = langProp ?? 'es';
    const heroImageUrl = '/fotohero.webp';
    const t = TEXTOS[lang];

    const handleScrollClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const href = event.currentTarget.getAttribute('href');
        if (href?.startsWith('#')) {
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <section
            id="hero"
            className="bg-cover bg-center md:bg-position-[center_20%] bg-scroll relative min-h-[100svh] flex flex-col text-white"
            style={{ backgroundImage: `linear-gradient(to bottom, rgba(17, 17, 17, 0.7), rgba(17, 17, 17, 0.8)), url('${heroImageUrl}')` }}
        >
            <div className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-32 pb-16 sm:pt-40 sm:pb-24">
                <div className="container mx-auto text-center z-10 max-w-5xl">
                    <p className="text-[2.6rem] leading-[1.05] sm:text-7xl md:text-8xl font-bold mb-8 sm:mb-10 tracking-tighter uppercase text-white font-baskerville not-italic">
                        LABRA & <span className="text-brand-gold">BALMACEDA</span>
                    </p>
                    <h1 className="font-fina font-extralight text-2xl sm:text-4xl md:text-5xl mb-8 text-white max-w-4xl mx-auto leading-tight tracking-tight">
                        {t.h1}
                    </h1>

                    <div className="w-12 h-px bg-brand-gold mx-auto mb-8" aria-hidden="true"></div>
                    <p className="font-fina font-extralight text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 sm:mb-14 max-w-2xl mx-auto leading-relaxed text-balance">
                        {t.frase}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center">
                        <DepthCard rounded="rounded-md" className="w-full sm:w-auto" maxTilt={BUTTON_TILT}>
                            <a href="#consulta" className="inline-flex w-full sm:w-auto px-10 py-5 text-sm sm:text-base font-bold uppercase tracking-widest rounded-md glass-light border border-white/25 text-white hover:bg-white/20 hover:border-white/40 transition duration-300 items-center justify-center" onClick={(e) => { handleScrollClick(e); trackCTAClick(conIdioma('Hero CTA Principal', lang)); }}>
                                <span style={depthLayerStyle}>{t.cta}</span>
                            </a>
                        </DepthCard>
                    </div>
                </div>
            </div>

            {bottom}
        </section>
    );
};

export default Hero;
