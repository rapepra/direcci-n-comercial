"use strict";

setBank({
  tema: 3,
  title: "Organización de las ventas",
  heading: "¿Cómo se organiza un departamento de ventas?",
  intro: "Entrevista de ventas, manual de ventas, escucha activa y SPIN, las 7 etapas, funciones del departamento, dirección, estructuras y KPI.",
  remember: {
    "Entrevista y manual": "La entrevista es el «momento de la verdad». El manual de ventas normaliza la forma de vender (Mintzberg) y cumple 5 funciones; NO es lo mismo que el argumentario (que es solo una parte).",
    "Escucha y SPIN": "Escucha activa (Drollinger): captar (sensing) → procesar (processing) → responder (responding). SPIN (Rackham): preguntas de Situación, Problema, Implicación y Necesidad de solución (Need-payoff).",
    "Etapas de la venta": "7 etapas: preparación → verificación → acercamiento → presentación → argumentación → cierre (la más importante) → análisis; después, posventa. B2C crítico: argumentación, cierre y análisis. B2B: preparación, verificación y acercamiento.",
    "Funciones del departamento": "4 funciones: captación, fidelización, análisis de mercado (fuentes internas fiables; externas, a contrastar) y gestión administrativa. El CRM es una estrategia (Payne y Frow, 5 procesos), no solo un programa.",
    "Dirección del equipo": "Ciclo del director: OBJETIVOS → PRESUPUESTO → SUPERVISIÓN → CORRECCIÓN. Anderson y Oliver (1987): control por resultados (cifras, mucho variable, corto plazo) vs por comportamiento (actividades, más fijo, cliente y largo plazo).",
    "Estructuras": "Por zonas (conocimiento en el territorio), por clientes (en el cliente), por productos (en el producto; con POCOS productos o líneas) o mixta (empresas grandes y multiproducto). Zoltners: tamaño, especialización, territorios y despliegue.",
    "KPI": "Ventas/vendedor, cobertura = atendidos ÷ potenciales, share of wallet = compras a nosotros ÷ compras totales del cliente, conversión = nuevos ÷ potenciales, retención, churn, cumplimiento = real ÷ objetivo, desviación presupuestaria = (gasto − presupuesto) ÷ presupuesto, coste comercial ÷ ventas.",
  },
});

