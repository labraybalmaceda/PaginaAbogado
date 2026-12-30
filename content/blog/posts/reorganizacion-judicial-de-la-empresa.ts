import type { Post } from '../types';

const post: Post = {
    slug: 'reorganizacion-judicial-de-la-empresa',
    title: 'Empresa con deudas o en quiebra: qué arriesga el dueño y qué salidas existen',
    metaTitle: 'Empresa en quiebra o con deudas: qué arriesga el dueño',
    description: '¿Una empresa con deudas pone en riesgo los bienes del dueño? Qué ocurre en Chile con los avales, los trabajadores y las deudas si la empresa quiebra.',
    excerpt: 'El dueño de una empresa endeudada teme por su casa, por sus trabajadores y por el negocio. Qué está en riesgo y qué puede hacer mientras todavía tiene margen.',
    date: '2026-11-28',
    updated: '2027-01-03',
    service: 'insolvencia',
    blocks: [
        {
            type: 'summary',
            text: 'En una sociedad por acciones o de responsabilidad limitada, la quiebra de la empresa no alcanza, por regla general, los bienes personales de los socios. El problema aparece cuando alguno de ellos firmó avales. En cuanto al negocio, la ley ofrece dos salidas: cerrarlo mediante una liquidación, nombre actual de la quiebra, o pactar con los acreedores una nueva forma de pago ([Ley 20.720](https://www.bcn.cl/leychile/navegar?idNorma=1058072)).',
        },
        {
            type: 'p',
            text: 'Quien dirige una empresa endeudada suele preguntarse primero por su casa y sus ahorros. Después vienen los trabajadores y el futuro del negocio. Este artículo sigue ese mismo orden, porque saber qué está en riesgo permite decidir con más calma.',
        },
        {
            type: 'p',
            text: 'Lo que se explica rige en todo Chile, por lo que se aplica igual a una empresa de Puerto Varas, de Puerto Montt o de otra comuna de la Región de Los Lagos.',
        },
        { type: 'h2', text: '1. Los bienes personales del dueño: cuándo están en riesgo' },
        {
            type: 'p',
            text: 'La sociedad y sus socios tienen patrimonios distintos. Por eso, en una sociedad por acciones cada accionista arriesga lo que aportó (art. 429 del [Código de Comercio](https://www.bcn.cl/leychile/navegar?idNorma=1974)). Una regla similar se aplica en la sociedad de responsabilidad limitada, según lo que diga su escritura.',
        },
        {
            type: 'p',
            text: 'Esa separación pierde utilidad cuando el dueño firmó como aval o codeudor. El acreedor puede cobrarle a él, incluso después de liquidada la empresa, y lo que pague no podrá recuperarlo de ella (art. 255 de la Ley 20.720). De ahí que la primera tarea sea reunir los créditos, pagarés y arriendos que haya firmado a título personal.',
        },
        {
            type: 'p',
            text: 'Un segundo riesgo proviene de la gestión. Los gerentes y directores pueden responder por sus propias decisiones, materia que se trata en el artículo sobre [responsabilidad de los administradores](/blog/responsabilidad-de-administradores-y-directores).',
        },
        { type: 'h2', text: '2. Pagos y traspasos que pueden volverse en contra' },
        {
            type: 'p',
            text: 'Cuando el dinero escasea, es frecuente que se favorezca a un proveedor cercano o que un vehículo quede a nombre de un familiar. Sin embargo, si más tarde se abre un procedimiento concursal, esas operaciones pueden dejarse sin efecto en beneficio de todos los acreedores. Las más expuestas son las siguientes:',
        },
        {
            type: 'list',
            items: [
                'Pagar una deuda que todavía no vence, o entregar bienes cuando se había pactado dinero.',
                'Dar en hipoteca o en prenda un bien para respaldar una deuda antigua.',
                'Donar bienes o venderlos por menos de lo que valen.',
            ],
        },
        {
            type: 'p',
            text: 'Por regla general, se revisa el último año. El período aumenta a dos años en las donaciones y en las operaciones con personas relacionadas. Lo mismo ocurre si la otra parte sabía de las dificultades y el acto perjudicó a los demás acreedores (arts. 287 y 288 de la Ley 20.720). Incluso puede haber delito si se favorece a un acreedor pagándole antes del vencimiento (art. 463 bis del [Código Penal](https://www.bcn.cl/leychile/navegar?idNorma=1984)).',
        },
        { type: 'h2', text: '3. Qué puede hacer un acreedor impago' },
        {
            type: 'p',
            text: 'Lo habitual es que demande por su cuenta. Con una factura, un pagaré o un cheque puede iniciar un [juicio ejecutivo](/blog/juicio-ejecutivo-cobro-de-deudas) y embargar cuentas, vehículos o maquinaria.',
        },
        {
            type: 'p',
            text: 'También puede pedir la quiebra. Le basta, por ejemplo, una sola deuda del negocio que conste en un título ejecutivo vencido (art. 117). En ese caso, el tribunal cita a una audiencia en que la empresa debe elegir: depositar lo adeudado, oponerse, aceptar la liquidación o acogerse a una reorganización. Su inasistencia equivale a perder esa elección, porque el juez dictará la liquidación (art. 120).',
        },
        {
            type: 'p',
            text: 'Por ello, conviene conocer las dos salidas antes de recibir la demanda.',
        },
        { type: 'h2', text: '4. La quiebra, hoy llamada liquidación' },
        {
            type: 'p',
            text: 'La empresa también puede solicitarla por iniciativa propia. Una vez dictada la resolución, el dueño deja de administrar. En su lugar, un liquidador reúne los bienes, los vende y reparte el dinero en el orden de preferencia legal.',
        },
        {
            type: 'p',
            text: 'Ese mismo día terminan los contratos de trabajo. A los trabajadores les corresponde una indemnización equivalente al aviso previo y, si llevaban al menos un año, otra por sus años de servicio (art. 163 bis del [Código del Trabajo](https://www.bcn.cl/leychile/navegar?idNorma=207436)). Lo adeudado por remuneraciones y cotizaciones se paga con preferencia.',
        },
        {
            type: 'p',
            text: 'La principal ventaja aparece al final: concluido el procedimiento, la empresa queda liberada de lo que no alcanzó a pagar, con pocas excepciones (art. 255). Ese beneficio puede perderse total o parcialmente si el tribunal declara la mala fe, por ejemplo, porque se ocultaron bienes o documentos (art. 169 A).',
        },
        { type: 'h2', text: '5. La reorganización: un nuevo acuerdo de pago' },
        {
            type: 'p',
            text: 'Aquí la empresa sigue operando con sus mismos administradores y trabajadores, bajo la vigilancia de un veedor. Al notificarse la resolución inicial comienza un período de 60 días hábiles en que no pueden avanzar los juicios ejecutivos ni pedirse la quiebra, aunque los juicios laborales tienen reglas propias (art. 57). Con ese respaldo, la empresa prepara su oferta:',
        },
        {
            type: 'quote',
            text: 'La propuesta podrá versar sobre cualquier objeto tendiente a reestructurar los pasivos y activos de una Empresa Deudora.',
            cite: 'Artículo 60 de la Ley 20.720',
            citeUrl: 'https://www.bcn.cl/leychile/navegar?idNorma=1058072',
        },
        {
            type: 'p',
            text: 'Puede ofrecer, entre otras fórmulas, más plazo, una rebaja o la venta de una máquina o un terreno prescindible. Si reúne los votos necesarios, el acuerdo rige incluso para quienes no participaron. El riesgo está en el rechazo, que por regla general conduce a la liquidación (art. 96).',
        },
        {
            type: 'p',
            text: 'Para las micro y pequeñas empresas hay una versión simplificada (art. 286). El período inicial baja a 40 días hábiles, pero no se requiere el informe de un auditor externo sobre las deudas y, normalmente, los acreedores votan sin reunirse. Asimismo, la empresa de cualquier tamaño que ya tenga el apoyo de sus principales acreedores puede firmar con ellos un acuerdo extrajudicial y pedir su aprobación al tribunal (art. 102).',
        },
        { type: 'h2', text: '6. Cómo decidir: dos cálculos previos' },
        {
            type: 'p',
            text: 'La decisión se ordena con dos cifras. La primera es cuánto dinero queda cada mes después de pagar remuneraciones, cotizaciones, impuestos e insumos. La segunda es cuánto se obtendría si hoy se vendieran todos los bienes.',
        },
        {
            type: 'p',
            text: 'Son las mismas preguntas que se harán los acreedores. De hecho, el veedor debe informarles si la oferta se puede cumplir y cuánto recuperarían en una liquidación (art. 57 N° 8). Supóngase que la venta de los bienes cubriría el 30% de las deudas y que el negocio puede pagar el 70% en tres años: los acreedores tendrían un motivo concreto para aceptar. En cambio, si no queda dinero a fin de mes, no hay oferta que sostener y corresponde evaluar la liquidación.',
        },
        { type: 'h2', text: 'Puntos clave si la empresa no puede pagar' },
        {
            type: 'list',
            items: [
                'Reunir todo documento que el dueño haya firmado como aval o codeudor.',
                'Suspender los pagos y ventas fuera de lo habitual hasta revisarlos con un abogado.',
                'Asistir siempre a la audiencia si un acreedor pide la liquidación.',
                'Calcular cuánto puede pagar la empresa cada mes y cuánto valen sus bienes.',
                'Tener al día la contabilidad, las cotizaciones y la lista de acreedores, que se necesitan en cualquiera de las dos salidas.',
            ],
        },
        {
            type: 'p',
            text: 'En Labra & Balmaceda Abogados asesoramos a empresas endeudadas de Puerto Varas, Puerto Montt y la Región de Los Lagos. Revisamos los avales y las deudas, comparamos ambas salidas y representamos a la empresa ante el tribunal y sus acreedores. Quien enfrente esta situación puede agendar una consulta.',
        },
    ],
    faq: [
        {
            question: 'Si una empresa quiebra, ¿quién paga a los trabajadores?',
            answer: 'El liquidador, con el dinero que obtiene al vender los bienes de la empresa. Las remuneraciones, las cotizaciones y las indemnizaciones laborales están entre las deudas que se pagan primero, aunque la preferencia de las indemnizaciones tiene topes (art. 2472 del Código Civil). Si los bienes no alcanzan, el pago puede ser parcial.',
        },
        {
            question: '¿Cómo se declara en quiebra una empresa en Chile?',
            answer: 'Se presenta una solicitud de liquidación voluntaria ante el juzgado de letras competente. Se acompañan, entre otros documentos, la lista de bienes, el detalle de las deudas, los juicios en curso y la nómina de trabajadores. Si la presentación cumple los requisitos, el tribunal dicta la resolución y designa a un liquidador (arts. 115 y 116 de la Ley 20.720).',
        },
        {
            question: '¿La empresa puede seguir vendiendo durante una reorganización?',
            answer: 'Sí. Puede continuar con las ventas propias de su giro y con las que sean estrictamente necesarias para funcionar. En cambio, la venta de otros bienes y los nuevos préstamos tienen límites y, sobre cierto monto, requieren la autorización de los acreedores (arts. 57 y 74 de la Ley 20.720).',
        },
        {
            question: '¿Se puede cerrar una empresa con deudas y abrir otra?',
            answer: 'Sí, siempre que la nueva empresa no se utilice para esconder los bienes de la anterior. Si se le traspasan en perjuicio de los acreedores, el tribunal puede dejar sin efecto la operación y podría haber responsabilidad penal. Además, los avales firmados por el dueño se mantienen (arts. 255 y 288 de la Ley 20.720).',
        },
        {
            question: '¿Una persona natural con negocio propio puede pedir la reorganización?',
            answer: 'Sí, si ha sido contribuyente de primera categoría en los últimos 24 meses, porque la ley la considera empresa deudora (art. 2 N° 13 de la Ley 20.720). En ese caso no existe una sociedad que separe los patrimonios, de modo que sus bienes personales también responden por las deudas del negocio.',
        },
    ],
};

export default post;
