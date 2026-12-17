"use strict";

/* ==========================================================================
   Formato numérico (es-ES)
   ========================================================================== */

const round = (value, decimals = 2) => Math.round(value * 10 ** decimals) / 10 ** decimals;
const num = (value, decimals = 2) => new Intl.NumberFormat("es-ES", {
  minimumFractionDigits: decimals,
  maximumFractionDigits: decimals,
  useGrouping: "always",
}).format(value);
const money = value => {
  const decimals = Math.abs(round(value) - Math.round(value)) < 1e-9 ? 0 : 2;
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: "always",
  }).format(round(value));
};
const pct = (value, decimals = 1) => `${num(value, decimals)} %`;

/* ==========================================================================
   Banco de preguntas
   ========================================================================== */

const questions = [];

const REMEMBER = {
  "Fundamentos": "La cartera de clientes es un activo: el presupuesto comercial es una decisión de inversión y exige medir el valor del cliente. Todos los indicadores dan cifras precisas sobre supuestos frágiles: úsalos como órdenes de magnitud.",
  "Ciclo de vida": "La rentabilidad es negativa en potencial, captación y acogida, crece en desarrollo y es máxima en madurez. Por eso el abandono temprano destruye valor y la acogida es la etapa con mayor rendimiento por euro invertido.",
  "Churn": "Churn = bajas del periodo ÷ clientes al INICIO del periodo. Retención = 1 − churn. Vida media = 1 ÷ churn (suponiendo churn constante).",
  "CAC": "CAC = (gastos de marketing + gastos de ventas de captación) ÷ clientes nuevos. NO incluye fidelización, posventa ni coste de producción. Solo tiene sentido comparado con el LTV y, mejor, por canal.",
  "LTV": "LTV = ARPU × margen bruto × duración = (ARPU × margen) ÷ churn. Siempre sobre MARGEN, nunca sobre ingresos. Descontado: LTV = M × r ÷ (1 + d − r). LTV neto = LTV − CAC.",
  "LTV/CAC": "Tramos: < 1 destruye valor · 1–3 margen insuficiente · ≈ 3 umbral convencional · > 5 posible infrainversión. Complemento: payback = CAC ÷ margen por periodo (mide riesgo y financiación).",
  "RFM": "R = días desde la última compra (menos días, mejor). F = nº de compras. M = importe acumulado. Quintiles del 20 % puntuados de 5 a 1; suma de 3 a 15. La suma ordena el esfuerzo; el PATRÓN de las tres cifras decide la acción.",
  "ABC": "ABC por facturación (Pareto): A ≈ 80 % ventas / 20 % clientes; B ≈ 15 % / 30 %; C ≈ 5 % / 50 %. Cortes en el 80 % y el 95 % acumulado. ABCD por margen añade D = margen negativo. Son aproximaciones, no reglas.",
  "Desinversión": "Antes de desinvertir: 1) verificar que la no rentabilidad es real, 2) que es persistente, 3) agotar correcciones, 4) valorar el valor indirecto, 5) solo entonces desvincular. Desinvertir es ajustar el servicio, no expulsar.",
};

const CATEGORY_ORDER = Object.keys(REMEMBER);