addConcepts([
  // ---------------- Entrevista y manual ----------------
  ["Entrevista y manual", "¿Por qué se dice que la entrevista de ventas es el «momento de la verdad»?",
    "Porque es el contacto directo con el cliente en el que se gana o se pierde la venta.",
    ["Porque se revisan las cuentas del vendedor.", "Porque se firma siempre el contrato.", "Porque se decide el presupuesto anual."],
    "Todo lo demás (planificación, formación, CRM) prepara ese momento; en la entrevista se juega el resultado."],
  ["Entrevista y manual", "¿Qué diferencia los conocimientos generales del vendedor de los específicos?",
    "Los generales (producto, competencia, mercado, entorno) se adquieren con formación y el manual; los específicos (historial de esa cuenta, acuerdos previos, pagos, objetivo de la visita) se construyen visita a visita y están en el CRM.",
    ["Los generales son los del jefe y los específicos los del vendedor.", "Los específicos se aprenden solo en la formación inicial y los generales en el CRM.", "Son lo mismo."],
    "Generales = formación inicial y continua, manual y documentación. Específicos = CRM, informes de visita, crédito y cobros y preparación individual."],
  ["Entrevista y manual", "¿Dónde residen sobre todo los conocimientos específicos que necesita el vendedor antes de una visita?",
    "En el sistema de información comercial (CRM) y los informes de visita.",
    ["En el manual de ventas.", "En la formación de acogida.", "En la publicidad de la empresa."],
    "Lo que se acordó en la última entrevista o la situación de pagos de esa cuenta no está en ningún manual: se registra visita a visita."],
  ["Entrevista y manual", "Según Mintzberg, el manual de ventas es un mecanismo de…",
    "Normalización: estandariza cómo se hace el trabajo comercial.",
    ["Supervisión directa.", "Adaptación mutua informal.", "Remuneración variable."],
    "Al fijar procedimientos, el manual coordina al equipo sin necesidad de supervisar cada paso."],
  ["Entrevista y manual", "¿Qué diferencia hay entre manual de ventas y argumentario?",
    "El argumentario es solo una parte del manual: el manual recoge además empresa, productos, políticas, procedimientos y obligaciones.",
    ["Son exactamente lo mismo.", "El argumentario es más amplio que el manual.", "El manual solo contiene precios."],
    "NO CONFUNDIR: el manual de ventas es el documento completo; el argumentario, los argumentos para convencer.",
    "Manual ≠ argumentario. El manual tiene 9 contenidos y 5 funciones; el argumentario es una pieza dentro de él."],
  ["Entrevista y manual", "¿Cuántas funciones cumple, al menos, el manual de ventas según el tema?",
    "Cinco.",
    ["Dos.", "Nueve.", "Doce."],
    "Entre otras, sirve de guía de obligaciones, de herramienta de formación y de normalización. El manual tiene 9 contenidos y 5 funciones."],
  ["Entrevista y manual", "¿Qué hace el vendedor en el análisis posterior a la entrevista?",
    "Revisa qué funcionó y qué no, registra la información y planifica los siguientes pasos.",
    ["Nada: la venta ya terminó.", "Solo cobra la comisión.", "Cambia de cliente sin registrar nada."],
    "El análisis convierte cada entrevista en aprendizaje y alimenta el CRM."],

  // ---------------- Escucha y SPIN ----------------
  ["Escucha y SPIN", "¿Cuáles son las tres fases de la escucha activa según Drollinger?",
    "Captar (sensing), procesar (processing) y responder (responding).",
    ["Oír, callar y vender.", "Situación, problema e implicación.", "Preparar, presentar y cerrar."],
    "Primero se capta lo que dice el cliente (verbal y no verbal), luego se interpreta y finalmente se responde demostrando que se ha entendido."],
  ["Escucha y SPIN", "¿Qué significan las siglas SPIN de Rackham?",
    "Situación, Problema, Implicación y Necesidad de solución (Need-payoff).",
    ["Servicio, Precio, Innovación y Negociación.", "Seguimiento, Propuesta, Interés y Negociación.", "Segmento, Producto, Imagen y Notoriedad."],
    "Es una secuencia de preguntas que lleva al cliente a descubrir y valorar su necesidad.",
    "SPIN: Situación → Problema → Implicación → Necesidad de solución."],
  ["Escucha y SPIN", "«¿Qué consecuencias tiene para su producción que la máquina se pare dos veces al mes?» es una pregunta SPIN de…",
    "Implicación.",
    ["Situación.", "Problema.", "Necesidad de solución."],
    "Las preguntas de implicación hacen ver al cliente el alcance (coste, consecuencias) de su problema."],
  ["Escucha y SPIN", "«¿Cuántas máquinas tienen ahora en planta?» es una pregunta SPIN de…",
    "Situación.",
    ["Problema.", "Implicación.", "Necesidad de solución."],
    "Las preguntas de situación recogen datos de contexto. Conviene no abusar de ellas."],
  ["Escucha y SPIN", "«¿Qué ahorro le supondría reducir esas paradas a cero?» es una pregunta SPIN de…",
    "Necesidad de solución (need-payoff).",
    ["Situación.", "Problema.", "Implicación."],
    "Hacen que sea el propio cliente quien exprese el valor de la solución."],
  ["Escucha y SPIN", "¿Qué estudio clásico sobre los determinantes del rendimiento del vendedor cita el tema?",
    "Churchill et al. (1985).",
    ["Kirkpatrick (1959).", "Herzberg (1959).", "Porter (1980)."],
    "El metaanálisis clásico de Churchill, Ford, Hartley y Walker (1985) respalda el listado de competencias del vendedor: aptitudes, habilidades, motivación, percepción del rol y factores de la organización explican su rendimiento."],

  // ---------------- Etapas de la venta ----------------
  ["Etapas de la venta", "¿Cuál es el orden correcto de las etapas de la venta?",
    "Preparación → verificación → acercamiento → presentación → argumentación → cierre → análisis.",
    ["Presentación → preparación → cierre → argumentación → acercamiento → verificación → análisis.", "Acercamiento → preparación → verificación → cierre → presentación → argumentación → análisis.", "Preparación → presentación → cierre → argumentación → verificación → acercamiento → análisis."],
    "Después de las 7 etapas viene la posventa, clave para fidelizar.",
    "7 etapas: Preparación, Verificación, Acercamiento, Presentación, Argumentación, Cierre, Análisis (+ posventa)."],
  ["Etapas de la venta", "¿Qué etapa del proceso de venta se considera la más importante?",
    "El cierre.",
    ["La preparación.", "El acercamiento.", "El análisis."],
    "Es el momento en que el cliente se compromete a comprar: sin cierre no hay venta."],
  ["Etapas de la venta", "En la venta B2C, ¿qué etapas son las más críticas?",
    "Argumentación, cierre y análisis.",
    ["Preparación, verificación y acercamiento.", "Solo la presentación.", "Verificación y posventa."],
    "En B2C la decisión es rápida: importa convencer y cerrar bien.",
    "B2C crítico: argumentación, cierre y análisis · B2B crítico: preparación, verificación y acercamiento."],
  ["Etapas de la venta", "En la venta B2B, ¿qué etapas son las más críticas?",
    "Preparación, verificación y acercamiento.",
    ["Argumentación, cierre y análisis.", "Solo el cierre.", "Presentación y posventa."],
    "En B2B la venta es compleja y larga: preparar bien, verificar quién decide y acercarse correctamente es decisivo."],
  ["Etapas de la venta", "¿Qué se hace en la etapa de verificación?",
    "Comprobar que el cliente cumple los requisitos (necesidad, capacidad, poder de decisión) y confirmar los datos de la preparación.",
    ["Firmar el contrato.", "Presentar el producto.", "Cobrar la factura."],
    "Evita perder tiempo con quien no puede o no va a comprar."],
  ["Etapas de la venta", "¿Qué autores revisaron la evolución de las etapas de la venta en 2005?",
    "Moncrief y Marshall.",
    ["Anderson y Oliver.", "Payne y Frow.", "Zoltners, Sinha y Lorimer."],
    "Moncrief y Marshall (2005) explican cómo los 7 pasos clásicos evolucionan hacia un proceso centrado en la relación."],
  ["Etapas de la venta", "¿Para qué sirve la posventa?",
    "Para asegurar la satisfacción del cliente, resolver incidencias y conseguir la repetición y la recomendación.",
    ["Para buscar clientes nuevos sin relación con la venta.", "Para cobrar comisiones.", "No tiene utilidad comercial."],
    "La venta no termina con el cierre: la posventa es el puente hacia la fidelización."],

  // ---------------- Funciones del departamento ----------------
  ["Funciones del departamento", "¿Cuáles son las 4 funciones del departamento de ventas?",
    "Captación, fidelización, análisis de mercado y gestión administrativa.",
    ["Producción, logística, finanzas y RR. HH.", "Publicidad, precio, producto y plaza.", "Selección, formación, motivación y control."],
    "Un departamento que solo capta olvida que mantener y desarrollar la cartera (share of wallet) suele ser más rentable."],
  ["Funciones del departamento", "En el análisis de mercado, ¿qué fuentes son más fiables según el tema?",
    "Las internas; las externas hay que contrastarlas.",
    ["Las externas, siempre.", "Las redes sociales.", "Ninguna es fiable."],
    "Los datos propios (ventas, CRM) son fiables; la información externa puede estar sesgada o desactualizada."],
  ["Funciones del departamento", "Según Payne y Frow, el CRM es sobre todo…",
    "Una estrategia de negocio con 5 procesos, no solo un programa informático.",
    ["Una hoja de cálculo de clientes.", "Un tipo de comisión.", "Una técnica de cierre."],
    "Payne y Frow describen 5 procesos (estrategia, creación de valor, multicanal, gestión de la información y evaluación del rendimiento)."],
  ["Funciones del departamento", "¿Qué mide el share of wallet?",
    "La parte de las compras totales del cliente en nuestra categoría que nos hace a nosotros.",
    ["La cuota de mercado de la empresa.", "La parte del sueldo del vendedor que es variable.", "El porcentaje de clientes que abandonan."],
    "Mide la fidelización «en profundidad»: un cliente puede seguir activo pero comprar casi todo a la competencia."],

  // ---------------- Dirección del equipo ----------------
  ["Dirección del equipo", "¿Cuál es el ciclo de gestión del director de ventas?",
    "Objetivos → presupuesto → supervisión → corrección.",
    ["Presupuesto → contratación → despido.", "Supervisión → objetivos → presupuesto, sin corrección.", "Venta → cobro → comisión."],
    "Un objetivo sin presupuesto es un deseo; un presupuesto sin objetivo, un gasto sin criterio; y sin supervisión nada es auditable."],
  ["Dirección del equipo", "Según Anderson y Oliver (1987), el control basado en resultados…",
    "Mide sobre todo cifras de venta y se apoya en mucha retribución variable; intensifica el esfuerzo a corto plazo.",
    ["Supervisa actividades y competencias y usa retribución fija.", "Favorece la orientación al cliente a largo plazo.", "No mide las ventas."],
    "El control por comportamiento supervisa actividades, usa más fijo y favorece la orientación al cliente y al largo plazo."],
  ["Dirección del equipo", "Para un equipo que vende soluciones B2B con ciclos de venta de doce meses, ¿qué control encaja mejor según Anderson y Oliver?",
    "El control basado en el comportamiento.",
    ["El control basado solo en resultados mensuales.", "Ningún control.", "El control por comisión pura."],
    "Con ciclos largos, las cifras tardan en llegar: conviene supervisar actividades y calidad del trabajo, con más fijo."],
  ["Dirección del equipo", "¿Por qué es tan costosa la rotación de vendedores?",
    "Porque se pierde la inversión en formación y, sobre todo, la relación construida con los clientes.",
    ["Porque obliga a cambiar de producto.", "Porque sube el IVA.", "No tiene coste."],
    "Por eso la selección es la fase que condiciona todo lo demás."],
  ["Dirección del equipo", "¿Qué fase cierra la secuencia de selección del personal de ventas?",
    "Decisión e incorporación, con plan de acogida y formación inicial.",
    ["Definición del perfil.", "Reclutamiento de candidaturas.", "Preselección curricular."],
    "Secuencia: perfil → reclutamiento → preselección → pruebas y entrevistas → referencias → decisión e incorporación → acogida y formación."],

  // ---------------- Estructuras ----------------
  ["Estructuras", "¿Cuándo se aplica la organización por productos según la asignatura?",
    "Cuando la empresa tiene POCOS productos o pocas líneas de producto.",
    ["Cuando tiene muchísimos productos.", "Cuando solo vende en una ciudad.", "Cuando no tiene vendedores."],
    "ERROR FRECUENTE: decir que es para «muchos» productos. Con carteras muy amplias suele imponerse una fórmula mixta."],
  ["Estructuras", "¿Cuál es la principal ventaja de la organización por zonas geográficas?",
    "Menores costes de desplazamiento y responsabilidad clara de cada vendedor en su territorio.",
    ["Máxima especialización técnica en el producto.", "Atención a medida a grandes cuentas.", "No requiere planificación."],
    "Su inconveniente es que el vendedor debe conocer todos los productos y todos los tipos de cliente."],
  ["Estructuras", "¿Cuándo conviene organizar la fuerza de ventas por clientes?",
    "Cuando los clientes tienen necesidades muy distintas o hay grandes cuentas que requieren trato específico.",
    ["Cuando la empresa tiene pocos productos.", "Cuando el territorio es muy pequeño.", "Nunca: es la estructura menos eficiente."],
    "Homburg, Workman y Jensen (2000) documentan el desplazamiento hacia estructuras centradas en el cliente y en grandes cuentas."],
  ["Estructuras", "¿Organización por clientes es lo mismo que segmentación de mercado?",
    "No: la segmentación decide a qué grupos dirigirse (marketing); la organización por clientes decide cómo agrupar a los vendedores (estructura).",
    ["Sí, son sinónimos.", "Sí, pero solo en B2B.", "No, porque la segmentación es por productos."],
    "NO CONFUNDIR: puede haber segmentación sin estructura por clientes, y al revés."],
  ["Estructuras", "¿Cuál es el principal inconveniente de la organización mixta?",
    "Mayor complejidad de coordinación y riesgo de duplicar contactos con un mismo cliente.",
    ["Que solo sirve para empresas pequeñas.", "Que no permite especializarse.", "Que es la más barata."],
    "Es la fórmula habitual en empresas grandes y multiproducto."],
  ["Estructuras", "Según Zoltners, Sinha y Lorimer (2004), ¿qué debe decidir el criterio de organización?",
    "Dónde reside el conocimiento crítico para vender: en el territorio, el cliente o el producto.",
    ["Lo que haga el principal competidor.", "El tamaño de la oficina.", "La preferencia del director."],
    "Formalizan 4 decisiones: tamaño del equipo, especialización, diseño de territorios y despliegue del esfuerzo."],
  ["Estructuras", "Una empresa de maquinaria muy técnica con dos líneas de producto muy distintas debería organizarse preferentemente…",
    "Por productos.",
    ["Por zonas, sin especialización.", "Por clientes de gran consumo.", "Sin estructura."],
    "Pocas líneas y conocimiento técnico crítico en el producto: especialización por producto."],
  ["Estructuras", "¿Qué factores condicionan la estructura de la fuerza de ventas?",
    "Factores internos (productos, recursos, estrategia) y externos (mercado, clientes, competencia).",
    ["Solo el número de vendedores.", "Solo el precio.", "Solo la ubicación de la sede."],
    "La estructura se diseña analizando la empresa y su entorno."],

  // ---------------- KPI (concepto) ----------------
  ["KPI", "¿Cuál de estos NO está entre los 12 KPI imprescindibles de la organización de ventas?",
    "Número de seguidores en redes sociales.",
    ["Ventas por vendedor.", "Tasa de retención.", "Coste comercial sobre ventas.", "Cumplimiento de objetivos."],
    "Los 12: ventas por vendedor, margen por vendedor, clientes por vendedor, cobertura, ventas por zona, rentabilidad por territorio, conversión, CAC, retención, tiempo efectivo de venta, coste comercial sobre ventas y cumplimiento."],
  ["KPI", "¿Por qué se mide el ratio de tiempo de venta frente al tiempo administrativo?",
    "Porque el tiempo administrativo tiene un coste de oportunidad directo: es tiempo que no se dedica a vender.",
    ["Porque el tiempo administrativo genera ingresos.", "Para calcular el IVA.", "No tiene importancia."],
    "Reducir papeleo (por ejemplo, con CRM) libera tiempo de venta efectiva."],
  ["KPI", "¿Qué KPI son típicos del CRM y el control organizativo?",
    "% de clientes con información actualizada, % de visitas registradas y oportunidades sin seguimiento.",
    ["Solo el precio medio.", "El IVA repercutido.", "El número de productos del catálogo."],
    "Miden la calidad de los datos y el uso efectivo del CRM."],
]);

