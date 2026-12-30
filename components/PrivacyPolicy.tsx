import React, { useEffect } from 'react';
import Header from './Header';
import { abrirCookies } from './CookieBanner';

// Preguntas y respuestas, como la de Barros & Errázuriz, a la medida de lo que el sitio recibe (29-12-2026). Revisada contra la Ley 19.628 vigente.
// Ampliada el 30-12-2026 (proveedores, seguridad, plazos de respuesta y derechos de la Ley 21.719).
// shortcut: falta el representante legal y el domicilio que pide el art. 14 ter de la Ley 21.719;
// agregarlos antes del 15-10-2027, cuando entra en vigencia (Ley 21.855), y rehacer el párrafo de esa ley.
const LEY_19628 = 'https://www.bcn.cl/leychile/navegar?idNorma=141599';
const LEY_21719 = 'https://www.bcn.cl/leychile/navegar?idNorma=1209272';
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
                    <p>Esta Política de Privacidad explica qué datos personales recibe Labra & Balmaceda Abogados a través del sitio web labraybalmaceda.cl, para qué los utiliza y cómo puede su titular controlar ese uso.</p>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Quién es el responsable de los datos?</h2>
                        <p>El responsable del tratamiento es Labra & Balmaceda Abogados. Toda solicitud sobre datos personales puede enviarse a <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a>.</p>
                        <p className="mt-3">Esta política se aplica al sitio y a las consultas que se reciben por él. Si la persona contrata al estudio, los antecedentes de su caso quedan además protegidos por el secreto profesional.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué datos personales tratamos?</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Datos de la consulta:</strong> nombre, correo electrónico, teléfono, materia y descripción del caso. Los entrega voluntariamente quien completa el formulario o escribe por correo o WhatsApp.</li>
                            <li><strong>Datos de uso del sitio web:</strong> tipo de navegador, páginas visitadas, fecha y duración de la visita, y dirección IP. Los entrega el navegador durante la visita.</li>
                        </ul>
                        <p className="mt-3">Para una primera consulta basta un resumen del caso. Se recomienda no incluir información de salud ni otros datos sensibles, y mencionar a terceros solo si es necesario para entender el problema.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Para qué los utilizamos?</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Los datos de la consulta, para responderla, contactar a la persona y coordinar una reunión. La base legal es la autorización que otorga al enviarla.</li>
                            <li>Los datos de uso, para conocer cuántas visitas recibe el sitio, qué páginas se consultan y qué resultado tienen los anuncios. Esa medición se hace solo con el consentimiento de la persona.</li>
                        </ul>
                        <p className="mt-3">Los datos de la consulta no se utilizan para enviar publicidad, y el sitio no adopta decisiones automatizadas sobre las personas.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué cookies utilizamos?</h2>
                        <p>Con el consentimiento de la persona, el sitio instala dos tipos de cookies de Google:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li><strong>De análisis</strong> (Google Analytics, con nombres que comienzan por «_ga»): miden las visitas.</li>
                            <li><strong>De publicidad</strong> (Google Ads, con nombres que comienzan por «_gcl»): miden el resultado de los anuncios.</li>
                        </ul>
                        <p className="mt-3">Si las rechaza, o mientras no elija, el sitio funciona con normalidad y no carga esas herramientas de Google. En ese caso, el navegador guarda únicamente lo necesario para el funcionamiento del sitio, como la propia elección, que puede cambiarse en cualquier momento en <button type="button" onClick={abrirCookies} className={`${enlace} cursor-pointer`}>configurar cookies</button>. Al volver a «Solo necesarias», la medición se detiene y se borran las cookies que Google haya instalado en este sitio.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿A quién comunicamos los datos?</h2>
                        <p>Los datos no se venden ni se arriendan. Pueden acceder a ellos:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li>Los proveedores tecnológicos que alojan el sitio y permiten recibir las consultas.</li>
                            <li>Google, respecto de los datos de uso del sitio, si la persona aceptó todas las cookies.</li>
                            <li>WhatsApp, cuando la persona elige escribir por ese medio, según las condiciones de ese servicio.</li>
                            <li>Los tribunales y demás autoridades, cuando la ley lo exija.</li>
                        </ul>
                        <p className="mt-3">Algunos de estos proveedores operan fuera de Chile, por lo que los datos pueden almacenarse o procesarse en otros países.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Durante cuánto tiempo conservamos los datos?</h2>
                        <p>Los datos de la consulta se conservan por el tiempo necesario para responderla y hasta por 12 meses, salvo que se inicie una relación profesional o que la ley exija un plazo mayor.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Cómo protegemos los datos?</h2>
                        <p>El sitio funciona con una conexión cifrada, que protege la información mientras se envía. Quienes trabajan con los datos de las consultas están obligados a guardar secreto sobre ellos, incluso después de dejar esa función (art. 7 de la Ley N° 19.628).</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">¿Qué derechos tiene el titular y cómo los ejerce?</h2>
                        <p>Conforme a la <a href={LEY_19628} target="_blank" rel="noopener noreferrer" className={enlace}>Ley N° 19.628</a>, toda persona puede, sin costo:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li>Conocer qué datos suyos tenemos, de dónde provienen, para qué se usan y a quién se comunican.</li>
                            <li>Pedir que se corrijan si son erróneos o están incompletos.</li>
                            <li>Pedir que se eliminen o se bloqueen.</li>
                            <li>Revocar por escrito su autorización, sin efecto sobre lo ya realizado.</li>
                        </ul>
                        <p className="mt-3">Para ejercerlos, basta escribir a <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a> e indicar el nombre, los datos de que se trata y lo que se solicita. Si no hay respuesta en dos días hábiles, o si la solicitud se rechaza, puede reclamarse ante el juez de letras en lo civil (art. 16).</p>
                        <p className="mt-3">El 15 de octubre de 2027 comienza a regir la <a href={LEY_21719} target="_blank" rel="noopener noreferrer" className={enlace}>Ley N° 21.719</a>. Desde esa fecha se podrá también ejercer el derecho de oposición y el de portabilidad, es decir, recibir los datos en un formato que permita llevarlos a otro servicio. Las solicitudes deberán responderse en 30 días corridos, prorrogables una vez, y se podrá reclamar ante la Agencia de Protección de Datos Personales.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cambios en la Política de Privacidad</h2>
                        <p>Esta política puede actualizarse cuando cambie el sitio o la ley. La versión vigente es la publicada en esta página. Si se quisiera dar a los datos ya recibidos un uso distinto, se pedirá antes una nueva autorización.</p>
                    </section>

                    <p>Versión 2, vigente desde el <time dateTime="2026-12-31">31 de diciembre de 2026</time>.</p>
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