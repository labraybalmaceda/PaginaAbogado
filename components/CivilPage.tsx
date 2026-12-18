import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import ContactCTA from './ContactCTA';
import RelatedPosts from './RelatedPosts';

const CivilPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Conviene asesorarse antes de firmar un contrato?',
            answer: 'Sí. Revisamos y redactamos contratos para que digan lo que las partes realmente necesitan. Eso incluye dejar claras las formas de término, incorporar las cláusulas esenciales y asegurarnos de que el contrato esté dentro de lo que permite la ley. Un contrato bien hecho evita la mayoría de los problemas, por eso siempre es mejor asesorarse antes de firmar.'
        },
        {
            question: '¿Puedo demandar si no tengo contrato escrito?',
            answer: 'Sí. La falta de contrato escrito no impide demandar, pero sí afecta la prueba disponible. En ese caso hay que acreditar la existencia de la obligación con otros medios: correos electrónicos, mensajes, testigos o transferencias bancarias.'
        },
        {
            question: '¿Qué necesito para iniciar un cobro ejecutivo?',
            answer: 'Se necesita un título ejecutivo: un pagaré, una factura con mérito ejecutivo o una sentencia firme. Con el documento a la vista, evaluamos si el caso es viable y cómo proceder.'
        },
        {
            question: '¿Qué pasa si los herederos no se ponen de acuerdo para dividir una herencia?',
            answer: 'La ley no obliga a nadie a quedarse para siempre como dueño compartido de una herencia. Cualquier heredero puede pedir que se divida, y cuando no hay acuerdo, esa división la resuelve un juez partidor. Lo mismo ocurre tras un divorcio, cuando los ex cónyuges no logran ponerse de acuerdo sobre cómo repartir los bienes y quién se queda con qué. Ambos casos los tramitamos.'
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
            
            <ServiceShell title={<>Litigios Civiles y Comerciales</>}>

                        <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                            <p>Los litigios civiles y comerciales son una de nuestras principales áreas de práctica. Nos especializamos en causas por incumplimientos contractuales, ya sean civiles o derivadas de relaciones comerciales, en la interposición de acciones constitucionales y en arbitrajes nacionales e internacionales.</p>
                            <p>Cada litigio parte por una evaluación de su conveniencia: la prueba disponible, el tiempo que puede tomar el proceso y la existencia de bienes del demandado con que se pueda hacer efectiva la sentencia. Una sentencia favorable vale en la medida en que puede cobrarse: por eso, desde el inicio se identifica el patrimonio del demandado y, cuando procede, se piden medidas precautorias para asegurarlo y que exista dónde cobrar lo que se ordene pagar.</p>
                        </div>
                        
                        <h2 className="relative text-xl sm:text-[22px] font-bold font-baskerville text-brand-black mt-16 sm:mt-20 mb-6 pt-6 before:absolute before:top-0 before:left-0 before:w-10 before:h-px before:bg-brand-gold">Materias que cubrimos</h2>
                        <div className="border-t border-gray-200 divide-y divide-gray-200 text-[15px] sm:text-base leading-[1.8] text-gray-700 [&>p]:py-6 [&>p>strong:first-child]:block [&>p>strong:first-child]:font-baskerville [&>p>strong:first-child]:text-brand-black [&>p>strong:first-child]:text-[17px] [&>p>strong:first-child]:mb-2">
                            <p>
                                <strong>Indemnizaciones de perjuicios.</strong> Ante un incumplimiento contractual, la ley reconoce al acreedor la facultad de exigir el cumplimiento forzado de la obligación o de pedir la resolución del contrato, y en ambos casos la indemnización de los perjuicios que el incumplimiento le causó. Cuando el daño proviene de un hecho ilícito entre personas que no estaban vinculadas por un contrato, procede la responsabilidad extracontractual, que exige acreditar la conducta, la culpa o el dolo, el daño y su relación causal. En una y otra vía, el monto que se obtiene depende de la prueba de los perjuicios. Evaluamos con el cliente si el caso justifica litigar, considerando el monto del daño, la prueba disponible y el tiempo que toma el proceso, antes de recomendar una acción judicial.
                            </p>
                            <p>
                                <strong>Cobro ejecutivo.</strong> Cuando el crédito consta en un título ejecutivo, como un pagaré, una factura impaga o una sentencia firme, la ley permite perseguir su pago sin juicio ordinario. Tramitamos el cobro desde la demanda hasta el embargo y el remate de bienes, si el deudor no paga voluntariamente.
                            </p>
                            <p>
                                <strong>Arbitrajes.</strong> Representación en el arbitraje, desde la designación del árbitro y el procedimiento hasta el cumplimiento del laudo.
                            </p>
                            <p>
                                <strong>Herencias y conflictos entre herederos.</strong> Los bienes de una herencia quedan en comunidad entre los herederos hasta que se dividen. Ninguno está obligado a permanecer en esa indivisión, y la partición puede pedirse siempre, salvo que los herederos hayan pactado lo contrario (art. 1317 del Código Civil). Representamos a los herederos en los juicios de partición, asesoramos en la compra o venta de derechos hereditarios y de los inmuebles que forman parte de la sucesión, junto con la tramitación de la posesión efectiva.
                            </p>
                            <p>
                                <strong>Acciones reivindicatorias y de restitución.</strong> La acción reivindicatoria es la que tiene el dueño de una cosa de la que no está en posesión, para que quien la posee sea condenado a restituírsela (art. 889 del Código Civil). La acción de precario permite recuperar un bien ocupado sin contrato y por ignorancia o mera tolerancia del dueño (art. 2195 del Código Civil). Las acciones de restitución, en cambio, se dirigen contra quien tiene la cosa en virtud de un contrato y debe devolverla, por ejemplo al término de un arriendo o de un comodato. Evaluamos cuál corresponde según el título del ocupante y la prueba del dominio o del contrato.
                            </p>
                            <p>
                                <strong>Acciones constitucionales.</strong> Cuando un acto arbitrario o ilegal afecta derechos que la Constitución garantiza, existen acciones para pedir su protección. Las más requeridas en materia empresarial y patrimonial son: el recurso de protección por afectación del derecho de propiedad (art. 19 N° 24), de la libertad para desarrollar una actividad económica (N° 21), de la igualdad ante la ley (N° 2) o del derecho a vivir en un medio ambiente libre de contaminación (N° 8), por ejemplo frente a sanciones, clausuras o resoluciones arbitrarias o ilegales de la autoridad.
                            </p>
                        </div>

                        <h2 className="relative text-xl sm:text-[22px] font-bold font-baskerville text-brand-black mt-16 sm:mt-20 mb-6 pt-6 before:absolute before:top-0 before:left-0 before:w-10 before:h-px before:bg-brand-gold">Preguntas frecuentes</h2>
                        <FaqAccordion items={faqs} />

                        <RelatedPosts service="civil" />

                        <div className="mt-16 sm:mt-20 pt-10 border-t border-gray-200 text-center">
                            <ContactCTA source="Landing Civil" />
                        </div>
            </ServiceShell>
        </>
    );
};

export default CivilPage;
