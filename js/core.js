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
let REMEMBER = {};
let CATEGORY_ORDER = [];
let BANK = null;

/**
 * Registra el tema: metadatos de portada y el «Recuerda» por bloque.
 * El orden de las claves de `remember` es el orden de los bloques.
 */
function setBank(meta) {
  BANK = meta;
  REMEMBER = meta.remember;
  CATEGORY_ORDER = Object.keys(REMEMBER);
}

function seededShuffle(items, seedText) {
  const result = [...items];
  // FNV-1a + mulberry32: barajado estable por enunciado y bien repartido.
  let seed = [...seedText].reduce((value, character) => Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const next = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(next() * (index + 1));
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

/** Añade una lista de preguntas [categoría, enunciado, correcta, [distractores], explicación, recuerda?]. */
function addConcepts(list) {
  for (const [category, text, correct, distractors, explanation, remember] of list) {
    addQuestion(category, text, correct, distractors, explanation, remember);
  }
}

/** Bloque «Nivel experto»: preguntas difíciles de aplicación. Cada una: [enunciado, correcta, [distractores], explicación, recuerda]. */
const EXPERT = "Nivel experto";
function addExpert(summary, list) {
  REMEMBER[EXPERT] = summary;
  if (!CATEGORY_ORDER.includes(EXPERT)) CATEGORY_ORDER.push(EXPERT);
  for (const [text, correct, distractors, explanation, remember] of list) {
    addQuestion(EXPERT, text, correct, distractors, explanation, remember);
  }
}