/* --------------------------------------------------------------------------
   Cálculos de KPI
   -------------------------------------------------------------------------- */

const kpiTeam = [[2400000, 8], [1500000, 6], [3600000, 12], [900000, 5]];
for (const [sales, sellers] of kpiTeam) {
  addQuestion("KPI", `Un equipo de ${sellers} vendedores ha vendido ${money(sales)}. ¿Cuáles son las ventas por vendedor?`,
    money(sales / sellers),
    [money(sales / (sellers + 1)), money(sales * sellers / 100), money(sales / sellers / 12), money(sales / (sellers - 1))],
    `Ventas por vendedor = ventas totales ÷ n.º de vendedores = ${money(sales)} ÷ ${sellers} = ${money(sales / sellers)}.`);
}

const coverage = [[340, 800], [1200, 1500], [45, 180], [600, 750]];
for (const [served, potential] of coverage) {
  addQuestion("KPI", `Se atiende a ${served} clientes de un total de ${potential} clientes potenciales en la zona. ¿Cuál es el ratio de cobertura comercial?`,
    pct(served / potential * 100),
    [pct((potential - served) / potential * 100), pct(potential / served * 10), pct(served / (served + potential) * 100), pct(served / potential * 50)],
    `Cobertura = clientes atendidos ÷ clientes potenciales × 100 = ${served} ÷ ${potential} = ${pct(served / potential * 100)}.`);
}

