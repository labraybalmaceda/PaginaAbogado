import type { Post } from '../types';


const post: Post = {
    slug: 'ley-21719-datos-personales-empresas',
    title: 'Ley 21.719 de datos personales: qué debe revisar primero una empresa',
    metaTitle: 'Ley 21.719 de datos personales: qué revisar primero',
    description: 'Ley 21.719 de datos personales en Chile: qué debe hacer una empresa antes del 15 de octubre de 2027 y qué multas arriesga si no se adecúa.',
    excerpt: 'La nueva ley de datos personales alcanza a toda empresa que trate datos de clientes, trabajadores o proveedores. Qué revisar primero y qué puede esperar.',
    date: '2026-12-04',
    service: 'corporativo',
    blocks: [
        {
            type: 'summary',
            text: 'Desde el 15 de octubre de 2027, toda empresa que trate datos de clientes, trabajadores o proveedores deberá poder demostrar con qué fundamento los usa, cómo informa ese uso y cómo los protege ([Ley 21.855](https://www.bcn.cl/leychile/navegar?idNorma=1230520)). Las infracciones se sancionan con multas de hasta 20.000 UTM, que aplicará la nueva Agencia de Protección de Datos Personales. La adecuación parte por un inventario de los datos que la empresa ya tiene.',
        },
        {
            type: 'p',
            text: 'Una empresa de Puerto Varas o de Puerto Montt trata datos personales todos los días: la planilla de clientes, las liquidaciones de remuneraciones, las cámaras del local y los contactos que llegan por WhatsApp. La Ley 21.719 reescribió la [Ley 19.628](https://www.bcn.cl/leychile/navegar?idNorma=141599) y convirtió cada uno de esos usos en una obligación que la empresa debe poder acreditar.',
        },
        {
            type: 'p',
            text: 'El dueño o el gerente necesita saber desde cuándo rige la ley, qué multas arriesga la empresa y qué debe hacer para adecuarse. Este artículo sigue ese orden y propone una adecuación en tres etapas.',
        },
        { type: 'h2', text: '1. Desde cuándo rige y quién fiscaliza' },
        {
            type: 'p',
            text: 'La Ley 21.855, publicada el 23 de noviembre de 2026, fijó la entrada en vigencia de la nueva ley para el 15 de octubre de 2027. La fecha original era el 1 de diciembre de 2026. La postergación da tiempo, pero no cambia las obligaciones.',
        },
        {
            type: 'p',
            text: 'La ley se aplica a todo tratamiento de datos de personas naturales que realice una persona natural o jurídica, sin distinguir por tamaño (art. 1). Fiscaliza la Agencia de Protección de Datos Personales, que dicta instrucciones obligatorias, resuelve los reclamos de los titulares y sanciona (art. 30 bis). Desde el 15 de octubre de 2027, la Agencia podrá exigir las obligaciones que se describen más abajo.',
        },
        { type: 'h2', text: '2. Qué multas arriesga la empresa' },
        {
            type: 'p',
            text: 'La ley clasifica las infracciones en leves, graves y gravísimas. Son leves, por ejemplo, responder fuera de plazo la solicitud de un titular o no tener un correo o medio de contacto operativo para recibirla. Son graves tratar datos sin consentimiento ni otro fundamento legal, impedir el ejercicio de los derechos de los titulares o incumplir las obligaciones de seguridad (arts. 34 bis y 34 ter).',
        },
        {
            type: 'p',
            text: 'Las multas llegan hasta 5.000 UTM en las infracciones leves, 10.000 en las graves y 20.000 en las gravísimas, y las leves admiten también amonestación escrita. La Agencia fija además las medidas para corregir la infracción, en un plazo de hasta 60 días; si no se adoptan, la multa aumenta en 50 % (art. 35).',
        },
        {
            type: 'p',
            text: 'Para las micro, pequeñas y medianas empresas, el artículo sexto transitorio de la Ley 21.719 agrega una regla: durante los primeros doce meses de vigencia, la Agencia podrá sancionarlas con una amonestación por escrito. Es una facultad de la Agencia y no una exención, porque las obligaciones rigen igual para esas empresas.',
        },
        { type: 'h2', text: '3. Primera etapa: inventario de datos y fundamento de cada uso' },
        {
            type: 'p',
            text: 'El primer paso es saber qué datos personales maneja la empresa, para qué los usa, quién accede a ellos y por cuánto tiempo los guarda. La ley no exige un inventario. Sin él, sin embargo, la empresa no puede redactar la política de datos que debe publicar.',
        },
        {
            type: 'p',
            text: 'Cada uso necesita una base de licitud, es decir, un fundamento legal que lo autorice. La regla general es el consentimiento del titular, que debe ser libre, informado, específico y previo. Sin consentimiento, el tratamiento es lícito si es necesario para ejecutar un contrato con el titular, cumplir una obligación legal o defender un derecho ante los tribunales (arts. 12 y 13). También lo es el que satisface un interés legítimo de la empresa, siempre que no afecte los derechos del titular.',
        },
        {
            type: 'p',
            text: 'Los datos sensibles exigen más. La huella del [control de asistencia](/blog/jornada-de-40-horas-empleador) es un dato biométrico: requiere, por regla general, consentimiento expreso e información sobre el sistema usado, su finalidad, el período de uso y la forma de ejercer los derechos (art. 16 ter).',
        },
        {
            type: 'p',
            text: 'Conviene revisar también los formularios de consentimiento. El que se pide en un contrato o servicio que no necesita esos datos se presume no otorgado libremente.',
        },
        { type: 'h2', text: '4. Segunda etapa: política de datos y canal para los titulares' },
        {
            type: 'p',
            text: 'La empresa debe mantener a disposición del público, en su sitio web o en un medio equivalente, su política de tratamiento de datos (art. 14 ter). Esa política informa, entre otras materias, qué datos trata, con qué fin, por cuánto tiempo y cómo se ejercen los derechos. Por eso se redacta a partir del inventario de la etapa anterior.',
        },
        {
            type: 'p',
            text: 'Los titulares pueden pedir acceso, rectificación, supresión, oposición, portabilidad y bloqueo de sus datos. Para recibir esas solicitudes, la empresa necesita un correo, un formulario o un medio equivalente, sencillo de usar. Recibida la solicitud, debe acusar recibo y responder por escrito dentro de 30 días corridos, prorrogables por una sola vez hasta por otros 30 (arts. 10 y 11).',
        },
        {
            type: 'p',
            text: 'Conviene designar a quien atenderá esas solicitudes y guardar el respaldo de cada respuesta que la ley exige.',
        },
        { type: 'h2', text: '5. Tercera etapa: seguridad, filtraciones y proveedores' },
        {
            type: 'p',
            text: 'La empresa debe adoptar medidas de seguridad proporcionales al riesgo y al tipo de datos. Si ocurre un incidente, le corresponde acreditar que esas medidas existían y funcionaban (art. 14 quinquies). Las filtraciones tienen, además, un deber de reporte:',
        },
        {
            type: 'quote',
            text: 'El responsable deberá reportar a la Agencia, por los medios más expeditos posibles y sin dilaciones indebidas, las vulneraciones a las medidas de seguridad que ocasionen la destrucción, filtración, pérdida o alteración accidental o ilícita de los datos personales que trate o la comunicación o acceso no autorizados a dichos datos, cuando exista un riesgo razonable para los derechos y libertades de los titulares.',
            cite: 'Artículo 14 sexies, inciso 1°, de la Ley 19.628, modificada por la Ley 21.719',
            citeUrl: 'https://www.bcn.cl/leychile/navegar?idNorma=1209272',
        },
        {
            type: 'p',
            text: 'La misma norma exige registrar cada vulneración reportada, con sus efectos y las medidas adoptadas. Si afecta datos sensibles, de menores de catorce años o económicos, financieros, bancarios o comerciales, también debe comunicarse a cada titular afectado. Un protocolo escrito, que defina quién decide el reporte y cómo se documenta, permite cumplir ese deber a tiempo.',
        },
        {
            type: 'p',
            text: 'Los proveedores que tratan datos por encargo de la empresa, como el servicio de remuneraciones, la nube o la agencia de marketing, son encargados. La relación debe constar en un contrato que fije el objeto, la duración, la finalidad, el tipo de datos y las obligaciones de cada parte (art. 15 bis). Los contratos vigentes que no contengan esas menciones conviene modificarlos antes de la entrada en vigencia.',
        },
        { type: 'h2', text: '6. Delegado de protección de datos y programa de cumplimiento' },
        {
            type: 'p',
            text: 'Toda empresa debe adoptar acciones para prevenir las infracciones (art. 48). El programa formal de cumplimiento, en cambio, es voluntario, y también lo es el delegado de protección de datos. En las micro, pequeñas y medianas empresas, el dueño o sus máximas autoridades pueden asumir personalmente las tareas de delegado (art. 50). Para una empresa de menor tamaño, lo razonable es completar y documentar primero las tres etapas anteriores.',
        },
        { type: 'h2', text: 'Puntos clave sobre la Ley 21.719 para las empresas' },
        {
            type: 'list',
            items: [
                'Inventariar los datos personales de clientes, trabajadores y proveedores, con su finalidad, su fundamento legal y su plazo de conservación.',
                'Revisar los formularios de consentimiento y retirar los que piden datos que el contrato o el servicio no necesita.',
                'Publicar la política de tratamiento de datos y habilitar un correo o formulario para las solicitudes de los titulares.',
                'Redactar un protocolo de filtraciones, con responsables y registro de cada vulneración reportada.',
                'Ajustar los contratos con los proveedores que tratan datos por encargo de la empresa.',
                'Completar estas etapas antes del 15 de octubre de 2027, fecha de entrada en vigencia de la ley.',
            ],
        },
        {
            type: 'p',
            text: 'En Labra & Balmaceda Abogados asesoramos a empresas de Puerto Varas, Puerto Montt y la Región de Los Lagos en su adecuación a la Ley 21.719. El trabajo comprende el inventario de datos, la política de tratamiento, los contratos con proveedores y, si es necesario, la atención de reclamos ante la Agencia. La empresa que necesite revisar cómo trata los datos de sus clientes y trabajadores puede agendar una consulta con el estudio.',
        },
    ],
    faq: [
        {
            question: '¿Cuándo entra en vigencia la nueva ley de datos personales?',
            answer: 'El 15 de octubre de 2027. La Ley 21.855, publicada el 23 de noviembre de 2026, reemplazó la fecha original, que era el 1 de diciembre de 2026 (art. único N° 2 de la Ley 21.855).',
        },
        {
            question: '¿Qué debe hacer una pyme para cumplir la Ley 21.719?',
            answer: 'Lo mismo que cualquier empresa: conocer los datos que trata y su fundamento, publicar su política de datos, atender las solicitudes de los titulares y proteger los datos. Los estándares mínimos de información y seguridad según el tamaño de la empresa los fijará la Agencia por instrucción general (art. 14 septies). Durante el primer año de vigencia, la Agencia podrá sancionar a las micro, pequeñas y medianas empresas con una amonestación por escrito (art. sexto transitorio de la Ley 21.719).',
        },
        {
            question: '¿Qué es una base de licitud en la ley de datos personales?',
            answer: 'Es el fundamento legal que autoriza a usar un dato personal. El principal es el consentimiento del titular; también lo son la ejecución de un contrato con él, el cumplimiento de una obligación legal, la defensa de un derecho ante los tribunales y el interés legítimo de la empresa que no afecte los derechos del titular (arts. 12 y 13). Corresponde a la empresa acreditar la licitud de cada tratamiento.',
        },
        {
            question: '¿Es obligatorio designar un delegado de protección de datos?',
            answer: 'No. Es una facultad del responsable y forma parte del modelo de prevención de infracciones, que es voluntario. En las micro, pequeñas y medianas empresas, el dueño o sus máximas autoridades pueden asumir personalmente las tareas de delegado (arts. 49 y 50). Si la Agencia certifica el programa, cuenta como atenuante ante una sanción (arts. 36 N° 5 y 51). Lo que sí exige la ley a toda empresa es adoptar acciones para prevenir las infracciones (art. 48).',
        },
        {
            question: '¿Qué plazo tiene la empresa para reportar una filtración de datos?',
            answer: 'No hay un plazo fijo en horas: la ley exige reportar a la Agencia por los medios más expeditos y sin dilaciones indebidas cuando exista un riesgo razonable para los derechos de los titulares. Si la filtración afecta datos sensibles, de menores de catorce años o económicos, también debe comunicarse a los titulares afectados (art. 14 sexies).',
        },
    ],
};

export default post;
