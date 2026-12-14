const questions = [];

function addQuestion(category, text, correct, distractors, explanation) {
  const choices = [...new Set([correct, ...distractors])].slice(0, 4);
  if (choices.length !== 4) {
    throw new Error(`La pregunta debe tener cuatro opciones: ${text}`);
  }
  let seed = [...text].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  for (let index = choices.length - 1; index > 0; index -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const swapIndex = seed % (index + 1);
    [choices[index], choices[swapIndex]] = [choices[swapIndex], choices[index]];
  }
  questions.push({
    id: questions.length + 1,
    category,
    text,
    options: choices,
    answer: choices.indexOf(correct),
    explanation,
  });
}

const concepts = [
  ["Fundamentos", "¿Por qué se considera que la cartera de clientes es un activo estratégico?", "Porque puede tener un valor comparable o superior a muchos activos patrimoniales o financieros.", ["Porque sustituye a todos los activos financieros de la empresa.", "Porque solo representa el número de contactos registrados.", "Porque garantiza ventas sin necesidad de gestión."], "El temario presenta la cartera de clientes como un activo de gran valor y potencial para la empresa."],
  ["Fundamentos", "¿Qué principio resume la gestión avanzada de clientes?", "Gestionar de forma diferenciada a los segmentos y clientes.", ["Aplicar una única oferta a toda la cartera.", "Priorizar siempre la captación frente a la retención.", "Eliminar el análisis de rentabilidad individual."], "La gestión avanzada se basa en diferenciar segmentos y adaptar la gestión."],
  ["Fundamentos", "¿Qué combinación describe mejor la relación entre captación y retención?", "Las ofertas competitivas atraen y la satisfacción ayuda a retener.", ["La satisfacción atrae y los descuentos garantizan la retención.", "La captación no requiere una propuesta competitiva.", "La retención depende únicamente de aumentar el número de visitas."], "La presentación resume que los clientes se atraen con ofertas competitivas y se retienen mediante su satisfacción."],
  ["Fundamentos", "Según el material, mantener satisfecho a un cliente puede costar…", "Entre cinco y quince veces menos que conseguir uno nuevo.", ["Lo mismo que captar un cliente nuevo.", "Entre cinco y quince veces más que conseguir uno nuevo.", "Siempre exactamente un 20 % menos."], "El material cifra esa diferencia entre cinco y quince veces menos."],
  ["Fundamentos", "¿Qué proporción de CEO citada en el tema sitúa a los clientes como máxima prioridad?", "Más del 40 %.", ["Menos del 10 %.", "Aproximadamente el 20 %.", "El 100 % de los CEO."], "La diapositiva menciona que más del 40 % de los CEO los consideran la máxima prioridad."],
  ["Fundamentos", "¿Qué busca principalmente la Customer Intelligence en este tema?", "Gestionar mejor a los clientes mediante información y segmentos.", ["Sustituir la relación comercial por publicidad masiva.", "Medir solo el número de productos almacenados.", "Eliminar la necesidad de analizar la cartera."], "El tema relaciona Customer Intelligence con la gestión diferenciada de segmentos."],
  ["Fundamentos", "¿Qué resultado potencial se atribuye a la gestión avanzada de clientes?", "Reducciones del churn rate de entre el 18 % y el 36 %.", ["Una reducción garantizada del CAC del 80 %.", "La desaparición de todas las bajas.", "Un aumento fijo del 36 % en el margen de cada cliente."], "La presentación cita reducciones del churn rate de entre el 18 % y el 36 %."],
  ["Ciclo de vida", "¿Por qué conviene adaptar las acciones a la etapa del ciclo de vida del cliente?", "Porque las necesidades y oportunidades de gestión pueden cambiar con el tiempo.", ["Porque todos los clientes tienen la misma rentabilidad.", "Para dejar de medir la satisfacción tras la primera compra.", "Para aplicar el mismo incentivo de forma permanente."], "El tema incluye acciones distintas según la etapa del ciclo de vida del cliente."],
  ["Ciclo de vida", "Si el objetivo inmediato es conservar a un cliente satisfecho, ¿qué factor enfatiza el material?", "La satisfacción del cliente.", ["La captación mediante ofertas, como única medida de retención.", "El número de clientes potenciales del mercado.", "La clasificación ABC de los productos."], "El tema contrapone ofertas competitivas para atraer con satisfacción para retener."],
  ["Ciclo de vida", "¿Qué pregunta estratégica plantea el tema sobre la cartera actual?", "Si se ha extraído todo el potencial de los clientes antes de buscar nuevos segmentos.", ["Si se debe abandonar toda actividad de captación.", "Si el volumen de ventas sustituye al análisis del cliente.", "Si conviene dejar de calcular el churn."], "La presentación cuestiona descubrir nuevos segmentos sin aprovechar antes el potencial de la cartera."],
  ["Churn", "¿Qué representa el churn rate?", "La proporción de clientes que se pierden durante un periodo.", ["El gasto medio de marketing por cliente nuevo.", "El porcentaje de ventas atribuido a la clase A.", "El importe total facturado a clientes activos."], "El churn mide las bajas o pérdidas de clientes en un periodo."],
  ["Churn", "Para calcular el churn de un periodo, ¿qué denominador es coherente con la tasa de bajas?", "El número de clientes al inicio del periodo.", ["El número de clientes que se han captado en el periodo.", "El gasto total en ventas y marketing.", "El total de compras realizadas por los clientes."], "La tasa compara las bajas con la base de clientes expuesta al inicio del periodo."],
  ["Churn", "¿Qué interpretación es correcta ante un churn elevado?", "La empresa debe analizar por qué se van los clientes y qué segmentos se ven afectados.", ["La cartera es necesariamente más rentable.", "El CAC debe ser cero.", "Todos los clientes restantes tienen un RFM máximo."], "El churn elevado es una señal para investigar pérdidas y mejorar la gestión."],
  ["LTV y CAC", "¿Qué expresa el CLTV o LTV?", "El beneficio que se puede esperar de un cliente durante la relación con la empresa.", ["El coste medio de captar un cliente nuevo.", "El porcentaje de clientes clasificados como A.", "El número de días desde la última compra."], "El tema define CLTV como el beneficio esperado de un cliente típico a lo largo de la relación."],
  ["LTV y CAC", "¿Qué costes se incluyen al estimar el CAC según la definición del tema?", "Los gastos de ventas y marketing asociados a la adquisición.", ["Solo el coste de fabricación de los productos vendidos.", "Únicamente el servicio posventa de clientes existentes.", "Todos los costes de la empresa, sin relación con captación."], "El CAC se calcula sumando los gastos de ventas y marketing de adquisición."],
  ["LTV y CAC", "¿Cómo se calcula el CAC medio?", "Gastos de ventas y marketing divididos entre clientes nuevos adquiridos.", ["Clientes nuevos divididos entre el margen bruto.", "Ingresos totales divididos entre clientes perdidos.", "Costes de retención divididos entre el total de compras."], "El CAC medio relaciona el gasto de adquisición con los clientes que se han conseguido."],
  ["LTV y CAC", "En los ejercicios del tema, ¿qué factores intervienen en el cálculo del LTV?", "Ingresos por cliente, margen bruto y duración de la relación.", ["Churn, clase ABC y número de vendedores.", "Solo el gasto publicitario mensual.", "El número de clientes perdidos y los días desde su compra."], "Los ejercicios combinan ingreso medio, margen bruto y duración del cliente."],
  ["ABC", "¿En función de qué se agrupan los clientes en una clasificación ABC por ventas?", "Del volumen de ventas durante un periodo determinado.", ["De los días transcurridos desde la última compra.", "Del coste de adquisición de cada vendedor.", "Del número de campañas recibidas."], "El material define ABC por volumen de ventas durante un periodo determinado."],
  ["ABC", "¿Qué añade el análisis ABCD frente a clasificar únicamente por facturación?", "Analiza el margen e identifica aparte a los clientes con margen negativo.", ["Mide solo la recencia y la frecuencia.", "Sustituye el margen por el número de contactos.", "Clasifica como D a todos los clientes de menor facturación."], "La variante ABCD aplica el análisis al margen bruto y reserva D para los márgenes negativos."],
  ["RFM", "¿Qué significan las letras RFM?", "Recencia, frecuencia y valor monetario.", ["Rentabilidad, fidelidad y margen.", "Retención, facturación y mercado.", "Recuperación, frecuencia y margen bruto."], "RFM resume recencia, frecuencia y valor monetario del cliente."],
  ["RFM", "En RFM, ¿qué mide la recencia?", "El tiempo transcurrido desde la última compra.", ["El número de compras realizadas.", "El gasto acumulado del cliente.", "El coste de adquisición."], "La recencia se determina a partir de los días desde la última compra."],
  ["RFM", "En RFM, ¿qué mide la frecuencia?", "Cuántas compras realiza el cliente en el periodo analizado.", ["Cuánto tiempo lleva sin comprar.", "El gasto total en euros.", "El coste de retenerlo."], "La frecuencia refleja el número de compras."],
  ["RFM", "En RFM, ¿qué representa el valor monetario?", "El importe gastado por el cliente en el periodo analizado.", ["Los días desde su última compra.", "El número de visitas de un vendedor.", "El coste de las campañas de captación."], "La dimensión monetaria recoge el gasto o valor de compra."],
  ["RFM", "Al puntuar la recencia, ¿qué cliente suele recibir mejor puntuación?", "El que compró más recientemente.", ["El que lleva más días sin comprar.", "El que tiene el CAC más alto.", "El que acumula menos compras siempre."], "Menos días desde la última compra representan mayor recencia."],
  ["RFM", "Si se usan quintiles para puntuar RFM, ¿qué proporción representa cada grupo?", "Aproximadamente el 20 % de los clientes.", ["El 5 % de los clientes.", "El 40 % de los clientes.", "El 80 % de los clientes."], "Los ejercicios distribuyen a los clientes en cinco grupos del 20 %."],
  ["ABC", "¿En qué principio se apoya la clasificación ABC descrita en el tema?", "En el principio de Pareto o regla aproximada 20/80.", ["En la regla de que todos los clientes venden lo mismo.", "En el cálculo de los días desde la última compra.", "En el coste de adquisición por vendedor."], "El material relaciona ABC con la ley de Pareto: una parte pequeña concentra gran parte de las ventas."],
  ["ABC", "En el reparto ABC por ventas del tema, ¿qué caracteriza normalmente a la clase A?", "Alrededor del 20 % de clientes concentra cerca del 80 % de las ventas.", ["El 50 % de clientes concentra cerca del 5 % de ventas.", "Todos los clientes tienen margen negativo.", "El 30 % de clientes concentra cerca del 15 % de ventas."], "La clase A concentra la parte más importante del valor de compra."],
  ["ABC", "¿Qué reparto aproximado de ventas y clientes se asocia a la clase B?", "Alrededor del 30 % de clientes y el 15 % de las ventas.", ["Alrededor del 20 % de clientes y el 80 % de las ventas.", "Alrededor del 50 % de clientes y el 5 % de las ventas.", "Todos los clientes con margen negativo."], "En la presentación, B representa aproximadamente el 30 % de clientes y el 15 % de las ventas."],
  ["ABC", "¿Qué reparto aproximado de ventas y clientes se asocia a la clase C?", "Alrededor del 50 % de clientes y el 5 % de las ventas.", ["Alrededor del 20 % de clientes y el 80 % de las ventas.", "Alrededor del 30 % de clientes y el 15 % de las ventas.", "Todos los clientes con margen negativo."], "La clase C suele agrupar a muchos clientes con una parte pequeña de las ventas."],
  ["ABC", "¿Qué distingue a la clase D en el análisis ABCD del margen?", "Clientes cuyo margen es negativo.", ["Clientes con el 80 % de las ventas.", "Clientes que compraron en los últimos días.", "Clientes con frecuencia de compra máxima."], "El análisis ABCD añade D para los clientes que generan margen negativo."],
];

