import type { Post } from '../types';


const post: Post = {
    slug: 'conflictos-entre-socios',
    title: 'Conflictos entre socios en Chile: qué revisar primero y qué opciones da la ley',
    metaTitle: 'Conflictos entre socios en Chile: qué hacer primero',
    description: '¿Conflictos entre socios en una SpA o una limitada? En Chile hay vías para exigir cuentas, salir o disolver la sociedad. Qué revisar primero.',
    excerpt: 'Cuando la conversación con el socio ya no avanza, conviene seguir un orden: revisar el estatuto, pedir cuentas, negociar la salida y dejar el árbitro para el final.',
    date: '2026-12-02',
    service: 'corporativo',
    blocks: [
        {
            type: 'summary',
            text: 'Un conflicto entre socios se resuelve por etapas: revisar el estatuto, pedir la información por escrito, negociar un acuerdo o una salida y, solo si eso falla, llevar la disputa a un árbitro. En la SpA, la ley entrega esas diferencias a un árbitro y no al juzgado civil ([art. 441 del Código de Comercio](https://www.bcn.cl/leychile/navegar?idNorma=1974)). La disolución queda como último recurso.',
        },
        {
            type: 'p',
            text: 'El conflicto se reconoce en hechos concretos. El socio que administra deja de informar cómo va la empresa, otro compite con ella o uno de los dueños deja de trabajar y sigue esperando su parte. Cuando las conversaciones ya no avanzan, el socio afectado quiere saber en qué está el dinero. A veces quiere irse con el valor de su parte; otras, que la sociedad vuelva a funcionar.',
        },
        {
            type: 'p',
            text: 'Y teme dos cosas: que el otro disponga de los fondos mientras se discute y quedar atado a una sociedad que ya no funciona. Este artículo sigue el orden en que conviene actuar, para socios de empresas de Puerto Varas, Puerto Montt y la Región de Los Lagos.',
        },
        { type: 'h2', text: '1. Primer paso: el estatuto y los antecedentes' },
        {
            type: 'p',
            text: 'Antes de cualquier reclamo conviene leer el estatuto o la escritura social y, si existe, el [pacto de socios](/blog/pacto-de-accionistas). Esos documentos responden las primeras preguntas: quién administra, qué decisiones exigen unanimidad, cómo se vende una participación, cómo se fija su precio y quién resuelve las disputas.',
        },
        {
            type: 'p',
            text: 'En paralelo conviene reunir los antecedentes, que serán la prueba si el conflicto escala:',
        },
        {
            type: 'list',
            items: [
                'El estatuto con sus modificaciones, las actas de juntas y el registro de accionistas.',
                'Los balances y las cartolas bancarias de los últimos ejercicios.',
                'Los correos y mensajes donde consten acuerdos entre los socios o negativas a entregar información.',
            ],
        },
        {
            type: 'p',
            text: 'Con esos documentos a la vista, la conversación con el otro socio puede apoyarse en cifras.',
        },
        { type: 'h3', text: 'Lo que conviene evitar mientras se discute' },
        {
            type: 'list',
            items: [
                'Retirar fondos de la empresa para resguardarlos: en la limitada, esa sola extracción permite a los demás socios exigir el reintegro (art. 404 N° 1 del Código de Comercio).',
                'Cambiar claves, cerraduras o firmas para dejar fuera al otro socio: no resuelve el fondo y entrega a la contraparte un reclamo propio.',
                'Dejar de participar sin renunciar formalmente: quien se retira de hecho queda sujeto a las reglas de la renuncia (art. 2113 del [Código Civil](https://www.bcn.cl/leychile/navegar?idNorma=172986)).',
            ],
        },
        { type: 'h2', text: '2. Cuando el socio que administra no rinde cuentas' },
        {
            type: 'p',
            text: 'En la limitada, el socio administrador debe rendir cuenta de su gestión en los períodos que fije la escritura y, si nada dice, una vez al año (art. 2080 del Código Civil). En la SpA conviene revisar qué información ordena entregar el estatuto a los accionistas. En cualquier tipo de sociedad, el primer paso es una carta con fecha que pida documentos precisos: balances, cartolas, contratos relevantes y retiros de cada socio. Si la respuesta no llega, esa carta prueba que la información se pidió y se negó.',
        },
        {
            type: 'p',
            text: 'El paso siguiente es demandar la rendición de cuentas ante el árbitro o el tribunal que corresponda. Mientras dura el juicio, puede pedirse un interventor que lleve cuenta de las entradas y gastos, para que los fondos queden bajo control (art. 293 N° 3 del [Código de Procedimiento Civil](https://www.bcn.cl/leychile/navegar?idNorma=22740)).',
        },
        { type: 'h2', text: '3. Salir de la sociedad: venta, cesión o renuncia' },
        {
            type: 'p',
            text: 'La vía más simple para irse es vender la participación a los demás socios o a un tercero. En la SpA, la venta de acciones sigue las reglas del estatuto, que puede dar a los demás accionistas preferencia para comprar.',
        },
        {
            type: 'p',
            text: 'En la limitada la salida es más rígida. Si la escritura no dispone otra cosa, ceder la participación exige la autorización de todos los socios, y sin ella la cesión es nula (art. 404 N° 3 del Código de Comercio). La renuncia es otra vía, pero puede poner fin a la sociedad y solo produce efecto una vez notificada a todos los socios (arts. 2108 y 2109 del Código Civil).',
        },
        {
            type: 'p',
            text: 'Una salida pactada conviene dejarla por escrito con al menos estos puntos:',
        },
        {
            type: 'list',
            items: [
                'El precio, cómo se valoriza la participación y quién hace la valorización.',
                'La forma de pago, al contado o en cuotas y, en este caso, con qué garantía.',
                'Los préstamos del socio a la empresa y los retiros a cuenta de utilidades pendientes.',
                'La liberación del socio de las fianzas y avales que firmó por créditos de la empresa.',
            ],
        },
        { type: 'h2', text: '4. Excluir a un socio: cuándo lo permite la ley' },
        {
            type: 'p',
            text: 'Ni siquiera la mayoría de los socios tiene una facultad general para excluir a uno de ellos: la exclusión procede solo en los supuestos que fijan la ley o el estatuto. En la SpA, el estatuto puede imponer a un accionista la venta de sus acciones en ciertas circunstancias, si regula sus efectos (art. 435 del Código de Comercio). En la limitada, los demás pueden excluir al socio que aplicó fondos sociales a negocios propios (art. 404 N° 2 del Código de Comercio).',
        },
        {
            type: 'p',
            text: 'Fuera de esos supuestos, la salida de un socio que no quiere irse se negocia: los demás le ofrecen comprar su parte. Cuando quien perjudica a la sociedad es un director de una sociedad anónima, procede la acción que se explica en [la responsabilidad de administradores y directores](/blog/responsabilidad-de-administradores-y-directores).',
        },
        { type: 'h2', text: '5. Si no hay acuerdo: mediación y arbitraje' },
        {
            type: 'p',
            text: 'Agotada la conversación directa, todavía queda la mediación antes del árbitro. En ella, un tercero neutral ayuda a los socios a negociar sin decidir por ellos. Resulta útil cuando ambos aceptan separarse y discuten el precio o la forma de pago.',
        },
        {
            type: 'p',
            text: 'Si la negociación fracasa, la disputa la resuelve, por regla general, un árbitro. En la SpA es obligatorio:',
        },
        {
            type: 'quote',
            text: 'Las diferencias que ocurran entre los accionistas, los accionistas y la sociedad o sus administradores o liquidadores, y la sociedad y sus administradores o liquidadores, deberán ser resueltas por medio de arbitraje.',
            cite: 'Artículo 441 del Código de Comercio',
            citeUrl: 'https://www.bcn.cl/leychile/navegar?idNorma=1974',
        },
        {
            type: 'p',
            text: 'Si el estatuto de la SpA no regula el arbitraje, resuelve un solo árbitro, en única instancia, nombrado por el tribunal del domicilio social. En la limitada depende de la escritura. Si no se pronunció sobre árbitros, las diferencias entre socios se someten igualmente a arbitraje (art. 415 del Código de Comercio, aplicable por el art. 4 de la [Ley 3.918](https://www.bcn.cl/leychile/navegar?idNorma=24349)). Si dispuso que no se sometan a árbitros, conoce la justicia ordinaria.',
        },
        {
            type: 'p',
            text: 'Una demanda ante el juzgado civil sin revisar antes esa cláusula expone a que la contraparte alegue la incompetencia del tribunal.',
        },
        { type: 'h2', text: '6. Empate entre socios y disolución' },
        {
            type: 'p',
            text: 'Cuando dos socios con igual participación votan siempre distinto, la sociedad no puede decidir. La solución está primero en el estatuto o en el pacto de socios, si contemplan un voto dirimente o un mecanismo para que uno compre la parte del otro. Sin esas cláusulas, quedan la negociación, la mediación o la disolución.',
        },
        {
            type: 'p',
            text: 'La disolución pone fin a la sociedad y abre su liquidación: se pagan las deudas y se reparte lo que quede. En la limitada puede acordarse en cualquier momento si todos los socios están de acuerdo (art. 2107 del Código Civil). Si uno se opone, debe pedirse al árbitro o al tribunal, con una causa legal o estatutaria, como la falta del aporte prometido por otro socio (art. 2101 del Código Civil).',
        },
        {
            type: 'p',
            text: 'Es el último paso, porque termina con el conflicto y también con el negocio. Las cláusulas que lo evitan, como la de desempate o la del precio de salida, se acuerdan mejor al [constituir la empresa](/blog/como-constituir-una-empresa-en-chile).',
        },
        { type: 'h2', text: 'Puntos clave sobre los conflictos entre socios' },
        {
            type: 'list',
            items: [
                'Leer el estatuto y el pacto de socios antes de reclamar.',
                'Reunir balances, cartolas, actas y correos desde que surge el desacuerdo.',
                'Pedir la rendición de cuentas por escrito y guardar la respuesta.',
                'Evitar retirar fondos o cambiar accesos mientras dura la discusión.',
                'Pactar por escrito el precio, la forma de pago y la liberación de las fianzas en toda salida.',
            ],
        },
        {
            type: 'p',
            text: 'En Labra & Balmaceda Abogados asesoramos a socios y accionistas de Puerto Varas, Puerto Montt y la Región de Los Lagos en la revisión del estatuto, la negociación de una salida y, si es necesario, el arbitraje. Quien enfrente un conflicto con su socio puede agendar una consulta con el estudio.',
        },
    ],
    faq: [
        {
            question: '¿Cómo se puede excluir a un socio de una SpA o de una limitada?',
            answer: 'Solo en los supuestos que fijan la ley o el estatuto. En la SpA, el estatuto puede establecer que, en ciertas circunstancias, un accionista deba vender sus acciones, y debe regular los efectos de esa venta; si no lo hace, la cláusula se tiene por no escrita (art. 435 del Código de Comercio). En la limitada, los demás socios pueden excluir al que aplicó fondos sociales a sus negocios particulares (art. 404 N° 2 del Código de Comercio). Fuera de esos supuestos, la salida se negocia.',
        },
        {
            question: '¿Se puede salir de una sociedad limitada sin el acuerdo de los demás socios?',
            answer: 'Depende de la vía. Ceder la participación exige, salvo que la escritura diga otra cosa, la autorización de todos los socios (art. 404 N° 3 del Código de Comercio). La renuncia no necesita ese acuerdo, pero solo produce efecto una vez notificada a todos (art. 2109 del Código Civil). Si la sociedad se pactó por un plazo fijo, la renuncia no vale salvo que el contrato la permita o exista un grave motivo, como el incumplimiento de otro socio (art. 2108 del Código Civil).',
        },
        {
            question: '¿Qué ocurre si un socio compite con la propia empresa?',
            answer: 'Depende del tipo de sociedad y de lo pactado. En la limitada, el socio no puede explotar por su cuenta el giro de la sociedad. Si lo hace, debe entregar a la sociedad las ganancias y soporta solo las pérdidas (art. 404 N° 4 del Código de Comercio). En la SpA, la protección más directa es una cláusula de no competencia en el estatuto o en el pacto de accionistas.',
        },
        {
            question: '¿Qué se puede hacer si un socio deja de trabajar en la empresa?',
            answer: 'Depende de si su trabajo era parte de su aporte. En la limitada, si la escritura lo obligó a aportar su trabajo y deja de hacerlo por su hecho o culpa, los demás pueden dar la sociedad por disuelta (art. 2101 del Código Civil). Si el trabajo no era un aporte comprometido, dejar de trabajar no basta para excluirlo. La solución pasa entonces por negociar su salida o por fijar en el pacto de socios cómo se remunera el trabajo de cada uno.',
        },
        {
            question: '¿Cuánto demora resolver un conflicto entre socios?',
            answer: 'Depende de si los socios negocian o litigan. Una salida negociada solo requiere la voluntad de las partes. En un arbitraje, si no se fijó plazo, el árbitro tiene dos años desde que acepta el cargo para cumplir su encargo (art. 235 del [Código Orgánico de Tribunales](https://www.bcn.cl/leychile/navegar?idNorma=25563)). En la SpA, salvo que el estatuto diga otra cosa, resuelve en única instancia, sin apelación (art. 441 del Código de Comercio).',
        },
    ],
};

export default post;
