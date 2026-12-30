import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';

// Página /nosotros: presentación del estudio y preguntas frecuentes (antes en la portada).
// Las preguntas se declaran con su texto plano (`text`) para el FAQPage del JSON-LD.
// `text` debe decir lo mismo que la respuesta visible (`answer`): si cambia una, cambia la otra.

const SITE = 'https://labraybalmaceda.cl';
const PAGE = `${SITE}/nosotros`;

const AREAS = [
    // Mismo orden de la portada. Familia queda fuera por ahora (decisión del 29-12-2026).
    { path: '/abogado-civil-puerto-montt', label: 'litigios civiles y comerciales' },
    { path: '/abogado-corporativo-puerto-montt', label: 'derecho corporativo' },
    { path: '/abogado-inmobiliario-puerto-montt', label: 'asuntos inmobiliarios y de construcción' },
    { path: '/abogado-insolvencia-puerto-montt', label: 'derecho concursal' },
    { path: '/abogado-laboral-puerto-montt', label: 'derecho laboral' },
    { path: '/abogado-arriendo-puerto-montt', label: 'arriendos' },
    { path: '/abogado-administrativo-puerto-montt', label: 'derecho administrativo y regulatorio' },
];

const irA = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
};

const enlace = 'underline underline-offset-2 hover:text-[#8A6707] transition-colors';

const DOCUMENTOS = [
    ['Litigios civiles y comerciales', 'contratos, facturas, pagarés, cheques, correos y comprobantes de pago.'],
    ['Corporativo y reestructuración', 'escrituras y estatutos vigentes, pactos entre socios, poderes y últimos estados financieros.'],
    ['Arriendos e inmobiliario', 'contratos de arriendo o de construcción, títulos de dominio, certificados y comprobantes de pago.'],
    ['Derecho concursal', 'nómina de deudas y acreedores, balances, inventario de bienes y juicios o cobranzas en curso.'],
    ['Derecho laboral', 'contratos de trabajo, reglamento interno, citaciones o actas de la Dirección del Trabajo y contratos por revisar.'],
];

const DURACION = 'La duración varía según el tribunal, la tramitación y la materia debatida. En la primera consulta se entrega una estimación más precisa según el caso y el tribunal competente.';
const REGION = 'Sí. La atención se concentra en Puerto Varas y Puerto Montt, y también se tramitan causas en otras comunas de la región, según el asunto.';

const FAQS = [
    {
        question: '¿Cuánto cuesta una asesoría legal?',
        text: 'La primera consulta se solicita mediante el formulario siguiente. En ella se revisa el caso y se informan las alternativas disponibles, los documentos necesarios y los pasos siguientes. Si se decide continuar, se entrega un presupuesto por escrito según la materia y el alcance del encargo, con los honorarios y los gastos asociados.',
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
        text: 'Los que se indican abajo, según la materia. Si falta alguno, en la consulta se indica cuáles reunir. ' + DOCUMENTOS.map(([materia, docs]) => `${materia}: ${docs}`).join(' '),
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
        text: DURACION,
        answer: <p>{DURACION}</p>,
    },
    {
        question: '¿Atienden casos en toda la Región de Los Lagos?',
        text: REGION,
        answer: <p>{REGION}</p>,
    },
];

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

        <ServiceShell title={<>Nosotros</>} intro={
            <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                <p>
                    Labra & Balmaceda Abogados es un estudio jurídico que asesora y representa a empresas y personas de la Región de Los Lagos.
                    Nuestro compromiso es con los intereses del cliente: cada recomendación parte por lo que necesita proteger, lo que arriesga y el resultado que le conviene.
                </p>
                <p>
                    Una asesoría eficaz es la preventiva, antes de firmar un contrato o de adoptar una decisión importante, cuando todavía se pueden negociar
                    las condiciones y prevenir un juicio. Y si el conflicto ya existe, asumimos su defensa ante los tribunales con una estrategia preparada para su caso.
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
        }>

            <h2 className="titulo-seccion">Cómo trabajamos</h2>
            <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                <p>
                    <strong>Conocimiento local.</strong> Las causas se tramitan ante los tribunales de la Región de Los Lagos, y el estudio conoce el criterio
                    con que resuelven y fallan. Ese criterio se considera al evaluar si conviene demandar y al decidir qué se pide y con qué prueba.
                </p>
                <p>
                    <strong>Comunicación directa.</strong> Quien consulta trata directamente con el abogado que lleva su caso y es informado de cada actuación
                    relevante, de modo que no necesita preguntar por el estado de su causa.
                </p>
                <p>
                    <strong>Análisis previo.</strong> Antes de definir la estrategia se estudian los antecedentes y la prueba disponible, y se exponen los riesgos y las alternativas. Si el caso no justifica un juicio, así se informa.
                    La decisión de litigar, negociar o no actuar la toma el cliente, con la información completa.
                </p>
                <p>
                    <strong>Transparencia.</strong> Los honorarios y el alcance del encargo se acuerdan por escrito antes de iniciar el trabajo, y los gastos
                    de terceros, como receptor judicial o notaría, se informan antes de incurrir en ellos.
                </p>
            </div>

            <h2 className="titulo-seccion">Preguntas frecuentes</h2>
            <FaqAccordion items={FAQS.map(({ question, answer }) => ({ question, answer }))} />
        </ServiceShell>
    </>
);

export default NosotrosPage;