const wallet = [[30000, 120000], [45000, 60000], [8000, 50000], [72000, 90000]];
for (const [ours, total] of wallet) {
  addQuestion("KPI", `Un cliente compra ${money(total)} al año en nuestra categoría, de los cuales ${money(ours)} nos los compra a nosotros. ¿Cuál es nuestro share of wallet?`,
    pct(ours / total * 100),
    [pct((total - ours) / total * 100), pct(ours / (total - ours) * 100), pct(total / ours * 10), pct(ours / total * 50)],
    `Share of wallet = compras del cliente a nuestra empresa ÷ compras totales del cliente en la categoría = ${money(ours)} ÷ ${money(total)} = ${pct(ours / total * 100)}.`);
}

const conversion = [[24, 300], [60, 400], [18, 250], [90, 600]];
for (const [won, prospects] of conversion) {
  addQuestion("KPI", `De ${prospects} clientes potenciales contactados, ${won} se han convertido en clientes nuevos. ¿Cuál es la tasa de conversión?`,
    pct(won / prospects * 100),
    [pct((prospects - won) / prospects * 100), pct(won / (prospects - won) * 100), pct(prospects / won), pct(won / prospects * 10)],
    `Tasa de conversión = clientes nuevos ÷ clientes potenciales × 100 = ${won} ÷ ${prospects} = ${pct(won / prospects * 100)}.`);
}

const retention = [[500, 430], [1200, 1020], [800, 744], [250, 205]];
for (const [start, kept] of retention) {
  const lost = start - kept;
  addQuestion("KPI", `Al inicio del año había ${start} clientes; al final siguen ${kept} de ellos. ¿Cuál es el churn?`,
    pct(lost / start * 100),
    [pct(kept / start * 100), pct(lost / kept * 100), pct(lost / start * 10), pct((start + lost) / start * 10)],
    `Churn = clientes perdidos ÷ clientes iniciales × 100 = ${lost} ÷ ${start} = ${pct(lost / start * 100)}. La retención es el complemento: ${pct(kept / start * 100)}.`);
}

const compliance = [[850000, 1000000], [1150000, 1000000], [420000, 500000], [630000, 600000]];
for (const [real, target] of compliance) {
  addQuestion("KPI", `El objetivo era ${money(target)} y el resultado real ha sido ${money(real)}. ¿Cuál es el % de cumplimiento?`,
    pct(real / target * 100),
    [pct(target / real * 100), pct((real - target) / target * 100), pct((target - real) / real * 100), pct(real / target * 90)],
    `Cumplimiento = resultado real ÷ objetivo × 100 = ${money(real)} ÷ ${money(target)} = ${pct(real / target * 100)}.`);
}

const budget = [[132000, 120000], [95000, 100000], [56000, 50000], [228000, 240000]];
for (const [spent, planned] of budget) {
  const dev = (spent - planned) / planned * 100;
  addQuestion("KPI", `El presupuesto de gastos comerciales era ${money(planned)} y el gasto real ha sido ${money(spent)}. ¿Cuál es la desviación presupuestaria?`,
    pct(dev),
    [pct(-dev), pct((spent - planned) / spent * 100), pct(spent / planned * 100), pct(dev * 2)],
    `Desviación = (gasto real − presupuesto) ÷ presupuesto × 100 = (${money(spent)} − ${money(planned)}) ÷ ${money(planned)} = ${pct(dev)}. ${dev > 0 ? "Positiva: se ha gastado más de lo previsto." : "Negativa: se ha gastado menos de lo previsto."}`);
}

const costRatio = [[110000, 1000000], [180000, 1200000], [60000, 800000], [270000, 1500000]];
for (const [cost, sales] of costRatio) {
  const ratio = cost / sales * 100;
  addQuestion("KPI", `Los costes comerciales son ${money(cost)} y las ventas sin IVA ${money(sales)}. ¿Cuál es el coste comercial sobre ventas y es saludable (referencia: por debajo del 10–15 %)?`,
    `${pct(ratio)}: ${ratio <= 15 ? "sí, es saludable" : "no, es demasiado alto"}`,
    [`${pct(ratio)}: ${ratio <= 15 ? "no, es demasiado alto" : "sí, es saludable"}`, `${pct(sales / cost)}: sí, es saludable`, `${pct(ratio * 2)}: no, es demasiado alto`, `${pct(cost / (sales + cost) * 100)}: sí, es saludable`],
    `Coste comercial sobre ventas = ${money(cost)} ÷ ${money(sales)} × 100 = ${pct(ratio)}. ${ratio <= 15 ? "Está dentro de la referencia." : "Supera el 15 %: el esfuerzo comercial cuesta demasiado."}`);
}

