import React, { useEffect, useRef, useState } from 'react';
import { trackFormSubmission, trackFormSubmissionError, trackWhatsAppConversion } from '../services/tracking';
import type { Lang } from './i18n';
import { IMAGENES } from './fotosArea';

// Formulario de consulta en 3 pasos con barras de progreso.
// Hecho a mano, sin librerías (inspirado en el "Stepper" de React Bits, modo lineal:
// no se avanza sin completar el paso). Los nombres de los campos, el envío a
// Netlify Forms ("consulta") y el paso a /gracias son los mismos de antes.
// Todo campo que se envíe debe estar también en el formulario oculto de index.html: sin eso, Netlify
// lo descarta. Ahí siguen `tipo_cliente` y `ciudad`, que ya no se piden (23-12): las consultas antiguas los usan.
// La versión en inglés (/en) usa los mismos nombres y valores de campo; solo
// cambian los textos visibles.

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

type FormData = {
    nombre: string;
    email: string;
    telefono: string;
    area: string;
    descripcion: string;
    consentimiento: boolean;
};

// Helper function to encode form data for Netlify
const encode = (data: { [key: string]: any }) => {
    return Object.keys(data)
        .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
        .join("&");
}

const STEP_FIELDS = [
    ['area'],
    ['descripcion'],
    ['nombre', 'email', 'telefono', 'consentimiento'],
] as const;

// Valores fijos (son los que llegan a Netlify); la etiqueta cambia según el idioma.
const areaOptions = [
    { value: "Civil", es: "Litigios civiles", en: "Litigation" },
    { value: "Corporativo", es: "Corporativo", en: "Corporate" },
    { value: "Inmobiliario", es: "Inmobiliario y Construcción", en: "Real estate & construction" },
    { value: "Insolvencia", es: "Derecho Concursal", en: "Insolvency" },
    { value: "Laboral", es: "Derecho Laboral", en: "Employment law" },
    { value: "Arriendo", es: "Arriendos", en: "Leases" },
    { value: "Administrativo", es: "Administrativo y Regulatorio", en: "Administrative & regulatory" },
    { value: "Otro", es: "Otro", en: "Other" },
];