for (const [category, text, correct, distractors, explanation] of concepts) {
  addQuestion(category, text, correct, distractors, explanation);
}

const churnScenarios = [
  [100, 8], [120, 18], [150, 15], [200, 30], [240, 24], [300, 45],
  [80, 12], [180, 9], [250, 50], [400, 32], [90, 27], [160, 16],
  [220, 22], [500, 75], [140, 7], [360, 54], [75, 15], [280, 14],
  [600, 60], [320, 48], [125, 25], [450, 18], [210, 42], [700, 35],
  [110, 11], [260, 39], [520, 26], [340, 68], [800, 40], [190, 38],
];

for (const [initialClients, lostClients] of churnScenarios) {
  const churn = (lostClients / initialClients) * 100;
  const correct = `${churn.toFixed(1)} %`;
  const nearby = value => `${value.toFixed(1)} %`;
  addQuestion(
    "Churn",
    `Una cartera empieza el periodo con ${initialClients} clientes y pierde ${lostClients}. ¿Cuál es el churn rate del periodo?`,
    correct,
    [
      nearby(((initialClients - lostClients) / initialClients) * 100),
      nearby((lostClients / (initialClients + lostClients)) * 100),
      nearby(Math.min(99, churn + 7)),
    ],
    `Churn = clientes perdidos ÷ clientes iniciales × 100 = ${correct}.`,
  );
}

