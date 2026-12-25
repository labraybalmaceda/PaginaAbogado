import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';

const FamiliaPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Qué ocurre si el padre o la madre no paga la pensión de alimentos?',
            answer: 'El tribunal puede ordenar la retención de los fondos que el deudor tenga en sus cuentas bancarias y, si en ellas no los hay, de sus ahorros en la AFP. A eso se suman el arresto nocturno, la suspensión de la licencia de conducir y el arraigo nacional, que le impide salir del país. Evaluamos en cada caso qué medida conviene solicitar primero.'
        },
        {
            question: '¿Se necesita la autorización del otro padre o madre para salir del país con un hijo?',
            answer: 'Sí. Para que un niño salga de Chile se requiere el permiso del padre o madre que no viaja. Si no lo otorga, la autorización puede solicitarse al tribunal de familia. Este trámite toma tiempo, por lo que conviene iniciarlo con antelación a la fecha del viaje.'
        },
        {
            question: '¿Es obligatoria la mediación antes del juicio de alimentos?',
            answer: 'Sí, en materia de alimentos, cuidado personal y relación directa y regular, la mediación previa es obligatoria.'
        },
        {
            question: '¿Cada cuánto se puede solicitar un aumento de la pensión de alimentos?',
            answer: 'No hay un plazo fijo de espera. Depende de que las circunstancias hayan cambiado: si el hijo tiene nuevas necesidades, si la situación económica de quien solicita el aumento se ha deteriorado o si la del otro padre ha mejorado, conviene revisar el monto.'
        }
    ];

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#webpage",
          "url": "https://labraybalmaceda.cl/abogado-familia-puerto-montt",
          "inLanguage": "es-CL",
          "isPartOf": { "@id": "https://labraybalmaceda.cl/#website" },
          "about": { "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#service" },
          "breadcrumb": { "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#breadcrumb" },
          "mainEntity": { "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#faq" }
        },
        {
          "@type": "Service",
          "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#service",
          "name": "Derecho de Familia",
          "serviceType": "Derecho de Familia",
          "description": "Abogados de familia en Puerto Varas y Puerto Montt.",
          "url": "https://labraybalmaceda.cl/abogado-familia-puerto-montt",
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
          "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://labraybalmaceda.cl/" },
            { "@type": "ListItem", "position": 2, "name": "Derecho de Familia", "item": "https://labraybalmaceda.cl/abogado-familia-puerto-montt" }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://labraybalmaceda.cl/abogado-familia-puerto-montt#faq",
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
                title="Abogado de Familia en Puerto Varas | Labra & Balmaceda"
                description="Abogados de familia en Puerto Varas y Puerto Montt: pensión de alimentos, divorcio, cuidado personal y relación directa y regular."
                path="/abogado-familia-puerto-montt"
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
            
            <ServiceShell area="Otro" title={<>Derecho de Familia</>} intro={
                        <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                            <p>
                                Representamos a padres, madres y cónyuges en los juicios y en los acuerdos que se homologan ante los tribunales de familia. Lo que allí se resuelve rige la vida cotidiana de personas que seguirán relacionándose entre sí, sobre todo cuando hay hijos en común.
                            </p>
                        </div>
            }>
                        
                        <h2 className="titulo-seccion">Materias que cubrimos</h2>
                        <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                            <p>
                                <strong>Pensiones de alimentos.</strong> La pensión de alimentos puede demandarse, aumentarse o rebajarse según cambien las necesidades del alimentario o la capacidad económica del alimentante. El procedimiento parte con una mediación previa obligatoria.
                            </p>
                            <p>
                                <strong>Cuidado personal y relación directa y regular.</strong> El cuidado personal determina con quién vive el hijo. La relación directa y regular regula los tiempos del padre o madre que no tiene el cuidado. Ambas materias pueden resolverse por acuerdo homologado ante el tribunal o mediante juicio si no hay consenso. El interés superior del niño es el criterio que el tribunal aplica en todos los casos.
                            </p>
                            <p>
                                <strong>Divorcio.</strong> El divorcio de común acuerdo requiere más de un año de cese de convivencia y un acuerdo completo y suficiente sobre los efectos del matrimonio. El divorcio unilateral exige tres años de cese de convivencia. En ambos casos tramitamos el divorcio y, si corresponde, la liquidación de la sociedad conyugal.
                            </p>
                            <p>
                                <strong>Compensación económica.</strong> Cuando uno de los cónyuges postergó su desarrollo profesional o laboral para dedicarse al hogar o al cuidado de los hijos, tiene derecho a una compensación económica al momento del divorcio. El tribunal la fija caso a caso, ponderando la duración del matrimonio, la edad y el estado de salud del cónyuge, y sus posibilidades de acceso al mercado laboral.
                            </p>
                            <p>
                                <strong>Violencia intrafamiliar y medidas cautelares.</strong> Cuando existe riesgo inminente, el tribunal puede decretar medidas cautelares de protección con urgencia: prohibición de acercamiento, salida del hogar común, entre otras. Asesoramos tanto en la denuncia como en la defensa cuando la imputación es injusta o desproporcionada.
                            </p>
                        </div>

                        <RelatedPosts service="familia" />

                        <h2 className="titulo-seccion">Preguntas frecuentes</h2>
                        <div className="max-w-[50rem]"><FaqAccordion items={faqs} /></div>
            </ServiceShell>
        </>
    );
};

export default FamiliaPage;
