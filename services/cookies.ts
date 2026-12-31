// Elección de cookies del visitante. Nada de Google (Analytics, Ads ni el botón de fuentes preferidas)
// se carga hasta que la persona elige «Aceptar todo» (modo de consentimiento básico de Google:
// https://developers.google.com/tag-platform/security/concepts/consent-mode).
//
// shortcut: si alguien llega desde un anuncio y acepta después de cambiar de página, la dirección ya no trae
// el identificador del anuncio (gclid) y esa visita no se le atribuye; guardarlo en memoria si llega a importar.

const CLAVE = 'cookie_consent_v2';
const ADS = 'AW-18229137722';
const ANALYTICS = 'G-JZ8Y51YTZK';

type Eleccion = 'todas' | 'necesarias' | null;

const w = window as any;
let googleCargado = false;

/** Lo que la persona eligió, o null si todavía no elige. */
export const leerEleccion = (): Eleccion => {
    try {
        const guardada = JSON.parse(localStorage.getItem(CLAVE) || 'null');
        if (!guardada) return null;
        return guardada.marketing && guardada.analytics ? 'todas' : 'necesarias';
    } catch {
        return null;
    }
};

/** Se miden visitas y anuncios. Personalizar anuncios (volver a mostrarlos a quien visitó el sitio) queda siempre negado: la política lo dice así. */
const permisos = (valor: 'granted' | 'denied') =>
    ({ ad_storage: valor, ad_user_data: valor, ad_personalization: 'denied', analytics_storage: valor });

const cargarGoogle = () => {
    if (googleCargado) return;
    googleCargado = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', permisos('denied'));
    w.gtag('consent', 'update', permisos('granted'));
    w.gtag('js', new Date());
    w.gtag('config', ADS);
    w.gtag('config', ANALYTICS);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ADS}`;
    document.head.appendChild(script);
};

/** Borra lo que Google haya guardado en este sitio: _ga y _gid (Analytics); _gcl, _gac, FPAU, FPGCL… (Ads). */
const borrarDatosDeGoogle = () => {
    const deGoogle = /^(_ga|_gid|_gcl|FPAU|FPGCL|FPGSID|FPLC)/;
    const dominio = window.location.hostname.replace(/^www\./, '');
    document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => deGoogle.test(n)).forEach((n) => {
        document.cookie = `${n}=; path=/; max-age=0`;
        document.cookie = `${n}=; path=/; domain=.${dominio}; max-age=0`;
    });
    try {
        Object.keys(localStorage).filter((n) => deGoogle.test(n)).forEach((n) => localStorage.removeItem(n));
    } catch { /* navegador sin almacenamiento: no hay nada que borrar */ }
};

const detenerGoogle = () => {
    if (!googleCargado) {
        borrarDatosDeGoogle();
        return;
    }
    w[`ga-disable-${ANALYTICS}`] = true;
    w.gtag('consent', 'update', permisos('denied'));
    borrarDatosDeGoogle();
    // Un programa ya cargado no se puede retirar de la página: se recarga, y vuelve sin nada de Google.
    // shortcut: si en otra pestaña había una consulta a medio escribir, se pierde; guardarla en sessionStorage si llega a ocurrir.
    window.location.reload();
};

/** Guarda la elección y la aplica en el momento. */
export const elegirCookies = (aceptaTodas: boolean) => {
    try {
        localStorage.setItem(CLAVE, JSON.stringify({ marketing: aceptaTodas, analytics: aceptaTodas }));
    } catch { /* sin almacenamiento, la elección vale solo para esta página */ }
    if (aceptaTodas) {
        cargarGoogle();
        window.dispatchEvent(new Event('cookies-aceptadas'));
        return;
    }
    detenerGoogle();
};

/** Al abrir el sitio (index.tsx, antes de dibujar la página). */
export const aplicarEleccionGuardada = () => {
    if (leerEleccion() === 'todas') cargarGoogle();
    else borrarDatosDeGoogle();
    // La elección también rige en las demás pestañas abiertas del sitio.
    window.addEventListener('storage', (e) => {
        if (e.key === CLAVE && leerEleccion() !== 'todas') detenerGoogle();
    });
};