const ltvScenarios = [
  [50, 0.6, 24, 200], [300, 0.4, 3, 350], [25, 0.7, 18, 400], [80, 0.5, 48, 500],
  [40, 0.5, 20, 300], [45, 0.6, 24, 400], [60, 0.7, 12, 250], [35, 0.4, 36, 280],
  [100, 0.3, 18, 450], [75, 0.8, 24, 600], [120, 0.5, 10, 500], [55, 0.6, 30, 400],
  [90, 0.4, 15, 320], [65, 0.7, 20, 550], [150, 0.3, 24, 700], [28, 0.5, 40, 250],
  [48, 0.75, 16, 300], [85, 0.4, 28, 650], [110, 0.55, 12, 500], [70, 0.65, 32, 800],
  [32, 0.8, 15, 220], [95, 0.35, 36, 900], [58, 0.5, 26, 420], [135, 0.45, 18, 850],
  [42, 0.7, 22, 380],
];

const money = value => new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
}).format(value);

for (const [revenue, margin, months, cac] of ltvScenarios) {
  const ltv = revenue * margin * months;
  const marginPercent = `${Math.round(margin * 100)} %`;
  addQuestion(
    "LTV y CAC",
    `Un cliente genera ${money(revenue)} al mes, con un margen bruto del ${marginPercent}, durante ${months} meses. Según el cálculo del tema, ¿cuál es su LTV?`,
    money(ltv),
    [money(revenue * months), money(ltv * 0.8), money(revenue * margin)],
    `LTV = ingreso mensual × margen bruto × duración = ${money(revenue)} × ${marginPercent} × ${months} = ${money(ltv)}.`,
  );
  const ratio = ltv / cac;
  addQuestion(
    "LTV y CAC",
    `Con ese LTV de ${money(ltv)} y un CAC de ${money(cac)}, ¿cuál es la relación LTV/CAC?`,
    `${ratio.toFixed(2)} : 1`,
    [`${(cac / ltv).toFixed(2)} : 1`, `${(ratio + 1).toFixed(2)} : 1`, `${(revenue * months / cac).toFixed(2)} : 1`],
    `LTV/CAC = ${money(ltv)} ÷ ${money(cac)} = ${ratio.toFixed(2)} : 1.`,
  );
}

