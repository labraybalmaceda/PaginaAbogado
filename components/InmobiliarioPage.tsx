import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';
import { navigateTo } from './blogUtils';

// Página de servicio: Derecho Inmobiliario y Construcción (creada el 20-11-2026).
// Encargos confirmados por Renato: compraventa, estudio de títulos, arriendos
// comerciales y construcción inmobiliaria. Lo que se dice de la ley se verificó en el
// texto literal vigente (mentat-local: codigo-civil.md y lguc.md). Decisión de Renato
// (20-11-2026): no se citan artículos en la página; el enlace a bcn.cl va en la palabra.

const PATH = '/abogado-inmobiliario-puerto-montt';
const URL = `https://labraybalmaceda.cl${PATH}`;
const TITLE = 'Abogado Inmobiliario y de Construcción en Puerto Montt';
const DESCRIPTION = 'Derecho inmobiliario y construcción en Puerto Montt y Puerto Varas: compraventas, promesas, estudio de títulos, arriendos comerciales y contratos de obra.';

const CODIGO_CIVIL = 'https://www.bcn.cl/leychile/navegar?idNorma=172986';
const LGUC = 'https://www.bcn.cl/leychile/navegar?idNorma=13560';

// Artículos de otras áreas que también sirven aquí (se omiten si no están publicados).
const ARTICULOS_EXTRA = [
    'promesa-de-compraventa-incumplimiento',
    'servidumbre-de-transito',
    'arrendatario-no-se-quiere-ir-que-hacer',
    'como-terminar-un-contrato-de-arriendo-en-chile',
];

const InmobiliarioPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Cuándo queda perfecta la compraventa de una propiedad?',
            answer: 'Cuando se otorga la escritura pública. La ley no considera perfecta la venta de un bien raíz mientras no se haya otorgado esa escritura, de modo que un acuerdo de palabra o un documento privado sobre la propiedad y el precio no basta.'
        },
        {
            question: '¿Qué requisitos debe cumplir una promesa de compraventa?',
            answer: 'Para que obligue a las partes, la promesa debe constar por escrito, referirse a un contrato que la ley no declare ineficaz, fijar mediante un plazo o una condición la época en que se celebrará la compraventa y especificarla de tal manera que solo falten la tradición de la propiedad o las solemnidades legales.'
        },
        {
            question: '¿Qué plazo hay para reclamar por defectos de construcción?',
            answer: 'La Ley General de Urbanismo y Construcciones fija plazos distintos según el tipo de defecto: las acciones prescriben en diez años si las fallas o defectos afectan la estructura soportante del inmueble, en cinco años si afectan los elementos constructivos o las instalaciones, y en tres años si afectan las terminaciones o el acabado. Los defectos que no sean asimilables a esos casos prescriben en cinco años. Los plazos se cuentan desde la recepción definitiva de la obra por la Dirección de Obras Municipales, salvo el de tres años, que se cuenta desde la inscripción del inmueble a nombre del comprador en el Conservador de Bienes Raíces.'
        }
    ];

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${URL}#webpage`,
          "url": URL,
          "name": TITLE,
          "inLanguage": "es-CL",
          "isPartOf": { "@id": "https://labraybalmaceda.cl/#website" },
          "about": { "@id": `${URL}#service` },
          "breadcrumb": { "@id": `${URL}#breadcrumb` },
          "mainEntity": { "@id": `${URL}#service` }
        },
        {
          "@type": "Service",
          "@id": `${URL}#service`,
          "name": "Derecho Inmobiliario y Construcción",
          "serviceType": "Derecho Inmobiliario y Construcción",
          "description": DESCRIPTION,
          "url": URL,
          "provider": { "@id": "https://labraybalmaceda.cl/#estudio" },
          "areaServed": [
            { "@type": "City", "name": "Puerto Varas" },
            { "@type": "City", "name": "Puerto Montt" },
            { "@type": "City", "name": "Llanquihue" },
            { "@type": "AdministrativeArea", "name": "Región de Los Lagos" }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${URL}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://labraybalmaceda.cl/" },
            { "@type": "ListItem", "position": 2, "name": "Derecho Inmobiliario y Construcción", "item": URL }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": `${URL}#faq`,
          "isPartOf": { "@id": `${URL}#webpage` },
          "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
          }))
        }
      ]
    };

    const linkClass = 'text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition';

    return (
        <>
            <Seo title={TITLE} description={DESCRIPTION} path={PATH} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

            <ServiceShell area="Inmobiliario" title={<>Derecho Inmobiliario y Construcción</>} intro={
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                    <p>Asesoramos a inmobiliarias, constructoras y mandantes en cada etapa del proyecto: la evaluación del terreno y de sus títulos, los permisos, la promesa, el contrato de obra hasta la entrega, y la compraventa o el arriendo comercial.</p>
                    <p>Una operación inmobiliaria se define antes de la escritura. Por eso la asesoría se integra al proyecto desde su planificación, cuando aún es posible sanear los títulos y ajustar las condiciones de cada contrato. Atendemos operaciones en Puerto Varas, Puerto Montt y la Región de Los Lagos.</p>
                </div>
            }>

                <h2 className="titulo-seccion">Materias que cubrimos</h2>
                <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>
                        <strong>Compraventa y promesa de compraventa.</strong> Acompañamos la negociación y el cierre de promesas y compraventas de inmuebles hasta la <a href={CODIGO_CIVIL} target="_blank" rel="noopener noreferrer" className={linkClass}>escritura pública</a>: precio y forma de pago, garantías, plazos y consecuencias del incumplimiento.
                    </p>
                    <p>
                        <strong>Estudio de títulos.</strong> Antes de comprar, prometer o recibir un inmueble en garantía, revisamos sus títulos y antecedentes para detectar gravámenes, prohibiciones, juicios u otras limitaciones que afecten la operación, y proponemos cómo sanearlos antes de la firma.
                    </p>
                    <p>
                        <strong>Arriendos comerciales.</strong> Redactamos contratos de arriendo de locales, oficinas y bodegas según el uso que tendrá el inmueble: plazo, renta y reajuste, garantías, mejoras y causales de término. Los conflictos de arriendo en general, como el no pago o la restitución del inmueble, se tratan en nuestra área de <a href="/abogado-arriendo-puerto-montt" onClick={(e) => { e.preventDefault(); navigateTo('/abogado-arriendo-puerto-montt'); }} className={linkClass}>Arriendos</a>.
                    </p>
                    <p>
                        <strong>Contratos de construcción.</strong> Redactamos contratos de obra y asesoramos en su negociación y ejecución: precio y forma de pago, plazos, multas, garantías, recepción de la obra y responsabilidad por defectos.
                    </p>
                    <p>
                        <strong>Regulación urbanística y uso de suelo.</strong> Asesoramos en materias de <a href={LGUC} target="_blank" rel="noopener noreferrer" className={linkClass}>regulación urbanística</a> y uso de suelo: la lectura del plano regulador aplicable, las condiciones de edificación y los permisos de la Dirección de Obras Municipales que inciden en la viabilidad de un proyecto.
                    </p>
                    <p>
                        <strong>Litigios inmobiliarios y de construcción.</strong> Representamos a demandantes y demandados en conflictos del sector: incumplimiento de promesas, compraventas y contratos de obra, controversias entre promitente comprador y promitente vendedor, reclamos por fallas o defectos de la construcción y problemas en los títulos de dominio. Planteado el conflicto, el trabajo comienza por el examen de los documentos firmados, la prueba disponible y los plazos en curso.
                    </p>
                </div>

                <RelatedPosts service="inmobiliario" extraSlugs={ARTICULOS_EXTRA} />

                <h2 className="titulo-seccion">Preguntas frecuentes</h2>
                <FaqAccordion items={faqs} normas={{ 'Ley General de Urbanismo y Construcciones': LGUC }} />
            </ServiceShell>
        </>
    );
};

export default InmobiliarioPage;
