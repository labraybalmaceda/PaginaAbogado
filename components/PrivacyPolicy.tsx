import React, { useEffect } from 'react';
import Header from './Header';
import { abrirCookies } from './CookieBanner';

// Preguntas y respuestas, como la de Barros & Errázuriz, a la medida de lo que el sitio recibe (29-12-2026). Revisada contra la Ley 19.628 vigente.
// shortcut: no trae lo que pide el art. 14 ter de la Ley 21.719 (representante legal, domicilio
// y medidas de seguridad); agregarlo antes del 15-10-2027, cuando entra en vigencia (Ley 21.855).
const LEY_19628 = 'https://www.bcn.cl/leychile/navegar?idNorma=141599';
const enlace = 'text-[#8A6707] underline underline-offset-2 hover:text-brand-black';

const PrivacyPolicy: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleBack = (e: React.MouseEvent) => {
        e.preventDefault();
        window.history.pushState({}, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
    };

    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans pb-20">
            <Header variant="solid" />

            <main className="container mx-auto px-4 max-w-3xl pt-32 sm:pt-40">
                <h1 className="text-3xl sm:text-4xl font-normal text-brand-black mb-8 font-baskerville not-italic border-b-2 border-brand-gold pb-4">
                    Política de Privacidad
                </h1>
                
                <div className="prose prose-sm sm:prose-base max-w-none text-gray-600 space-y-8 leading-relaxed">
                    <p>Esta Política de Privacidad informa qué datos personales trata Labra & Balmaceda Abogados a través del sitio web labraybalmaceda.cl, para qué los utiliza y qué derechos tiene su titular.</p>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Quién es el responsable de los datos?</h2>
                        <p>El responsable del tratamiento es Labra & Balmaceda Abogados. El correo de contacto es <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué datos personales tratamos?</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Datos de la consulta:</strong> nombre, correo electrónico, teléfono, materia y descripción del caso. Los entrega voluntariamente quien completa el formulario o escribe por correo o WhatsApp.</li>
                            <li><strong>Datos de uso del sitio web:</strong> tipo de navegador, páginas visitadas, fecha y duración de la visita, y dirección IP.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Para qué los utilizamos?</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Los datos de la consulta, para responderla, contactar a la persona y coordinar una reunión. La base legal es su consentimiento.</li>
                            <li>Los datos de uso, para conocer cuántas visitas recibe el sitio, qué páginas se consultan y qué resultado tienen los anuncios.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué cookies utilizamos?</h2>
                        <p>Utilizamos cookies de Google, de análisis y de publicidad, que se instalan solo si la persona las acepta. Si las rechaza, puede seguir navegando con normalidad y Google recibe únicamente datos técnicos de la visita, sin cookies. La elección puede cambiarse en <button type="button" onClick={abrirCookies} className={`${enlace} cursor-pointer`}>configurar cookies</button>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Durante cuánto tiempo conservamos los datos?</h2>
                        <p>Los datos de la consulta se conservan por el tiempo necesario para responderla y hasta por 12 meses, salvo que se inicie una relación profesional o que la ley exija un plazo mayor.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿A quién comunicamos los datos?</h2>
                        <p>Los datos no se venden ni se arriendan. Pueden acceder a ellos los proveedores de servicios tecnológicos que permiten operar el sitio y recibir las consultas, dentro o fuera de Chile, y las autoridades cuando la ley lo exija.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué derechos tiene el titular y cómo los ejerce?</h2>
                        <p>Conforme a la <a href={LEY_19628} target="_blank" rel="noopener noreferrer" className={enlace}>Ley N° 19.628</a>, puede solicitar sin costo información sobre sus datos, su modificación, cancelación o bloqueo, y revocar su consentimiento. La solicitud se envía a <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a>.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cambios en la Política de Privacidad</h2>
                        <p>Esta política puede actualizarse cuando cambie el sitio o la ley. La versión vigente es la publicada en esta página.</p>
                    </section>

                    <p>Última actualización: <time dateTime="2027-01-03">3 de enero de 2027</time>.</p>
                </div>

                <div className="mt-16 text-center">
                    <a href="/" onClick={(e) => { e.preventDefault(); handleBack(e); }} className="inline-block px-10 py-4 bg-brand-black text-white font-normal rounded-xl hover:bg-brand-gold hover:text-brand-black transition shadow-lg text-xs">
                        Volver al Inicio
                    </a>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPolicy;