"use strict";

setBank({
  tema: 1,
  title: "La dirección comercial actual",
  heading: "¿Qué es vender hoy?",
  intro: "Venta y vendedor, roles de Davis, comprador, MCV, tipos de venta, dirección de ventas, control y ética.",
  remember: {
    "La venta": "Ventas es la ÚNICA función que genera ingresos directamente: la «fábrica de clientes». Vender = Comunicar + Conectar + Convencer + Cerrar (Gullón). Díez de Castro: la venta es «la V», 5.ª variable del marketing mix.",
    "Entorno y evolución": "Se pasa de la venta transaccional (producto, cierre, corto plazo) a la relacional (cliente, confianza, largo plazo). 15 cambios del entorno agrupados en 4 fuerzas. Venta moderna (Friedman): asesorar y crear valor.",
    "El vendedor": "Nuevo vendedor = gestor del punto de venta y asesor. 8 roles de Davis: estudiante, médico, arquitecto, entrenador, psicólogo, negociador, maestro y granjero.",
    "El comprador": "Cliente posible = necesidad + capacidad de compra + capacidad de pago + poder de decisión. CNC + CP = CdeV. CP = C + F + V + B. Tipos: emocional 57,3 %, de valor 29,9 %, apático 12,8 %.",
    "Modelo MCV": "MCV = ([(NCV + VS) × F&E × RE] + P&O + SIC + TIC + CHV) × CEEE, con VS = S × F&E. Los multiplicadores (F&E, RE, CEEE) pueden anular todo lo demás si valen cero.",
    "Tipos de venta": "Push (empujar el producto por el canal) vs pull (el cliente lo pide). Preventa: el vendedor toma el pedido y se entrega después. Autoventa: vende y entrega en el acto.",
    "Dirección de ventas": "La dirección de ventas planifica, organiza, dirige y controla la fuerza de ventas. Control: Desviación = Previsto − Real (D = P − R; R = P − D). Vender más no siempre es ganar más: mira el margen.",
    "Momentos de la verdad": "Visita ≠ entrevista: solo cuentan los minutos eficaces ante el cliente. Momentos de la verdad = minutos eficaces × clientes visitados (6 × 10 = 60 min = 12,5 % de una jornada de 480).",
    "Ética y legislación": "Ética (Weitz, Castleberry y Tanner): objetivos en conflicto (empresa, cliente, propio) y 7 factores que forman el código ético personal. Cuidado con las racionalizaciones («todo el mundo lo hace»).",
  },
});

/* --------------------------------------------------------------------------
   1. Preguntas conceptuales
   [categoría, enunciado, correcta, [distractores], explicación, recuerda?]
   -------------------------------------------------------------------------- */

