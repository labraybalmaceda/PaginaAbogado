import type { Post } from '../types';

const post: Post = {
    slug: 'juicio-ejecutivo-cobro-de-deudas',
    title: 'Juicio ejecutivo: cómo cobrar una factura, un pagaré o un cheque que no pagaron a tu empresa',
    metaTitle: 'Juicio ejecutivo: cobrar facturas, pagarés y cheques',
    description: 'Cómo cobrar una factura, un pagaré o un cheque impagos: el juicio ejecutivo permite embargar los bienes del deudor. Qué documento sirve y qué plazos rigen.',
    excerpt: 'La factura venció, el cheque volvió protestado o el pagaré no se pagó. Con el documento correcto, es posible pedir que se embarguen los bienes del deudor sin tener que probar la deuda desde cero.',
    date: '2026-10-01',
    updated: '2026-12-04',
    service: 'civil',
    blocks: [
        {
            type: 'summary',
            text: 'La deuda que consta en un pagaré, un cheque protestado, una factura no reclamada, una escritura pública o una sentencia puede cobrarse en un juicio ejecutivo. El tribunal ordena exigir el pago al deudor y, si no paga en el acto, embargar sus bienes (arts. 434 y 443 del [Código de Procedimiento Civil](https://www.bcn.cl/leychile/navegar?idNorma=22740)). La deuda debe estar vencida, tener un monto determinado y no estar prescrita.',
        },
        {
            type: 'p',
            text: 'La pregunta por el juicio ejecutivo surge cuando un cliente deja de pagar. La empresa entregó la mercadería y la factura venció, prestó dinero contra un pagaré que no se pagó o recibió un cheque que el banco devolvió protestado.',
        },
        {
            type: 'p',
            text: 'Demandar en juicio ordinario obliga a probar la deuda; con un título ejecutivo, el juicio comienza con una orden de pago y de embargo. Este artículo revisa, para empresas de Puerto Varas, Puerto Montt y la Región de Los Lagos, si el documento sirve, si la deuda sigue siendo exigible y si el deudor tiene bienes.',
        },
        { type: 'h2', text: '1. Qué documento sirve para cobrar: el título ejecutivo' },
        {
            type: 'p',
            text: 'Sirve el documento con mérito ejecutivo, es decir, el que por sí solo acredita la deuda y permite pedir el embargo. El Código de Procedimiento Civil enumera esos títulos (art. 434), y la Ley 19.983 da el mismo valor a la copia de la factura. En el comercio, los más usados son estos:',
        },
        {
            type: 'list',
            items: [
                'Factura: la copia cedible que cumple las condiciones de la sección 5.',
                'Pagaré, letra de cambio y cheque: con firma autorizada ante notario o con protesto notificado judicialmente, sin que el obligado alegue su falsedad.',
                'Escritura pública: la copia autorizada, como un reconocimiento de deuda.',
                'Sentencia firme y acta de avenimiento pasada ante el tribunal.',
            ],
        },
        {
            type: 'p',
            text: 'Un correo, un contrato privado o una cotización aceptada no son títulos ejecutivos, pero pueden llegar a serlo si el deudor reconoce la firma o la deuda ante el tribunal (sección 6). En el pagaré, la firma autorizada ante notario evita ese paso:',
        },
        {
            type: 'quote',
            text: 'Tendrá mérito ejecutivo, sin necesidad de reconocimiento previo, la letra de cambio, pagaré o cheque, respecto del obligado cuya firma aparezca autorizada por un notario (...)',
            cite: 'Artículo 434 N° 4 del Código de Procedimiento Civil',
            citeUrl: 'https://www.bcn.cl/leychile/navegar?idNorma=22740',
        },
        {
            type: 'p',
            text: 'Por eso conviene autorizar ante notario la firma del deudor al suscribir el pagaré.',
        },
        { type: 'h2', text: '2. Requisitos para que la deuda se pueda cobrar' },
        {
            type: 'p',
            text: 'Tener el título no basta. La deuda debe cumplir tres condiciones, y el tribunal revisa la última por su cuenta:',
        },
        {
            type: 'list',
            items: [
                'Vencida: la fecha de pago ya pasó, de modo que la obligación es exigible.',
                'Líquida: el monto consta en el título o se obtiene con simples operaciones aritméticas hechas con sus datos (art. 438 del Código de Procedimiento Civil). Si el monto requiere discusión o prueba, la vía no es la ejecutiva.',
                'No prescrita: si la acción ejecutiva prescribió, el tribunal deniega la ejecución (art. 442).',
            ],
        },
        { type: 'h2', text: '3. ¿Cuánto plazo hay para cobrar?' },
        {
            type: 'p',
            text: 'El plazo de prescripción depende del título:',
        },
        {
            type: 'list',
            items: [
                'Pagaré y letra de cambio: un año desde el vencimiento (arts. 98 y 107 de la [Ley 18.092](https://www.bcn.cl/leychile/navegar?idNorma=29517)).',
                'Cheque: un año desde la fecha del protesto.',
                'Factura: un año desde su vencimiento.',
                'Escritura pública, sentencia y demás títulos: tres años, y dos más en juicio ordinario, que ya no comienza con el embargo (art. 2515 del [Código Civil](https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8717776)).',
            ],
        },
        {
            type: 'p',
            text: 'En el pagaré y la letra, la prescripción se interrumpe solo respecto del obligado a quien se notifica la demanda o la gestión preparatoria, según el art. 100 de la Ley 18.092. Si la notificación llega después del año, el deudor puede oponer la excepción de prescripción. Por eso conviene demandar con holgura, porque notificar al deudor toma tiempo.',
        },
        { type: 'h2', text: '4. Cheque sin fondos: cobro ejecutivo y sanción penal' },
        {
            type: 'p',
            text: 'El cheque protestado se cobra en juicio ejecutivo como los demás títulos, pero el protesto por falta de fondos agrega una consecuencia penal. Notificado el protesto, quien giró el cheque tiene tres días para consignar el monto, los intereses corrientes y las costas.',
        },
        {
            type: 'p',
            text: 'Si giró sin fondos o sobre una cuenta cerrada o inexistente y no consigna a tiempo, queda expuesto a pena de presidio (art. 22 del [DFL 707](https://www.bcn.cl/leychile/navegar?idNorma=5594), Ley sobre Cuentas Corrientes Bancarias y Cheques). Las acciones ejecutiva y penal prescriben en un año desde el protesto (art. 34 del DFL 707). Notificar pronto el protesto abre el plazo de tres días para consignar.',
        },
        { type: 'h2', text: '5. Factura impaga: cuándo se cobra en juicio ejecutivo' },
        {
            type: 'p',
            text: 'La [Ley 19.983](https://www.bcn.cl/leychile/navegar?idNorma=233421) da mérito ejecutivo a la copia cedible de la factura si cumple cuatro condiciones (art. 5):',
        },
        {
            type: 'list',
            items: [
                'Sin reclamo: el cliente no la reclamó dentro de los ocho días corridos siguientes a su recepción.',
                'Recibo: consta la recepción de la mercadería o del servicio, con recinto, fecha, identificación y firma de quien recibe, en la factura o en la guía de despacho. A falta de recibo, basta que pasen esos ocho días sin reclamo.',
                'Exigibilidad: el pago es exigible y la acción no está prescrita.',
                'Sin alegación de falsedad: notificado por el tribunal, el deudor no alega dentro de tercero día que la factura, la guía o el recibo son materialmente falsos, o esa alegación se rechaza.',
            ],
        },
        {
            type: 'p',
            text: 'Impugnarla para ganar tiempo tiene un costo: quien la impugna dolosamente de falsa y es vencido totalmente paga la deuda y, como indemnización, una suma igual con el interés máximo convencional. La acción ejecutiva prescribe en un año desde el vencimiento de la factura y, si hay vencimientos parciales, respecto de cada uno (art. 10).',
        },
        {
            type: 'p',
            text: 'Lo demás que conviene reunir se trata en [el artículo sobre cobro de facturas impagas](/blog/cobro-de-facturas-medidas-precautorias).',
        },
        { type: 'h2', text: '6. Deuda que no consta en esos documentos: la gestión preparatoria' },
        {
            type: 'p',
            text: 'Si la deuda consta por escrito, aunque sea en un documento simple, puede pedirse que se cite al deudor a reconocer su firma o a confesar la deuda (art. 435 del Código de Procedimiento Civil). La deuda debe ser de dinero, líquida, vencida y no prescrita, o el juez no da curso a la solicitud. Lo decisivo es lo que ocurre si el deudor no comparece:',
        },
        {
            type: 'quote',
            text: 'Si el citado no comparece a la audiencia sin razón que lo justifique, o sólo da respuestas evasivas, se dará por reconocida la firma o por confesada la deuda.',
            cite: 'Artículo 435 del Código de Procedimiento Civil',
            citeUrl: 'https://www.bcn.cl/leychile/navegar?idNorma=22740',
        },
        {
            type: 'p',
            text: 'Con eso existe un título ejecutivo y puede demandarse. Si el deudor reconoce su firma pero niega la deuda, la ejecución queda igualmente preparada (art. 436).',
        },
        {
            type: 'p',
            text: 'Sin ningún antecedente escrito, la vía es el juicio ordinario, en el que debe probarse la deuda. Si lo discutido es si el contrato se cumplió, rigen las reglas de [incumplimiento de contrato](/blog/incumplimiento-de-contrato).',
        },
        { type: 'h2', text: '7. Después de presentar la demanda: requerimiento, embargo y oposición' },
        {
            type: 'p',
            text: 'Presentada la demanda, el tribunal despacha el mandamiento de ejecución: ordena requerir de pago al deudor y, si no paga en el acto, embargarle bienes suficientes para la deuda, los intereses y las costas.',
        },
        {
            type: 'p',
            text: 'Requerido dentro del territorio del tribunal, el deudor tiene ocho días útiles para oponerse (art. 459 del Código de Procedimiento Civil). Su defensa se limita a las excepciones que la ley enumera, como el pago, la prescripción o la falsedad del título (art. 464). El efecto práctico es que la discusión queda acotada desde el inicio.',
        },
        { type: 'h2', text: '8. Deudor que vende sus bienes: medidas precautorias' },
        {
            type: 'p',
            text: 'Si el deudor se desprende de sus bienes, puede pedirse al tribunal la retención de bienes determinados o la prohibición de celebrar actos y contratos sobre ellos (art. 290 del Código de Procedimiento Civil). Pedidas antes de demandar, son medidas prejudiciales precautorias y exigen motivos graves y calificados, determinar el monto de los bienes y rendir fianza u otra garantía (art. 279).',
        },
        {
            type: 'p',
            text: 'Una sentencia que condena al pago carece de efecto práctico si el deudor ya no tiene bienes. De ahí que convenga averiguar, antes de demandar, qué tiene a su nombre: inmuebles, vehículos, cuentas o participaciones en sociedades.',
        },
        { type: 'h2', text: 'Puntos clave sobre el juicio ejecutivo' },
        {
            type: 'list',
            items: [
                'Revisar primero el documento: sin título ejecutivo no hay embargo, pero un escrito simple puede convertirse en uno.',
                'Demandar con holgura dentro del año que rige para pagarés, cheques y facturas.',
                'Conservar la copia cedible de cada factura con el recibo firmado o la guía de despacho.',
                'Averiguar los bienes del deudor antes de demandar y, si se desprende de ellos, solicitar medidas precautorias.',
            ],
        },
        {
            type: 'p',
            text: 'En Labra & Balmaceda Abogados asesoramos a empresas de Puerto Varas, Puerto Montt y la Región de Los Lagos en la revisión de pagarés, cheques y facturas impagos y en su cobro por juicio ejecutivo. Quien necesite revisar un documento impago puede agendar una consulta con el estudio.',
        },
    ],
    faq: [
        {
            question: '¿Puedo cobrar una factura impaga por juicio ejecutivo?',
            answer: 'Sí. Procede si se cumplen las condiciones de los arts. 3 y 5 de la Ley 19.983. El cliente no debe haberla reclamado dentro de ocho días corridos desde su recepción, debe constar el recibo de la mercadería o del servicio, o haber transcurrido ese plazo sin reclamo, y la deuda debe ser exigible y no estar prescrita. Por último, el deudor, notificado por el tribunal, no debe alegar dentro de tercero día que la factura es materialmente falsa, o esa alegación debe rechazarse.',
        },
        {
            question: '¿Cuánto tiempo tengo para cobrar un cheque protestado?',
            answer: 'Un año desde la fecha del protesto (art. 34 del DFL 707, Ley sobre Cuentas Corrientes Bancarias y Cheques). Pasado ese plazo, la acción ejecutiva prescribe y el cheque ya no sirve para iniciar un juicio ejecutivo. En el mismo año prescribe la acción penal contra quien giró el cheque sin fondos.',
        },
        {
            question: '¿Cuánto tiempo tengo para cobrar un pagaré vencido?',
            answer: 'Un año desde el vencimiento. Pasado ese plazo, prescriben las acciones contra quienes estaban obligados a pagarlo (arts. 98 y 107 de la Ley 18.092). La prescripción se interrumpe solo respecto del obligado a quien se notifica la demanda o la gestión preparatoria (art. 100), de modo que conviene practicar la notificación dentro del año.',
        },
        {
            question: '¿Puedo cobrar si no tengo nada firmado?',
            answer: 'Depende de si existe algún antecedente escrito de la deuda. Si existe, puede citarse al deudor a reconocerla, y si no comparece sin causa justificada, la deuda se tiene por confesada (art. 435 del Código de Procedimiento Civil). Si un correo o un mensaje basta como antecedente escrito se evalúa en cada situación. Sin nada escrito, corresponde demandar en un juicio ordinario y probar en él la deuda.',
        },
        {
            question: '¿Cuánto tiempo tiene el deudor para defenderse en un juicio ejecutivo?',
            answer: 'Ocho días útiles, si fue requerido de pago dentro del territorio del tribunal (art. 459 del Código de Procedimiento Civil). Su defensa se limita a las excepciones que la ley enumera, entre ellas la incompetencia del tribunal, el pago, la prescripción y la falsedad del título (art. 464). Esa lista cerrada acota la discusión desde el inicio del juicio.',
        },
    ],
};

export default post;
