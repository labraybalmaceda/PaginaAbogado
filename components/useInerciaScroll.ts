import { useEffect } from 'react';
import { isAutomatedAgent } from './automation';

const DURACION_MS = 1200;
const curva = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
const PAUSA_TRAS_CLIC_MS = 1000; // un clic puede iniciar un viaje suave (índice del artículo): la rueda no lo corta
const TOLERANCIA_PX = 2; // diferencia desde la que se entiende que otro movió la página
// shortcut: alto de línea fijo para los navegadores que miden la rueda en líneas (Firefox), ajustarlo si ahí se siente rápida o lenta
const PX_POR_LINEA = 40;

// Si ocurre algo de esto, la página puede moverse por otra vía: se suelta la animación.
const EVENTOS_QUE_SUELTAN = ['popstate', 'keydown', 'pointerdown', 'click', 'touchstart'];

const paginaBloqueada = () =>
    [document.documentElement, document.body].some((el) => /hidden|clip/.test(getComputedStyle(el).overflowY));

/** ¿Hay, desde el elemento hacia arriba, una caja con scroll propio que aún pueda moverse en esa dirección? */
const hayScrollInterno = (desde: EventTarget | null, delta: number): boolean => {
    let el = desde instanceof Element ? desde : null;
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const resto = delta < 0 ? el.scrollTop : el.scrollHeight - el.clientHeight - el.scrollTop;
        if (resto >= 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
};

/** Inercia al desplazarse con la rueda del mouse. En pantallas táctiles no interviene: queda la nativa. */
// shortcut: no distingue un panel táctil de una rueda y ahí se suma a la inercia del sistema, revisar si se siente pesado en notebooks
export const useInerciaScroll = () => {
    useEffect(() => {
        let cuadro = 0; // requestAnimationFrame pendiente; 0 = sin animación
        let origen = 0;
        let destino = 0;
        let inicio = 0;
        let ultimoCuadro = 0;
        let escrita = 0; // última posición que dejó el hook
        let pausaHasta = 0;

        const soltar = () => {
            cancelAnimationFrame(cuadro);
            cuadro = 0;
        };
        const pausar = () => { pausaHasta = performance.now() + PAUSA_TRAS_CLIC_MS; };
        const movidaPorOtro = () => Math.abs(window.scrollY - escrita) > TOLERANCIA_PX;

        const animar = () => {
            if (movidaPorOtro()) return soltar();
            ultimoCuadro = performance.now();
            const t = Math.min((ultimoCuadro - inicio) / DURACION_MS, 1);
            // 'instant' porque <html> lleva scroll-smooth.
            window.scrollTo({ top: origen + (destino - origen) * curva(t), behavior: 'instant' });
            escrita = window.scrollY; // se relee: el navegador redondea
            cuadro = t < 1 ? requestAnimationFrame(animar) : 0;
        };

        const onWheel = (e: WheelEvent) => {
            // No cancelable = el navegador ya está desplazando con este mismo gesto.
            if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (!e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            if (
                performance.now() < pausaHasta
                || isAutomatedAgent()
                || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
                || paginaBloqueada()
                || hayScrollInterno(e.target, e.deltaY)
            ) return soltar();

            const { scrollHeight, clientHeight } = document.documentElement;
            const maximo = Math.max(0, scrollHeight - clientHeight);
            const delta = e.deltaY * (e.deltaMode === 1 ? PX_POR_LINEA : e.deltaMode === 2 ? clientHeight : 1);
            const actual = window.scrollY;

            if (cuadro && movidaPorOtro()) soltar();
            // Ya en el tope de la página (con margen de 1 px por los decimales): lo maneja el navegador.
            if ((delta < 0 ? actual : maximo - actual) < 1) return soltar();
            e.preventDefault();

            // Con la animación en marcha se cuenta desde el último cuadro, no desde ahora: el navegador
            // entrega la rueda justo antes de cada cuadro y, si no, un panel táctil la dejaría pegada en t = 0.
            const enMarcha = cuadro !== 0;
            if (!enMarcha) ultimoCuadro = performance.now();
            destino = Math.min(Math.max((enMarcha ? destino : actual) + delta, 0), maximo);
            origen = escrita = actual;
            inicio = ultimoCuadro;
            if (!enMarcha) cuadro = requestAnimationFrame(animar);
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        // En captura: se suelta antes de que el clic inicie un scrollIntoView suave.
        EVENTOS_QUE_SUELTAN.forEach((ev) => window.addEventListener(ev, soltar, { capture: true, passive: true }));
        window.addEventListener('click', pausar, true);
        return () => {
            soltar();
            window.removeEventListener('click', pausar, true);
            window.removeEventListener('wheel', onWheel);
            EVENTOS_QUE_SUELTAN.forEach((ev) => window.removeEventListener(ev, soltar, { capture: true }));
        };
    }, []);
};
