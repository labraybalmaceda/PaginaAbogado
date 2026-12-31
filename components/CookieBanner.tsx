import React, { useState, useEffect } from 'react';
import { currentLang } from './i18n';
import { elegirCookies, leerEleccion } from '../services/cookies';

/** Vuelve a abrir el aviso, para cambiar la elección (pie de página y política de privacidad). */
export const abrirCookies = () => window.dispatchEvent(new Event('abrir-cookies'));

const CookieBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const abrir = () => setIsVisible(true);
        window.addEventListener('abrir-cookies', abrir);
        return () => window.removeEventListener('abrir-cookies', abrir);
    }, []);

    useEffect(() => {
        if (leerEleccion()) return;
        const timer = setTimeout(() => setIsVisible(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    const elegir = (aceptaTodas: boolean) => {
        elegirCookies(aceptaTodas);
        setIsVisible(false);
    };

    const handleNavigateToPrivacy = () => {
        window.history.pushState({}, '', '/privacidad');
        window.dispatchEvent(new PopStateEvent('popstate'));
        window.scrollTo(0, 0);
    };

    if (!isVisible) return null;

    const en = currentLang() === 'en';
    const eleccion = leerEleccion();
    const actual = eleccion && (en
        ? `Your current choice: ${eleccion === 'todas' ? 'accept all' : 'necessary only'}.`
        : `Su elección actual: ${eleccion === 'todas' ? 'aceptar todo' : 'solo necesarias'}.`);

    return (
        <div className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-6 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] animate-fadeIn">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6">
                    <div className="flex-1 text-left">
                        <h3 className="hidden md:flex text-brand-black font-normal text-sm mb-2 items-center gap-2">
                            {en ? 'Privacy and Cookies' : 'Privacidad y Cookies'}
                        </h3>
                        <p className="text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed">
                            {en ? 'This site uses cookies that are essential for it to work. If you accept all, visits and ads are also measured.' : 'Este sitio utiliza cookies esenciales para su funcionamiento. Si acepta todas, se miden además las visitas y los anuncios.'}
                            <button
                                onClick={handleNavigateToPrivacy}
                                className="text-[#8A6707] font-bold ml-1 hover:underline transition-all"
                            >
                                {en ? 'Full policy (in Spanish).' : 'Ver política completa.'}
                            </button>
                            {actual && <span className="block mt-1 text-brand-black">{actual}</span>}
                        </p>
                    </div>
                    <div className="flex gap-2 sm:gap-3 shrink-0">
                        <button
                            onClick={() => elegir(false)}
                            className="flex-1 md:flex-none px-3 sm:px-6 py-2 sm:py-2.5 text-xs font-normal text-brand-black border border-brand-black rounded-lg hover:bg-brand-black hover:text-white transition-all whitespace-nowrap"
                        >
                            {en ? 'Necessary only' : 'Solo necesarias'}
                        </button>
                        <button
                            onClick={() => elegir(true)}
                            className="flex-1 md:flex-none px-3 sm:px-8 py-2 sm:py-2.5 text-xs font-normal text-brand-black bg-brand-gold rounded-lg hover:bg-brand-black hover:text-white transition-all shadow-lg transform hover:-translate-y-0.5 whitespace-nowrap"
                        >
                            {en ? 'Accept all' : 'Aceptar todo'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;