function seededShuffle(items, seedText) {
  const result = [...items];
  let seed = [...seedText].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  for (let index = result.length - 1; index > 0; index -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const swapIndex = seed % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

/**
 * Añade una pregunta. `distractors` puede traer más de tres candidatos: se usan
 * los tres primeros que no coincidan con la respuesta correcta ni entre sí.
 */
function addQuestion(category, text, correct, distractors, explanation, remember) {
  const unique = [];
  for (const candidate of distractors) {
    if (candidate !== correct && !unique.includes(candidate)) unique.push(candidate);
    if (unique.length === 3) break;
  }
  if (unique.length !== 3) {
    throw new Error(`La pregunta necesita tres distractores distintos: ${text}`);
  }
  if (!REMEMBER[category]) throw new Error(`Categoría desconocida: ${category}`);
  const options = seededShuffle([correct, ...unique], text);
  questions.push({
    id: questions.length + 1,
    category,
    text,
    options,
    answer: options.indexOf(correct),
    explanation,
    remember: remember || REMEMBER[category],
  });
}

/* --------------------------------------------------------------------------
   1. Preguntas conceptuales
   [categoría, enunciado, correcta, [distractores], explicación, recuerda?]
   -------------------------------------------------------------------------- */

const concepts = [
  // ---------------- Fundamentos ----------------
  ["Fundamentos", "¿Por qué se afirma que la cartera de clientes es un activo de la empresa?",
    "Porque es un recurso controlado del que se esperan beneficios futuros, comparable o superior a muchos activos patrimoniales o financieros.",
    ["Porque figura siempre en el balance como activo intangible.", "Porque garantiza ventas futuras sin necesidad de gestión.", "Porque su valor coincide con la facturación del último ejercicio."],
    "Cumple la definición de activo (recurso controlado con beneficios económicos futuros). La diferencia es que NO figura en el balance, salvo si se adquiere en una combinación de negocios."],
  ["Fundamentos", "¿Qué consecuencia directiva «perversa» tiene que la cartera de clientes no figure en el balance?",
    "Lo que no se contabiliza tiende a no gestionarse con el mismo rigor que lo que sí se contabiliza.",
    ["Que la empresa no puede invertir en captar clientes.", "Que el CAC se vuelve imposible de calcular.", "Que la cartera pierde valor de forma automática cada año."],
    "Los apuntes lo llaman una consecuencia perversa: al no estar en el balance, la cartera se gestiona con menos rigor que otros activos."],
  ["Fundamentos", "Si la cartera es un activo, ¿cómo debe tratarse el presupuesto comercial?",
    "Como una decisión de inversión: comparar el rendimiento de invertir en captar frente a desarrollar y retener.",
    ["Como un gasto fijo que debe repartirse por igual entre todos los clientes.", "Como un coste que hay que minimizar siempre.", "Como una partida que solo depende del volumen de ventas del año anterior."],
    "IDEA CLAVE del apartado 4: el presupuesto comercial es una decisión de inversión, y sin una medida del valor del cliente esa comparación es imposible."],
  ["Fundamentos", "¿Qué pregunta ordena todo el tema según los apuntes y las diapositivas?",
    "¿Por qué buscar nuevos segmentos si aún no se ha extraído todo el potencial de la cartera actual?",
    ["¿Cómo captar el mayor número posible de clientes nuevos?", "¿Cuál es la facturación máxima de cada vendedor?", "¿Cómo reducir a cero la tasa de abandono?"],
    "La respuesta habitual («porque el crecimiento se mide en clientes nuevos») revela una asimetría de los sistemas de medición, no una superioridad económica de la captación."],
  ["Fundamentos", "¿Con qué otros nombres se conoce la gestión avanzada de clientes?",
    "Customer intelligence o marketing intelligence.",
    ["Customer acquisition o growth hacking.", "Business process reengineering.", "Marketing de masas o marketing indiferenciado."],
    "La gestión avanzada de clientes es la aplicación sistemática de técnicas de análisis a la cartera, también llamada customer o marketing intelligence."],
  ["Fundamentos", "¿Cuál es el rasgo definitorio de la gestión avanzada de clientes?",
    "La gestión diferenciada de segmentos construidos según su valor, comportamiento o riesgo.",
    ["Aplicar una única política comercial a toda la cartera.", "Priorizar siempre la captación frente a la retención.", "Disponer de la herramienta analítica más avanzada del mercado."],
    "En lugar de una política única, se establecen políticas distintas para grupos de clientes construidos analíticamente. Cita del tema: «Cada cliente es distinto del resto, y cada cliente debe ser gestionado de manera distinta» (Das Narayandas)."],
  ["Fundamentos", "¿Por qué una asignación uniforme del presupuesto comercial es ineficiente?",
    "Porque se gasta de más en los clientes de bajo valor y de menos en los de alto valor.",
    ["Porque obliga a calcular el LTV de cada cliente.", "Porque reduce automáticamente la tasa de retención.", "Porque impide aplicar el análisis RFM."],
    "Si el presupuesto es limitado y los clientes aportan valores muy distintos, repartirlo por igual es necesariamente ineficiente. La gestión diferenciada corrige esa ineficiencia."],
  ["Fundamentos", "La gestión diferenciada exige tres condiciones simultáneas. ¿Cuál suele ser el cuello de botella real?",
    "La capacidad operativa para ejecutar acciones distintas según el segmento.",
    ["Disponer de información individual registrada sobre cada cliente.", "Contar con una medida de valor para ordenar la cartera.", "Tener un CAC inferior al de la competencia."],
    "Condiciones: información individual fiable, una medida de valor y capacidad operativa. Las dos primeras son analíticas; la tercera es organizativa y suele ser el cuello de botella."],
  ["Fundamentos", "¿Qué error frecuente se comete al implantar la gestión avanzada de clientes?",
    "Identificarla con disponer de una herramienta analítica, sin actuar de forma distinta sobre cada segmento.",
    ["Segmentar la cartera según el valor del cliente.", "Medir la tasa de abandono cada periodo.", "Diferenciar las acciones por segmento."],
    "El análisis produce segmentos; el valor aparece cuando la organización actúa de forma distinta sobre cada uno. Con un único guion comercial para toda la red, la gestión diferenciada solo se describe, no se practica."],
  ["Fundamentos", "Completa el principio del tema: «Los clientes se atraen a través de… y se retienen a través de…».",
    "…ofertas competitivas… su satisfacción.",
    ["…su satisfacción… ofertas competitivas.", "…publicidad masiva… descuentos permanentes.", "…precios bajos… precios aún más bajos."],
    "La oferta económica sirve para entrar en la relación, pero no la sostiene, porque cualquier competidor puede replicarla. Matiz del tema anterior: la satisfacción es condición necesaria pero no suficiente de la permanencia."],
  ["Fundamentos", "Según la afirmación citada en el tema, mantener satisfecho a un cliente cuesta…",
    "Entre cinco y quince veces menos que conseguir uno nuevo.",
    ["Lo mismo que conseguir uno nuevo.", "Entre cinco y quince veces más que conseguir uno nuevo.", "Exactamente un 20 % menos que conseguir uno nuevo."],
    "Es la cifra de las diapositivas. Pero OJO: los apuntes advierten que el rango no puede atribuirse a un estudio identificable y varía mucho entre sectores.",
    "Usa el «5–15 veces» como afirmación CUALITATIVA (retener suele costar menos que captar), no como parámetro. Lo riguroso es calcular tu propio coste de retención y tu propio CAC."],
  ["Fundamentos", "¿Cómo deben usarse, según los apuntes, cifras como «retener cuesta 5–15 veces menos» o «reducciones del churn del 18–36 %»?",
    "Como afirmaciones cualitativas o expectativas del sector, no como parámetros, porque no proceden de fuentes académicas verificables.",
    ["Como datos exactos aplicables a cualquier empresa.", "Como sustituto del cálculo del CAC y del LTV propios.", "Como umbrales legales de rentabilidad."],
    "ERROR FRECUENTE: sustituir el cálculo por la cita. Los datos propios de la empresa son siempre preferibles a cualquier promedio publicado."],
  ["Fundamentos", "¿Qué reducción del churn rate se atribuye en el tema a la gestión avanzada de clientes?",
    "Entre el 18 % y el 36 %.",
    ["Entre el 5 % y el 15 %.", "Entre el 40 % y el 60 %.", "Una reducción garantizada del 100 %."],
    "Las diapositivas citan reducciones del churn del 18 % al 36 %; los apuntes aclaran que proceden de casos comerciales e informes de proveedores, no de investigación académica.",
    "18–36 % de reducción del churn = expectativa del sector, no resultado establecido."],
  ["Fundamentos", "¿Qué proporción de CEO sitúa a los clientes como máxima prioridad según la diapositiva del tema?",
    "Más del 40 %.",
    ["Menos del 10 %.", "Alrededor del 20 %.", "El 100 %."],
    "La diapositiva cita «más del 40 % de los CEO». Los apuntes la recogen solo como indicio del interés directivo, porque la metodología de la encuesta no consta."],
  ["Fundamentos", "¿Qué es el capital cliente (customer equity)?",
    "La suma del valor de todos los clientes actuales y potenciales de la empresa.",
    ["El valor contable de los clientes que figura en el balance.", "La facturación total del último ejercicio.", "El coste total de adquisición de la cartera."],
    "Es la magnitud agregada que resulta de sumar los valores individuales de los clientes (Blattberg, Getz y Thomas, 2001)."],
  ["Fundamentos", "¿Qué distingue la rentabilidad del cliente en el periodo actual de su valor (LTV)?",
    "La rentabilidad es histórica y observada; el valor es prospectivo y estimado.",
    ["Son exactamente la misma magnitud.", "La rentabilidad es prospectiva y el valor histórico.", "El valor se calcula sobre ingresos y la rentabilidad sobre márgenes."],
    "NO CONFUNDIR: un cliente recién captado tiene rentabilidad negativa en su primer año (no ha amortizado el CAC) y puede tener a la vez un valor muy elevado. Decidir por la rentabilidad del ejercicio destruye a los clientes de mayor valor futuro."],
  ["Fundamentos", "¿Cuál es el «riesgo intelectual» que los apuntes anticipan sobre los indicadores del tema?",
    "Producen cifras de apariencia exacta a partir de supuestos frágiles, lo que invita a una falsa seguridad.",
    ["Que son imposibles de calcular sin software especializado.", "Que solo sirven para empresas de suscripción.", "Que siempre infravaloran a los clientes."],
    "Un LTV calculado con un churn estimado sobre doce meses y un margen medio no es una medida: es un orden de magnitud. Usarlo como tal es útil; como dato exacto, un error de método."],
  ["Fundamentos", "¿A qué pregunta responde cada instrumento? Elige la correspondencia correcta.",
    "Churn: ¿cuánto dura la relación? · CAC: ¿cuánto cuesta iniciarla? · LTV: ¿cuánto vale en conjunto?",
    ["Churn: ¿cuánto vale? · CAC: ¿cuánto dura? · LTV: ¿cuánto cuesta iniciarla?", "Churn: ¿a quién dirigirse? · CAC: ¿cómo repartir el esfuerzo? · LTV: ¿cuánto dura?", "Churn: ¿cuánto cuesta iniciarla? · CAC: ¿cuánto vale? · LTV: ¿a quién dirigirse?"],
    "Y los métodos de clasificación: RFM responde «¿a quién dirigirse ahora y en qué orden?» y ABC «¿cómo distribuir el esfuerzo comercial?»."],
  ["Fundamentos", "Una empresa que empieza a gestionar por valor, ¿en qué orden debería implantar los instrumentos?",
    "RFM y ABC primero; después churn y CAC; el LTV al final.",
    ["LTV primero; después CAC; RFM y ABC al final.", "Todos a la vez, porque compiten entre sí.", "Solo el LTV, porque sustituye a los demás."],
    "Los instrumentos no compiten: se ordenan por exigencia de datos. RFM y ABC funcionan con lo que cualquier empresa tiene registrado; churn y CAC exigen contabilidad analítica elemental; el LTV es el más informativo y el que más supuestos requiere."],
  ["Fundamentos", "¿Qué cruce de instrumentos suele contener las mayores oportunidades inmediatas de la cartera?",
    "ABC por margen con la recencia del RFM, para distinguir al cliente A activo del cliente A inactivo.",
    ["CAC con el número de vendedores.", "Churn con la facturación total.", "LTV con el número de productos en catálogo."],
    "El cruce distingue al cliente A activo (proteger) del A inactivo (recuperar con máxima prioridad), distinción que ninguno de los dos análisis identifica por sí solo."],

  // ---------------- Ciclo de vida ----------------
  ["Ciclo de vida", "¿Cuál es el orden correcto de las etapas del ciclo de vida del cliente?",
    "Potencial → captación → acogida y activación → desarrollo → madurez → riesgo de abandono → abandono → recuperación.",
    ["Captación → potencial → madurez → desarrollo → acogida → abandono.", "Potencial → madurez → captación → desarrollo → abandono.", "Acogida → captación → potencial → desarrollo → madurez → recuperación."],
    "Cada etapa tiene un nivel de rentabilidad, un riesgo de abandono y una necesidad de información distintos, y por eso exige una acción comercial diferente."],
  ["Ciclo de vida", "¿Qué rentabilidad tiene un cliente en la etapa de captación?",
    "Negativa: todavía no ha amortizado el coste de adquisición.",
    ["Máxima, porque acaba de comprar.", "Nula, sin ningún coste asociado.", "Positiva y creciente."],
    "En captación (primera compra) la rentabilidad es negativa porque no se ha recuperado el CAC. En acogida sigue siendo negativa."],
  ["Ciclo de vida", "¿En qué etapa alcanza el cliente su rentabilidad máxima?",
    "Madurez.",
    ["Captación.", "Acogida y activación.", "Recuperación."],
    "Madurez: relación estable y consumo regular. La acción es mantener el nivel de servicio y proteger la relación frente a la competencia."],
  ["Ciclo de vida", "¿Qué acción comercial corresponde a la etapa de desarrollo?",
    "Aumentar frecuencia, vinculación y cuota de cliente mediante venta cruzada y ascendente.",
    ["Cualificar el potencial y decidir si merece inversión de captación.", "Registrar la causa de la baja.", "Cerrar la operación al menor coste posible."],
    "En desarrollo la relación ya está establecida y el margen crece: es el momento de ampliar la relación (cross-selling y up-selling)."],
  ["Ciclo de vida", "¿Qué acción corresponde a la etapa de acogida y activación?",
    "Asegurar la primera experiencia, resolver el uso inicial y confirmar la promesa de venta.",
    ["Aplicar venta cruzada intensiva de productos premium.", "Reactivar con una oferta de recuperación.", "Dejar de invertir en el cliente hasta que sea rentable."],
    "Son las primeras semanas o meses, con alta probabilidad de abandono temprano y rentabilidad todavía negativa."],
  ["Ciclo de vida", "Un cliente muestra caída de consumo, incidencias y menor interacción. ¿En qué etapa está y qué procede?",
    "Riesgo de abandono: detección temprana y acción de retención proporcionada a su valor.",
    ["Madurez: mantener el servicio sin cambios.", "Captación: cerrar la operación al menor coste.", "Abandono: registrar la causa y cerrar la ficha."],
    "En riesgo de abandono la rentabilidad todavía es positiva pero decreciente. La clave es que la acción sea proporcionada al valor del cliente."],
  ["Ciclo de vida", "¿Qué procede en la etapa de abandono, cuando el cliente ya ha dejado de serlo?",
    "Registrar la causa, incorporarla al análisis y decidir si procede intentar la recuperación.",
    ["Olvidar al cliente, porque ya no aporta información.", "Ofrecerle siempre el mayor descuento posible.", "Imputar su coste al CAC del periodo."],
    "Cesa el flujo de margen, pero la causa de la baja es información valiosa para el análisis de la cartera."],
  ["Ciclo de vida", "¿Qué caracteriza a la etapa de recuperación?",
    "Un cliente perdido puede volver con un coste inferior al de captación; solo se reactiva si su valor esperado lo justifica.",
    ["Su rentabilidad es siempre la máxima del ciclo.", "Debe recuperarse a cualquier precio.", "Es la primera etapa del ciclo de vida."],
    "La recuperación es potencialmente positiva y más barata que captar, pero se aplica con oferta específica solo si el valor esperado lo justifica."],
  ["Ciclo de vida", "¿Por qué el abandono en la etapa de acogida tiene un efecto económico desproporcionado?",
    "Porque el cliente no ha llegado a devolver su CAC: su pérdida no reduce el beneficio, lo destruye.",
    ["Porque los clientes nuevos tienen el mayor margen del ciclo.", "Porque en acogida el churn siempre es cero.", "Porque esos clientes ya habían alcanzado la madurez."],
    "Un cliente que se va en madurez ya ha amortizado la inversión; uno que se va en acogida, no. Por eso reducir el abandono temprano rinde tanto."],
  ["Ciclo de vida", "Según los apuntes, ¿cuál es el momento más rentable para actuar sobre la retención?",
    "Las primeras semanas de la relación (acogida).",
    ["Cuando el cliente lleva años y empieza a flaquear.", "Solo después de que el cliente se haya dado de baja.", "En la etapa de madurez, cuando el margen es máximo."],
    "Acciones de acogida (confirmar el pedido, ayudar en el primer uso, verificar que el servicio funciona, contacto tras la primera factura) tienen el mayor rendimiento por euro del ciclo y se omiten a menudo porque no producen venta inmediata."],
  ["Ciclo de vida", "Una plataforma observa que el 55 % de sus bajas anuales se producen en los tres primeros meses. ¿En qué etapa se sitúa el problema?",
    "En la acogida y activación: abandono temprano de clientes que no han amortizado su CAC.",
    ["En la madurez: clientes que ya han amortizado su CAC.", "En la etapa de cliente potencial.", "En la etapa de recuperación."],
    "Es la pregunta de comprensión del apartado 5. El impacto es mayor que el que sugiere el porcentaje porque esos clientes se van antes de devolver lo que costó captarlos."],
  ["Ciclo de vida", "¿Qué error frecuente se comete al usar el modelo de ciclo de vida?",
    "Tratarlo como una secuencia inevitable y uniforme que todos los clientes recorren al mismo ritmo.",
    ["Usarlo para diagnosticar en qué etapa está cada cliente.", "Adaptar la acción comercial a cada etapa.", "Considerar que la rentabilidad cambia entre etapas."],
    "Hay clientes que pasan de la captación directamente al abandono y otros que permanecen décadas en madurez. El ciclo es un marco de diagnóstico, no una predicción."],
  ["Ciclo de vida", "¿Qué encontraron Reinartz y Kumar (2003) sobre la duración rentable de la relación?",
    "Que las características de la relación en sus fases iniciales predicen su duración y su rentabilidad posterior.",
    ["Que la duración de la relación es completamente aleatoria.", "Que solo la etapa de madurez influye en la rentabilidad.", "Que el CAC no afecta a la rentabilidad del cliente."],
    "Es el respaldo empírico de la prioridad de la etapa de acogida."],
  ["Ciclo de vida", "¿Qué objetivo tiene la etapa de cliente potencial?",
    "Cualificar su potencial y decidir si merece inversión de captación.",
    ["Aumentar su frecuencia de compra.", "Recuperarlo con una oferta específica.", "Mantener el nivel de servicio."],
    "El cliente potencial está identificado pero no ha comprado: su rentabilidad es nula, con coste de prospección."],

  // ---------------- Churn ----------------
  ["Churn", "¿Qué mide la tasa de abandono (churn rate)?",
    "La proporción de clientes que dejan de serlo en un periodo respecto de los existentes al comienzo de ese periodo.",
    ["El gasto medio en captar un cliente nuevo.", "El porcentaje de ventas que concentra la clase A.", "El número de días desde la última compra."],
    "Fórmula: churn = B / Ct, donde B son las bajas del periodo y Ct los clientes al comienzo del periodo."],
  ["Churn", "¿Por qué el churn es el primer indicador que debe calcularse?",
    "Porque de él depende la duración de la relación y, con ella, el número de periodos sobre los que se acumula el margen.",
    ["Porque es el único que no necesita datos.", "Porque sustituye al cálculo del CAC.", "Porque determina directamente la clase ABC del cliente."],
    "Sin tasa de abandono no hay valor del cliente: la vida media (n) del LTV se deduce del churn."],
  ["Churn", "¿Qué relación hay entre la tasa de retención y la de abandono?",
    "Son complementarias: retención = 1 − abandono.",
    ["Son iguales.", "Retención = 1 ÷ abandono.", "Retención = abandono × 12."],
    "Si el abandono anual es del 20 %, la retención es del 80 %."],
  ["Churn", "Bajo el supuesto de churn constante, ¿cómo se obtiene la vida media del cliente?",
    "Como el inverso de la tasa de abandono: vida media = 1 ÷ churn.",
    ["Multiplicando el churn por 100.", "Restando el churn a la retención.", "Dividiendo el CAC entre el churn."],
    "Un churn anual del 20 % implica 5 años de vida media; uno del 25 %, 4 años."],
  ["Churn", "Un abandono anual del 25 % equivale a una vida media de…",
    "4 años.",
    ["25 años.", "0,25 años.", "75 años."],
    "NO CONFUNDIR: churn y vida media son dos expresiones de la misma información, pero una es una proporción por periodo y la otra una duración. 1 ÷ 0,25 = 4 años."],
  ["Churn", "Al calcular el churn, ¿qué bajas no deben incluirse en B si se quiere una medida comparable entre periodos?",
    "Las bajas de clientes captados dentro del propio periodo.",
    ["Las bajas de clientes de clase A.", "Las bajas de clientes antiguos.", "Ninguna: se incluyen siempre todas las bajas."],
    "B y Ct deben referirse a la misma población: los clientes existentes al inicio del periodo."],
  ["Churn", "¿Qué efecto tiene calcular el churn sobre el total de clientes del año (o mezclar en el denominador clientes captados en el periodo)?",
    "Rebaja artificialmente la tasa y produce valores de cliente inflados.",
    ["Aumenta artificialmente la tasa.", "No tiene ningún efecto.", "Hace que el CAC sea negativo."],
    "ERROR FRECUENTE: un denominador mayor reduce el churn, alarga la vida media y, por tanto, infla el LTV."],
  ["Churn", "¿Por qué es «cómodo pero falso» el supuesto de churn constante?",
    "Porque el riesgo de abandono es muy alto en los primeros meses y decrece después.",
    ["Porque el churn siempre aumenta con la antigüedad.", "Porque el churn no puede calcularse cada año.", "Porque la retención siempre es del 100 % el primer año."],
    "Consecuencia: la vida media calculada como inverso del churn medio subestima la duración de quienes superan la acogida y sobrestima la de los recién captados. Solución: tasas por cohorte de antigüedad."],
  ["Churn", "Una empresa pierde el 10 % de sus clientes en el año. ¿Qué puede ocurrir con sus ingresos?",
    "Puede perder desde un 3 % hasta un 40 % de los ingresos, según quiénes se vayan.",
    ["Pierde exactamente el 10 % de sus ingresos.", "Sus ingresos no varían.", "Pierde siempre más del 50 % de sus ingresos."],
    "ERROR FRECUENTE: confundir abandono de clientes con abandono de ingresos. Conviene calcular ambas magnitudes y presentarlas juntas."],
  ["Churn", "¿Cómo debe interpretarse la vida media obtenida como 1 ÷ churn?",
    "Como la esperanza de duración de la cartera en su conjunto, no como una previsión para un cliente concreto.",
    ["Como el tiempo exacto que permanecerá cada cliente.", "Como el plazo para recuperar el CAC.", "Como la antigüedad media actual de los clientes."],
    "Es válida para valorar la cartera y comparar periodos; no para predecir cuánto permanecerá un cliente individual."],

  // ---------------- CAC ----------------
  ["CAC", "¿Cómo se calcula el coste de adquisición de clientes (CAC)?",
    "(Gastos de marketing + gastos de ventas de captación) ÷ número de clientes nuevos captados.",
    ["Ingresos totales ÷ número de clientes.", "Gastos de fidelización ÷ clientes perdidos.", "Margen bruto ÷ clientes nuevos."],
    "Diapositiva: «Basta con sumar todos los gastos de ventas y marketing y dividirlos por el cliente adquirido»."],
  ["CAC", "¿Cuál de estas partidas NO debe incluirse en el CAC?",
    "Los gastos de fidelización y retención de clientes existentes.",
    ["Las comisiones de venta asociadas a altas.", "La publicidad y las promociones de captación.", "Las herramientas y datos de prospección."],
    "Tampoco entran el servicio posventa ni el coste de producción o prestación del servicio."],
  ["CAC", "¿Cuál de estas partidas SÍ debe incluirse en el CAC?",
    "Las comisiones de venta asociadas a altas de clientes nuevos.",
    ["El servicio posventa.", "El coste de producción del producto vendido.", "El programa de puntos para clientes actuales."],
    "Deben incluirse: medios y publicidad, promociones de captación, comisiones por altas, red comercial dedicada a captación y herramientas de prospección."],
  ["CAC", "¿Qué partida considera «discutible» el temario al calcular el CAC?",
    "El gasto de marca, porque beneficia a la vez a la captación y a la retención.",
    ["Las comisiones por altas.", "Las promociones de captación.", "El coste de producción."],
    "Imputar íntegramente el gasto de marca al CAC lo distorsiona al alza, porque su efecto es a largo plazo y también ayuda a retener."],
  ["CAC", "¿Qué doble efecto tiene incluir los gastos de fidelización en el CAC?",
    "Infla el CAC y hace que las acciones de fidelización parezcan gratuitas.",
    ["Reduce el CAC y encarece la retención.", "No tiene ningún efecto sobre los indicadores.", "Aumenta el LTV de los clientes."],
    "Es el error contable más común del indicador: el numerador del CAC solo debe recoger gasto dirigido a conseguir clientes NUEVOS. Al meter la fidelización, el CAC sube artificialmente y, como ese gasto desaparece del cómputo de retención, fidelizar parece no costar nada."],
  ["CAC", "¿Por qué el CAC medio de la empresa puede impedir decidir?",
    "Porque oculta grandes diferencias entre canales; la decisión útil es el CAC por canal y el valor de los clientes que aporta cada uno.",
    ["Porque siempre es superior al LTV.", "Porque no incluye los gastos de marketing.", "Porque solo puede calcularse una vez al año."],
    "Un canal con CAC bajo que capta clientes de vida corta puede ser peor que un canal caro que capta clientes duraderos."],
  ["CAC", "Un CAC de 200 € por cliente, ¿es alto o bajo?",
    "Depende: solo adquiere significado comparado con el valor (LTV) de ese cliente.",
    ["Siempre es alto.", "Siempre es bajo.", "Es alto si supera el 20 % de las ventas."],
    "El CAC fija el umbral por debajo del cual la captación destruye valor, pero solo comparándolo con el LTV sabemos si es razonable."],

  // ---------------- LTV ----------------
  ["LTV", "¿Qué indica el CLTV o LTV?",
    "El beneficio que la empresa puede esperar de un cliente típico a lo largo de toda la relación.",
    ["El coste medio de captar un cliente nuevo.", "La facturación del cliente en el último año.", "El número de días desde la última compra."],
    "Es la magnitud que convierte la cartera en un activo valorable y permite decidir cuánto invertir en captar y retener."],
  ["LTV", "¿Cuál es la fórmula simple del LTV con duración conocida?",
    "LTV = ARPU × margen bruto × número de periodos.",
    ["LTV = ARPU × número de periodos.", "LTV = CAC × margen bruto.", "LTV = ARPU ÷ margen bruto."],
    "Si la duración se deduce del churn: LTV = (ARPU × margen) ÷ churn. Con ticket y frecuencia: LTV = ticket × frecuencia × margen × periodos."],
  ["LTV", "¿Qué es el ARPU?",
    "El ingreso medio por cliente y periodo: es un ingreso, no un margen.",
    ["El margen medio por cliente.", "El coste medio de adquisición.", "El beneficio neto por cliente."],
    "NO CONFUNDIR ARPU con margen por cliente: es el error de cálculo más frecuente del tema. Con ARPU 50 € y margen 60 %, el cliente aporta 30 € por periodo, no 50 €."],
  ["LTV", "¿Qué ocurre si calculas el LTV sobre ingresos en lugar de sobre márgenes?",
    "Lo sobrestimas sistemáticamente y acabas aceptando costes de adquisición insostenibles.",
    ["Obtienes el mismo resultado si lo haces de forma consistente.", "Lo infravaloras ligeramente.", "Obtienes directamente el LTV neto."],
    "Verdadero o falso de los apuntes: «El LTV puede calcularse indistintamente sobre ingresos o márgenes» → FALSO. El valor del cliente se construye sobre margen, nunca sobre ingresos."],
  ["LTV", "¿Qué fórmula corresponde al LTV descontado (margen M constante, retención r, tasa de descuento d, horizonte infinito)?",
    "LTV = M × r ÷ (1 + d − r).",
    ["LTV = M × (1 + d − r) ÷ r.", "LTV = M ÷ r.", "LTV = M × d × r."],
    "La versión simple suma márgenes de periodos distintos como si valieran lo mismo; la descontada reconoce que un euro futuro vale menos que uno actual."],
  ["LTV", "¿Qué es el LTV neto?",
    "El LTV menos el coste de adquisición: LTV − CAC.",
    ["El LTV más el CAC.", "El LTV sin aplicar el margen bruto.", "El LTV dividido entre el CAC."],
    "Hay que declarar siempre si se habla de LTV bruto o neto, porque circulan con el mismo nombre y difieren en el importe del CAC."],
  ["LTV", "¿Cuándo deja de ser aceptable la versión simple (sin descontar) del LTV?",
    "Cuando la vida media supera tres o cuatro años, la decisión implica un desembolso relevante o se presenta como valoración de un activo.",
    ["Nunca: la versión simple es siempre suficiente.", "Siempre que el CAC sea inferior a 100 €.", "Cuando el margen bruto supera el 50 %."],
    "La versión simple sirve para relaciones cortas y para comparar alternativas entre sí (el sesgo afecta a todas por igual)."],
  ["LTV", "A medida que aumenta la vida media del cliente, el LTV simple y el descontado…",
    "…divergen cada vez más.",
    ["…convergen hasta coincidir.", "…no cambian.", "…se vuelven negativos."],
    "Verdadero o falso de los apuntes: «convergen a medida que aumenta la vida media» → FALSO. Cuanto más larga la relación, más pesan los márgenes lejanos que el descuento penaliza."],
  ["LTV", "Si el ticket medio sube un 10 % y la frecuencia de compra un 20 %, ¿cuánto aumenta el LTV (resto constante)?",
    "Un 32 %.",
    ["Un 30 %.", "Un 20 %.", "Un 10 %."],
    "Las palancas actúan de forma MULTIPLICATIVA: 1,10 × 1,20 = 1,32. Es el ejercicio 11.4 (LTV de 800 € a 1.056 €)."],
  ["LTV", "¿Por qué desarrollar la cartera (más ticket y frecuencia) suele rendir más por euro que captar?",
    "Porque actúa sobre clientes cuyo coste de adquisición ya se ha pagado.",
    ["Porque los clientes actuales no tienen margen.", "Porque captar no tiene coste.", "Porque reduce el ARPU."],
    "El margen adicional se obtiene con una inversión marginal muy inferior a la de captar."],
  ["LTV", "¿Cuál de estos es un error frecuente en el cálculo del LTV?",
    "Omitir el coste de servir al cliente, que en clientes intensivos en atención puede absorber todo el margen bruto.",
    ["Calcularlo sobre márgenes.", "Descontar los flujos en relaciones largas.", "Declarar si es bruto o neto."],
    "Otros errores: usar ingresos, aplicar la vida media de la cartera a un cliente concreto, no descontar, extrapolar sin límite y confundir LTV bruto y neto."],

  // ---------------- LTV/CAC ----------------
  ["LTV/CAC", "¿Qué mide la relación LTV/CAC?",
    "Cuántas veces se recupera la inversión de captación a lo largo de la relación.",
    ["El número de clientes captados por euro invertido.", "El porcentaje de clientes perdidos.", "El tiempo que tarda en recuperarse el CAC."],
    "Es el indicador de referencia para juzgar la sostenibilidad de un modelo de crecimiento."],
  ["LTV/CAC", "¿Cuál es el umbral convencional de sostenibilidad del cociente LTV/CAC?",
    "Alrededor de 3.",
    ["Exactamente 1.", "Alrededor de 10.", "0,5."],
    "Es una convención práctica del sector de la suscripción, no un resultado teórico: como el LTV se calcula sobre margen bruto y no incluye costes de estructura, se necesita un múltiplo holgado."],
  ["LTV/CAC", "¿Por qué un cociente LTV/CAC muy superior a 5 no es necesariamente una buena noticia?",
    "Porque probablemente indica infrainversión en captación: se renuncia a clientes rentables.",
    ["Porque significa que la captación destruye valor.", "Porque implica que el churn es del 100 %.", "Porque el CAC está mal calculado siempre."],
    "El objetivo no es maximizar el cociente, sino situarlo en un tramo sostenible mientras se maximiza el valor absoluto de la cartera. V/F de los apuntes: «LTV/CAC de 8 indica captación óptima» → FALSO."],
  ["LTV/CAC", "¿Qué decisión típica corresponde a un cociente LTV/CAC entre 1 y 3?",
    "Crecimiento prudente, dando prioridad a mejorar la retención o reducir el CAC.",
    ["Detener el crecimiento inmediatamente.", "Aumentar mucho el gasto de captación.", "Desvincular a todos los clientes."],
    "El modelo se recupera, pero el margen de seguridad es insuficiente para absorber costes de estructura y errores de estimación."],
  ["LTV/CAC", "¿Qué indica un cociente LTV/CAC inferior a 1?",
    "Cada cliente cuesta más de lo que aportará: la captación destruye valor y hay que corregir margen, retención o CAC.",
    ["El modelo es muy saludable.", "Hay infrainversión en captación.", "Es el umbral convencional de sostenibilidad."],
    "Es el caso del ejercicio 11.3 (cocientes de 0,79 y 0,90)."],
  ["LTV/CAC", "¿Qué mide el periodo de recuperación del CAC (payback) y cómo se calcula?",
    "El tiempo hasta que el margen acumulado iguala el CAC: CAC ÷ margen por periodo.",
    ["La rentabilidad total del cliente: LTV ÷ CAC.", "La duración del cliente: 1 ÷ churn.", "El ingreso por cliente: ARPU × periodos."],
    "El cociente LTV/CAC mide rentabilidad; el payback mide riesgo y necesidad de financiación. Dos empresas con el mismo cociente pueden recuperar su CAC en 4 o en 30 meses."],
  ["LTV/CAC", "Cuando el cociente LTV/CAC está próximo a 1, ¿qué palanca suele ser la eficaz?",
    "Reducir el coste de captación o aumentar el margen unitario, no la retención.",
    ["Aumentar la retención exclusivamente.", "Aumentar el gasto en captación.", "Ignorar el cociente y mirar la facturación."],
    "Ejercicio 11.2: para pasar de 1,03 a 4 habría que alargar la vida del cliente de 3 a casi 12 años (+289 %), algo inviable."],
  ["LTV/CAC", "Canal A: CAC 300 €, LTV 400 €. Canal B: CAC 400 €, LTV 648 €. ¿Cuál debe priorizarse?",
    "El canal B: mayor cociente (1,62 vs 1,33) y mayor LTV neto (248 € vs 100 €), pese a su CAC más alto.",
    ["El canal A, porque tiene el CAC más bajo.", "Ambos por igual, porque los dos tienen cociente mayor que 1.", "Ninguno, porque los dos superan el umbral de 5."],
    "Ejercicio 11.5. Lección: el canal más barato no es el mejor canal. Los canales se comparan por valor neto por cliente y periodo de recuperación."],
  ["LTV/CAC", "¿Qué error se comete al presentar un LTV/CAC sin declarar cómo se ha calculado el LTV?",
    "Con ingresos, sin descontar y con vida media optimista, casi cualquier modelo supera el umbral de 3.",
    ["Ninguno: el cociente es objetivo.", "Que el cociente siempre sale menor que 1.", "Que se confunde con la tasa de retención."],
    "El indicador solo es informativo si va acompañado de sus supuestos."],
  ["LTV/CAC", "Dos canales tienen el mismo LTV/CAC, pero uno recupera el CAC en 4 meses y otro en 30. ¿Qué conclusión es correcta?",
    "Su situación financiera es distinta: el de 30 meses exige más financiación y asume más riesgo.",
    ["Son exactamente equivalentes.", "El de 30 meses es mejor porque el cliente dura más.", "El payback no es relevante si el cociente es igual."],
    "El periodo de recuperación es el complemento necesario del cociente."],

  // ---------------- RFM ----------------
  ["RFM", "¿Qué significan las letras RFM?",
    "Recencia, frecuencia y valor monetario.",
    ["Rentabilidad, fidelidad y margen.", "Retención, facturación y mercado.", "Recuperación, frecuencia y margen bruto."],
    "Son tres variables observables que cualquier registro de ventas contiene."],
  ["RFM", "En RFM, ¿qué mide la recencia y cómo se puntúa?",
    "Los días desde la última compra: menos días, mejor puntuación.",
    ["El número de compras: más compras, mejor puntuación.", "El importe acumulado: más importe, mejor puntuación.", "Los días desde la última compra: más días, mejor puntuación."],
    "La recencia indica si el cliente sigue «vivo» y es la dimensión con mayor poder predictivo de respuesta inmediata."],
  ["RFM", "En RFM, ¿qué predice la frecuencia?",
    "El grado de hábito y de vinculación con la empresa.",
    ["La capacidad de gasto.", "La probabilidad de seguir activo.", "El coste de adquisición."],
    "R → si está vivo; F → si tiene hábito; M → cuánto pesa (capacidad de gasto y aportación)."],
  ["RFM", "¿Qué ventaja principal tiene el análisis RFM?",
    "Funciona solo con el registro de transacciones, sin necesidad de datos de margen por cliente.",
    ["Incorpora el margen y el coste de servir.", "Calcula el valor exacto del cliente.", "Sustituye al LTV aunque haya datos de margen."],
    "Su limitación es justamente que no incorpora margen ni coste de servir, y que la suma agregada pierde información."],
  ["RFM", "En la puntuación RFM por quintiles, ¿qué se hace?",
    "Ordenar la cartera por cada dimensión, dividirla en cinco grupos del 20 % y puntuar de 5 (mejor) a 1 (peor).",
    ["Dividir la cartera en tres grupos del 33 % y puntuar de 3 a 1.", "Asignar 5 puntos a los clientes con más de 5 compras.", "Puntuar de 1 (mejor) a 10 (peor)."],
    "Fases: ordenar → dividir en quintiles → puntuar 5–1 → sumar R + F + M y ordenar."],
  ["RFM", "¿Entre qué valores oscila la puntuación RFM agregada (R + F + M)?",
    "Entre 3 y 15.",
    ["Entre 0 y 15.", "Entre 1 y 5.", "Entre 3 y 125."],
    "Cada dimensión va de 1 a 5, así que la suma va de 3 (1+1+1) a 15 (5+5+5)."],
  ["RFM", "¿Qué ventaja tiene puntuar por quintiles en lugar de por umbrales absolutos?",
    "Se adapta automáticamente a la distribución real de la cartera sin recalibrar los cortes cada año.",
    ["Garantiza que todos los clientes obtengan 5 puntos.", "Elimina la necesidad de ordenar la cartera.", "Permite incorporar el margen bruto."],
    "Al puntuar por posición relativa, la segmentación evoluciona con la cartera."],
  ["RFM", "Con 10 clientes, ¿cuántos clientes forman cada quintil?",
    "Dos.",
    ["Cinco.", "Uno.", "Diez."],
    "Cinco quintiles del 20 %: con 10 clientes, 2 por grupo; con 15 clientes, 3 por grupo."],
  ["RFM", "En el ejercicio resuelto del temario, ¿cómo se resuelven los empates (p. ej., dos clientes con 24 días)?",
    "Por el orden de la lista, por lo que pueden recibir puntuaciones distintas.",
    ["Se les da a ambos la puntuación máxima.", "Se excluyen del análisis.", "Se les da a ambos un 3."],
    "Por eso en el ejercicio de 15 clientes dos clientes con 24 días reciben R = 4 y R = 3."],
  ["RFM", "Un cliente presenta el patrón R1-F5-M4. ¿Qué significa y qué acción exige?",
    "Abandono en curso de un cliente con hábito y valor alto: contacto inmediato y averiguar la causa.",
    ["Cliente nuevo: acción de acogida.", "Cliente de bajo valor: no destinar recursos.", "Mejor cliente de la cartera: mantener sin cambios."],
    "Caso 001-003 del temario: cinco compras e importe alto, pero 356 días sin comprar. No es un cliente de bajo valor, es un abandono en curso.",
    "Valor monetario alto + recencia baja = abandono en curso, no cliente de bajo valor. Es la máxima prioridad de retención."],
  ["RFM", "Un cliente presenta el patrón R5-F1-M1. ¿Qué acción corresponde?",
    "Acogida y activación para provocar una segunda compra a bajo coste.",
    ["Descartarlo por su baja puntuación.", "Recuperación urgente con oferta agresiva.", "Tratarlo como el mejor cliente de la cartera."],
    "Recencia máxima con una sola compra y poco importe: cliente nuevo o de compra única muy reciente. Está vivo y en fase de acogida: activación, no descarte."],
  ["RFM", "Un cliente presenta R2-F1-M1, la peor puntuación de la cartera. ¿Qué indica el temario?",
    "No destinar recursos de retención (como mucho, reactivación de coste mínimo).",
    ["Máxima prioridad de retención.", "Ofrecerle un gestor personal.", "Clasificarlo automáticamente como cliente A."],
    "Es el caso 001-012: peor en las tres dimensiones."],
  ["RFM", "Un cliente tiene R2-F5-M2: compra muy a menudo pero importes pequeños. ¿Qué acción es la adecuada?",
    "Elevar el ticket medio.",
    ["Aumentar la frecuencia de compra.", "Desvincularlo.", "Acción de acogida de cliente nuevo."],
    "Caso 001-044: ya tiene hábito; su margen de mejora está en el importe por compra."],
  ["RFM", "Un cliente tiene R3-F1-M5: importe muy alto en muy pocas compras. ¿Qué indica el temario?",
    "Es un comprador de operación grande y esporádica: no tratarlo como poco interesante; contacto personalizado y prioridad fijada por importe.",
    ["Es un cliente de escaso interés por su frecuencia.", "Es un cliente nuevo en fase de acogida.", "Debe pasar a clase D."],
    "ERROR FRECUENTE: descartar clientes por frecuencia baja en sectores de compra esporádica (bienes duraderos, obra, equipamiento)."],
  ["RFM", "Dos clientes tienen la misma puntuación RFM agregada. ¿Requieren la misma acción comercial?",
    "No necesariamente: la suma ordena el esfuerzo, pero el patrón de las tres cifras determina el tipo de acción.",
    ["Sí, siempre.", "Sí, si la suma es mayor que 9.", "No, porque la suma RFM no se puede calcular."],
    "Ejemplo: 001-044 (R2-F5-M2) y 001-120 (R3-F1-M5) suman 9 y exigen acciones opuestas: elevar ticket frente a estabilizar el ritmo de compra."],
  ["RFM", "¿Qué demostraron Fader, Hardie y Lee (2005) sobre el RFM?",
    "Que contiene información predictiva, pero la suma por quintiles pierde parte de ella y puede ordenar mal a los clientes; proponen curvas de isovalor.",
    ["Que el RFM no tiene ningún poder predictivo.", "Que el RFM sustituye siempre al LTV.", "Que la frecuencia es la única dimensión relevante."],
    "Conclusión práctica: RFM es excelente para priorizar cuando no hay datos de margen, pero no sustituye al cálculo del valor cuando sí los hay."],
  ["RFM", "Un cliente con frecuencia de compra baja, ¿es siempre un cliente de escaso interés?",
    "No: en sectores de compra esporádica la frecuencia baja es normal y no indica desafección.",
    ["Sí, siempre.", "Sí, salvo que sea cliente nuevo.", "Sí, porque su R siempre será 1."],
    "V/F de los apuntes → FALSO. Aplicar el mismo criterio de puntuación en sectores de compra frecuente y esporádica produce clasificaciones sin sentido."],
  ["RFM", "R5-F5-M5: ¿qué acción recomienda el temario?",
    "Mantener el nivel de servicio, proteger la relación y desarrollar venta cruzada, sin descuentos innecesarios.",
    ["Recuperación urgente.", "Acogida de cliente nuevo.", "Reducir el nivel de servicio para ahorrar costes."],
    "Es el mejor cliente posible: compra reciente, frecuente y de importe alto."],
  ["RFM", "R2-F4-M4: ¿qué lectura corresponde?",
    "Buen cliente cuya recencia empieza a deteriorarse: acción preventiva de retención antes de que se agrave.",
    ["Cliente nuevo que hay que activar.", "Cliente perdido sin interés.", "Mejor cliente de la cartera sin ningún riesgo."],
    "Ejercicio 16 e): la recencia es la señal temprana de riesgo."],

  // ---------------- ABC ----------------
  ["ABC", "¿En qué principio se apoya la clasificación ABC de clientes?",
    "En el principio de Pareto (ley del 20/80).",
    ["En la regla de que todos los clientes venden lo mismo.", "En la recencia de la última compra.", "En el coste de adquisición de cada canal."],
    "Alrededor del 20 % de los clientes concentra el 80 % de las ventas, y el 80 % restante aporta el 20 %."],
  ["ABC", "¿Qué caracteriza a la clase A en la clasificación ABC por ventas?",
    "≈ 20 % de los clientes y ≈ 80 % de las ventas: el segmento más importante en valor de compra.",
    ["≈ 30 % de los clientes y ≈ 15 % de las ventas.", "≈ 50 % de los clientes y ≈ 5 % de las ventas.", "Clientes con margen negativo."],
    "Acción (en ABCD): máxima prioridad, atención personalizada, contacto frecuente y protección frente a la competencia."],
  ["ABC", "¿Qué caracteriza a la clase B?",
    "≈ 30 % de los clientes y ≈ 15 % de las ventas: segmento intermedio con potencial de promoción a A.",
    ["≈ 20 % de los clientes y ≈ 80 % de las ventas.", "≈ 50 % de los clientes y ≈ 5 % de las ventas.", "Clientes con margen negativo."],
    "Acción: desarrollo mediante venta cruzada y aumento de frecuencia para promocionarlos a clase A."],
  ["ABC", "¿Qué caracteriza a la clase C?",
    "≈ 50 % de los clientes y ≈ 5 % de las ventas: mayoría numérica con aportación reducida.",
    ["≈ 20 % de los clientes y ≈ 80 % de las ventas.", "≈ 30 % de los clientes y ≈ 15 % de las ventas.", "Clientes con margen negativo."],
    "Acción: mantenimiento eficiente con canales de bajo coste, autoservicio y automatización del contacto."],
  ["ABC", "¿Cómo se construye la clasificación ABC por facturación?",
    "Se ordenan los clientes por facturación descendente, se acumula el % de ventas y se corta A en ≈ 80 % y B en ≈ 95 %; el resto es C.",
    ["Se ordenan por antigüedad y se divide en tres grupos iguales.", "Se ordenan por recencia y se corta en 20 % y 50 %.", "Se asigna A a los clientes con más de 5 compras."],
    "Regla del ejercicio 17: un cliente pertenece a la clase en la que estaba el acumulado ANTES de incluirlo."],
  ["ABC", "¿Qué añade la clasificación ABCD por margen frente a la ABC por ventas?",
    "Se aplica al margen bruto y añade la clase D, que agrupa a los clientes con margen negativo.",
    ["Añade una clase D para los clientes con menor facturación.", "Sustituye el margen por la recencia.", "Añade una clase D para los clientes nuevos."],
    "Los clientes D, con alta probabilidad, suponen una pérdida de esfuerzo y de dinero."],
  ["ABC", "¿Qué acción recomienda el temario para la clase D?",
    "Revisar condiciones, reducir el coste de servicio y, en último término, desvinculación ordenada.",
    ["Máxima prioridad y atención personalizada.", "Desvincular inmediatamente a todos.", "Aumentar los descuentos para fidelizarlos."],
    "Antes de desvincular deben recorrerse los cinco pasos de la desinversión (apartado 15)."],
  ["ABC", "Un cliente es clase A por facturación pero D por margen. ¿Qué suele indicar?",
    "Un problema de política de precios y de servicio (descuentos, plazos, servicio intensivo), no necesariamente del cliente.",
    ["Que el cálculo está mal hecho, porque es imposible.", "Que debe ser expulsado inmediatamente.", "Que su LTV es infinito."],
    "La clasificación por ventas y por margen no coinciden; cuando difieren de forma sistemática, el problema está en la política de la empresa (V/F 8 → FALSO que ordenen igual)."],
  ["ABC", "¿Cómo deben tratarse las proporciones 80-15-5 y 20-30-50 del ABC?",
    "Como órdenes de magnitud convencionales: la concentración real varía entre sectores y debe calcularse con datos propios.",
    ["Como reglas exactas que se cumplen en todas las empresas.", "Como límites legales.", "Como un resultado teórico demostrado."],
    "En distribución industrial puede darse un 90 % de ventas en el 10 % de los clientes; en comercio minorista la distribución es mucho más plana."],
  ["ABC", "¿Por qué es un error tratar la clase C como un conjunto homogéneo sin interés?",
    "Porque mezcla clientes nuevos, clientes pequeños por naturaleza y clientes en declive, que exigen acciones opuestas.",
    ["Porque la clase C concentra el 80 % de las ventas.", "Porque todos los clientes C tienen margen negativo.", "Porque la clase C siempre es la más rentable."],
    "Activación (nuevos), eficiencia (pequeños) y recuperación (declive). Solo se distinguen cruzando el ABC con la antigüedad y la recencia."],
  ["ABC", "¿Cuál es la principal limitación del análisis ABC/ABCD?",
    "Es estático y retrospectivo: no dice nada del futuro del cliente.",
    ["Exige conocer la tasa de descuento.", "No puede calcularse sin datos de recencia.", "Solo funciona con menos de 10 clientes."],
    "Por eso conviene cruzarlo con el RFM o el LTV."],
  ["ABC", "¿Qué mostraron Kaplan y Narayanan (2001) sobre la rentabilidad por cliente?",
    "Que con costes basados en actividades aparece una fracción significativa de clientes que destruyen margen (clase D), invisible si los costes se reparten proporcionalmente a las ventas.",
    ["Que todos los clientes son igual de rentables.", "Que la clase A siempre es la más rentable por margen.", "Que el ABC por ventas y por margen coinciden siempre."],
    "El tratamiento riguroso exige asignar a cada cliente su coste de servir, no solo el coste del producto."],
  ["ABC", "¿Por qué aplicar a los clientes C el mismo protocolo de visitas que a los A no es «equidad»?",
    "Porque es una asignación de recursos que perjudica a los clientes que sostienen el negocio.",
    ["Porque los clientes C no pueden recibir visitas.", "Porque la ley lo prohíbe.", "Porque los clientes A no necesitan atención."],
    "La utilidad inmediata del ABC es dimensionar el esfuerzo comercial: frecuencia de visita, interlocución y capacidad de decisión se concentran en A; C se atiende por canales de bajo coste."],

  // ---------------- Desinversión ----------------
  ["Desinversión", "¿Cuál es el PRIMER paso antes de plantear desinvertir en un cliente aparentemente no rentable?",
    "Verificar que la no rentabilidad es real y no un artefacto del reparto de costes.",
    ["Comunicarle la baja de inmediato.", "Subirle el precio un 50 %.", "Pasarlo directamente a clase D sin más análisis."],
    "Un cliente puede parecer deficitario solo porque se le imputan costes de estructura proporcionales a su facturación."],
  ["Desinversión", "¿Cuál es el orden correcto de los pasos antes de desvincular a un cliente?",
    "Verificar que es real → comprobar que es persistente → agotar correcciones → valorar su valor indirecto → desvincular.",
    ["Desvincular → verificar → corregir → valorar.", "Valorar su valor indirecto → desvincular → verificar.", "Agotar correcciones → desvincular → verificar que es real."],
    "Son los cinco requisitos del apartado 15."],
  ["Desinversión", "¿Por qué hay que comprobar que la no rentabilidad es persistente?",
    "Porque un cliente en su primer año es deficitario por construcción (aún no ha amortizado su CAC).",
    ["Porque la rentabilidad nunca cambia.", "Porque los clientes antiguos siempre son rentables.", "Porque así lo exige la contabilidad."],
    "Conecta con el ciclo de vida: captación y acogida tienen rentabilidad negativa."],
  ["Desinversión", "¿Qué alternativas de corrección deben agotarse antes de renunciar a un cliente?",
    "Revisar precios y condiciones, reducir el coste de servirlo, eliminar prestaciones no valoradas o exigir volúmenes mínimos.",
    ["Aumentar sus descuentos.", "Asignarle un gestor personal adicional.", "Ninguna: hay que desvincularlo directamente."],
    "Ejercicio 19: subiendo el precio un 8 % o reduciendo el coste de servir un 30 %, un cliente con −2.500 € pasa a ser rentable."],
  ["Desinversión", "¿Qué «valor indirecto» de un cliente debe valorarse antes de desvincularlo?",
    "Su capacidad de referencia y prescripción, imagen, absorción de capacidad ociosa o información de mercado.",
    ["Solo su facturación del último año.", "Su recencia RFM.", "El CAC que costó captarlo."],
    "Algunas cuentas se mantienen por referencia sectorial, acceso a un canal o absorción de capacidad: la decisión debe ser explícita y cuantificada."],
  ["Desinversión", "Según el temario, ¿qué significa «desinvertir» en un cliente?",
    "Ajustar el nivel de servicio y las condiciones a su aportación real, no necesariamente expulsarlo.",
    ["Romper siempre la relación de forma inmediata.", "Aumentar la inversión en él.", "Trasladarlo a la clase A."],
    "En la práctica: retirar el descuento, suprimir la visita, trasladar la atención a autoservicio. La mayoría de clientes de margen negativo pasan a margen positivo pequeño."],
  ["Desinversión", "«Todo cliente de margen negativo debe ser desvinculado». ¿Verdadero o falso?",
    "Falso: antes hay que verificar, corregir y valorar su valor indirecto; solo una minoría exige la ruptura.",
    ["Verdadero, siempre.", "Verdadero, si es cliente nuevo.", "Verdadero, si su RFM es inferior a 9."],
    "V/F 10 de los apuntes."],
  ["Desinversión", "¿Qué error se comete al ejecutar una desvinculación sin analizar su forma?",
    "Ignorar el efecto reputacional: un cliente mal despedido puede costar más que el margen negativo que se quería eliminar.",
    ["Ninguno: la forma no importa.", "Que aumenta el CAC de forma automática.", "Que el cliente pasa a clase A."],
    "La forma de la retirada importa tanto como la decisión."],
  ["Desinversión", "Diapositiva del tema: «Es imprescindible priorizar la calidad de la cartera para saber en qué momento…»",
    "…invitar a marcharse a los clientes que no son rentables.",
    ["…captar el mayor número de clientes posible.", "…aplicar descuentos a toda la cartera.", "…dejar de medir la rentabilidad."],
    "Los apuntes matizan: solo puede sostenerse con una medición fiable de la rentabilidad por cliente; sin ella es una arbitrariedad."],
];

for (const [category, text, correct, distractors, explanation, remember] of concepts) {
  addQuestion(category, text, correct, distractors, explanation, remember);
}

/* --------------------------------------------------------------------------
   2. Cálculos: churn, retención y vida media
   [clientes al inicio, bajas, periodo, qué se pregunta]
   -------------------------------------------------------------------------- */

const churnCases = [
  [8000, 1400, "año", "churn"], [8000, 1400, "año", "vida"],
  [5000, 600, "año", "retencion"], [5000, 600, "año", "vida"],
  [2400, 96, "mes", "churn"], [2400, 96, "mes", "vida"],
  [12000, 2760, "año", "churn"], [1400, 310, "año", "retencion"],
  [10000, 1800, "año", "vida"], [3200, 640, "año", "vida"],
  [600, 150, "año", "churn"], [4000, 200, "mes", "vida"],
];

for (const [initial, lost, period, ask] of churnCases) {
  const churn = lost / initial;
  const periodPlural = period === "año" ? "años" : "meses";
  const base = `Una empresa comienza el ${period} con ${num(initial, 0)} clientes y pierde ${num(lost, 0)} durante ese ${period}.`;
  const steps = `Churn = ${num(lost, 0)} ÷ ${num(initial, 0)} = ${pct(churn * 100)}. Retención = 1 − churn = ${pct((1 - churn) * 100)}. Vida media = 1 ÷ ${num(churn, 3)} = ${num(1 / churn, 2)} ${periodPlural}.`;
  if (ask === "churn") {
    addQuestion("Churn", `${base} ¿Cuál es su tasa de abandono?`,
      pct(churn * 100),
      [pct((1 - churn) * 100), pct((lost / (initial - lost)) * 100), pct((lost / (initial + lost)) * 100), pct(churn * 100 + 5)],
      steps + " Ojo: el denominador son los clientes al INICIO del periodo.");
  } else if (ask === "retencion") {
    addQuestion("Churn", `${base} ¿Cuál es su tasa de retención?`,
      pct((1 - churn) * 100),
      [pct(churn * 100), pct(((initial - lost) / (initial + lost)) * 100), pct((1 - churn) * 100 - 5)],
      steps);
  } else {
    addQuestion("Churn", `${base} Suponiendo churn constante, ¿cuál es la vida media esperada del cliente?`,
      `${num(1 / churn, 2)} ${periodPlural}`,
      [`${num(churn * 100, 2)} ${periodPlural}`, `${num(1 / (1 - churn), 2)} ${periodPlural}`, `${num(1 / churn + 2, 2)} ${periodPlural}`],
      steps + " Error típico: confundir el porcentaje de abandono con una duración.");
  }
}

addQuestion("Churn", "Una aseguradora estima que la vida media de sus clientes es de 5 años. ¿Qué tasa de abandono anual implica?",
  "20 %", ["5 %", "50 %", "80 %"],
  "Churn = 1 ÷ vida media = 1 ÷ 5 = 0,20 → 20 %. Con 3.200 clientes cabría esperar 640 bajas (ejercicio 2).");
addQuestion("Churn", "Si un programa de retención reduce el abandono anual del 20 % al 16 %, ¿cuál es la nueva vida media?",
  "6,25 años", ["5 años", "16 años", "4 años"],
  "Vida media = 1 ÷ 0,16 = 6,25 años: 1,25 años más que con el 20 % (un 25 % de aumento). Ejercicio 2 c).");
addQuestion("Churn", "Con un churn mensual constante del 4 % (retención 0,96), ¿qué proporción de clientes seguirá activa dentro de un año?",
  "≈ 61,3 %", ["52 %", "96 %", "48 %"],
  "Proporción activa = 0,96¹² = 0,6127 → 61,3 %. No es 100 − 12 × 4 = 52 %, porque cada mes se pierde el 4 % de los que quedan. Es solo una aproximación: el churn real es mayor al principio y tiene estacionalidad.");
addQuestion("Churn", "Una empresa empieza con 10.000 clientes, capta 2.500 y pierde 1.800. ¿Cuál es su crecimiento neto?",
  "+700 clientes (+7 %)", ["+2.500 clientes", "−1.800 clientes", "+4.300 clientes"],
  "Crecimiento neto = altas − bajas = 2.500 − 1.800 = +700 (7 % sobre 10.000). El churn sigue siendo 1.800 ÷ 10.000 = 18 % (ejercicio integrador 20).");

/* --------------------------------------------------------------------------
   3. Cálculos: CAC
   [marketing, ventas, de ellos fidelización (dentro de marketing), clientes nuevos]
   -------------------------------------------------------------------------- */

const cacCases = [
  [180000, 120000, 0, 1500], [90000, 60000, 12000, 500], [40000, 20000, 6000, 270],
  [75000, 45000, 15000, 350], [24000, 16000, 0, 160], [120000, 80000, 20000, 900],
  [50000, 30000, 8000, 360], [33000, 27000, 0, 240],
];

for (const [marketing, sales, loyalty, newClients] of cacCases) {
  const acquisition = marketing - loyalty + sales;
  const cac = acquisition / newClients;
  const loyaltyText = loyalty ? ` De los gastos de marketing, ${money(loyalty)} corresponden a acciones de fidelización de clientes que ya lo eran.` : "";
  addQuestion("CAC",
    `Una empresa gasta ${money(marketing)} en marketing y ${money(sales)} en ventas de captación, y consigue ${num(newClients, 0)} clientes nuevos.${loyaltyText} ¿Cuál es su CAC correcto?`,
    money(cac),
    [money((marketing + sales) / newClients), money(marketing / newClients), money(sales / newClients), money(cac * 1.25)],
    `Gasto de captación = ${money(marketing)}${loyalty ? ` − ${money(loyalty)}` : ""} + ${money(sales)} = ${money(acquisition)}. CAC = ${money(acquisition)} ÷ ${num(newClients, 0)} = ${money(cac)}.${loyalty ? " La fidelización de clientes existentes NO entra en el CAC: incluirla lo inflaría." : ""}`);
}

addQuestion("CAC", "Online: 40.000 € y 250 clientes. Ferias: 54.000 € y 180 clientes. Telemarketing: 21.000 € y 70 clientes. ¿Cuál es el CAC medio de la empresa?",
  "230 €", ["253,33 €", "300 €", "160 €"],
  "CAC medio = (40.000 + 54.000 + 21.000) ÷ (250 + 180 + 70) = 115.000 ÷ 500 = 230 €. No es la media simple de los tres CAC (160, 300 y 300 → 253,33 €). Además, el CAC medio oculta que online cuesta casi la mitad.");
addQuestion("CAC", "En el ejemplo anterior (online 160 €, ferias 300 €, telemarketing 300 €), ¿qué falta para decidir cómo reasignar el presupuesto?",
  "El LTV de los clientes de cada canal y si el canal online admite más inversión sin encarecerse.",
  ["Nada: hay que pasar todo el presupuesto a online.", "Solo el número de vendedores.", "El churn de la competencia."],
  "El CAC por sí solo no basta: un canal barato con clientes de vida corta puede ser peor. Ejercicio 5 c).");

/* --------------------------------------------------------------------------
   4. Cálculos: LTV
   -------------------------------------------------------------------------- */

// LTV simple: [ARPU, margen, periodos, unidad]
const ltvSimple = [
  [50, 0.6, 24, "mes"], [300, 0.4, 3, "año"], [25, 0.7, 18, "mes"], [80, 0.45, 30, "mes"],
  [40, 0.5, 20, "mes"], [45, 0.6, 24, "mes"], [60, 0.35, 36, "mes"], [1200, 0.25, 5, "año"],
];
for (const [arpu, margin, periods, unit] of ltvSimple) {
  const ltv = arpu * margin * periods;
  const plural = unit === "mes" ? "meses" : "años";
  addQuestion("LTV",
    `Un cliente genera un ingreso medio (ARPU) de ${money(arpu)} al ${unit}, con un margen bruto del ${pct(margin * 100, 0)} y una permanencia de ${periods} ${plural}. ¿Cuál es su LTV simple?`,
    money(ltv),
    [money(arpu * periods), money(arpu * margin), money(arpu * (1 - margin) * periods), money(ltv * 1.2)],
    `Margen por periodo = ${money(arpu)} × ${num(margin, 2)} = ${money(arpu * margin)}. LTV = ${money(arpu * margin)} × ${periods} = ${money(ltv)}. Error típico: usar el ingreso (${money(arpu * periods)}) en lugar del margen.`);
}

// LTV a partir del churn: [ARPU, margen, churn por periodo, unidad]
const ltvChurn = [
  [40, 0.55, 0.025, "mensual"], [60, 0.5, 0.05, "mensual"], [30, 0.65, 0.04, "mensual"],
  [100, 0.3, 0.2, "anual"], [20, 0.8, 0.02, "mensual"], [500, 0.4, 0.25, "anual"],
];
for (const [arpu, margin, churn, unit] of ltvChurn) {
  const marginPerPeriod = arpu * margin;
  const life = 1 / churn;
  const ltv = marginPerPeriod * life;
  const plural = unit === "mensual" ? "meses" : "años";
  addQuestion("LTV",
    `ARPU ${unit} de ${money(arpu)}, margen bruto del ${pct(margin * 100, 0)} y tasa de abandono ${unit} del ${pct(churn * 100)}. ¿Cuál es el LTV simple?`,
    money(ltv),
    [money(arpu * life), money(marginPerPeriod * churn * 100), money(marginPerPeriod * (1 - churn) * 10), money(marginPerPeriod)],
    `Vida media = 1 ÷ ${num(churn, 3)} = ${num(life, 2)} ${plural}. Margen por periodo = ${money(arpu)} × ${num(margin, 2)} = ${money(marginPerPeriod)}. LTV = ${money(marginPerPeriod)} × ${num(life, 2)} = ${money(ltv)} (equivale a margen ÷ churn).`);
}

// LTV con ticket y frecuencia: [ticket, compras/año, margen, años]
const ltvTicket = [[80, 5, 0.5, 4], [120, 4, 0.35, 6], [88, 6, 0.5, 4], [45, 10, 0.4, 3], [200, 2, 0.3, 5]];
for (const [ticket, frequency, margin, years] of ltvTicket) {
  const annual = ticket * frequency * margin;
  const ltv = annual * years;
  addQuestion("LTV",
    `Ticket medio de ${money(ticket)}, ${frequency} compras al año, margen bruto del ${pct(margin * 100, 0)} y vida útil de ${years} años. ¿Cuál es el LTV?`,
    money(ltv),
    [money(ticket * frequency * years), money(ticket * margin * years), money(annual), money(ltv * 1.1)],
    `Margen anual = ${money(ticket)} × ${frequency} × ${num(margin, 2)} = ${money(annual)}. LTV = ${money(annual)} × ${years} = ${money(ltv)}.`);
}

// LTV descontado: [margen por periodo M, retención r, descuento d, unidad]
const ltvDiscount = [[22, 0.975, 0.01, "mensual"], [200, 0.8, 0.1, "anual"], [144, 0.82, 0.08, "anual"], [30, 0.95, 0.01, "mensual"], [100, 0.75, 0.1, "anual"]];
for (const [margin, retention, discount, unit] of ltvDiscount) {
  const ltv = (margin * retention) / (1 + discount - retention);
  const simple = margin / (1 - retention);
  addQuestion("LTV",
    `Margen ${unit} constante por cliente de ${money(margin)}, retención ${unit} del ${pct(retention * 100)} y tasa de descuento ${unit} del ${pct(discount * 100)}. ¿Cuál es el LTV descontado?`,
    money(ltv),
    [money(simple), money(margin / (1 + discount - retention)), money(margin * retention / (1 - retention)), money(ltv * 1.15)],
    `LTV = M × r ÷ (1 + d − r) = ${money(margin)} × ${num(retention, 3)} ÷ (1 + ${num(discount, 2)} − ${num(retention, 3)}) = ${money(margin * retention)} ÷ ${num(1 + discount - retention, 3)} = ${money(ltv)}. El LTV simple sería ${money(simple)}: descontar reduce el valor porque un euro futuro vale menos.`);
}

// LTV neto: [ARPU, margen, periodos, CAC]
const ltvNet = [[40, 0.55, 40, 480], [80, 0.45, 30, 360], [40, 0.5, 20, 300], [45, 0.6, 24, 400], [60, 0.5, 20, 350]];
for (const [arpu, margin, periods, cac] of ltvNet) {
  const ltv = arpu * margin * periods;
  addQuestion("LTV",
    `ARPU mensual ${money(arpu)}, margen bruto ${pct(margin * 100, 0)}, permanencia ${periods} meses y CAC ${money(cac)}. ¿Cuál es el LTV NETO?`,
    money(ltv - cac),
    [money(ltv), money(ltv + cac), money(arpu * periods - cac), money(cac - arpu * margin)],
    `LTV bruto = ${money(arpu)} × ${num(margin, 2)} × ${periods} = ${money(ltv)}. LTV neto = LTV − CAC = ${money(ltv)} − ${money(cac)} = ${money(ltv - cac)}.`);
}

/* --------------------------------------------------------------------------
   5. Cálculos: LTV/CAC, tramos y periodo de recuperación
   -------------------------------------------------------------------------- */

const ratioCases = [[50, 0.6, 24, 200], [300, 0.4, 3, 350, "año"], [25, 0.7, 18, 400], [50, 0.4, 30, 240], [40, 0.5, 24, 400], [80, 0.45, 30, 360]];
for (const [arpu, margin, periods, cac, unit = "mes"] of ratioCases) {
  const ltv = arpu * margin * periods;
  const ratio = ltv / cac;
  const plural = unit === "mes" ? "meses" : "años";
  addQuestion("LTV/CAC",
    `ARPU de ${money(arpu)} al ${unit}, margen bruto del ${pct(margin * 100, 0)}, permanencia de ${periods} ${plural} y CAC de ${money(cac)}. ¿Cuál es la relación LTV/CAC?`,
    num(ratio, 2),
    [num(cac / ltv, 2), num((arpu * periods) / cac, 2), num((ltv - cac) / cac, 2), num(ratio + 1, 2)],
    `LTV = ${money(arpu)} × ${num(margin, 2)} × ${periods} = ${money(ltv)}. LTV/CAC = ${money(ltv)} ÷ ${money(cac)} = ${num(ratio, 2)}.`);
}

const TRAMOS = {
  lt1: "Menor que 1: la captación destruye valor; hay que detener el crecimiento y corregir.",
  mid: "Entre 1 y 3: se recupera la inversión, pero con margen de seguridad insuficiente; crecimiento prudente.",
  eq3: "Alrededor de 3: umbral convencional de sostenibilidad; invertir en crecimiento con seguimiento.",
  gt5: "Muy superior a 5: modelo saludable, pero posible infrainversión en captación.",
};
const tramoCases = [[450, 600, "lt1"], [1200, 400, "eq3"], [3600, 500, "gt5"], [600, 350, "mid"], [315, 400, "lt1"], [1008, 300, "eq3"], [7593, 600, "gt5"], [900, 400, "mid"]];
for (const [ltv, cac, tramo] of tramoCases) {
  const ratio = ltv / cac;
  addQuestion("LTV/CAC",
    `Una empresa tiene un LTV de ${money(ltv)} y un CAC de ${money(cac)}. ¿Qué lectura corresponde a su relación LTV/CAC?`,
    TRAMOS[tramo],
    Object.values(TRAMOS).filter(value => value !== TRAMOS[tramo]),
    `LTV/CAC = ${money(ltv)} ÷ ${money(cac)} = ${num(ratio, 2)}. ${TRAMOS[tramo]}`);
}

// Periodo de recuperación: [CAC, ARPU, margen, unidad]
const paybackCases = [[200, 50, 0.6, "meses"], [480, 40, 0.55, "meses"], [240, 50, 0.4, "meses"], [350, 60, 0.5, "meses"], [300, 40, 0.5, "meses"], [400, 45, 0.6, "meses"]];
for (const [cac, arpu, margin, unit] of paybackCases) {
  const monthlyMargin = arpu * margin;
  const payback = cac / monthlyMargin;
  addQuestion("LTV/CAC",
    `CAC de ${money(cac)}, ARPU mensual de ${money(arpu)} y margen bruto del ${pct(margin * 100, 0)}. ¿Cuál es el periodo de recuperación del CAC?`,
    `${num(payback, 1)} ${unit}`,
    [`${num(cac / arpu, 1)} ${unit}`, `${num(cac / (arpu * (1 - margin)), 1)} ${unit}`, `${num(monthlyMargin / cac * 100, 1)} ${unit}`, `${num(payback + 3, 1)} ${unit}`],
    `Margen mensual = ${money(arpu)} × ${num(margin, 2)} = ${money(monthlyMargin)}. Payback = CAC ÷ margen por periodo = ${money(cac)} ÷ ${money(monthlyMargin)} = ${num(payback, 1)} ${unit}. Se divide entre el MARGEN, no entre el ingreso.`);
}

addQuestion("LTV/CAC", "ARPU mensual 45 €, margen 60 %, permanencia 20 meses. Para un LTV/CAC mínimo de 3, ¿cuál es el CAC máximo admisible?",
  "180 €", ["540 €", "1.620 €", "27 €"],
  "Margen mensual = 45 × 0,60 = 27 €. LTV = 27 × 20 = 540 €. CAC máximo = LTV ÷ 3 = 180 € (ejercicio 14 a).");
addQuestion("LTV/CAC", "ARPU mensual 40 €, margen 50 %, CAC 400 €. ¿Qué permanencia haría falta para alcanzar LTV/CAC = 3?",
  "60 meses", ["24 meses", "30 meses", "20 meses"],
  "LTV necesario = 3 × 400 = 1.200 €. Margen mensual = 20 €. Permanencia = 1.200 ÷ 20 = 60 meses: un 150 % más que los 24 actuales (ejercicio 12 b).");
addQuestion("LTV/CAC", "Ejercicio 11.2: margen anual 120 €, vida 3 años, CAC 350 €. ¿Cuántos años de vida harían falta para un LTV/CAC de 4?",
  "≈ 11,67 años (un +289 %, inviable)", ["4 años", "6 años", "3,5 años"],
  "LTV necesario = 4 × 350 = 1.400 €. Vida = 1.400 ÷ 120 = 11,67 años. Lección: con un cociente próximo a 1, la retención no es la palanca; hay que actuar sobre CAC o margen.");
addQuestion("LTV/CAC", "Canal X: CAC 150 €, margen anual 90 €, 4 años. Canal Y: CAC 260 €, margen anual 130 €, 5 años. ¿Qué canal priorizar en general?",
  "Y: LTV neto 390 € frente a 210 € y cociente 2,5 frente a 2,4.",
  ["X, porque su CAC es más bajo.", "X, porque su LTV bruto es mayor.", "Ninguno, porque ambos cocientes superan 5."],
  "X: LTV 360 €, neto 210 €, payback 20 meses. Y: LTV 650 €, neto 390 €, payback 24 meses. Se elegiría X solo si hubiera una restricción de caja (recupera 4 meses antes).");

/* --------------------------------------------------------------------------
   6. Cálculos: RFM con cinco clientes (un cliente por quintil)
   [id, días desde la última compra, nº compras, importe]
   -------------------------------------------------------------------------- */

const rfmSets = [
  [["P1", 5, 12, 3100], ["P2", 40, 3, 800], ["P3", 12, 8, 2400], ["P4", 150, 6, 2800], ["P5", 90, 2, 500]],
  [["Q1", 3, 1, 150], ["Q2", 20, 10, 4200], ["Q3", 200, 4, 1900], ["Q4", 60, 5, 1100], ["Q5", 30, 7, 3600]],
  [["S1", 33, 5, 12454], ["S2", 13, 8, 7985], ["S3", 145, 2, 2367], ["S4", 84, 9, 4342], ["S5", 56, 3, 17002]],
  [["T1", 8, 6, 950], ["T2", 70, 11, 1400], ["T3", 2, 1, 120], ["T4", 25, 4, 5200], ["T5", 120, 3, 2600]],
  [["U1", 15, 7, 3000], ["U2", 300, 9, 6100], ["U3", 45, 2, 800], ["U4", 4, 5, 1500], ["U5", 90, 1, 9000]],
];

function rfmScores(clients) {
  const score = (key, ascending) => {
    const sorted = [...clients].sort((a, b) => ascending ? a[key] - b[key] : b[key] - a[key]);
    return Object.fromEntries(sorted.map((client, position) => [client[0], 5 - position]));
  };
  return { R: score(1, true), F: score(2, false), M: score(3, false) };
}

const rfmAsks = [["R", 0], ["F", 1], ["M", 2], ["total", 3]];
rfmSets.forEach((clients, setIndex) => {
  const scores = rfmScores(clients);
  const table = clients.map(([id, days, count, spend]) => `${id}: ${days} días, ${count} compras, ${money(spend)}`).join(" · ");
  const ranking = dimension => {
    const key = { R: 1, F: 2, M: 3 }[dimension];
    return [...clients].sort((a, b) => scores[dimension][b[0]] - scores[dimension][a[0]]).map(c => `${c[0]} (${dimension === "M" ? money(c[key]) : c[key]}${dimension === "R" ? " días" : dimension === "F" ? " compras" : ""}) = ${scores[dimension][c[0]]}`).join(", ");
  };
  for (const [dimension, offset] of rfmAsks) {
    const client = clients[(setIndex + offset) % clients.length];
    const id = client[0];
    if (dimension === "total") {
      const total = scores.R[id] + scores.F[id] + scores.M[id];
      addQuestion("RFM",
        `Cinco clientes (uno por quintil): ${table}. ¿Qué puntuación RFM agregada (R + F + M) obtiene ${id}?`,
        String(total),
        [String(18 - total), String(total + 2), String(total - 2), String(total + 1)],
        `${id}: R = ${scores.R[id]}, F = ${scores.F[id]}, M = ${scores.M[id]} → suma = ${total} (patrón R${scores.R[id]}-F${scores.F[id]}-M${scores.M[id]}). Recuerda que el patrón dice más que la suma.`);
    } else {
      const names = { R: "recencia", F: "frecuencia", M: "valor monetario" };
      const value = scores[dimension][id];
      addQuestion("RFM",
        `Cinco clientes (uno por quintil, puntuación de 5 a 1): ${table}. ¿Qué puntuación de ${names[dimension]} obtiene ${id}?`,
        String(value),
        [String(6 - value), ...[1, 2, 3, 4, 5].map(String)],
        `Ordenación por ${names[dimension]}${dimension === "R" ? " (menos días = mejor)" : " (más = mejor)"}: ${ranking(dimension)}.`);
    }
  }
});

/* --------------------------------------------------------------------------
   7. Cálculos: clasificación ABC y ABCD
   -------------------------------------------------------------------------- */

const abcSets = [
  { prefix: "C", values: [50000, 400000, 10000, 120000, 250000, 5000, 80000, 30000, 40000, 15000] },
  { prefix: "D", values: [300000, 20000, 45000, 210000, 8000, 160000, 60000, 12000, 30000, 155000] },
  { prefix: "E", values: [70000, 15000, 520000, 9000, 110000, 40000, 25000, 160000, 6000, 45000] },
];

const abcTargets = [[3, 5, 7], [6, 1, 8], [9, 2, 4]];
for (const [setIndex, { prefix, values }] of abcSets.entries()) {
  const clients = values.map((value, index) => [`${prefix}-${String(index + 1).padStart(2, "0")}`, value]);
  const total = values.reduce((sum, value) => sum + value, 0);
  const sorted = [...clients].sort((a, b) => b[1] - a[1]);
  let cumulative = 0;
  const classes = {};
  const lines = [];
  for (const [id, value] of sorted) {
    const before = cumulative / total;
    classes[id] = before < 0.8 ? "A" : before < 0.95 ? "B" : "C";
    cumulative += value;
    lines.push(`${id} ${money(value)} → ${pct((cumulative / total) * 100)} (${classes[id]})`);
  }
  const table = clients.map(([id, value]) => `${id}: ${money(value)}`).join(" · ");
  // Preguntar por un cliente cerca de cada corte
  const targets = abcTargets[setIndex].map(position => sorted[position][0]);
  for (const id of targets) {
    addQuestion("ABC",
      `Facturación anual de diez clientes (total ${money(total)}): ${table}. Con cortes en el 80 % y el 95 % acumulado (un cliente pertenece a la clase en que estaba el acumulado ANTES de incluirlo), ¿en qué clase queda ${id}?`,
      `Clase ${classes[id]}`,
      ["Clase A", "Clase B", "Clase C", "Clase D"],
      `Ordenados de mayor a menor con % acumulado: ${lines.join("; ")}.`);
  }
  const shareA = sorted.filter(([id]) => classes[id] === "A").reduce((sum, [, value]) => sum + value, 0) / total;
  const countA = sorted.filter(([id]) => classes[id] === "A").length;
  addQuestion("ABC",
    `Con los mismos diez clientes (${table}), ¿qué porcentaje de clientes y de ventas reúne la clase A?`,
    `${countA * 10} % de los clientes y ${pct(shareA * 100)} de las ventas`,
    [`20 % de los clientes y 80,0 % de las ventas`, `${(countA + 1) * 10} % de los clientes y ${pct(Math.min(99, shareA * 100 + 6))} de las ventas`, `${Math.max(10, (countA - 1) * 10)} % de los clientes y ${pct(shareA * 100 - 12)} de las ventas`, `50 % de los clientes y 5,0 % de las ventas`],
    `Clase A: ${sorted.filter(([id]) => classes[id] === "A").map(([id]) => id).join(", ")} → ${countA} de 10 clientes y ${pct(shareA * 100)} de las ventas. Las proporciones 20/80 son orientativas: la concentración real se calcula con los datos propios.`);
}

addQuestion("ABC", "Márgenes brutos anuales: K-01 30.000 €, K-02 −10.000 €, K-03 120.000 €, K-04 5.000 €, K-05 60.000 €, K-06 −25.000 €, K-07 90.000 €, K-08 15.000 €. ¿Qué clientes son clase D?",
  "K-02 y K-06", ["K-04 y K-08", "K-04, K-02 y K-06", "Ninguno"],
  "Clase D = margen negativo: K-02 (−10.000 €) y K-06 (−25.000 €). K-04 tiene margen bajo pero positivo: es clase C.");
addQuestion("ABC", "En la cartera anterior (márgenes positivos suman 320.000 €; D suma −35.000 €), ¿cuál es el margen total y cuánto destruye la clase D?",
  "Margen total 285.000 €; la clase D destruye 35.000 € (10,9 % del margen positivo).",
  ["Margen total 320.000 €; la clase D no destruye nada.", "Margen total 355.000 €; la clase D aporta 35.000 €.", "Margen total 285.000 €; la clase D destruye 25.000 €."],
  "320.000 − 35.000 = 285.000 €. 35.000 ÷ 320.000 = 10,9 %. Antes de actuar hay que comprobar que la no rentabilidad es real y persistente.");

// ABCD con coste de servir: [ventas, margen bruto %, coste de servir]
const serviceCases = [[50000, 0.2, 12500], [80000, 0.25, 15000], [30000, 0.3, 11000], [120000, 0.18, 19000], [45000, 0.22, 10900], [200000, 0.15, 33000]];
for (const [sales, margin, serviceCost] of serviceCases) {
  const gross = sales * margin;
  const net = gross - serviceCost;
  addQuestion("Desinversión",
    `Un cliente compra ${money(sales)} al año con un margen bruto del ${pct(margin * 100, 0)} y atenderlo cuesta ${money(serviceCost)} (visitas, entregas, devoluciones). ¿Cuál es su margen neto tras el coste de servir?`,
    money(net),
    [money(gross), money(sales - serviceCost), money(-net), money(net + 1000)],
    `Margen bruto = ${money(sales)} × ${num(margin, 2)} = ${money(gross)}. Margen neto = ${money(gross)} − ${money(serviceCost)} = ${money(net)}. ${net < 0 ? "Es negativo: sería clase D, pero antes de desvincular hay que verificar, corregir (precio, coste de servir) y valorar su valor indirecto." : "Es positivo: no es clase D."}`);
}
addQuestion("Desinversión", "Cliente con ventas de 50.000 €, margen bruto 20 % y coste de servir 12.500 € (resultado −2.500 €). Si se sube el precio un 8 % sin perder volumen, ¿cuál es el nuevo resultado?",
  "+1.500 €", ["+1.300 €", "−1.700 €", "+4.000 €"],
  "Ventas = 54.000 €. El coste del producto (80 % de 50.000 = 40.000 €) no cambia → margen bruto = 14.000 €. Resultado = 14.000 − 12.500 = +1.500 €. El cliente pasa a ser rentable sin expulsarlo.");
addQuestion("Desinversión", "Mismo cliente (margen bruto 10.000 €, coste de servir 12.500 €). Si se reduce el coste de servir un 30 %, ¿cuál es el resultado?",
  "+1.250 €", ["−2.500 €", "+3.750 €", "+6.250 €"],
  "Nuevo coste de servir = 12.500 × 0,70 = 8.750 €. Resultado = 10.000 − 8.750 = +1.250 €. Corregir antes de desvincular.");

/* ==========================================================================
   Interfaz
   ========================================================================== */

const $ = selector => document.querySelector(selector);
const welcome = $("#welcome");
const quiz = $("#quiz");
const results = $("#results");
const questionText = $("#question-text");
const optionsContainer = $("#options");
const questionCount = $("#question-count");
const categoryLabel = $("#category-label");
const progressBar = $("#progress-bar");
const progressTrack = $(".progress-track");
const answeredCount = $("#answered-count");
const questionNav = $("#question-nav");
const previousButton = $("#previous-question");
const checkButton = $("#check-answer");
const nextButton = $("#next-question");
const finishButton = $("#finish-quiz");
const feedback = $("#feedback");
const reviewList = $("#review-list");

let activeQuestions = [];
let currentIndex = 0;
let answers = new Map();   // id → índice respondido (ya comprobado)
let pending = new Map();   // id → índice seleccionado sin comprobar

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getPracticeQuestions(size = 25) {
  const groups = CATEGORY_ORDER.map(category => shuffle(questions.filter(question => question.category === category)));
  const selected = [];
  while (selected.length < size && groups.some(group => group.length)) {
    for (const group of shuffle(groups)) {
      if (group.length && selected.length < size) selected.push(group.pop());
    }
  }
  return shuffle(selected);
}

function startQuiz(list) {
  activeQuestions = list;
  currentIndex = 0;
  answers = new Map();
  pending = new Map();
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
    button.addEventListener("click", () => goTo(index));
    return button;
  }));
}

function goTo(index) {
  currentIndex = Math.max(0, Math.min(activeQuestions.length - 1, index));
  renderQuestion();
  quiz.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuestion() {
  const question = activeQuestions[currentIndex];
  const isChecked = answers.has(question.id);
  const selected = isChecked ? answers.get(question.id) : pending.get(question.id);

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
    input.checked = selected === index;
    input.disabled = isChecked;
    input.addEventListener("change", () => {
      pending.set(question.id, index);
      checkButton.disabled = false;
    });
    const label = document.createElement("label");
    label.htmlFor = inputId;
    const key = document.createElement("span");
    key.className = "option-key";
    key.textContent = "ABCD"[index];
    const text = document.createElement("span");
    text.textContent = option;
    label.append(key, text);
    if (isChecked) {
      if (index === question.answer) wrapper.classList.add("is-correct");
      else if (index === selected) wrapper.classList.add("is-wrong");
      else wrapper.classList.add("is-dimmed");
    }
    wrapper.append(input, label);
    return wrapper;
  }));

  renderFeedback(question);

  const isLast = currentIndex === activeQuestions.length - 1;
  previousButton.disabled = currentIndex === 0;
  checkButton.hidden = isChecked;
  checkButton.disabled = selected === undefined;
  nextButton.hidden = !isChecked || isLast;
  finishButton.hidden = !(isChecked && isLast) && !(isLast && answers.size === activeQuestions.length);
  updateProgress();
}