addConcepts([
  // ---------------- La venta ----------------
  ["La venta", "¿Qué hace única a la función de ventas dentro de la empresa?",
    "Es la única función que genera ingresos de forma directa.",
    ["Es la única función que no genera costes.", "Es la única función que no necesita planificación.", "Es la única función que depende del departamento financiero.", "Es la función con menos contacto con el cliente."],
    "Producción, finanzas o RR. HH. consumen recursos; ventas es la que convierte el trabajo de la empresa en ingresos. Por eso se le llama la «fábrica de clientes»."],
  ["La venta", "Según Gullón, vender equivale a…",
    "Comunicar + Conectar + Convencer + Cerrar.",
    ["Captar + Convencer + Cobrar + Cerrar.", "Conocer + Comunicar + Cobrar + Conservar.", "Contactar + Calcular + Convencer + Cobrar."],
    "Son las 4 C de Gullón: primero se comunica, después se conecta con el cliente, se le convence y, por último, se cierra la operación.",
    "Vender = Comunicar + Conectar + Convencer + Cerrar. Un truco: «las 4 C acaban en Cerrar»."],
  ["La venta", "¿Por qué Díez de Castro habla de la venta como «la V»?",
    "Porque la considera la quinta variable del marketing mix, junto a producto, precio, distribución y comunicación.",
    ["Porque es la variable de Valor del cliente en el modelo RFM.", "Porque V significa Vendedor en el modelo MCV.", "Porque es la primera variable que se planifica en el plan estratégico."],
    "Díez de Castro eleva la venta personal a una variable propia del mix (las 4 P + la V), por su peso en el resultado comercial."],
  ["La venta", "¿Qué destaca la definición de venta de la AMA frente a la definición de la RAE?",
    "La AMA la presenta como un proceso personal o impersonal de ayudar y persuadir al cliente; la RAE se limita al traspaso de la propiedad a cambio de un precio.",
    ["La AMA solo considera la venta online.", "La RAE incluye la posventa y la AMA no.", "Ambas definiciones son idénticas."],
    "La RAE se queda en el acto jurídico (traspasar algo por un precio). La AMA añade el enfoque de marketing: proceso, persuasión y ayuda al cliente."],
  ["La venta", "¿Qué significa que ventas sea la «fábrica de clientes»?",
    "Que su misión es captar, convertir y mantener clientes que generen ingresos de forma continuada.",
    ["Que fabrica los productos que después se venden.", "Que solo se ocupa de captar clientes nuevos.", "Que sustituye al departamento de marketing."],
    "La metáfora subraya que ventas produce el activo más valioso de la empresa: los clientes (y no solo pedidos sueltos)."],
  ["La venta", "Según el modelo de comunicación de Lasswell aplicado a la venta, ¿qué preguntas describen el proceso?",
    "Quién dice qué, por qué canal, a quién y con qué efecto.",
    ["Cuánto, cuándo, dónde y a qué precio.", "Qué producto, qué precio, qué plaza y qué promoción.", "Quién compra, quién paga, quién decide y quién usa."],
    "Lasswell describe cualquier comunicación: emisor (vendedor), mensaje, canal, receptor (cliente) y efecto (la compra). Vender es, ante todo, comunicar."],

  // ---------------- Entorno y evolución ----------------
  ["Entorno y evolución", "¿Cuál es la diferencia esencial entre venta transaccional y venta relacional?",
    "La transaccional busca cerrar la operación puntual; la relacional busca una relación duradera y rentable con el cliente.",
    ["La transaccional es online y la relacional presencial.", "La relacional solo se da en B2C.", "La transaccional exige más confianza que la relacional."],
    "En la transaccional el centro es el producto y el cierre; en la relacional, el cliente, la confianza y el largo plazo (más repetición y recomendación)."],
  ["Entorno y evolución", "¿Qué caracteriza a la «venta moderna» descrita por Friedman?",
    "El vendedor actúa como asesor que crea valor y resuelve problemas del cliente, no como mero colocador de producto.",
    ["El vendedor se limita a tomar pedidos.", "La venta se basa en la presión y el cierre rápido.", "Desaparece el contacto personal con el cliente."],
    "Friedman describe el paso de la venta de presión a la venta de asesoramiento y valor."],
  ["Entorno y evolución", "¿Cómo se organizan los 15 cambios del entorno de ventas que recoge el tema?",
    "Agrupados en 4 grandes fuerzas de cambio.",
    ["En 7 fases del plan comercial.", "En 3 áreas de la dirección de ventas.", "En 5 requisitos del segmento."],
    "Los 15 cambios (cliente más informado, tecnología, competencia global, etc.) se resumen en 4 fuerzas que obligan a transformar la venta."],
  ["Entorno y evolución", "Cuando el mercado pasa de escasez a abundancia de oferta, ¿qué ocurre con la venta?",
    "El poder pasa al cliente y la venta tiene que orientarse a sus necesidades y a la relación.",
    ["El vendedor gana poder y puede subir precios.", "Deja de ser necesaria la fuerza de ventas.", "La venta se vuelve más transaccional."],
    "La tabla de evolución muestra 4 situaciones de mercado: cuanta más oferta y competencia, más importa entender al cliente y fidelizarlo."],
  ["Entorno y evolución", "¿Qué es más típico del enfoque relacional que del transaccional?",
    "Medir el éxito por la satisfacción y la repetición del cliente a largo plazo.",
    ["Negociar cada operación como si fuera la última.", "Reducir el precio como principal argumento.", "Visitar al cliente solo cuando hay un pedido."],
    "La venta relacional mira el valor del cliente a lo largo del tiempo, no el importe de cada operación."],

  // ---------------- El vendedor ----------------
  ["El vendedor", "¿Cuál de estos NO es uno de los 8 roles del vendedor según Davis?",
    "Contable.",
    ["Granjero.", "Médico.", "Arquitecto.", "Psicólogo."],
    "Los 8 roles de Davis son estudiante, médico, arquitecto, entrenador, psicólogo, negociador, maestro y granjero. «Contable» no está.",
    "Roles de Davis: Estudiante, Médico, Arquitecto, Entrenador, Psicólogo, Negociador, Maestro, Granjero."],
  ["El vendedor", "En los roles de Davis, el vendedor actúa como «médico» cuando…",
    "Diagnostica las necesidades y problemas del cliente antes de proponer una solución.",
    ["Cuida la relación a largo plazo para recoger frutos futuros.", "Diseña una solución a medida.", "Enseña al cliente a usar el producto."],
    "El médico pregunta y diagnostica antes de recetar: igual el vendedor, que detecta la necesidad antes de presentar el producto."],
  ["El vendedor", "En los roles de Davis, el vendedor como «granjero»…",
    "Cultiva la relación con el cliente a largo plazo para cosechar ventas repetidas.",
    ["Busca clientes nuevos sin parar.", "Negocia precio y condiciones.", "Diseña propuestas técnicas."],
    "El granjero siembra y cuida: es la imagen de la fidelización y la venta relacional."],
  ["El vendedor", "En los roles de Davis, el vendedor como «arquitecto»…",
    "Diseña una solución a medida combinando productos y servicios para el cliente.",
    ["Estudia el mercado y la competencia.", "Motiva y entrena al cliente.", "Cierra acuerdos con concesiones."],
    "El arquitecto construye la propuesta adecuada para cada cliente a partir del diagnóstico."],
  ["El vendedor", "En los roles de Davis, el vendedor como «estudiante»…",
    "Aprende continuamente sobre productos, clientes, mercado y competencia.",
    ["Enseña al cliente a usar el producto.", "Diagnostica las necesidades del cliente.", "Cultiva la relación a largo plazo."],
    "El estudiante es el vendedor que se forma sin parar: sin conocimiento no hay asesoramiento."],
  ["El vendedor", "¿Qué diferencia al nuevo vendedor del vendedor tradicional?",
    "Es un asesor y gestor de su territorio y clientes, orientado a la relación y al valor.",
    ["Es un tomador de pedidos que sigue un argumentario fijo.", "Solo vende por precio.", "Trabaja sin objetivos ni control."],
    "El tema describe al vendedor actual como «gestor del punto de venta»: planifica, analiza datos, asesora y fideliza."],
  ["El vendedor", "¿Qué significa que el vendedor sea «gestor del punto de venta»?",
    "Que gestiona su zona o cartera como un pequeño negocio: planifica, analiza resultados y toma decisiones.",
    ["Que se encarga de decorar la tienda.", "Que fija los precios de la empresa.", "Que dirige al equipo de producción."],
    "El vendedor moderno administra recursos (tiempo, visitas, clientes) para obtener resultados, como un gerente."],
  ["El vendedor", "¿Cuál es una característica propia del trabajo de ventas?",
    "Mucha autonomía y trabajo fuera de la empresa, con resultados fáciles de medir.",
    ["Supervisión directa y continua.", "Ausencia de objetivos medibles.", "Escasa relación con el exterior de la empresa."],
    "El tema señala 5 rasgos del puesto: autonomía, trabajo fuera de la oficina, resultados medibles, contacto con el exterior y cierta soledad o tensión."],

  // ---------------- El comprador ----------------
  ["El comprador", "¿Cuáles son los 4 requisitos de un cliente posible?",
    "Necesidad, capacidad de compra, capacidad de pago y poder de decisión.",
    ["Necesidad, deseo, precio y marca.", "Necesidad, frecuencia, valor monetario y recencia.", "Interés, atención, deseo y acción."],
    "Si falta alguno (por ejemplo, no tiene poder de decisión o no puede pagar), no es un cliente posible real.",
    "Cliente posible = Necesidad + Capacidad de compra + Capacidad de pago + Poder de decisión."],
  ["El comprador", "¿Qué tipo de comprador es el más numeroso según el tema?",
    "El emocional (57,3 %).",
    ["El de valor (29,9 %).", "El apático (12,8 %).", "El racional (70 %)."],
    "Distribución: emocional 57,3 %, de valor 29,9 % y apático 12,8 %. Más de la mitad compra por emoción.",
    "Compradores: emocional 57,3 % · de valor 29,9 % · apático 12,8 %."],
  ["El comprador", "¿Qué porcentaje de compradores son apáticos?",
    "12,8 %.",
    ["29,9 %.", "57,3 %.", "20 %."],
    "El apático es el grupo más pequeño (12,8 %): compra con poca implicación."],
  ["El comprador", "Completa la fórmula: CNC + CP = …",
    "CdeV (cierre de venta).",
    ["CAC (coste de adquisición).", "MCV (modelo de conducta del vendedor).", "LTV (valor del cliente)."],
    "Conocer las Necesidades del Cliente (CNC) y presentar el Conjunto de Prestaciones (CP) que las cubre lleva al Cierre de Venta.",
    "CNC + CP = CdeV. La versión ERRÓNEA es «Necesidades de mi Empresa + CP»: se vende desde el cliente, no desde lo que le interesa a la empresa."],
  ["El comprador", "¿Cuál es la versión ERRÓNEA de la fórmula de la venta?",
    "Necesidades de mi Empresa + CP = CdeV.",
    ["CNC + CP = CdeV.", "C + F + V + B = CP.", "R = P − D."],
    "Vender pensando en lo que necesita la empresa (colocar stock, cumplir cuota) en lugar del cliente es el error típico."],
  ["El comprador", "¿Qué componentes forman el Conjunto de Prestaciones (CP)?",
    "C + F + V + B: características, funciones, ventajas y beneficios.",
    ["Coste + Frecuencia + Valor + Beneficio.", "Cliente + Fidelidad + Venta + Bonus.", "Calidad + Forma + Volumen + Precio."],
    "El vendedor traduce las características del producto en funciones, ventajas y, sobre todo, beneficios para el cliente."],
  ["El comprador", "¿Qué propone la Buying Facilitation de Sharon Drew Morgen?",
    "Ayudar al comprador a gestionar su propio proceso interno de decisión antes de hablar de producto.",
    ["Presionar al comprador con técnicas de cierre.", "Ofrecer siempre el producto más barato.", "Dejar que el cliente decida sin intervenir."],
    "Facilitar la compra: el comprador decide cuando ha resuelto sus dudas internas; el vendedor le ayuda a recorrer ese camino."],
  ["El comprador", "¿Qué aporta el enfoque de Miller y Heiman a la venta?",
    "La venta estratégica a grandes cuentas, identificando a todas las personas que influyen en la compra.",
    ["La fórmula del momento de la verdad.", "La clasificación RFM.", "El modelo de 4 F."],
    "Miller y Heiman estudian la venta compleja: hay varios influyentes (decisor, usuario, técnico…) y hay que conocerlos a todos."],
  ["El comprador", "¿Qué son los motivos de compra (Wage)?",
    "Las razones racionales y emocionales que llevan al cliente a comprar.",
    ["Las comisiones que recibe el vendedor.", "Las objeciones del cliente.", "Los descuentos por volumen."],
    "Conocer el motivo de compra permite argumentar con los beneficios que de verdad le importan al cliente."],

  // ---------------- Modelo MCV ----------------
  ["Modelo MCV", "¿Qué elementos del modelo MCV actúan como multiplicadores?",
    "F&E, RE y CEEE.",
    ["NCV, VS y P&O.", "SIC, TIC y CHV.", "Solo NCV."],
    "Al multiplicar, si cualquiera de ellos vale cero, el resultado se anula: sin formación y entrenamiento, recursos o compromiso no hay buen vendedor."],
  ["Modelo MCV", "En el modelo MCV, ¿cómo se calcula VS?",
    "VS = S × F&E.",
    ["VS = NCV + S.", "VS = P&O × CEEE.", "VS = SIC + TIC."],
    "VS (habilidades de venta) son las habilidades básicas (S) potenciadas por la formación y el entrenamiento (F&E)."],
  ["Modelo MCV", "¿Cuál es la fórmula del modelo MCV?",
    "MCV = ([(NCV + VS) × F&E × RE] + P&O + SIC + TIC + CHV) × CEEE.",
    ["MCV = NCV + VS + F&E + RE + CEEE.", "MCV = (NCV × VS) + (F&E × RE) − CEEE.", "MCV = CNC + CP."],
    "La estructura es: conocimientos y habilidades multiplicados por formación y recursos, más otros factores, todo ello multiplicado por CEEE.",
    "MCV = ([(NCV + VS) × F&E × RE] + P&O + SIC + TIC + CHV) × CEEE · VS = S × F&E."],
  ["Modelo MCV", "Si en el modelo MCV el factor CEEE valiera cero, ¿qué pasaría?",
    "Todo el resultado sería cero, por muy buenos que fueran los demás factores.",
    ["Solo bajaría un poco el resultado.", "No afectaría porque es un sumando.", "Aumentaría el resultado."],
    "CEEE multiplica toda la expresión: es el multiplicador final del modelo."],

  // ---------------- Tipos de venta ----------------
  ["Tipos de venta", "¿Qué es una estrategia push?",
    "Empujar el producto a través del canal (fabricante → distribuidor → cliente) con incentivos al intermediario.",
    ["Atraer al consumidor final para que pida el producto.", "Vender solo por internet.", "Vender sin intermediarios."],
    "Push empuja desde la empresa hacia el canal; pull tira desde la demanda del consumidor (por ejemplo, con publicidad).",
    "Push = empujar por el canal. Pull = el cliente «tira» y pide el producto."],
  ["Tipos de venta", "¿Qué es una estrategia pull?",
    "Generar demanda en el consumidor final para que sea él quien pida el producto al canal.",
    ["Dar incentivos al distribuidor para que lo coloque.", "Vender puerta a puerta.", "Bajar el precio al mayorista."],
    "Con pull, la publicidad y la marca crean la demanda que «tira» del producto a través del canal."],
  ["Tipos de venta", "¿Qué diferencia la preventa de la autoventa?",
    "En preventa el vendedor toma el pedido y la entrega es posterior; en autoventa vende y entrega en el mismo acto.",
    ["En preventa se cobra por adelantado y en autoventa a 90 días.", "La preventa es online y la autoventa presencial.", "No hay diferencia."],
    "La autoventa (camión con producto) es típica de la distribución de alimentación y bebidas; la preventa separa pedido y reparto."],
  ["Tipos de venta", "¿Cuántos criterios de clasificación de la venta recoge el tema?",
    "8 criterios.",
    ["3 criterios.", "5 criterios.", "12 criterios."],
    "Se clasifica la venta según 8 criterios (quién vende, a quién, dónde, cómo, etc.), lo que da tipos como venta B2B/B2C, personal/impersonal o presencial/a distancia."],

  // ---------------- Dirección de ventas ----------------
  ["Dirección de ventas", "¿Qué hace la dirección de ventas?",
    "Planifica, organiza, dirige y controla la actividad de la fuerza de ventas para alcanzar los objetivos.",
    ["Fabrica los productos que se venden.", "Gestiona solo la publicidad.", "Fija la política financiera de la empresa."],
    "La dirección de ventas abarca 3 áreas: la estrategia comercial, la organización y gestión del equipo y el control de resultados."],
  ["Dirección de ventas", "En el control de ventas, ¿cómo se calcula la desviación?",
    "D = P − R (previsto menos real).",
    ["D = R × P.", "D = R ÷ P.", "D = P + R."],
    "Si D es negativa, se ha vendido más de lo previsto (R > P). Despejando: R = P − D.",
    "D = P − R y R = P − D. Una desviación negativa significa que se vendió MÁS de lo previsto."],
  ["Dirección de ventas", "En el ejemplo del tema (P = 1,2 M€ y R = 1,26 M€), las ventas superan lo previsto pero el beneficio baja de 264.000 € a 189.000 €. ¿Por qué?",
    "Porque el margen bajó del 22 % al 15 %: se vendió más, pero con menos margen.",
    ["Porque las ventas reales fueron menores que las previstas.", "Porque la desviación fue positiva.", "Porque subió el precio."],
    "1,2 M × 22 % = 264.000 €; 1,26 M × 15 % = 189.000 €. Cumplir o superar el volumen no garantiza beneficio: hay que controlar el margen."],
  ["Dirección de ventas", "¿Qué enseñan las «reglas de los marines» aplicadas a ventas?",
    "Disciplina, preparación y trabajo en equipo para lograr la misión.",
    ["Que hay que ganar a cualquier precio.", "Que el vendedor debe trabajar solo.", "Que no hacen falta objetivos."],
    "Se usan como metáfora de un equipo comercial preparado, disciplinado y comprometido con el objetivo común."],
  ["Dirección de ventas", "¿Por qué la dirección de ventas debe coordinarse con otras áreas de la empresa?",
    "Porque producción, logística, finanzas y marketing condicionan lo que se puede prometer y entregar al cliente.",
    ["Porque las demás áreas fijan las comisiones.", "Porque ventas no tiene objetivos propios.", "No necesita coordinarse."],
    "Ventas promete; las demás áreas cumplen. Sin coordinación aparecen roturas de stock, retrasos o impagos."],

  // ---------------- Momentos de la verdad ----------------
  ["Momentos de la verdad", "¿Cuál es la diferencia entre visita y entrevista?",
    "La visita es todo el desplazamiento y estancia; la entrevista es solo el tiempo eficaz de comunicación con quien decide.",
    ["Son sinónimos.", "La entrevista es por teléfono y la visita presencial.", "La visita es solo para clientes nuevos."],
    "Una visita de una hora puede tener solo 6 minutos de entrevista real: esos minutos son los que cuentan."],
  ["Momentos de la verdad", "¿Cómo se calculan los momentos de la verdad de un vendedor?",
    "Minutos eficaces por entrevista × número de clientes visitados.",
    ["Horas de trabajo × días laborables.", "Ventas ÷ número de visitas.", "Kilómetros recorridos ÷ clientes."],
    "Ejemplo del tema: 6 minutos eficaces × 10 clientes = 60 minutos, el 12,5 % de una jornada de 480 minutos."],

  // ---------------- Ética y legislación ----------------
  ["Ética y legislación", "Según Weitz, Castleberry y Tanner, ¿por qué surgen los dilemas éticos del vendedor?",
    "Porque tiene objetivos en conflicto: los de la empresa, los del cliente y los propios.",
    ["Porque no conoce la legislación.", "Porque cobra a comisión fija.", "Porque trabaja en equipo."],
    "El vendedor está en medio: lo que conviene a uno puede perjudicar a otro. De ahí los 7 factores que forman su código ético personal."],
  ["Ética y legislación", "¿Qué es una «racionalización» en la ética comercial?",
    "Una excusa para justificar una conducta poco ética, como «todo el mundo lo hace» o «nadie sale perjudicado».",
    ["Un análisis racional de costes.", "Una técnica de cierre.", "Un descuento justificado."],
    "Reconocer las racionalizaciones ayuda a no caer en ellas: que algo sea habitual no lo hace correcto."],
  ["Ética y legislación", "¿Qué forma el código ético personal del vendedor según el tema?",
    "La influencia de 7 factores, como la familia, la religión, la escuela, la empresa o los compañeros.",
    ["Solo el contrato de trabajo.", "La legislación mercantil exclusivamente.", "Las comisiones que cobra."],
    "El código ético personal se construye con influencias diversas y guía las decisiones cuando hay conflicto de objetivos."],
]);

