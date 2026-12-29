import React, { useState, useEffect } from 'react';
import { currentLang } from './i18n';

interface ConsentSettings {
    marketing: boolean;
    analytics: boolean;
}

/** Vuelve a abrir el aviso, para cambiar la elección (pie de página y política de privacidad). */
export const abrirCookies = () => window.dispatchEvent(new Event('abrir-cookies'));

/** Al volver a «Solo necesarias», borra las cookies de Google que hubieran quedado de una aceptación anterior. */
const borrarCookiesDeGoogle = () => {
    const dominio = window.location.hostname.replace(/^www\./, '');
    document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^_(ga|gcl)/.test(n)).forEach((n) => {
        document.cookie = `${n}=; path=/; max-age=0`;
        document.cookie = `${n}=; path=/; domain=.${dominio}; max-age=0`;
    });
};

const CookieBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const abrir = () => setIsVisible(true);
        window.addEventListener('abrir-cookies', abrir);
        return () => window.removeEventListener('abrir-cookies', abrir);
    }, []);

    useEffect(() => {
        const consent = localStorage.getItem('cookie_consent_v2');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        } else {
            const saved = JSON.parse(consent);
            applyConsent(saved);
        }
    }, []);

    const applyConsent = (consent: ConsentSettings) => {
        const anyWindow = window as any;
        if (typeof anyWindow.gtag === 'function') {
            anyWindow.gtag('consent', 'update', {
                'ad_storage': consent.marketing ? 'granted' : 'denied',
                'ad_user_data': consent.marketing ? 'granted' : 'denied',
                'ad_personalization': consent.marketing ? 'granted' : 'denied',
                'analytics_storage': consent.analytics ? 'granted' : 'denied'
            });
        }
    };

    const handleAcceptAll = () => {
        const allOn = { marketing: true, analytics: true };
        localStorage.setItem('cookie_consent_v2', JSON.stringify(allOn));
        applyConsent(allOn);
        setIsVisible(false);
    };

    const handleRejectAll = () => {
        const allOff = { marketing: false, analytics: false };
        localStorage.setItem('cookie_consent_v2', JSON.stringify(allOff));
        applyConsent(allOff);
        borrarCookiesDeGoogle();
        setIsVisible(false);
    };

    const handleNavigateToPrivacy = () => {
        window.history.pushState({}, '', '/privacidad');
        window.dispatchEvent(new PopStateEvent('popstate'));
        window.scrollTo(0, 0);
    };

    if (!isVisible) return null;

    const en = currentLang() === 'en';

    return (
        <div className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-6 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] animate-fadeIn">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6">
                    <div className="flex-1 text-left">
                        <h3 className="hidden md:flex text-brand-black font-normal text-sm mb-2 items-center gap-2">
                            {en ? 'Privacy and Cookies' : 'Privacidad y Cookies'}
                        </h3>
                        <p className="text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed">
                            {en ? 'Without your permission, we only use necessary cookies. If you accept all, Google also measures visits and campaigns.' : 'Sin su autorización, solo se usan las cookies necesarias. Si acepta todas, Google mide además las visitas y los anuncios.'}
                            <button
                                onClick={handleNavigateToPrivacy}
                                className="text-[#8A6707] font-bold ml-1 hover:underline transition-all"
                            >
                                {en ? 'Full policy (in Spanish).' : 'Ver política completa.'}
                            </button>
                        </p>
                    </div>
                    <div className="flex gap-2 sm:gap-3 shrink-0">
                        <button
                            onClick={handleRejectAll}
                            className="flex-1 md:flex-none px-3 sm:px-6 py-2 sm:py-2.5 text-xs font-normal text-brand-black border border-brand-black rounded-lg hover:bg-brand-black hover:text-white transition-all whitespace-nowrap"
                        >
                            {en ? 'Necessary only' : 'Solo necesarias'}
                        </button>
                        <button
                            onClick={handleAcceptAll}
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