function renderFeedback(question) {
  if (!answers.has(question.id)) {
    feedback.hidden = true;
    feedback.replaceChildren();
    return;
  }
  const isRight = answers.get(question.id) === question.answer;
  feedback.className = `feedback ${isRight ? "feedback-ok" : "feedback-ko"}`;

  const title = document.createElement("p");
  title.className = "feedback-title";
  title.textContent = isRight ? "✓ ¡Correcto!" : "✗ Incorrecto";

  const parts = [title];
  if (!isRight) {
    const correct = document.createElement("p");
    correct.className = "feedback-correct";
    correct.textContent = `Respuesta correcta: ${question.options[question.answer]}`;
    parts.push(correct);
  }

  const whyLabel = document.createElement("p");
  whyLabel.className = "feedback-label";
  whyLabel.textContent = "Por qué";
  const why = document.createElement("p");
  why.className = "feedback-text";
  why.textContent = question.explanation;

  const remember = document.createElement("div");
  remember.className = "feedback-remember";
  const rememberLabel = document.createElement("strong");
  rememberLabel.textContent = "📌 Recuerda";
  const rememberText = document.createElement("p");
  rememberText.textContent = question.remember;
  remember.append(rememberLabel, rememberText);

  parts.push(whyLabel, why, remember);
  feedback.replaceChildren(...parts);
  feedback.hidden = false;
}