const cacScenarios = [
  [12000, 8000, 100], [15000, 5000, 100], [18000, 12000, 150], [24000, 6000, 120],
  [30000, 15000, 180], [9000, 6000, 75], [22500, 7500, 150], [32000, 8000, 200],
  [14000, 7000, 70], [27000, 9000, 120], [36000, 12000, 240], [16000, 4000, 80],
  [21000, 14000, 140], [25000, 5000, 100], [42000, 18000, 300], [11000, 9000, 100],
  [48000, 12000, 240], [19500, 10500, 150], [28000, 12000, 200], [33000, 17000, 250],
];

for (const [salesCosts, marketingCosts, newClients] of cacScenarios) {
  const totalCosts = salesCosts + marketingCosts;
  const cac = totalCosts / newClients;
  addQuestion(
    "LTV y CAC",
    `Una empresa invierte ${money(salesCosts)} en ventas y ${money(marketingCosts)} en marketing y adquiere ${newClients} clientes. ¿Cuál es su CAC medio?`,
    money(cac),
    [money(totalCosts), money(totalCosts / (newClients + 10)), money(cac + 25)],
    `CAC = (gasto de ventas + gasto de marketing) ÷ clientes nuevos = ${money(totalCosts)} ÷ ${newClients} = ${money(cac)}.`,
  );
}

