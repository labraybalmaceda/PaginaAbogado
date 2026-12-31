import React, { useEffect } from 'react';
import Header from './Header';
import { abrirCookies } from './CookieBanner';

// Ordenada según lo que hace la persona (consultar, visitar) y revisada el 31-12-2026 contra la Ley 19.628 vigente,
// el código del sitio y lo que reciben Netlify y Google.
// shortcut: antes del 15-10-2027 (Ley 21.719, art. 14 ter) agregar la base de licitud, las garantías de la
// transferencia fuera de Chile, el plazo de los datos de uso y el universo de personas. No exige RUT ni domicilio si hay correo.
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
                    <p>Labra & Balmaceda Abogados utiliza sus datos personales para responder la consulta que usted envía y, si contrata al estudio, para prestarle el servicio legal. Esos datos no se venden. Si quiere conocerlos, corregirlos o pedir que se eliminen, escriba a <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a> con el asunto «Datos personales».</p>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Responsable</h2>
                        <p>Responsable de los datos: Renato Labra León. Domicilio: Bosque Menta N° 42, Puerto Varas. Correo para solicitudes sobre datos personales: <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a>. Teléfono: <a href="tel:+56977646224" className={enlace}>+56 9 7764 6224</a>. Esta política se aplica al sitio labraybalmaceda.cl y a las consultas que se reciben por él. Los antecedentes que usted confíe al estudio están protegidos, además, por el secreto profesional.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cuando usted envía una consulta</h2>
                        <p>El estudio recibe su nombre, correo electrónico, teléfono, materia y descripción del caso. Usted entrega esos datos al completar el formulario o al escribir por correo o WhatsApp.</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li><strong>Uso:</strong> responder la consulta, comunicarse con usted y coordinar una reunión. No se utilizan para enviarle publicidad.</li>
                            <li><strong>Plazo:</strong> se conservan hasta por 12 meses desde el último contacto, salvo que usted contrate al estudio o que la ley exija un plazo mayor.</li>
                        </ul>
                        <p className="mt-3">Para una primera consulta basta un resumen del caso. Se recomienda no incluir información de salud ni otros datos sensibles, y mencionar a otras personas solo si es necesario para entender la situación.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cuando usted visita el sitio</h2>
                        <p>En toda visita, el servicio que aloja el sitio recibe la dirección IP (el número que identifica la conexión a internet) y el tipo de navegador. Sin esos datos la página no podría mostrarse.</p>
                        <p className="mt-3">Si usted acepta todas las cookies, Google mide además las páginas visitadas, la fecha y duración de la visita, las acciones en el sitio, el tipo de dispositivo y la ciudad aproximada. Con ello el estudio conoce cuántas visitas recibe, qué páginas se consultan y qué resultado tienen sus anuncios.</p>
                        <p className="mt-3">El sitio no adopta decisiones automatizadas sobre las personas ni autoriza a Google a mostrarle anuncios personalizados a partir de su visita.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cookies y cómo cambiar su elección</h2>
                        <p>Las cookies son pequeños archivos que un sitio guarda en el navegador. Si usted acepta todas, se instalan dos tipos de cookies de Google:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li><strong>De análisis</strong> (Google Analytics, con nombres que comienzan por «_ga»): miden las visitas y duran hasta dos años.</li>
                            <li><strong>De publicidad</strong> (Google Ads, con nombres que comienzan por «_gcl»): miden el resultado de los anuncios y duran hasta 90 días.</li>
                        </ul>
                        <p className="mt-3">Google también puede usar cookies de sus propios dominios, que se borran desde la configuración del navegador. En los artículos del blog se carga, además, su botón para añadir el sitio a las fuentes preferidas.</p>
                        <p className="mt-3">Si usted elige «Solo necesarias», o mientras no elija, el sitio funciona con normalidad y no carga esas herramientas de Google. En ese caso, el navegador guarda únicamente lo necesario para el funcionamiento del sitio, como su propia elección.</p>
                        <p className="mt-3">Puede cambiarla en cualquier momento en <button type="button" onClick={abrirCookies} className={`${enlace} cursor-pointer`}>configurar cookies</button>. Al volver a «Solo necesarias», la medición se detiene y se borran las cookies que Google haya instalado en este sitio.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Quiénes más reciben los datos</h2>
                        <p>Los datos no se publican, no se venden ni se arriendan. Los reciben solo los proveedores que el estudio necesita para funcionar:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li><strong>Netlify:</strong> aloja el sitio y recibe las consultas del formulario.</li>
                            <li><strong>Google:</strong> presta el correo electrónico del estudio y, si usted aceptó todas las cookies, mide las visitas y los anuncios.</li>
                            <li><strong>WhatsApp:</strong> interviene cuando usted elige escribir por ese medio, según las condiciones de ese servicio.</li>
                        </ul>
                        <p className="mt-3">Estos proveedores operan también fuera de Chile, por lo que los datos pueden almacenarse o procesarse en otros países, como Estados Unidos.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Reserva y seguridad</h2>
                        <p>El sitio funciona con una conexión cifrada, que protege la información mientras se envía. Quienes trabajan con los datos de las consultas están obligados a guardar secreto sobre ellos, incluso después de dejar esa función (art. 7 de la Ley N° 19.628).</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Sus derechos</h2>
                        <p>Conforme a la <a href={LEY_19628} target="_blank" rel="noopener noreferrer" className={enlace}>Ley N° 19.628</a>, usted puede:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-3">
                            <li>Conocer qué datos suyos tiene el estudio, de dónde provienen, para qué se usan y a quién se comunican.</li>
                            <li>Pedir que se corrijan si son erróneos o están incompletos.</li>
                            <li>Pedir que se eliminen, o que se bloqueen, es decir, que se suspenda su uso por un tiempo.</li>
                            <li>Oponerse a que se usen con fines de publicidad, investigación de mercado o encuestas.</li>
                            <li>Revocar por escrito su autorización, sin efecto sobre lo ya realizado.</li>
                        </ul>
                        <p className="mt-3">Para ejercerlos, basta escribir a <a href="mailto:contacto@labraybalmaceda.cl" className={enlace}>contacto@labraybalmaceda.cl</a>, con el asunto «Datos personales», e indicar su nombre, los datos de que se trata y lo que solicita. Si no hay respuesta en dos días hábiles, o si la solicitud se rechaza, usted puede reclamar ante el juez de letras en lo civil del domicilio del responsable (art. 16).</p>
                        <p className="mt-3">El 15 de octubre de 2027 comienza a regir la <a href={LEY_21719} target="_blank" rel="noopener noreferrer" className={enlace}>Ley N° 21.719</a>. Desde esa fecha, en los casos que ella señala, se amplía el derecho de oposición y se agrega el de portabilidad, que permite recibir una copia de los datos entregados para llevarlos a otro servicio. El estudio deberá responder las solicitudes en 30 días corridos, prorrogables una vez hasta por otros 30, y el reclamo se presentará ante la Agencia de Protección de Datos Personales.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-brand-black mb-3 font-baskerville">Cambios en esta política</h2>
                        <p>Esta política puede actualizarse cuando cambie el sitio o la ley. La versión vigente es la publicada en esta página. Si se quisiera dar a los datos ya recibidos un uso distinto, el estudio le pedirá antes una nueva autorización.</p>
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