import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import ContactCTA from './ContactCTA';

// Página /nosotros: presentación del estudio y preguntas frecuentes (antes en la portada).
// Las preguntas se declaran con su texto plano (`text`) para el FAQPage del JSON-LD.

const SITE = 'https://labraybalmaceda.cl';
const PAGE = `${SITE}/nosotros`;

const AREAS = [
    { path: '/abogado-corporativo-puerto-montt', label: 'derecho corporativo' },
    { path: '/asesoria-legal-empresas-puerto-montt', label: 'asesoría legal permanente para empresas' },
    { path: '/abogado-civil-puerto-montt', label: 'litigios civiles y comerciales' },
    { path: '/abogado-insolvencia-puerto-montt', label: 'derecho concursal' },
    { path: '/abogado-inmobiliario-puerto-montt', label: 'asuntos inmobiliarios y de construcción' },
    { path: '/abogado-administrativo-puerto-montt', label: 'derecho administrativo y regulatorio' },
    { path: '/abogado-laboral-puerto-montt', label: 'derecho laboral' },
    { path: '/abogado-arriendo-puerto-montt', label: 'arriendos' },
    { path: '/abogado-familia-puerto-montt', label: 'derecho de familia' },
];

const irA = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
};

const enlace = 'underline underline-offset-2 hover:text-brand-gold transition-colors';

const DOCUMENTOS = [
    ['Corporativo y reestructuración', 'escrituras y estatutos vigentes, pactos entre socios, poderes y últimos estados financieros.'],
    ['Asesoría mensual y laboral', 'contratos de trabajo, reglamento interno, citaciones o actas de la Dirección del Trabajo y contratos por revisar.'],
    ['Litigios civiles y comerciales', 'contratos, facturas, pagarés, cheques, correos y comprobantes de pago.'],
    ['Arriendos e inmobiliario', 'contratos de arriendo o de construcción, títulos de dominio, certificados y comprobantes de pago.'],
    ['Derecho concursal', 'nómina de deudas y acreedores, balances, inventario de bienes y juicios o cobranzas en curso.'],
];

const FAQS = [
    {
        question: '¿Cuánto cuesta una asesoría legal?',
        text: 'La primera consulta se solicita mediante el formulario del sitio. En ella se revisa el caso y se informan las alternativas disponibles, los documentos necesarios y los pasos siguientes. Si se decide continuar, se entrega un presupuesto por escrito según la materia y el alcance del encargo, con los honorarios y los gastos asociados.',
        answer: (
            <>
                <p className="mb-3">
                    La primera consulta se solicita mediante el{' '}
                    <a href="/#consulta" onClick={irA('/#consulta')} className={enlace}>formulario siguiente</a>.
                </p>
                <p className="mb-3">En ella se revisa el caso y se informan las alternativas disponibles, los documentos necesarios y los pasos siguientes.</p>
                <p>Si se decide continuar, se entrega un <strong>presupuesto por escrito</strong> según la materia y el alcance del encargo, con los honorarios y los gastos asociados.</p>
            </>
        ),
    },
    {
        question: '¿Qué documentos conviene preparar para la primera consulta?',
        text: 'Depende de la materia. Corporativo y reestructuración: ' + DOCUMENTOS[0][1] + ' Asesoría mensual y laboral: ' + DOCUMENTOS[1][1] + ' Litigios civiles y comerciales: ' + DOCUMENTOS[2][1] + ' Arriendos e inmobiliario: ' + DOCUMENTOS[3][1] + ' Derecho concursal: ' + DOCUMENTOS[4][1] + ' Si falta alguno, en la consulta se indica cuáles reunir.',
        answer: (
            <>
                <p className="mb-3">Los que se indican abajo, según la materia. Si falta alguno, en la consulta se indica cuáles reunir.</p>
                <ul className="space-y-2">
                    {DOCUMENTOS.map(([materia, docs]) => (
                        <li key={materia}><strong>{materia}:</strong> {docs}</li>
                    ))}
                </ul>
            </>
        ),
    },
    {
        question: '¿Cuánto tiempo puede durar un proceso judicial?',
        text: 'Plazos referenciales, que varían según el tribunal y la tramitación. Civil (juicio ordinario): el promedio nacional bordea los 14 a 18 meses hasta la sentencia definitiva. Juicios de arriendo: con procedimiento monitorio, por lo general entre 4 y 6 meses; si hay oposición o incidencias, pueden superar los 8 a 12 meses. En la primera consulta se entrega una estimación más precisa según el caso y el tribunal competente.',
        answer: (
            <>
                <p className="mb-3">Plazos referenciales, que varían según el tribunal y la tramitación:</p>
                <ul className="space-y-2 mb-3">
                    <li><strong>Civil (juicio ordinario):</strong> el promedio nacional bordea los 14 a 18 meses hasta la sentencia definitiva.</li>
                    <li><strong>Juicios de arriendo:</strong> con procedimiento monitorio, por lo general entre 4 y 6 meses. Si hay oposición o incidencias, pueden superar los 8 a 12 meses.</li>
                </ul>
                <p>En la primera consulta se entrega una estimación más precisa según el caso y el tribunal competente.</p>
            </>
        ),
    },
    {
        question: '¿Atienden casos en toda la Región de Los Lagos?',
        text: 'Sí. La atención se concentra en Puerto Varas y Puerto Montt, y también se tramitan causas en otras comunas de la región, según el asunto.',
        answer: <p>Sí. La atención se concentra en Puerto Varas y Puerto Montt, y también se tramitan causas en otras comunas de la región, según el asunto.</p>,
    },
];

