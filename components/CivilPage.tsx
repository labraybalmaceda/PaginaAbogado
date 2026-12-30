import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';

// Textos oficiales en bcn.cl. CC_1317: artículo 1317 del Código Civil, el mismo enlace que usa el artículo sobre el juicio de partición.
const CODIGO_CIVIL = 'https://www.bcn.cl/leychile/navegar?idNorma=172986';
const CONSTITUCION = 'https://www.bcn.cl/leychile/navegar?idNorma=242302';
const CC_1317 = 'https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8719241';

// Orden de «Artículos sobre este tema».
const ARTICULOS_PRIMERO = [
    'incumplimiento-de-contrato',
    'juicio-ejecutivo-cobro-de-deudas',
    'cobro-de-facturas-medidas-precautorias',
    'promesa-de-compraventa-incumplimiento',
    'medidas-cautelares-y-precautorias-asegurar-el-juicio',
    'juicio-de-particion-herederos-sin-acuerdo',
];

const CivilPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Conviene asesorarse antes de firmar un contrato?',
            answer: 'Sí. Redactamos o revisamos el contrato para que recoja lo que las partes acordaron, regule con claridad las formas de término, contenga las cláusulas esenciales y se ajuste a la ley. El momento de corregirlo es antes de la firma.'
        },
        {
            question: '¿Se puede demandar si no hay contrato escrito?',
            answer: 'Sí. La falta de contrato escrito no impide demandar, pero sí afecta la prueba disponible. En ese caso, la existencia de la obligación debe acreditarse por otros medios: correos electrónicos, mensajes, testigos o transferencias bancarias.'
        },
        {
            question: '¿Qué se necesita para iniciar un cobro ejecutivo?',
            answer: 'Se necesita un título ejecutivo: un pagaré, una factura con mérito ejecutivo o una sentencia firme. Con el documento a la vista, evaluamos si el caso es viable y cómo proceder.'
        },
        {
            question: '¿Qué ocurre si los herederos no llegan a acuerdo para dividir una herencia?',
            answer: 'La ley no obliga a los herederos a permanecer indefinidamente en comunidad. Cualquiera de ellos puede pedir la partición y, cuando no hay acuerdo, la resuelve un juez partidor. Lo mismo ocurre tras un divorcio, si los ex cónyuges no acuerdan cómo dividir y adjudicar los bienes. Tramitamos ambos casos.'
        }
    ];

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#webpage",
          "url": "https://labraybalmaceda.cl/abogado-civil-puerto-montt",
          "inLanguage": "es-CL",
          "isPartOf": { "@id": "https://labraybalmaceda.cl/#website" },
          "about": { "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#service" },
          "breadcrumb": { "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#breadcrumb" },
          "mainEntity": { "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#faq" }
        },
        {
          "@type": "Service",
          "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#service",
          "name": "Litigios Civiles y Comerciales",
          "serviceType": "Derecho Civil",
          "description": "Abogados civiles en Puerto Varas y Puerto Montt.",
          "url": "https://labraybalmaceda.cl/abogado-civil-puerto-montt",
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
          "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://labraybalmaceda.cl/" },
            { "@type": "ListItem", "position": 2, "name": "Derecho Civil", "item": "https://labraybalmaceda.cl/abogado-civil-puerto-montt" }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://labraybalmaceda.cl/abogado-civil-puerto-montt#faq",
          "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        }
      ]
    };

    return (
        <>
            <Seo
                title="Abogado Civil en Puerto Varas | Labra & Balmaceda"
                description="Abogados civiles en Puerto Varas y Puerto Montt: herencias, posesión efectiva, juicio de partición, precarios e indemnización de perjuicios."
                path="/abogado-civil-puerto-montt"
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
            
            <ServiceShell area="Civil" title={<>Litigios Civiles y Comerciales</>} intro={
                        <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                            <p>Los litigios civiles y comerciales son una de nuestras principales áreas de práctica. Nos especializamos en causas por incumplimientos contractuales, ya sean civiles o derivadas de relaciones comerciales, en la interposición de acciones constitucionales y en arbitrajes.</p>
                            <p>Cada litigio parte por una evaluación de su conveniencia: la prueba disponible, el tiempo que puede tomar el proceso y la existencia de bienes del demandado con que se pueda hacer efectiva la sentencia. Una sentencia favorable vale en la medida en que puede cobrarse: por eso, desde el inicio se identifica el patrimonio del demandado y, cuando procede, se piden medidas precautorias para asegurarlo y que exista dónde cobrar lo que se ordene pagar.</p>
                        </div>
            }>
                        
                        <h2 className="titulo-seccion">Materias que cubrimos</h2>
                        <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                            <p>
                                <strong>Indemnizaciones de perjuicios.</strong> Ante un incumplimiento contractual, la ley reconoce al acreedor la facultad de exigir el cumplimiento forzado de la obligación o de pedir la resolución del contrato, y en ambos casos la indemnización de los perjuicios que el incumplimiento le causó. Cuando el daño proviene de un hecho ilícito entre personas que no estaban vinculadas por un contrato, procede la responsabilidad extracontractual, que exige acreditar la conducta, la culpa o el dolo, el daño y su relación causal. En una y otra vía, el monto que se obtiene depende de la prueba de los perjuicios. Evaluamos con el cliente si el caso justifica litigar, considerando el monto del daño, la prueba disponible y el tiempo que toma el proceso, antes de recomendar una acción judicial.
                            </p>
                            <p>
                                <strong>Cobro ejecutivo.</strong> Cuando el crédito consta en un título ejecutivo, como un pagaré, una factura impaga o una sentencia firme, la ley permite perseguir su pago sin juicio ordinario. Tramitamos el cobro desde la demanda hasta el embargo y el remate de bienes, si el deudor no paga voluntariamente.
                            </p>
                            <p>
                                <strong>Arbitrajes.</strong> Asumimos la representación en cada etapa del arbitraje: la designación del árbitro, el procedimiento y el cumplimiento del laudo.
                            </p>
                            <p>
                                <strong>Herencias y conflictos entre herederos.</strong> Los bienes de una herencia quedan en comunidad entre los herederos hasta que se dividen. Ninguno está obligado a permanecer en esa indivisión, y la partición puede pedirse siempre, salvo que los herederos hayan pactado lo contrario (<a href={CC_1317} target="_blank" rel="noopener noreferrer" className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">art. 1317 del Código Civil</a>). Representamos a los herederos en los juicios de partición, asesoramos en la compra o venta de derechos hereditarios y de los inmuebles que forman parte de la sucesión, junto con la tramitación de la posesión efectiva.
                            </p>
                            <p>
                                <strong>Acciones reivindicatorias y de restitución.</strong> La acción reivindicatoria es la que tiene el dueño de una cosa de la que no está en posesión, para que quien la posee sea condenado a restituírsela (art. 889 del <a href={CODIGO_CIVIL} target="_blank" rel="noopener noreferrer" className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">Código Civil</a>). La acción de precario permite recuperar un bien ocupado sin contrato y por ignorancia o mera tolerancia del dueño (art. 2195 del Código Civil). Las acciones de restitución, en cambio, se dirigen contra quien tiene la cosa en virtud de un contrato y debe devolverla, por ejemplo al término de un arriendo o de un comodato. Evaluamos cuál corresponde según el título del ocupante y la prueba del dominio o del contrato.
                            </p>
                            <p>
                                <strong>Acciones constitucionales.</strong> Cuando un acto arbitrario o ilegal afecta derechos que la <a href={CONSTITUCION} target="_blank" rel="noopener noreferrer" className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">Constitución</a> garantiza, existen acciones para pedir su protección. Las más requeridas en materia empresarial y patrimonial son: el recurso de protección por afectación del derecho de propiedad (art. 19 N° 24), de la libertad para desarrollar una actividad económica (N° 21), de la igualdad ante la ley (N° 2) o del derecho a vivir en un medio ambiente libre de contaminación (N° 8), por ejemplo frente a sanciones, clausuras o resoluciones arbitrarias o ilegales de la autoridad.
                            </p>
                        </div>

                        <RelatedPosts service="civil" primero={ARTICULOS_PRIMERO} />

                        <h2 className="titulo-seccion">Preguntas frecuentes</h2>
                        <FaqAccordion items={faqs} />
            </ServiceShell>
        </>
    );
};

export default CivilPage;