/* --------------------------------------------------------------------------
   2. Cálculos: momentos de la verdad
   [minutos eficaces por cliente, clientes, minutos de jornada]
   -------------------------------------------------------------------------- */

const mvCases = [[6, 10, 480], [8, 9, 480], [5, 12, 480], [10, 6, 480], [7, 8, 420], [12, 5, 480]];
for (const [minutes, clients, day] of mvCases) {
  const total = minutes * clients;
  addQuestion("Momentos de la verdad",
    `Un vendedor tiene ${minutes} minutos de entrevista eficaz con cada uno de sus ${clients} clientes diarios. ¿Cuántos minutos de «momentos de la verdad» tiene al día?`,
    `${total} minutos`,
    [`${minutes + clients} minutos`, `${day - total} minutos`, `${total * 2} minutos`, `${day} minutos`],
    `Momentos de la verdad = minutos eficaces × clientes = ${minutes} × ${clients} = ${total} minutos.`);
  addQuestion("Momentos de la verdad",
    `Un vendedor con una jornada de ${day} minutos tiene ${minutes} minutos eficaces con cada uno de sus ${clients} clientes. ¿Qué parte de su jornada son momentos de la verdad?`,
    pct(total / day * 100),
    [pct((day - total) / day * 100), pct(minutes / day * 100), pct(clients / day * 100 * 10), pct(total / day * 50)],
    `${minutes} × ${clients} = ${total} min; ${total} ÷ ${day} = ${pct(total / day * 100)}. El resto de la jornada se va en desplazamientos, esperas y tareas internas.`);
}