const h2 = 'relative text-xl sm:text-[22px] font-bold font-baskerville text-brand-black mt-16 sm:mt-20 mb-6 pt-6 before:absolute before:top-0 before:left-0 before:w-10 before:h-px before:bg-brand-gold';

const SCHEMA = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'AboutPage',
            '@id': `${PAGE}#webpage`,
            url: PAGE,
            name: 'Nosotros | Labra & Balmaceda Abogados',
            inLanguage: 'es-CL',
            isPartOf: { '@id': `${SITE}/#website` },
            about: { '@id': `${SITE}/#estudio` },
            breadcrumb: { '@id': `${PAGE}#breadcrumb` },
            mainEntity: { '@id': `${PAGE}#faq` },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': `${PAGE}#breadcrumb`,
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
                { '@type': 'ListItem', position: 2, name: 'Nosotros', item: PAGE },
            ],
        },
        {
            '@type': 'FAQPage',
            '@id': `${PAGE}#faq`,
            mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.text },
            })),
        },
    ],
};

const NosotrosPage: React.FC = () => (
    <>
        <Seo
            title="Nosotros | Labra & Balmaceda Abogados"
            description="Labra & Balmaceda Abogados: estudio jurídico en Puerto Varas y Puerto Montt para empresas y personas de la Región de Los Lagos. Quiénes somos y preguntas frecuentes."
            path="/nosotros"
            jsonLd={SCHEMA}
        />

        <ServiceShell title={<>Nosotros</>} fotoLimpia>
            <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                <p>
                    Labra & Balmaceda Abogados es un estudio profesional con presencia en Puerto Varas y en otras comunas de la Región de Los Lagos. Su conocimiento
                    de los tribunales de la región permite asesorar a empresas y personas en diversas materias y controversias, las cuales se trabajan con la mirada
                    puesta en lo que el cliente necesita resolver.
                </p>
                <p>
                    Representamos a nuestros clientes en{' '}
                    {AREAS.map((a, i) => (
                        <React.Fragment key={a.path}>
                            <a href={a.path} onClick={irA(a.path)} className={enlace}>{a.label}</a>
                            {i < AREAS.length - 2 ? ', ' : i === AREAS.length - 2 ? ' y ' : '.'}
                        </React.Fragment>
                    ))}
                </p>
            </div>

            <h2 className={h2}>Cómo trabajamos</h2>
            <div className="border-t border-gray-200 divide-y divide-gray-200 text-[15px] sm:text-base leading-[1.8] text-gray-700 [&>p]:py-6 [&>p>strong:first-child]:block [&>p>strong:first-child]:font-baskerville [&>p>strong:first-child]:text-brand-black [&>p>strong:first-child]:text-[17px] [&>p>strong:first-child]:mb-2">
                <p>
                    <strong>Conocimiento local.</strong> Las causas se tramitan ante los tribunales de la Región de Los Lagos, y el estudio conoce el criterio
                    con que resuelven y fallan. Ese conocimiento se usa para plantear la estrategia desde el primer día.
                </p>
                <p>
                    <strong>Comunicación directa.</strong> Quien consulta trata directamente con el abogado que lleva su caso y es informado de cada actuación
                    relevante. No necesita averiguar cómo va su causa: se le informa.
                </p>
                <p>
                    <strong>Análisis previo.</strong> Antes de definir la estrategia se estudian los antecedentes y se exponen los riesgos y las alternativas.
                    La decisión de litigar, negociar o no actuar la toma el cliente, con la información completa.
                </p>
                <p>
                    <strong>Transparencia.</strong> Los honorarios y el alcance del encargo se acuerdan por escrito antes de iniciar el trabajo, y los gastos
                    de terceros, como receptor judicial o notaría, se informan antes de incurrir en ellos. El cliente sabe qué paga y por qué.
                </p>
            </div>

            <h2 className={h2}>Preguntas frecuentes</h2>
            <FaqAccordion items={FAQS.map(({ question, answer }) => ({ question, answer }))} />

            <div className="mt-16 sm:mt-20 pt-10 border-t border-gray-200 text-center">
                <ContactCTA source="Landing Nosotros" />
            </div>
        </ServiceShell>
    </>
);

export default NosotrosPage;