const timeCases = [[40, 16, 10], [40, 22, 8], [38, 12, 14]];
for (const [total, selling, admin] of timeCases) {
  addQuestion("KPI", `En una semana de ${total} horas, un comercial dedica ${selling} h a vender y ${admin} h a tareas administrativas. ¿Cuál es su ratio de tiempo de venta?`,
    pct(selling / total * 100),
    [pct(admin / total * 100), pct(selling / (selling + admin) * 100), pct((total - selling) / total * 100), pct(selling / admin * 10)],
    `Tiempo de venta = horas dedicadas a vender ÷ horas totales = ${selling} ÷ ${total} = ${pct(selling / total * 100)}. El ratio administrativo sería ${pct(admin / total * 100)}.`);
}

/* --------------------------------------------------------------------------
   Nivel experto: casos y trampas que obligan a aplicar el tema
   -------------------------------------------------------------------------- */

addExpert("Preguntas difíciles del Tema 3: una entrevista sin compromiso no está cerrada, el análisis cierra y reinicia el ciclo, objetivos-presupuesto-supervisión son interdependientes, la estructura sigue al conocimiento crítico y los KPI se interpretan, no solo se calculan.", [
  ["Una visita acaba con «ya te llamaré» y sin ningún compromiso. Según el Tema 3, ¿qué ha pasado?",
    "La entrevista no se ha cerrado: su destino es un compromiso explícito (firma, pedido, prueba o nueva cita).",
    ["Se ha cerrado bien, porque el cliente no ha dicho que no.", "Ha terminado la fase de presentación correctamente.", "Es un éxito de fidelización.", "Solo falta registrar la visita en el CRM."],
    "«Si al terminar no hay compromiso —una firma, un pedido, una prueba, una nueva cita—, la entrevista no se ha cerrado». El cierre es la etapa más importante.",
    "7 etapas: preparación, verificación, acercamiento, presentación, argumentación, CIERRE, análisis."],
  ["¿Por qué el análisis posentrevista se considera a la vez la última etapa y la primera?",
    "Porque cierra una entrevista y prepara la siguiente: es donde el ciclo se cierra y se reinicia.",
    ["Porque se hace antes y después de la presentación.", "Porque lo hace el jefe, no el vendedor.", "Porque coincide con la verificación.", "Porque solo se hace con clientes perdidos."],
    "El análisis alimenta la preparación de la próxima visita. Sin él, el vendedor repite la misma entrevista una y otra vez.",
    "Análisis = última etapa de una entrevista y primera de la siguiente."],
  ["En una venta B2B compleja, el vendedor brilla argumentando pero pierde la operación porque no sabía quién decidía. ¿Qué etapas descuidó?",
    "Las críticas en B2B: preparación, verificación y acercamiento.",
    ["Argumentación, cierre y análisis, que son las críticas en B2B.", "Solo el cierre.", "La posventa.", "Ninguna: en B2B lo importante es argumentar."],
    "En B2C las críticas son argumentación, cierre y análisis; en B2B, preparación, verificación y acercamiento, porque hay que entender la organización y llegar a quien decide.",
    "B2C: argumentación, cierre y análisis. B2B: preparación, verificación y acercamiento."],
  ["Usando SPIN, ¿cuál de estas es una pregunta de Implicación?",
    "«¿Qué le cuesta cada día que la línea está parada por esa avería?»",
    ["«¿Cuántas máquinas tienen en la planta?»", "«¿Tienen problemas de averías?»", "«¿Le ayudaría tener una máquina que no se pare?»", "«¿Quién decide las compras?»"],
    "Situación = hechos («¿cuántas…?»); Problema = dificultades; Implicación = consecuencias del problema; Necesidad de solución = valor de resolverlo.",
    "SPIN (Rackham): Situación → Problema → Implicación → Necesidad de solución."],
  ["Una empresa vende solo 2 líneas de producto técnicamente muy complejas a clientes de todo el país. ¿Qué estructura encaja mejor?",
    "Por productos: se usa con pocos productos o líneas cuyo conocimiento crítico es técnico.",
    ["Por productos, porque esta estructura es para empresas con muchísimos productos.", "Por zonas, siempre la mejor opción.", "Mixta, propia de empresas pequeñas.", "Por clientes, porque es lo mismo que segmentar."],
    "La estructura se elige según dónde está el conocimiento crítico (Zoltners). Con pocos productos complejos, el saber está en el producto. Decir «muchos productos» es el error típico.",
    "Zonas (territorio), clientes (cuenta), productos (POCOS productos), mixta (grandes y multiproducto)."],
  ["Un director fija objetivos ambiciosos pero no asigna presupuesto ni supervisa. Según el Tema 3, ¿qué tiene?",
    "Una expresión de deseo: objetivo sin presupuesto es un deseo, y sin supervisión el resultado es inauditable.",
    ["Un plan completo, porque los objetivos son lo esencial.", "Un sistema de control por comportamiento.", "Un presupuesto sin criterio.", "Un sistema de control por resultados bien diseñado."],
    "Objetivos, presupuesto y supervisión forman un triángulo cerrado: «un objetivo sin presupuesto es una expresión de deseo; un presupuesto sin objetivo es un gasto sin criterio».",
    "Ciclo del director: objetivos → presupuesto → supervisión → corrección."],
  ["Una empresa B2B con ciclos de venta de 18 meses y decisiones colegiadas quiere controlar a su equipo. ¿Qué recomendarían Anderson y Oliver?",
    "Control por comportamiento: evaluar actividades y calidad del trabajo, con más peso del fijo.",
    ["Control por resultados con todo en comisión.", "No controlar, porque la venta es impredecible.", "Control por resultados mensuales de facturación.", "Control solo de kilómetros recorridos."],
    "Cuando el resultado tarda en llegar y no depende solo del vendedor, controlar por resultados es injusto y cortoplacista. El control por comportamiento encaja mejor.",
    "Anderson y Oliver (1987): resultados (cifras, variable) vs comportamiento (actividades, fijo, largo plazo)."],
  ["Un vendedor dedica el 40 % de su tiempo a papeleo. ¿Qué decisión plantea el Tema 3?",
    "Externalizar o centralizar la gestión administrativa es una decisión sobre el coste de oportunidad del tiempo comercial.",
    ["Contratar más vendedores para que repartan el papeleo.", "Eliminar la función administrativa del departamento.", "Subir su comisión para compensar.", "Ninguna: el papeleo forma parte de vender."],
    "Cuanto más tiempo administrativo, menos tiempo de venta efectiva. Por eso la gestión administrativa es una de las 4 funciones y el CRM la soporta.",
    "4 funciones: captación, fidelización, análisis de mercado y gestión administrativa."],
  ["Un cliente compra 200.000 € al año en la categoría y a nosotros nos compra 50.000 €. Otro compra 60.000 € y nos compra 45.000 €. ¿Qué indica el share of wallet?",
    "Que el primero (25 %) tiene mucho más potencial de crecimiento que el segundo (75 %), aunque nos compre algo más.",
    ["Que el primero es mejor cliente porque nos compra más.", "Que ambos son iguales en potencial.", "Que el segundo debe abandonarse.", "Que el share of wallet solo mide la cuota de mercado total."],
    "Share of wallet = lo que nos compra ÷ lo que compra en total en la categoría. 50 ÷ 200 = 25 %; 45 ÷ 60 = 75 %. El margen de crecimiento está en el primero.",
    "Share of wallet = compras a nosotros ÷ compras totales del cliente en la categoría."],
  ["¿Cuál es la diferencia entre conocimientos generales y específicos del vendedor?",
    "Los generales (producto, competencia, mercado) se aprenden con formación y manual; los específicos (historial, acuerdos, pagos de esa cuenta) se construyen visita a visita y viven en el CRM.",
    ["Los generales están en el CRM y los específicos en el manual.", "Los específicos son sobre el producto y los generales sobre el cliente.", "Son lo mismo con distinto nombre.", "Los generales los aporta el cliente y los específicos la empresa."],
    "Es una distinción clave para entender por qué el manual y el CRM son herramientas distintas y complementarias.",
    "Manual = conocimientos generales (normalización, Mintzberg). CRM = conocimientos específicos de cada cuenta."],
]);
