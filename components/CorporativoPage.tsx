import React from 'react';
import ServiceShell from './ServiceShell';
import FaqAccordion from './FaqAccordion';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';

const LEY_19499 = 'https://www.bcn.cl/leychile/navegar?idNorma=70549';
const CODIGO_COMERCIO = 'https://www.bcn.cl/leychile/navegar?idNorma=1974';
const LEY_20659 = 'https://www.bcn.cl/leychile/navegar?idNorma=1048718';

const CorporativoPage: React.FC = () => {

    const faqs = [
        {
            question: '¿Hasta dónde responde un socio por las deudas de la empresa?',
            answer: 'Hasta el monto de su aporte. En la sociedad por acciones lo dice el artículo 429 del Código de Comercio, e igualmente en la sociedad de responsabilidad limitada. La excepción es cuando el socio o el representante legal firmó un aval o una fianza personal, o cuando hubo administración dolosa o culpable de los negocios sociales. Antes de firmar cualquier documento a nombre de la empresa conviene revisar qué riesgo personal se está asumiendo.'
        },
        {
            question: '¿Puedo demandar a mi socio en el juzgado civil?',
            answer: 'Por regla general no. En la sociedad por acciones, el artículo 441 del Código de Comercio manda que las diferencias entre accionistas, entre estos y la sociedad, o con sus administradores o liquidadores, se resuelvan por arbitraje.'
        },
        {
            question: '¿Necesito un abogado para constituir una sociedad?',
            answer: 'No, la ley no lo exige. El formulario del régimen simplificado de la Ley N° 20.659 lo suscribe el propio constituyente, sin que intervenga un abogado. Quien constituye solo, con un giro simple y sin socios, probablemente no necesite asesoría. Si hay dos o más socios, aportes de distinto tipo, o la expectativa de que ingrese un inversionista, conviene asesoramiento, para definir por escrito la administración, la venta de acciones y la salida de un socio antes de firmar.'
        }
    ];

    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#webpage",
          "url": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt",
          "inLanguage": "es-CL",
          "isPartOf": { "@id": "https://labraybalmaceda.cl/#website" },
          "about": { "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#service" },
          "breadcrumb": { "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#breadcrumb" },
          "mainEntity": { "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#faq" }
        },
        {
          "@type": "Service",
          "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#service",
          "name": "Derecho Corporativo",
          "serviceType": "Derecho Corporativo",
          "description": "Abogados de derecho corporativo en Puerto Varas y Puerto Montt: constitución de sociedades, pactos de accionistas, contratos comerciales y compraventa de empresas.",
          "url": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt",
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
          "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://labraybalmaceda.cl/" },
            { "@type": "ListItem", "position": 2, "name": "Derecho Corporativo", "item": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt" }
          ]
        },
        {
          "@type": "FAQPage",
          "@id": "https://labraybalmaceda.cl/abogado-corporativo-puerto-montt#faq",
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
                title="Abogado Corporativo en Puerto Varas | Labra & Balmaceda"
                description="Abogados de derecho corporativo en Puerto Varas y Puerto Montt: constitución de sociedades, pactos de accionistas, contratos y conflictos entre socios."
                path="/abogado-corporativo-puerto-montt"
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
            
            <ServiceShell area="Corporativo" title={<>Derecho Corporativo</>} intro={
                        <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                            <p>Las decisiones que se adoptan al constituir una sociedad, y las que se omiten en el pacto de socios, determinan qué ocurre cuando ingresa un inversionista, cuando un socio decide salir o cuando la administración se paraliza. Asesoramos a sociedades de Puerto Varas, Puerto Montt y la Región de Los Lagos, y a sus socios, en esas decisiones, en los contratos que las formalizan y en los conflictos que surjan después.</p>
                            <p>Las materias laborales de la empresa se tratan en el área de <a href="/abogado-laboral-puerto-montt" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/abogado-laboral-puerto-montt'); window.dispatchEvent(new PopStateEvent('popstate')); }} className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">Derecho Laboral Corporativo</a>.</p>
                        </div>
            }>
                        
                        <h2 className="titulo-seccion">Materias que cubrimos</h2>
                        <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                            <p>
                                <strong>Constitución y modificación de sociedades.</strong> La elección entre una sociedad por acciones, una de responsabilidad limitada, una anónima cerrada o una empresa individual define quién administra, cómo se regulan el ingreso y el retiro de socios y de capital, y hasta dónde responde cada socio. Constituimos por el régimen general, con escritura pública, o por el régimen simplificado de la <a href={LEY_20659} target="_blank" rel="noopener noreferrer" className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">Ley N° 20.659</a>. También redactamos aumentos de capital, transformaciones, fusiones y disoluciones, y saneamos vicios formales conforme a la <a href={LEY_19499} target="_blank" rel="noopener noreferrer" className="text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition">Ley N° 19.499</a>.
                            </p>
                            <p>
                                <strong>Pactos de accionistas y conflictos entre socios.</strong> Redactamos pactos de accionistas con cláusulas de preferencia, de arrastre y acompañamiento, de bloqueo y de salida. En los conflictos entre socios, asumimos la representación en el arbitraje que la ley impone para las diferencias entre accionistas, la sociedad y sus administradores, y evaluamos la disolución judicial cuando la empresa quedó paralizada.
                            </p>
                            <p>
                                <strong>Contratos comerciales.</strong> Redactamos y revisamos, antes de la firma, contratos de prestación de servicios, de distribución, con proveedores, de confidencialidad y de arriendo de local comercial, además de términos y condiciones. En cada uno revisamos con detención los plazos, las causales de término, las multas, las garantías y el tribunal competente.
                            </p>
                            <p>
                                <strong>Compraventa de empresas y due diligence.</strong> Antes de la compra, revisamos los juicios en curso, las deudas laborales y previsionales, los contratos con cláusulas de cambio de control y los bienes de la sociedad sujetos a prohibiciones. Con ese resultado, redactamos el contrato de compraventa de acciones o de derechos sociales, con las declaraciones y garantías del vendedor.
                            </p>
                        </div>

                        <RelatedPosts service="corporativo" />

                        <h2 className="titulo-seccion">Preguntas frecuentes</h2>
                        <FaqAccordion items={faqs} normas={{ 'Código de Comercio': CODIGO_COMERCIO }} />
            </ServiceShell>
        </>
    );
};

export default CorporativoPage;