const rfmScenarios = [
  [["C-101", 8, 5, 1250], ["C-102", 42, 9, 900], ["C-103", 3, 2, 450], ["C-104", 18, 6, 2100]],
  [["C-201", 15, 4, 800], ["C-202", 6, 7, 1600], ["C-203", 60, 12, 700], ["C-204", 22, 3, 2400]],
  [["C-301", 2, 1, 150], ["C-302", 31, 8, 1300], ["C-303", 10, 5, 2200], ["C-304", 45, 10, 1100]],
  [["C-401", 20, 6, 900], ["C-402", 5, 4, 1800], ["C-403", 70, 11, 1400], ["C-404", 12, 9, 600]],
  [["C-501", 9, 3, 1200], ["C-502", 28, 10, 2500], ["C-503", 4, 6, 950], ["C-504", 55, 8, 1700]],
  [["C-601", 33, 7, 2100], ["C-602", 11, 12, 1800], ["C-603", 1, 2, 500], ["C-604", 25, 5, 3000]],
  [["C-701", 14, 8, 1900], ["C-702", 3, 4, 2600], ["C-703", 48, 11, 1250], ["C-704", 21, 6, 3200]],
  [["C-801", 40, 10, 2200], ["C-802", 7, 5, 1400], ["C-803", 19, 12, 2800], ["C-804", 2, 3, 900]],
  [["C-901", 5, 11, 1500], ["C-902", 26, 6, 2700], ["C-903", 13, 9, 3300], ["C-904", 65, 4, 1000]],
  [["C-1001", 17, 7, 2500], ["C-1002", 1, 3, 1100], ["C-1003", 38, 12, 2900], ["C-1004", 9, 5, 3600]],
];

const rfmMetrics = [
  { key: 1, name: "recencia", direction: "asc", explanation: "En recencia, menos días desde la última compra significan una compra más reciente." },
  { key: 2, name: "frecuencia", direction: "desc", explanation: "La frecuencia se compara por el número de compras realizadas." },
  { key: 3, name: "valor monetario", direction: "desc", explanation: "La dimensión monetaria se compara por el gasto del cliente." },
];

for (const clients of rfmScenarios) {
  const options = clients.map(([client]) => client);
  for (const metric of rfmMetrics) {
    const sorted = [...clients].sort((a, b) => metric.direction === "asc" ? a[metric.key] - b[metric.key] : b[metric.key] - a[metric.key]);
    const [best] = sorted;
    const value = metric.key === 1 ? `${best[1]} días desde su última compra` : metric.key === 2 ? `${best[2]} compras` : money(best[3]);
    addQuestion(
      "RFM",
      `Observa estos clientes (días desde última compra, compras, gasto): ${clients.map(([id, days, frequency, spend]) => `${id} (${days} días, ${frequency} compras, ${money(spend)})`).join("; ")}. ¿Quién obtiene el mejor resultado en ${metric.name}?`,
      best[0],
      options.filter(option => option !== best[0]),
      `${metric.explanation} ${best[0]} presenta ${value}.`,
    );
  }
}

const abcScenarios = [
  ["A", 79, 21], ["B", 16, 29], ["C", 5, 50], ["A", 82, 19], ["B", 14, 31],
  ["C", 6, 49], ["A", 78, 20], ["B", 15, 30], ["C", 4, 51], ["A", 81, 22],
  ["B", 17, 28], ["C", 5, 48], ["A", 83, 18], ["B", 13, 32], ["C", 7, 52],
  ["A", 80, 20], ["B", 15, 29], ["C", 5, 51], ["A", 77, 19], ["B", 16, 31],
];

