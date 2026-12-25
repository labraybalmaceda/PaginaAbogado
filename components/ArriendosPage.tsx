import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';
import { navigateTo } from './blogUtils';

const LEY_18101 = 'https://www.bcn.cl/leychile/navegar?idNorma=29526';
const LEY_21461 = 'https://www.bcn.cl/leychile/navegar?idNorma=1178004';

const ArriendosPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Es rápida la restitución del inmueble cuando el arrendatario no paga?',
            answer: 'Sí, cuando el conflicto se limita al no pago de las rentas. La Ley N° 21.461, conocida como «Devuélveme mi casa», modificó la Ley N° 18.101 y estableció un procedimiento monitorio pensado para resolver estos casos con rapidez. Cuando la controversia recae en otras materias, como vicios del contrato o daños al inmueble, el procedimiento es distinto y suele tomar más tiempo. La vía que corresponde se determina al revisar los antecedentes de cada caso.'
        },
        {
            question: '¿Se puede demandar si el contrato de arriendo es solo verbal?',
            answer: 'Sí, pero deben probarse los términos acordados: el monto de la renta, la fecha de pago y la duración. La existencia y las condiciones del arriendo pueden acreditarse con transferencias, mensajes y testigos.'
        },
        {
            question: '¿Qué ocurre si el arrendatario no restituye el inmueble después de la sentencia?',
            answer: 'El tribunal puede ordenar el lanzamiento con auxilio de la fuerza pública (Carabineros). El propietario no debe desalojar al arrendatario por su cuenta: cambiar la cerradura o cortar los servicios lo expone a acciones civiles y penales.'
        }
    ];

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#webpage",
          "url": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt",
          "inLanguage": "es-CL",
          "isPartOf": { "@id": "https://labraybalmaceda.cl/#website" },
          "about": { "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#service" },
          "breadcrumb": { "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#breadcrumb" },
          "mainEntity": { "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#faq" }
        },
        {
          "@type": "Service",
          "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#service",
          "name": "Derecho de Arriendos",
          "serviceType": "Derecho de Arriendos",
          "description": "Abogados de arriendos en Puerto Varas y Puerto Montt.",
          "url": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt",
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
          "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://labraybalmaceda.cl/" },
            { "@type": "ListItem", "position": 2, "name": "Derecho de Arriendos", "item": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt" }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://labraybalmaceda.cl/abogado-arriendo-puerto-montt#faq",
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

    const linkClass = "underline decoration-brand-gold underline-offset-2 hover:text-[#8A6707] transition";

    const link = (path: string, text: string) => (
        <a href={path} onClick={(e) => { e.preventDefault(); navigateTo(path); }} className={linkClass}>{text}</a>
    );

    return (
        <>
            <Seo
                title="Abogado de Arriendos en Puerto Varas | Labra & Balmaceda"
                description="Abogados de arriendos en Puerto Varas y Puerto Montt: cobro de rentas impagas, juicios de término de contrato y lanzamiento."
                path="/abogado-arriendo-puerto-montt"
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
            
            <ServiceShell area="Arriendo" title={<>Arriendos</>} intro={
                        <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                            <p>En Labra & Balmaceda asesoramos a propietarios en el arriendo de viviendas, locales y bodegas: la redacción del contrato, el cobro de las rentas y la restitución del inmueble, desde la demanda hasta el lanzamiento. Mientras un inmueble sigue ocupado sin pago, el activo permanece inmovilizado, y la pérdida se acumula cuando son varias propiedades.</p>
                            <p>La duración del juicio depende del tipo de conflicto. Un caso de no pago bajo la <a href={LEY_21461} target="_blank" rel="noopener noreferrer" className={linkClass}>Ley Devuélveme mi Casa</a> puede resolverse en meses. Los juicios de mayor complejidad, como los daños al inmueble, los vicios del contrato o la ocupación sin título, toman más tiempo.</p>
                        </div>
            }>
                        
                        <h2 className="titulo-seccion">Materias que cubrimos</h2>
                        <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                            <p>
                                <strong>Terminación de contrato y lanzamiento.</strong> La <a href={LEY_18101} target="_blank" rel="noopener noreferrer" className={linkClass}>Ley N° 18.101</a> regula el arrendamiento de inmuebles urbanos y establece un procedimiento especial, más rápido que el juicio ordinario. Demandamos la terminación del contrato por no pago, con cobro de rentas impagas y restitución del inmueble. Dictada la sentencia, tramitamos el lanzamiento, con auxilio de la fuerza pública si es necesario. Las formas de poner término al contrato y sus plazos de aviso se explican en {link('/blog/como-terminar-un-contrato-de-arriendo-en-chile', 'Cómo terminar un contrato de arriendo en Chile')}.
                            </p>
                            <p>
                                <strong>Demanda de precario.</strong> Cuando un tercero ocupa sin contrato una vivienda o un local comercial, la acción de precario es la vía para recuperar el inmueble. Si quien ocupa es un arrendatario con contrato, el procedimiento es otro y se describe en {link('/blog/arrendatario-no-se-quiere-ir-que-hacer', 'Arrendatario que no paga o no se quiere ir')}.
                            </p>
                            <p>
                                <strong>Cobro de rentas y perjuicios.</strong> Además de la restitución del inmueble, es posible demandar el cobro de las rentas impagas y los daños causados al inmueble durante la ocupación. Evaluamos en cada caso qué pretensiones conviene ejercer y cuáles tienen mayor probabilidad de cobrarse.
                            </p>
                            <p>
                                <strong>Defensa del arrendatario.</strong> También representamos a arrendatarios cuando el contrato tiene vicios, cuando el arrendador incumple sus obligaciones de mantenimiento o cuando la notificación fue defectuosa, lo que puede afectar la validez del proceso.
                            </p>
                            <p>
                                <strong>Revisión y redacción de contratos.</strong> Revisamos el contrato antes de la firma, o lo redactamos según el destino del inmueble, con sus cláusulas de garantía, reajuste de la renta y causales de término. Los arriendos de locales, oficinas y bodegas que forman parte de un proyecto o de una compraventa se tratan en el área de {link('/abogado-inmobiliario-puerto-montt', 'Inmobiliario y Construcción')}.
                            </p>
                        </div>

                        <RelatedPosts service="arriendos" />

                        <h2 className="titulo-seccion">Preguntas frecuentes</h2>
                        <div className="max-w-[50rem]"><FaqAccordion items={faqs} /></div>
            </ServiceShell>
        </>
    );
};

export default ArriendosPage;
