import React from 'react';
import ServiceShell from './ServiceShell';
import Seo from './Seo';
import RelatedPosts from './RelatedPosts';
import { navigateTo } from './blogUtils';

// Página de servicio: Derecho Laboral para Empresas (creada el 26-11-2026; ampliada el 28-11-2026).
// Enfoque: el empleador. Redacción propia, formal e impersonal. Nada sobre antecedentes del
// estudio, cifras, encargos ni resultados; sin precios; sin FAQ (decisión de Renato para páginas
// de servicio nuevas); sin citar artículos de ley en el texto.
// Decisión de Renato del 2026-11-28: la página incluye la defensa del empleador en juicios
// laborales, la asistencia en fiscalizaciones de la Dirección del Trabajo y la revisión
// laboral preventiva como servicio (descrita por materias y por lo que se entrega, sin plazos).
// Instituciones verificadas en el Código del Trabajo vigente (mentat-local, 28-11-2026):
// arts. 7 y 8 (relación laboral), 162 (nulidad del despido por cotizaciones impagas),
// 168 (despido injustificado), 289 y 292 (prácticas antisindicales, denuncia de la Inspección),
// 485 (tutela), 503 (reclamación judicial de multas), 506 ter (sustitución en micro y pequeña
// empresa) y 511 (reconsideración administrativa).
// Respuesta de Renato del 2026-11-28 (cubrir el rango completo de servicios laborales): se repone la
// asistencia en los comparendos de conciliación por reclamos de trabajadores ante la Inspección
// (arts. 168 y 497) y se mantiene la revisión de liquidaciones y cotizaciones (art. 54). La página
// cubre ese rango solo como materias, con redacción, orden y títulos propios: asesoría
// permanente o por asunto, reorganizaciones (art. 4 inc. 2), Ley Karin con la investigación interna
// (arts. 211-A y 211-C), políticas y controles internos, capacitación, y prácticas desleales en la
// negociación colectiva (arts. 403 y 407). Verificado en mentat-local el 28-11-2026.
// 2026-12-14 (pedido de Renato): se quita el rótulo «Materias para el empleador» y la repetición entre la lista
// de materias y la revisión preventiva; mismas instituciones y mismos entregables.
// Si cambia esta página, cambiar también la entrada 'labor' de content/en/services.ts.

const PATH = '/abogado-laboral-puerto-montt';
const URL = `https://labraybalmaceda.cl${PATH}`;
const TITLE = 'Abogado Laboral para Empresas en Puerto Montt';
const DESCRIPTION = 'Derecho laboral para empresas en Puerto Montt y Puerto Varas: contratos, finiquitos, Ley Karin, subcontratación, fiscalizaciones y defensa en juicios laborales.';

// Textos oficiales en bcn.cl: el enlace va en la palabra, sin citar artículos.
const LEY_KARIN = 'https://www.bcn.cl/leychile/navegar?idNorma=1200096';