for (const [scenarioIndex, [segment, salesShare, clientShare]] of abcScenarios.entries()) {
  const detail = segment === "A"
    ? `cerca del ${salesShare} % de ventas y el ${clientShare} % de clientes`
    : segment === "B"
      ? `cerca del ${salesShare} % de ventas y el ${clientShare} % de clientes`
      : `cerca del ${salesShare} % de ventas y el ${clientShare} % de clientes`;
  addQuestion(
    "ABC",
    `En una clasificación ABC por facturación, un segmento representa ${detail}. ¿Qué clase es la más probable?`,
    `Clase ${segment}`,
    ["Clase A", "Clase B", "Clase C", "Clase D"].filter(option => option !== `Clase ${segment}`),
    `La clase ${segment} se asocia aproximadamente con ${segment === "A" ? "el 80 % de ventas y el 20 % de clientes" : segment === "B" ? "el 15 % de ventas y el 30 % de clientes" : "el 5 % de ventas y el 50 % de clientes"}.`,
  );
  const grossMargin = 180 + (clientShare * 11) + (scenarioIndex * 7);
  const serviceCost = segment === "C" ? grossMargin + 25 : grossMargin - 35;
  const isClassD = grossMargin - serviceCost < 0;
  addQuestion(
    "ABC",
    `Un cliente deja ${money(grossMargin)} de margen bruto y requiere ${money(serviceCost)} de costes de atención. En el análisis ABCD por margen, ¿debe clasificarse como D?`,
    isClassD ? "Sí; su margen neto es negativo." : "No; su margen neto no es negativo.",
    [
      "Sí; cualquier cliente con pocas compras pertenece a D.",
      "No; la clase D se reserva para clientes con mayor facturación.",
      "Sí; la clase D identifica a todos los clientes nuevos.",
    ],
    `Margen neto = ${money(grossMargin)} − ${money(serviceCost)} = ${money(grossMargin - serviceCost)}. La clase D recoge los márgenes negativos.`,
  );
}

if (questions.length !== 200) {
  throw new Error(`El banco debe contener 200 preguntas; contiene ${questions.length}.`);
}

const welcome = document.querySelector("#welcome");
const quiz = document.querySelector("#quiz");
const results = document.querySelector("#results");
const questionText = document.querySelector("#question-text");
const optionsContainer = document.querySelector("#options");
const questionCount = document.querySelector("#question-count");
const categoryLabel = document.querySelector("#category-label");
const progressBar = document.querySelector("#progress-bar");
const answeredCount = document.querySelector("#answered-count");
const questionNav = document.querySelector("#question-nav");
const previousButton = document.querySelector("#previous-question");
const nextButton = document.querySelector("#next-question");
const finishButton = document.querySelector("#finish-quiz");
const reviewList = document.querySelector("#review-list");

let activeQuestions = [];
let currentIndex = 0;
let answers = new Map();
let hasSubmitted = false;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getPracticeQuestions() {
  const groups = [...new Set(questions.map(question => question.category))]
    .map(category => shuffle(questions.filter(question => question.category === category)));
  const selected = [];
  while (selected.length < 20) {
    for (const group of shuffle(groups)) {
      if (group.length && selected.length < 20) {
        selected.push(group.pop());
      }
    }
  }
  return selected;
}

function startQuiz(isPractice) {
  activeQuestions = isPractice ? getPracticeQuestions() : [...questions];
  currentIndex = 0;
  answers = new Map();
  hasSubmitted = false;
  welcome.hidden = true;
  results.hidden = true;
  quiz.hidden = false;
  renderNavigation();
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderNavigation() {
  questionNav.replaceChildren(...activeQuestions.map((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `Ir a la pregunta ${index + 1}`);
    button.addEventListener("click", () => {
      currentIndex = index;
      renderQuestion();
    });
    return button;
  }));
}

function renderQuestion() {
  const question = activeQuestions[currentIndex];
  categoryLabel.textContent = question.category;
  questionCount.textContent = `Pregunta ${currentIndex + 1} de ${activeQuestions.length}`;
  questionText.textContent = question.text;
  optionsContainer.replaceChildren(...question.options.map((option, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "option";
    const input = document.createElement("input");
    const inputId = `question-${question.id}-option-${index}`;
    input.type = "radio";
    input.name = `question-${question.id}`;
    input.id = inputId;
    input.value = String(index);
    input.checked = answers.get(question.id) === index;
    input.addEventListener("change", () => {
      answers.set(question.id, index);
      updateProgress();
    });
    const label = document.createElement("label");
    label.htmlFor = inputId;
    label.textContent = option;
    wrapper.append(input, label);
    return wrapper;
  }));

  previousButton.disabled = currentIndex === 0;
  previousButton.setAttribute("aria-disabled", String(previousButton.disabled));
  nextButton.hidden = currentIndex === activeQuestions.length - 1;
  finishButton.hidden = currentIndex !== activeQuestions.length - 1;
  updateProgress();
  updateNavigation();
}

