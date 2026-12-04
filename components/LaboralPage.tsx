import React from 'react';
import ServiceShell from './ServiceShell';
import Seo from './Seo';
import ContactCTA from './ContactCTA';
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
// Si cambia esta página, cambiar también la entrada 'labor' de content/en/services.ts.

const PATH = '/abogado-laboral-puerto-montt';
const URL = `https://labraybalmaceda.cl${PATH}`;
const TITLE = 'Abogado Laboral para Empresas en Puerto Montt';
const DESCRIPTION = 'Derecho laboral para empresas en Puerto Montt y Puerto Varas: contratos, finiquitos, Ley Karin, subcontratación, fiscalizaciones y defensa en juicios laborales.';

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

    const h2 = 'relative text-xl sm:text-[22px] font-bold font-baskerville text-brand-black mt-16 sm:mt-20 mb-6 pt-6 before:absolute before:top-0 before:left-0 before:w-10 before:h-px before:bg-brand-gold';
    const lista = 'border-t border-gray-200 divide-y divide-gray-200 text-[15px] sm:text-base leading-[1.8] text-gray-700 [&>p]:py-6 [&>p>strong:first-child]:block [&>p>strong:first-child]:font-baskerville [&>p>strong:first-child]:text-brand-black [&>p>strong:first-child]:text-[17px] [&>p>strong:first-child]:mb-2';
    const linkClass = 'text-brand-gold font-semibold underline underline-offset-2 hover:text-brand-black transition';

    const link = (path: string, text: string) => (
        <a href={path} onClick={(e) => { e.preventDefault(); navigateTo(path); }} className={linkClass}>{text}</a>
    );

    return (
        <>
            <Seo title={TITLE} description={DESCRIPTION} path={PATH} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

            <ServiceShell title={<>Derecho <span className="font-bold text-brand-gold">Laboral</span> para Empresas</>}>
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 ">
                    <p>Asesoramos al empleador, en forma permanente o puntual, en las materias laborales de la empresa: los documentos que regulan la relación con los trabajadores, el cumplimiento de las obligaciones legales y la defensa ante la Dirección del Trabajo y los tribunales.</p>
                    <p>El trabajo parte por la revisión de los contratos, el reglamento interno y los registros de la empresa, contrastados con la normativa vigente. Cuando existe un reclamo, una fiscalización o una demanda, la defensa se prepara sobre esa misma documentación.</p>
                </div>

                <h2 className={h2}>Materias para el empleador</h2>
                <div className={lista}>
                    <p>
                        <strong>Contratos de trabajo y reglamentos internos.</strong> Redacción y revisión de contratos y anexos según el cargo y la modalidad de trabajo, y elaboración o actualización del reglamento interno de orden, higiene y seguridad.
                    </p>
                    <p>
                        <strong>Jornada y control de asistencia.</strong> Organización de turnos, horarios y horas extraordinarias, y revisión del sistema de registro de asistencia, incluidos los ajustes que exige la reducción gradual de la jornada. Sobre este punto puede consultarse la publicación {link('/blog/jornada-de-40-horas-empleador', 'Jornada de 40 horas: obligaciones del empleador')}.
                    </p>
                    <p>
                        <strong>Desvinculaciones y reorganizaciones.</strong> Análisis de la causal que corresponde invocar, redacción de la carta de aviso, cálculo de indemnizaciones y demás pagos pendientes, y redacción del finiquito. En una fusión, una división, un cambio de dueño u otra reorganización de la empresa, análisis de sus efectos en los contratos y en los derechos de los trabajadores.
                    </p>
                    <p>
                        <strong>Acoso laboral, acoso sexual y violencia en el trabajo (Ley Karin).</strong> Diseño o revisión del protocolo de prevención y del procedimiento de denuncia. Recibida una denuncia, asesoría en las medidas de resguardo, en la elección entre la investigación interna y la remisión de los antecedentes a la Inspección del Trabajo, y en la investigación interna hasta sus conclusiones. Las obligaciones de la empresa se explican en {link('/blog/ley-karin-obligaciones-del-empleador', 'Ley Karin: obligaciones del empleador')}.
                    </p>
                    <p>
                        <strong>Contratistas y empresas de servicios transitorios.</strong> Revisión de los contratos con contratistas en régimen de subcontratación y de los contratos de puesta a disposición con empresas de servicios transitorios. Comprende las responsabilidades que la ley asigna a la empresa que contrata y los mecanismos de control y resguardo frente a incumplimientos del contratista.
                    </p>
                    <p>
                        <strong>Fiscalizaciones y reclamos ante la Dirección del Trabajo.</strong> Asistencia al empleador durante la fiscalización, en la entrega de la documentación que requiere la Inspección del Trabajo y en los comparendos de conciliación por reclamos de trabajadores. Si se aplica una multa, la resolución se analiza para decidir, según corresponda, entre la reconsideración administrativa, la sustitución prevista para la micro y pequeña empresa o la reclamación ante el Juzgado de Letras del Trabajo.
                    </p>
                    <p>
                        <strong>Juicios por despido y cobro de prestaciones.</strong> Representación del empleador en las demandas por despido injustificado, indebido o improcedente, por nulidad del despido fundada en cotizaciones previsionales impagas y por cobro de remuneraciones, horas extraordinarias, feriado y otras prestaciones.
                    </p>
                    <p>
                        <strong>Tutela de derechos fundamentales y otras acciones.</strong> Defensa del empleador en el procedimiento de tutela, en que el trabajador alega que una decisión de la empresa lesionó sus derechos fundamentales o constituyó un acto discriminatorio o una represalia. Por ese mismo procedimiento, la defensa comprende las denuncias por prácticas antisindicales o por prácticas desleales en la negociación colectiva, incluidas las que formula la Inspección del Trabajo. Abarca, además, las demandas que piden declarar la existencia de una relación laboral respecto de servicios contratados bajo otra figura.
                    </p>
                </div>

                <h2 className={h2}>Revisión laboral preventiva</h2>
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>La revisión laboral preventiva examina los documentos y las prácticas de la empresa en materia laboral cuando no hay un reclamo ni una fiscalización en curso. Las materias se fijan al encargarla, y lo que se entrega depende de cada una:</p>
                </div>
                <div className={`${lista} mt-6`}>
                    <p>
                        <strong>Contratación.</strong> Examen de los contratos de trabajo y sus anexos, de los servicios contratados a honorarios y de los contratos con contratistas o empresas de servicios transitorios. Se entregan, ya redactados, los anexos y las cláusulas que requieren ajuste.
                    </p>
                    <p>
                        <strong>Jornada y remuneraciones.</strong> Contraste de los turnos, los pactos de horas extraordinarias y el registro de asistencia con la jornada legal vigente, y revisión de las liquidaciones de remuneraciones y del pago de cotizaciones. Se entrega un informe escrito que vincula cada diferencia con la obligación legal que la origina.
                    </p>
                    <p>
                        <strong>Normas y políticas internas.</strong> Revisión del reglamento interno de orden, higiene y seguridad, del protocolo de la Ley Karin, de las políticas laborales de la empresa y de sus controles para prevenir infracciones. Se entregan esos textos con las modificaciones que corresponden y se redactan las políticas que falten.
                    </p>
                    <p>
                        <strong>Término de contratos.</strong> Análisis de los modelos de carta de aviso y de finiquito que usa la empresa, y de la verificación del pago de cotizaciones antes de cada despido. Se entregan los modelos ajustados.
                    </p>
                </div>
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700 mt-6">
                    <p>Con la revisión o por separado, el estudio imparte capacitaciones a gerencias y equipos de recursos humanos sobre las obligaciones laborales del empleador, entre ellas las de la Ley Karin.</p>
                </div>

                <h2 className={h2}>Servicios relacionados</h2>
                <div className="space-y-6 text-[15px] sm:text-base leading-[1.8] text-gray-700">
                    <p>Las empresas que requieren acompañamiento jurídico continuo pueden revisar el servicio de {link('/asesoria-legal-empresas-puerto-montt', 'asesoría legal para empresas')}. Las materias societarias y contractuales de la empresa se tratan en el área de {link('/abogado-corporativo-puerto-montt', 'Derecho Corporativo')}.</p>
                </div>

                <div className="mt-16 sm:mt-20 pt-10 border-t border-gray-200 text-center">
                    <ContactCTA source="Landing Laboral" />
                </div>
            </ServiceShell>
        </>
    );
};

export default LaboralPage;