const LaboralPage: React.FC = () => {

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
          "name": "Derecho Laboral para Empresas",
          "serviceType": "Derecho Laboral para Empresas",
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
            { "@type": "ListItem", "position": 2, "name": "Derecho Laboral para Empresas", "item": URL }
          ]
        }
      ]
    };

    const linkClass = 'text-[#8A6707] font-semibold underline underline-offset-2 hover:text-brand-black transition';

    const link = (path: string, text: string) => (
        <a href={path} onClick={(e) => { e.preventDefault(); navigateTo(path); }} className={linkClass}>{text}</a>
    );

    return (
        <>
            <Seo title={TITLE} description={DESCRIPTION} path={PATH} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

            <ServiceShell area="Laboral" title={<>Derecho Laboral Corporativo</>} intro={
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                    <p>Cada decisión de la empresa sobre sus trabajadores, sea un despido, un cambio de turnos, una reestructuración o la respuesta a una denuncia, tiene un costo que suele conocerse después: indemnizaciones, multas o un juicio. Asesoramos a empresas de la Región de Los Lagos antes de que decidan, en forma permanente o por asunto, y las defendemos cuando ya hay una fiscalización o una demanda.</p>
                    <p>El trabajo comienza por revisar los documentos laborales de la empresa y contrastarlos con la normativa vigente. Si surge un conflicto, la defensa se apoya en esa misma documentación, porque es la que se exhibe ante la Inspección del Trabajo y ante el tribunal.</p>
                </div>
            }>

                <h2 className="titulo-seccion">Materias que cubrimos</h2>
                <div className="materias text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>
                        <strong>Contratos, jornada y reglamento interno.</strong> Redacción y revisión de contratos y anexos según el cargo y la modalidad de trabajo, y elaboración o actualización del reglamento interno de orden, higiene y seguridad. Organización de turnos, horarios y horas extraordinarias, y revisión del sistema de registro de asistencia, con los ajustes que exige la reducción gradual de la jornada. Sobre la jornada puede consultarse la publicación {link('/blog/jornada-de-40-horas-empleador', 'Jornada de 40 horas: obligaciones del empleador')}.
                    </p>
                    <p>
                        <strong>Desvinculaciones y reorganizaciones.</strong> Análisis de la causal que corresponde invocar, carta de aviso, cálculo de indemnizaciones y demás pagos pendientes, y finiquito, con la verificación previa del pago de cotizaciones. En una fusión, una división, un cambio de dueño u otra reorganización de la empresa, análisis de sus efectos en los contratos y en los derechos de los trabajadores.
                    </p>
                    <p>
                        <strong>Acoso laboral, acoso sexual y violencia en el trabajo (<a href={LEY_KARIN} target="_blank" rel="noopener noreferrer" className={linkClass}>Ley Karin</a>).</strong> Diseño o revisión del protocolo de prevención y del procedimiento de denuncia. Recibida una denuncia, asesoría en las medidas de resguardo, en la elección entre la investigación interna y la remisión de los antecedentes a la Inspección del Trabajo, y en la investigación interna hasta sus conclusiones. Las obligaciones de la empresa se explican en {link('/blog/ley-karin-obligaciones-del-empleador', 'Ley Karin: obligaciones del empleador')}.
                    </p>
                    <p>
                        <strong>Contratistas y empresas de servicios transitorios.</strong> Revisión de los contratos con contratistas en régimen de subcontratación y de los contratos de puesta a disposición con empresas de servicios transitorios. La revisión determina qué responsabilidades asigna la ley a la empresa que contrata y de qué mecanismos de control y resguardo dispone frente a incumplimientos del contratista.
                    </p>
                    <p>
                        <strong>Fiscalizaciones y reclamos ante la Dirección del Trabajo.</strong> Asistencia al empleador durante la fiscalización, en la entrega de la documentación que requiere la Inspección del Trabajo y en los comparendos de conciliación por reclamos de trabajadores. Si se aplica una multa, la resolución se analiza para decidir, según corresponda, entre la reconsideración administrativa, la sustitución prevista para la micro y pequeña empresa o la reclamación ante el Juzgado de Letras del Trabajo.
                    </p>
                    <p>
                        <strong>Demandas por despido y cobro de prestaciones.</strong> Representación del empleador en las demandas por despido injustificado, indebido o improcedente, por nulidad del despido fundada en cotizaciones previsionales impagas y por cobro de remuneraciones, horas extraordinarias, feriado y otras prestaciones.
                    </p>
                    <p>
                        <strong>Tutela de derechos fundamentales y otras acciones.</strong> Defensa del empleador en el procedimiento de tutela, en que el trabajador alega que una decisión de la empresa lesionó sus derechos fundamentales o constituyó un acto discriminatorio o una represalia. Por ese mismo procedimiento, la defensa comprende las denuncias por prácticas antisindicales o por prácticas desleales en la negociación colectiva, incluidas las que formula la Inspección del Trabajo. Abarca, además, las demandas que piden declarar la existencia de una relación laboral respecto de servicios contratados bajo otra figura.
                    </p>
                </div>

                <h2 className="titulo-seccion">Revisión laboral preventiva</h2>
                <div className="max-w-[50rem] space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>Cuando no hay reclamo ni fiscalización en curso, la empresa puede encargar una revisión de sus documentos y prácticas laborales, y definir en ese momento las materias. En contratación, puede abarcar los contratos y anexos, los servicios contratados a honorarios y los contratos con contratistas o empresas de servicios transitorios. En jornada y remuneraciones, comprende los turnos, los pactos de horas extraordinarias y el registro de asistencia frente a la jornada legal vigente, además de las liquidaciones y el pago de cotizaciones. También puede incluir el reglamento interno, el protocolo de la Ley Karin, las demás políticas y controles internos, y los modelos de carta de aviso y de finiquito.</p>
                    <p>Entregamos ya redactados los anexos, textos y modelos que requieren ajuste, además de las políticas que falten, y un informe escrito sobre jornada y remuneraciones que vincula cada diferencia con la obligación legal que la origina. Con la revisión o por separado, impartimos capacitaciones a gerencias y equipos de recursos humanos sobre las obligaciones laborales del empleador, entre ellas las de la Ley Karin.</p>
                </div>

                <h2 className="titulo-seccion">Servicios relacionados</h2>
                <div className="max-w-[50rem] space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>Las materias societarias y contractuales de la empresa se tratan en el área de {link('/abogado-corporativo-puerto-montt', 'Derecho Corporativo')}.</p>
                </div>

                <RelatedPosts service="laboral" />
            </ServiceShell>
        </>
    );
};

export default LaboralPage;
