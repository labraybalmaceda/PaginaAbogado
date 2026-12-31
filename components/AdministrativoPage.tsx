import React from 'react';
import ServiceShell from './ServiceShell';
import Seo from './Seo';

// Página de servicio: Derecho Administrativo y Regulatorio (creada el 23-11-2026).
// Materias que pidió Renato: denuncias por la Ley de Pesca y Acuicultura, denuncias de la
// Dirección General de Aguas, contencioso administrativo y agentes de mercados regulados.
// Verificado en mentat-local (texto BCN): Código de Aguas (multas de la DGA y autodenuncia)
// y Ley 19.880 (recursos de reposición y jerárquico). La Ley de Pesca está en la base local desde el
// 29-12-2026; la normativa de la CMF, solo en parte. El texto sobre ellas no afirma plazos, sanciones
// ni procedimientos concretos. No se afirma experiencia ni resultados.
// Decisión de Renato (20-11-2026): no se citan artículos en las páginas de servicio.

const PATH = '/abogado-administrativo-puerto-montt';
const URL = `https://labraybalmaceda.cl${PATH}`;
const TITLE = 'Abogado Administrativo y Regulatorio en Puerto Montt';
const DESCRIPTION = 'Derecho administrativo y regulatorio en Puerto Montt y Puerto Varas: denuncias por la Ley de Pesca y Acuicultura, procedimientos de la Dirección General de Aguas, contencioso administrativo y mercados regulados.';

// Textos oficiales en bcn.cl: el enlace va en la palabra, sin citar artículos.
const LEY_PESCA = 'https://www.bcn.cl/leychile/navegar?idNorma=13315';
const linkClass = 'text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition';

const AdministrativoPage: React.FC = () => {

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
          "name": "Derecho Administrativo y Regulatorio",
          "serviceType": "Derecho Administrativo y Regulatorio",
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
            { "@type": "ListItem", "position": 2, "name": "Derecho Administrativo y Regulatorio", "item": URL }
          ]
        }
      ]
    };


    return (
        <>
            <Seo title={TITLE} description={DESCRIPTION} path={PATH} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

            <ServiceShell area="Administrativo" title={<>Derecho Administrativo y Regulatorio</>} intro={
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                    <p>Una denuncia o una resolución sancionatoria de un organismo fiscalizador puede traducirse en multas y medidas que afectan la operación. Intervenimos ante esos organismos y en las reclamaciones judiciales que siguen a sus decisiones; en la Región de Los Lagos, sobre todo en acuicultura, pesca y uso de las aguas.</p>
                    <p>La defensa se prepara en las primeras etapas del procedimiento, con los descargos y la prueba que se acompaña. Dictada la resolución, los plazos para impugnarla suelen ser breves. Por eso conviene que el abogado intervenga desde que se recibe la denuncia o la notificación, y no una vez que la resolución está firme.</p>
                </div>
            }>

                <h2 className="titulo-seccion">Materias que cubrimos</h2>
                <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>
                        <strong>Pesca y acuicultura.</strong> Defensa de empresas del sector ante denuncias y procedimientos sancionatorios por infracciones a la <a href={LEY_PESCA} target="_blank" rel="noopener noreferrer" className={linkClass}>Ley General de Pesca y Acuicultura</a>: análisis de los cargos, descargos, prueba y reclamaciones posteriores.
                    </p>
                    <p>
                        <strong>Aguas.</strong> Defensa de titulares de derechos de agua, empresas y particulares ante denuncias y procedimientos de la Dirección General de Aguas, por ejemplo por obras ejecutadas sin autorización o por incumplimiento de obligaciones de información, y en la impugnación de las multas y medidas que se apliquen.
                    </p>
                    <p>
                        <strong>Contencioso administrativo.</strong> Impugnación de actos de la Administración ante la propia autoridad y ante los tribunales, mediante los recursos administrativos y las reclamaciones judiciales que la ley contempla en cada caso, para dejar sin efecto resoluciones que afecten a la empresa.
                    </p>
                    <p>
                        <strong>Mercados regulados.</strong> Defensa de agentes de mercados regulados, como los de valores, seguros y banca, ante los organismos fiscalizadores: requerimientos de información, fiscalizaciones y procedimientos sancionatorios.
                    </p>
                </div>
            </ServiceShell>
        </>
    );
};

export default AdministrativoPage;
