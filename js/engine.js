"use strict";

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

document.title = `Test Tema ${BANK.tema} · ${BANK.title}`;
$("#brand-mark").textContent = String(BANK.tema);
$("#bank-eyebrow").textContent = `Tema ${BANK.tema} · ${BANK.title}`;
$("#bank-heading").textContent = BANK.heading;
$("#bank-intro").textContent = BANK.intro;
$("#footer-tema").textContent = `Repaso del Tema ${BANK.tema}`;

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