function checkAnswer() {
  const question = activeQuestions[currentIndex];
  if (answers.has(question.id) || !pending.has(question.id)) return;
  answers.set(question.id, pending.get(question.id));
  pending.delete(question.id);
  renderQuestion();
  (answers.size === activeQuestions.length && currentIndex === activeQuestions.length - 1 ? finishButton : nextButton).focus({ preventScroll: true });
  feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function correctCount() {
  return activeQuestions.filter(question => answers.get(question.id) === question.answer).length;
}

function updateProgress() {
  const answered = answers.size;
  const correct = correctCount();
  answeredCount.textContent = answered
    ? `${answered} de ${activeQuestions.length} respondidas · ${correct} aciertos (${Math.round((correct / answered) * 100)} %)`
    : `0 de ${activeQuestions.length} respondidas`;
  progressBar.style.width = `${(answered / activeQuestions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(answered));
  progressTrack.setAttribute("aria-valuemin", "0");
  progressTrack.setAttribute("aria-valuemax", String(activeQuestions.length));
  [...questionNav.children].forEach((button, index) => {
    const question = activeQuestions[index];
    button.classList.toggle("current", index === currentIndex);
    button.classList.toggle("ok", answers.get(question.id) === question.answer);
    button.classList.toggle("ko", answers.has(question.id) && answers.get(question.id) !== question.answer);
    button.setAttribute("aria-current", index === currentIndex ? "step" : "false");
  });
}

function finishQuiz() {
  const unanswered = activeQuestions.length - answers.size;
  if (unanswered > 0 && !window.confirm(`Te quedan ${unanswered} preguntas sin responder. ¿Quieres ver los resultados igualmente?`)) {
    return;
  }
  quiz.hidden = true;
  results.hidden = false;
  const correct = correctCount();
  const percentage = round((correct / activeQuestions.length) * 100, 1);
  $("#score-percent").textContent = `${num(percentage, 1)} %`;
  $("#score-detail").textContent = `${correct} aciertos de ${activeQuestions.length}`;
  $("#result-message").textContent = unanswered
    ? `Has dejado ${unanswered} ${unanswered === 1 ? "pregunta" : "preguntas"} sin responder (cuentan como fallo).`
    : percentage >= 85
      ? "¡Muy buen resultado! Repasa los bloques con menos aciertos para dejarlo redondo."
      : percentage >= 60
        ? "Buen trabajo. Mira el desglose por bloques y repite las falladas."
        : "Hay que reforzar. Repite las falladas y relee el «Recuerda» de cada una.";

  const breakdown = $("#category-breakdown");
  const rows = CATEGORY_ORDER
    .map(category => {
      const list = activeQuestions.filter(question => question.category === category);
      if (!list.length) return null;
      const ok = list.filter(question => answers.get(question.id) === question.answer).length;
      const row = document.createElement("div");
      row.className = "breakdown-row";
      const name = document.createElement("span");
      name.textContent = category;
      const bar = document.createElement("span");
      bar.className = "breakdown-bar";
      const fill = document.createElement("span");
      const ratio = ok / list.length;
      fill.style.width = `${ratio * 100}%`;
      fill.className = ratio >= 0.8 ? "good" : ratio >= 0.5 ? "mid" : "bad";
      bar.append(fill);
      const value = document.createElement("span");
      value.className = "breakdown-value";
      value.textContent = `${ok}/${list.length}`;
      row.append(name, bar, value);
      return row;
    })
    .filter(Boolean);
  const heading = document.createElement("h2");
  heading.className = "review-heading";
  heading.textContent = "Aciertos por bloque";
  breakdown.replaceChildren(heading, ...rows);

  const missed = activeQuestions.filter(question => answers.get(question.id) !== question.answer);
  $("#retry-mistakes").hidden = missed.length === 0;
  $("#review-mistakes").hidden = missed.length === 0;
  reviewList.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showReview() {
  const missed = activeQuestions.filter(question => answers.get(question.id) !== question.answer);
  reviewList.replaceChildren();
  const heading = document.createElement("h2");
  heading.className = "review-heading";
  heading.textContent = `Repasa estas ${missed.length} preguntas`;
  reviewList.append(heading);
  for (const question of missed) {
    const item = document.createElement("article");
    item.className = "review-item";
    const title = document.createElement("h3");
    title.textContent = `${question.category} · ${question.text}`;
    const yourAnswer = document.createElement("p");
    yourAnswer.className = "wrong-answer";
    yourAnswer.textContent = answers.has(question.id)
      ? `Tu respuesta: ${question.options[answers.get(question.id)]}`
      : "Tu respuesta: sin responder";
    const correctAnswer = document.createElement("p");
    correctAnswer.className = "correct-answer";
    correctAnswer.textContent = `Correcta: ${question.options[question.answer]}`;
    const explanation = document.createElement("p");
    explanation.textContent = question.explanation;
    const remember = document.createElement("p");
    remember.className = "review-remember";
    remember.textContent = `📌 ${question.remember}`;
    item.append(title, yourAnswer, correctAnswer, explanation, remember);
    reviewList.append(item);
  }
  reviewList.hidden = false;
  reviewList.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------------- Pantalla de inicio ---------------- */

$("#stat-total").textContent = String(questions.length);
$("#stat-blocks").textContent = String(CATEGORY_ORDER.length);
$("#start-full-detail").textContent = `Las ${questions.length} preguntas, por bloques`;

const ordered = CATEGORY_ORDER.flatMap(category => questions.filter(question => question.category === category));
$("#block-buttons").replaceChildren(...CATEGORY_ORDER.map(category => {
  const list = questions.filter(question => question.category === category);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "block-chip";
  button.textContent = `${category} · ${list.length}`;
  button.addEventListener("click", () => startQuiz(shuffle(list)));
  return button;
}));

$("#start-full").addEventListener("click", () => startQuiz(ordered));
$("#start-practice").addEventListener("click", () => startQuiz(getPracticeQuestions()));
previousButton.addEventListener("click", () => goTo(currentIndex - 1));
nextButton.addEventListener("click", () => goTo(currentIndex + 1));
checkButton.addEventListener("click", checkAnswer);
finishButton.addEventListener("click", finishQuiz);
$("#finish-early").addEventListener("click", finishQuiz);
$("#review-mistakes").addEventListener("click", showReview);
$("#retry-mistakes").addEventListener("click", () => {
  const missed = activeQuestions.filter(question => answers.get(question.id) !== question.answer);
  if (missed.length) startQuiz(shuffle(missed));
});
$("#restart-quiz").addEventListener("click", () => {
  results.hidden = true;
  welcome.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.addEventListener("keydown", event => {
  if (quiz.hidden || event.metaKey || event.ctrlKey || event.altKey) return;
  const question = activeQuestions[currentIndex];
  const choice = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[event.key.toLowerCase()];
  if (choice !== undefined && !answers.has(question.id)) {
    const input = optionsContainer.querySelectorAll("input")[choice];
    if (input) {
      input.checked = true;
      input.dispatchEvent(new Event("change"));
      input.focus({ preventScroll: true });
    }
  } else if (event.key === "Enter" && !(event.target instanceof HTMLButtonElement)) {
    event.preventDefault();
    if (!answers.has(question.id)) checkAnswer();
    else if (currentIndex < activeQuestions.length - 1) goTo(currentIndex + 1);
    else finishQuiz();
  } else if (event.key === "ArrowRight" && answers.has(question.id)) {
    goTo(currentIndex + 1);
  } else if (event.key === "ArrowLeft") {
    goTo(currentIndex - 1);
  }
});