const TEXTOS = {
    es: {
        // Nombre de cada paso: no se ve, lo leen los lectores de pantalla.
        pasos: ['La consulta', 'El caso', 'Sus datos'],
        // Nombre visible de cada cuadro, para el aviso "Revise el cuadro…".
        campos: {
            area: 'Materia de la consulta',
            descripcion: 'Descripción del caso',
            nombre: 'Nombre completo',
            email: 'Email',
            telefono: 'Teléfono',
            consentimiento: 'Política de Privacidad',
        } as { [key: string]: string },
        titulo: 'Conversemos',
        bajada: 'Describa su consulta en tres pasos y nos comunicaremos con usted.',
        pasosAria: 'Pasos del formulario',
        pasoAria: (n: number, label: string, done: boolean) => `Paso ${n}: ${label}${done ? ' (completado, volver)' : ''}`,
        areaPregunta: 'Seleccione la materia de su consulta',
        descripcion: 'Descripción breve del caso',
        descripcionEj: 'Indique en 4 puntos: (1) los hechos, (2) la fecha o el período en que ocurrieron, (3) las personas o empresas involucradas, (4) el objetivo que busca. Si cuenta con documentos (contrato, sentencia, mensajes), menciónelos.',
        palabras: 'palabras',
        nombre: 'Nombre completo',
        email: 'Email',
        telefono: 'Teléfono',
        consentimientoAntes: 'He leído la ',
        privacidad: 'Política de Privacidad',
        consentimientoDespues: ' y acepto ser contactado para responder esta consulta.',
        datos: 'Sus datos se utilizan únicamente para contactarlo.',
        revise: (n: number) => `Revise ${n === 1 ? 'el cuadro' : 'los cuadros'}: `,
        errorEnvio: 'No pudimos enviar su consulta. Revise su conexión e intente de nuevo, o',
        errorWhatsApp: 'escríbanos por WhatsApp',
        atras: 'Atrás',
        continuar: 'Continuar',
        procesando: 'Procesando...',
        enviar: 'Enviar consulta',
        errores: {
            nombreRequerido: 'El nombre es requerido.',
            maximo: (n: number) => `Máximo ${n} caracteres.`,
            soloLetrasNombre: 'Use solo letras en el nombre.',
            email: 'Email inválido o requerido.',
            telefonoRequerido: 'Teléfono es requerido.',
            telefono: 'Use solo números (8 a 15 dígitos).',
            area: 'Seleccione la materia de la consulta.',
            descripcionRequerida: 'La descripción es requerida.',
            signos: 'No se permiten los signos < > { } [ ] ` \\',
            enlaces: 'Por seguridad, no incluya enlaces.',
            palabras: (max: number, n: number) => `Máximo ${max} palabras (lleva ${n}).`,
            consentimiento: 'Debe aceptar los términos.',
        },
    },
    en: {
        pasos: ['Your inquiry', 'The matter', 'Your details'],
        campos: {
            area: 'Area of law',
            descripcion: 'Description of the matter',
            nombre: 'Full name',
            email: 'Email',
            telefono: 'Phone',
            consentimiento: 'Privacy Policy',
        } as { [key: string]: string },
        titulo: 'Let’s talk',
        bajada: 'Describe your matter in three steps and we will get in touch with you.',
        pasosAria: 'Form steps',
        pasoAria: (n: number, label: string, done: boolean) => `Step ${n}: ${label}${done ? ' (completed, go back)' : ''}`,
        areaPregunta: 'Select the area of law',
        descripcion: 'Brief description of the matter',
        descripcionEj: 'In 4 points: (1) the facts, (2) the date or period in which they occurred, (3) the persons or companies involved, (4) the objective you seek. If you have documents (contract, judgment, messages), please mention them.',
        palabras: 'words',
        nombre: 'Full name',
        email: 'Email',
        telefono: 'Phone',
        consentimientoAntes: 'I have read the ',
        privacidad: 'Privacy Policy (in Spanish)',
        consentimientoDespues: ' and agree to be contacted in response to this inquiry.',
        datos: 'Your details are used only to contact you.',
        revise: (n: number) => `Please check ${n === 1 ? 'this field' : 'these fields'}: `,
        errorEnvio: 'We could not send your inquiry. Please check your connection and try again, or',
        errorWhatsApp: 'write to us on WhatsApp',
        atras: 'Back',
        continuar: 'Continue',
        procesando: 'Sending...',
        enviar: 'Send inquiry',
        errores: {
            nombreRequerido: 'Name is required.',
            maximo: (n: number) => `Maximum ${n} characters.`,
            soloLetrasNombre: 'Please use letters only in the name.',
            email: 'Invalid or missing email.',
            telefonoRequerido: 'Phone is required.',
            telefono: 'Numbers only (8 to 15 digits).',
            area: 'Please select the area of law.',
            descripcionRequerida: 'A description is required.',
            signos: 'The characters < > { } [ ] ` \\ are not allowed',
            enlaces: 'For security reasons, please do not include links.',
            palabras: (max: number, n: number) => `Maximum ${max} words (currently ${n}).`,
            consentimiento: 'You must accept the terms.',
        },
    },
};

// ---- Medidas básicas de seguridad ----
// Topes de largo (también van como maxLength en cada campo).
const LIMITES = { nombre: 80, email: 120, telefono: 20, descripcion: 2000 } as const;
const MAX_PALABRAS = 300;
const contarPalabras = (texto: string) => (texto.trim() ? texto.trim().split(/\s+/).length : 0);