function updateProgress() {
  const answered = answers.size;
  answeredCount.textContent = `${answered} de ${activeQuestions.length} respondidas`;
  progressBar.style.width = `${((currentIndex + 1) / activeQuestions.length) * 100}%`;
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(currentIndex + 1));
  document.querySelector(".progress-track").setAttribute("aria-valuemin", "1");
  document.querySelector(".progress-track").setAttribute("aria-valuemax", String(activeQuestions.length));
  updateNavigation();
}

function updateNavigation() {
  [...questionNav.children].forEach((button, index) => {
    button.classList.toggle("current", index === currentIndex);
    button.classList.toggle("answered", answers.has(activeQuestions[index].id));
    button.setAttribute("aria-current", index === currentIndex ? "step" : "false");
  });
}

function finishQuiz() {
  const unanswered = activeQuestions.length - answers.size;
  if (unanswered > 0 && !window.confirm(`Te quedan ${unanswered} preguntas sin responder. ¿Quieres terminar el test igualmente?`)) {
    return;
  }
  hasSubmitted = true;
  quiz.hidden = true;
  results.hidden = false;
  const correct = activeQuestions.filter(question => answers.get(question.id) === question.answer).length;
  const percentage = Number(((correct / activeQuestions.length) * 100).toFixed(1));
  document.querySelector("#score-percent").textContent = `${percentage} %`;
  document.querySelector("#score-detail").textContent = `${correct} aciertos de ${activeQuestions.length}`;
  document.querySelector("#result-message").textContent = unanswered
    ? `Has dejado ${unanswered} ${unanswered === 1 ? "pregunta" : "preguntas"} en blanco. Revisa las respuestas para repasar los conceptos.`
    : percentage >= 80
      ? "¡Muy buen resultado! Sigue repasando los bloques en los que quieras ganar seguridad."
      : "Buen repaso. Revisa las respuestas y explicaciones para reforzar los conceptos clave.";
  reviewList.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showReview() {
  if (!hasSubmitted) return;
  const missed = activeQuestions.filter(question => answers.get(question.id) !== question.answer);
  reviewList.replaceChildren();
  const heading = document.createElement("h2");
  heading.className = "review-heading";
  heading.textContent = missed.length ? `Repasa estas ${missed.length} respuestas` : "¡Has acertado todas las preguntas!";
  reviewList.append(heading);
  for (const question of missed) {
    const item = document.createElement("article");
    item.className = "review-item";
    const title = document.createElement("h2");
    title.textContent = `${question.category} · ${question.text}`;
    const yourAnswer = document.createElement("p");
    yourAnswer.textContent = answers.has(question.id)
      ? `Tu respuesta: ${question.options[answers.get(question.id)]}`
      : "Tu respuesta: Sin responder";
    const correctAnswer = document.createElement("p");
    correctAnswer.className = "correct-answer";
    correctAnswer.textContent = `Respuesta correcta: ${question.options[question.answer]}`;
    const explanation = document.createElement("p");
    explanation.textContent = question.explanation;
    item.append(title, yourAnswer, correctAnswer, explanation);
    reviewList.append(item);
  }
  reviewList.hidden = false;
  reviewList.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#start-full").addEventListener("click", () => startQuiz(false));
document.querySelector("#start-practice").addEventListener("click", () => startQuiz(true));
previousButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});
nextButton.addEventListener("click", () => {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  }
});
finishButton.addEventListener("click", finishQuiz);
document.querySelector("#review-mistakes").addEventListener("click", showReview);
document.querySelector("#restart-quiz").addEventListener("click", () => {
  results.hidden = true;
  welcome.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});