/* --------------------------------------------------------------------------
   3. Cálculos: control de ventas (D = P − R)
   [previsto, real, margen previsto %, margen real %]
   -------------------------------------------------------------------------- */

const controlCases = [[1200000, 1260000, 22, 15], [800000, 740000, 20, 24], [500000, 560000, 30, 22], [2000000, 1900000, 18, 21], [950000, 1045000, 25, 18]];
for (const [planned, real, marginPlan, marginReal] of controlCases) {
  const deviation = planned - real;
  addQuestion("Dirección de ventas",
    `Las ventas previstas eran ${money(planned)} y las reales ${money(real)}. Con D = P − R, ¿cuál es la desviación?`,
    money(deviation),
    [money(-deviation), money(real + planned), pct(real / planned * 100), money(Math.abs(deviation) * 2)],
    `D = P − R = ${money(planned)} − ${money(real)} = ${money(deviation)}. ${deviation < 0 ? "Negativa: se ha vendido MÁS de lo previsto." : "Positiva: se ha vendido MENOS de lo previsto."}`);
  const profitPlan = planned * marginPlan / 100;
  const profitReal = real * marginReal / 100;
  addQuestion("Dirección de ventas",
    `Previsto: ${money(planned)} con un margen del ${marginPlan} %. Real: ${money(real)} con un margen del ${marginReal} %. ¿Qué margen bruto real se obtiene y cómo se compara con el previsto?`,
    `${money(profitReal)}, ${profitReal >= profitPlan ? "más" : "menos"} que los ${money(profitPlan)} previstos`,
    [`${money(real * marginPlan / 100)}, ${real * marginPlan >= profitPlan * 100 ? "más" : "menos"} que los ${money(profitPlan)} previstos`,
      `${money(profitReal)}, ${profitReal >= profitPlan ? "menos" : "más"} que los ${money(profitPlan)} previstos`,
      `${money(planned * marginReal / 100)}, igual que lo previsto`,
      `${money(profitPlan)}, igual que lo previsto`],
    `Real: ${money(real)} × ${marginReal} % = ${money(profitReal)}. Previsto: ${money(planned)} × ${marginPlan} % = ${money(profitPlan)}. Fíjate en el margen, no solo en el volumen.`);
}