// Signos que no tienen uso en una consulta y sirven para inyectar código o plantillas.
const SIGNOS_PROHIBIDOS = /[<>{}[\]`\\]/;
// Enlaces y esquemas peligrosos: es lo típico del spam y de los intentos de inyección.
const ENLACES = /(https?:\/\/|www\.|javascript:|data:|vbscript:)/i;
// Solo letras (con tildes y ñ), espacios, apóstrofo, punto y guion.
const SOLO_LETRAS = /^[\p{L}\p{M}' .-]+$/u;
const EMAIL = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[A-Za-z]{2,}$/;
const TELEFONO = /^[+\d\s()-]+$/;

/** Limpia un texto antes de enviarlo: caracteres de control y signos que una planilla
 *  (Excel) interpretaría como fórmula al exportar las consultas. */
const limpiar = (texto: string, multilinea = false) => {
    const sinControl = texto.replace(multilinea ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ');
    return sinControl.trim().replace(/^[=+\-@]+/, '').trim();
};

const validateField = (name: string, data: FormData, lang: Lang): string | null => {
    const e = TEXTOS[lang].errores;
    switch (name) {
        case 'nombre':
            if (!data.nombre.trim()) return e.nombreRequerido;
            if (data.nombre.length > LIMITES.nombre) return e.maximo(LIMITES.nombre);
            return SOLO_LETRAS.test(data.nombre.trim()) ? null : e.soloLetrasNombre;
        case 'email':
            if (!data.email.trim() || data.email.length > LIMITES.email) return e.email;
            return EMAIL.test(data.email.trim()) ? null : e.email;
        case 'telefono': {
            if (!data.telefono.trim()) return e.telefonoRequerido;
            const digitos = data.telefono.replace(/\D/g, '').length;
            return TELEFONO.test(data.telefono) && digitos >= 8 && digitos <= 15 ? null : e.telefono;
        }
        case 'area':
            return areaOptions.some(o => o.value === data.area) ? null : e.area;
        case 'descripcion': {
            if (!data.descripcion.trim()) return e.descripcionRequerida;
            if (SIGNOS_PROHIBIDOS.test(data.descripcion)) return e.signos;
            if (ENLACES.test(data.descripcion)) return e.enlaces;
            const palabras = contarPalabras(data.descripcion);
            if (palabras > MAX_PALABRAS) return e.palabras(MAX_PALABRAS, palabras);
            return data.descripcion.length > LIMITES.descripcion ? e.maximo(LIMITES.descripcion) : null;
        }
        case 'consentimiento': return data.consentimiento ? null : e.consentimiento;
        default: return null;
    }
};

const inputClass = "w-full px-4 py-3.5 rounded-lg border border-white/35 bg-white/10 text-white placeholder:text-white/65 font-normal transition-colors focus:border-brand-gold focus:bg-white/15 focus:outline-2 focus:outline-brand-gold";
const labelClass = "block text-[15px] font-normal text-white";
const ErrorText: React.FC<{ msg?: string }> = ({ msg }) =>
    msg ? <p className="text-red-200 text-[13px] font-normal mt-1" role="alert">{msg}</p> : null;

interface ConsultationFormProps {
    lang?: Lang;
    /** Área que viene marcada (valor de `areaOptions`); se puede cambiar. */
    area?: string;
}

const ConsultationForm: React.FC<ConsultationFormProps> = ({ lang: langProp, area = '' }) => {
    const lang: Lang = langProp ?? 'es';
    const t = TEXTOS[lang];
    const [formData, setFormData] = useState<FormData>({
        nombre: '',
        email: '',
        telefono: '',
        area,
        descripcion: '',
        consentimiento: false,
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [status, setStatus] = useState<FormStatus>('idle');
    const [step, setStep] = useState(0);
    const direction = useRef(1);
    const stepRef = useRef<HTMLDivElement>(null);
    const firstRender = useRef(true);
    const last = STEP_FIELDS.length - 1;
    // Anti-bots: campo trampa invisible y tiempo mínimo desde que cargó la página.
    const honeypotRef = useRef<HTMLInputElement>(null);
    const cargadoEn = useRef(Date.now());
    const palabras = contarPalabras(formData.descripcion);

    // Al cambiar de paso: entrada suave y foco en el primer campo (no al cargar la página).
    useEffect(() => {
        if (firstRender.current) { firstRender.current = false; return; }
        const el = stepRef.current;
        if (!el) return;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (!reduce && typeof el.animate === 'function') {
            el.animate(
                [{ opacity: 0, transform: `translateX(${direction.current * 24}px)` }, { opacity: 1, transform: 'translateX(0)' }],
                { duration: 350, easing: 'cubic-bezier(0.22, 0.8, 0.2, 1)' }
            );
        }
        el.querySelector<HTMLElement>('input:not([type="hidden"]), textarea')?.focus({ preventScroll: true });
    }, [step]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        if (errors[name]) setErrors(prev => { const next = { ...prev }; delete next[name]; return next; });
    };

    const validateStep = (index: number): boolean => {
        const stepErrors: { [key: string]: string } = {};
        for (const field of STEP_FIELDS[index]) {
            const msg = validateField(field, formData, lang);
            if (msg) stepErrors[field] = msg;
        }
        setErrors(stepErrors);
        const primero = Object.keys(stepErrors)[0];
        if (primero) {
            // Lleva el cursor al primer cuadro con problema.
            window.setTimeout(() => {
                const el = primero === 'area'
                    ? document.querySelector<HTMLElement>(`#consulta input[name="${primero}"]`)
                    : document.getElementById(primero);
                el?.focus();
            }, 0);
        }
        return Object.keys(stepErrors).length === 0;
    };

    const goTo = (index: number) => {
        direction.current = index > step ? 1 : -1;
        setStep(index);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateStep(step)) return;

        // Pasos intermedios: "Continuar" (o Enter) avanza en vez de enviar.
        if (step < last) {
            goTo(step + 1);
            return;
        }

        // Un bot llena el campo trampa o envía en segundos: se descarta en silencio
        // (sin ir a /gracias, para no registrar una conversión falsa en Google Ads).
        if (honeypotRef.current?.value || Date.now() - cargadoEn.current < 4000) return;

        // Revalida todo antes de enviar (por si alguien manipuló un paso anterior).
        for (let i = 0; i <= last; i++) {
            if (!validateStep(i)) { goTo(i); return; }
        }

        const limpio = {
            nombre: limpiar(formData.nombre),
            email: limpiar(formData.email),
            telefono: formData.telefono.replace(/[^+\d\s()-]/g, '').trim(),
            area: formData.area,
            descripcion: limpiar(formData.descripcion, true),
            consentimiento: formData.consentimiento,
        };

        setStatus('loading');
        try {
            const respuesta = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encode({ "form-name": "consulta", ...limpio })
            });
            // fetch solo falla sin conexión: si Netlify rechaza el envío, hay que avisar y no ir a /gracias.
            if (!respuesta.ok) throw new Error(`Netlify respondió ${respuesta.status}`);

            trackFormSubmission(formData);

            // Navegación a URL limpia /gracias
            window.history.pushState({}, '', '/gracias');
            window.dispatchEvent(new PopStateEvent('popstate'));

        } catch (error) {
            setStatus('error');
            trackFormSubmissionError(error);
        }
    };

    return (
        <section id="consulta" className="consulta-fondo relative isolate py-16 sm:py-24 lg:py-28 overflow-hidden text-white">
            {/* Teléfono: recorte de la misma foto (mismo encuadre y altura en píxeles), con la mitad del peso. */}
            <picture>
            <source media="(max-width: 559.98px)" srcSet="/lago-llanquihue-movil.webp" />
            <img
                src={IMAGENES.llanquihue.src}
                alt={IMAGENES.llanquihue.alt[lang]}
                width={IMAGENES.llanquihue.width}
                height={IMAGENES.llanquihue.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 w-full h-full object-cover object-[30%_50%] lg:object-[50%_40%]"
            />
            </picture>
            <div className="container mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_34rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_38rem] xl:gap-16">
                <div className="mb-8 lg:mb-0">
                    <h2 className="text-4xl sm:text-5xl xl:text-6xl font-normal font-baskerville tracking-tight not-italic">
                        {t.titulo}
                    </h2>
                    <p className="mt-4 lg:mt-6 max-w-[26rem] text-base lg:text-lg leading-relaxed">{t.bajada}</p>
                </div>

                <div className="vidrio-denso rounded-2xl p-5 sm:p-10">
                    {/* Progreso: una barra por paso. Se puede volver a un paso ya hecho, no saltar adelante. */}
                    <ol className="grid grid-cols-3 gap-3 mb-8" aria-label={t.pasosAria}>
                        {t.pasos.map((label, i) => {
                            const done = i < step;
                            const current = i === step;
                            return (
                                <li key={label}>
                                    <button
                                        type="button"
                                        onClick={() => done && goTo(i)}
                                        disabled={!done}
                                        aria-current={current ? 'step' : undefined}
                                        aria-label={t.pasoAria(i + 1, label, done)}
                                        className={`block w-full py-3 ${done ? 'cursor-pointer' : 'cursor-default'}`}
                                    >
                                        <span className="block h-[3px] bg-white/25 overflow-hidden">
                                            <span
                                                className="block h-full bg-brand-gold transition-[width] duration-500 ease-out"
                                                style={{ width: done || current ? '100%' : '0%' }}
                                            />
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>

                    <form name="consulta" onSubmit={handleSubmit} noValidate data-netlify="true" netlify-honeypot="bot-field">
                        <input type="hidden" name="form-name" value="consulta" />
                        {/* Campo trampa: invisible para las personas; si un bot lo llena, la consulta se descarta. */}
                        <p className="hidden" aria-hidden="true">
                            <label>No llenar: <input ref={honeypotRef} name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                        </p>

                        <div ref={stepRef} className="space-y-6 min-h-[18rem]">
                            {step === 0 && (
                                <>
                                    <fieldset className="space-y-3">
                                        <legend className={`${labelClass} mb-3`}>{t.areaPregunta}{'\u00a0'}<span className="text-white/75">*</span></legend>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {areaOptions.map(option => {
                                                const selected = formData.area === option.value;
                                                return (
                                                    <label
                                                        key={option.value}
                                                        className={`flex items-center justify-center text-center px-3 py-3.5 rounded-lg border text-sm cursor-pointer transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white has-[:focus-visible]:outline-offset-2 ${
                                                            selected ? 'border-brand-gold bg-brand-gold text-brand-black font-semibold' : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                                                        }`}
                                                    >
                                                        <input type="radio" name="area" value={option.value} checked={selected} onChange={handleChange} className="sr-only" />
                                                        {option[lang]}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                        <ErrorText msg={errors.area} />
                                    </fieldset>
                                </>
                            )}

                            {step === 1 && (
                                <div className="space-y-2">
                                    <label htmlFor="descripcion" className={labelClass}>{t.descripcion}{'\u00a0'}<span className="text-white/75">*</span></label>
                                    <textarea id="descripcion" name="descripcion" value={formData.descripcion} onChange={handleChange} required rows={7} maxLength={LIMITES.descripcion} placeholder={t.descripcionEj} className={`${inputClass} resize-none`}></textarea>
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <ErrorText msg={errors.descripcion} />
                                        </div>
                                        <p className={`shrink-0 text-[13px] font-normal tabular-nums ${palabras > MAX_PALABRAS ? 'text-red-200' : 'text-white/75'}`} aria-live="polite">
                                            {palabras} / {MAX_PALABRAS} {t.palabras}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <>
                                    <div className="space-y-2">
                                        <label htmlFor="nombre" className={labelClass}>{t.nombre}{'\u00a0'}<span className="text-white/75">*</span></label>
                                        <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required maxLength={LIMITES.nombre} autoComplete="name" className={inputClass} />
                                        <ErrorText msg={errors.nombre} />
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="email" className={labelClass}>{t.email}{'\u00a0'}<span className="text-white/75">*</span></label>
                                            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required maxLength={LIMITES.email} autoComplete="email" className={inputClass} />
                                            <ErrorText msg={errors.email} />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="telefono" className={labelClass}>{t.telefono}{'\u00a0'}<span className="text-white/75">*</span></label>
                                            <input type="tel" id="telefono" name="telefono" value={formData.telefono} onChange={handleChange} required maxLength={LIMITES.telefono} inputMode="tel" autoComplete="tel" className={inputClass} />
                                            <ErrorText msg={errors.telefono} />
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 pt-1">
                                        <input type="checkbox" id="consentimiento" name="consentimiento" checked={formData.consentimiento} onChange={handleChange} required className="mt-0.5 w-5 h-5 shrink-0 accent-brand-gold cursor-pointer" />
                                        <div className="space-y-1">
                                            <label htmlFor="consentimiento" className="text-sm leading-relaxed text-white cursor-pointer">
                                                {t.consentimientoAntes}<a href="/privacidad" role="button" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/privacidad'); window.dispatchEvent(new PopStateEvent('popstate')); }} className="underline underline-offset-2 hover:text-white/75 transition-colors">{t.privacidad}</a>{t.consentimientoDespues}{'\u00a0'}<span className="text-white/75">*</span>
                                            </label>
                                            <p className="text-[13px] text-white/75">{t.datos}</p>
                                            {errors.consentimiento && <span className="block text-red-200 text-[13px] font-normal" role="alert">{errors.consentimiento}</span>}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {Object.keys(errors).length > 0 && (
                          <div className="mt-6 bg-amber-50 text-amber-900 p-4 rounded-lg text-sm" role="alert">
                            <strong className="font-normal">{t.revise(Object.keys(errors).length)}</strong>
                            {Object.keys(errors).map(k => t.campos[k] || k).join(', ')}.
                          </div>
                        )}

                        {status === 'error' && (
                          <div className="mt-6 bg-white text-brand-black p-4 rounded-lg text-center text-sm" role="alert">
                            {t.errorEnvio}{' '}
                            <a
                                href="https://wa.me/56977646224"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-normal text-[#8A6707] underline hover:text-brand-black transition-colors"
                                onClick={() => {
                                    if (typeof (window as any).gtag === 'function') {
                                        (window as any).gtag('event', 'conversion', {
                                            'send_to': 'AW-18229137722/JKXKCOXx5MkcELqiqvRD',
                                            'value': 1.0,
                                            'currency': 'CLP'
                                        });
                                    }
                                }}
                            >
                                {t.errorWhatsApp}
                            </a>.
                          </div>
                        )}

                        {/* Navegación entre pasos */}
                        <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
                            {step > 0 ? (
                                <button
                                    type="button"
                                    onClick={() => goTo(step - 1)}
                                    className="inline-flex items-center justify-center px-6 py-4 sm:pl-0 text-sm font-normal text-white/80 hover:text-white transition-colors cursor-pointer"
                                >
                                    {t.atras}
                                </button>
                            ) : <span className="hidden sm:block" />}

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 text-base font-bold rounded-lg bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {step < last ? t.continuar : status === 'loading' ? t.procesando : t.enviar}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
};

export default ConsultationForm;
