"use strict";

const MAX_PARANOIA = 8;
const $ = selector => document.querySelector(selector);
const evidence = $("#evidenceGrid");
const conclusions = $("#conclusionList");
const slots = [...document.querySelectorAll(".proof-slot")];
const submit = $("#submitTheory");
const result = $("#resultDialog");
const help = $("#helpDialog");
const powers = { beam: $("#pinkBeam"), swap: $("#amphetamine"), ubik: $("#ubik") };
const state = {
  index: 0, paranoia: 0, attempts: 0, spent: new Set(), sound: true,
  visible: [], marked: [], choice: null, revealed: null, phase: "play"
};

const letter = () => CASES[state.index];
const number = n => String(n).padStart(2, "0");
const label = i => "ABC"[i];
let audio;

function tone(hz, length = 0.05, wave = "triangle") {
  if (!state.sound || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
  } catch {
    return;
  }
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = wave;
  osc.frequency.value = hz;
  gain.gain.setValueAtTime(0.045, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + length);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + length);
}

function message(text = "", warning = false) {
  $("#feedback").textContent = text;
  $("#feedback").classList.toggle("warning", warning);
}

function makeButton(className, key, text, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  const marker = document.createElement("span");
  marker.className = "marker";
  marker.textContent = key;
  button.append(marker, document.createTextNode(text));
  button.addEventListener("click", onClick);
  return button;
}

function drawEvidence() {
  evidence.replaceChildren(...state.visible.map((fact, i) =>
    makeButton("evidence-card", i + 1, fact.text, () => toggleFact(fact))
  ));
}

function updateDesk() {
  const { marked, choice, visible, paranoia, spent } = state;
  [...evidence.children].forEach((button, i) => {
    const highlighted = visible[i] === state.revealed;
    button.setAttribute("aria-pressed", marked.includes(visible[i]));
    button.classList.toggle("revealed", highlighted);
    if (highlighted) button.setAttribute("aria-description", "Marked by the pink beam");
  });
  [...conclusions.children].forEach((button, i) =>
    button.setAttribute("aria-pressed", choice === i)
  );
  $("#selectionCount").textContent = marked.length ? `${marked.length} / 3 marked` : "Choose 3";
  slots.forEach((button, i) => {
    const fact = marked[i];
    button.disabled = !fact;
    const key = document.createElement("span");
    key.textContent = fact ? visible.indexOf(fact) + 1 : "·";
    button.replaceChildren(key, fact?.typed || "");
    button.setAttribute("aria-label", fact ? `Remove ${fact.text}` : `Empty premise ${i + 1}`);
  });
  submit.disabled = marked.length !== 3 || choice === null;
  $("#paranoiaValue").textContent = `${paranoia} / ${MAX_PARANOIA}`;
  $(".meter-track").setAttribute("aria-valuenow", paranoia);
  document.querySelectorAll(".meter-track i").forEach((bar, i) => bar.classList.toggle("lit", i < paranoia));
  for (const [name, button] of Object.entries(powers)) {
    button.disabled = spent.has(name) || (name === "ubik" && paranoia === 0);
    button.classList.toggle("used", spent.has(name));
  }
}

function startLetter() {
  const data = letter();
  state.phase = "play";
  state.marked = [];
  state.choice = null;
  state.revealed = null;
  state.visible = data.facts.slice(0, 5);
  $("#caseCounter").textContent = `Case ${number(state.index + 1)} / ${number(CASES.length)}`;
  $("#bookTitle").textContent = data.book;
  $("#caseTitle").textContent = data.title;
  $("#letterText").textContent = data.letter;
  drawEvidence();
  conclusions.replaceChildren(...data.choices.map((choice, i) =>
    makeButton("conclusion-option", label(i), choice.text, () => choose(i))
  ));
  updateDesk();
  message();
}

function toggleFact(fact) {
  const position = state.marked.indexOf(fact);
  if (position >= 0) {
    state.marked.splice(position, 1);
    tone(180);
  } else if (state.marked.length < 3) {
    state.marked.push(fact);
    tone(320 + state.marked.length * 60);
  } else {
    message("Three lines are full. Unmark a predicate to make room.", true);
    return;
  }
  updateDesk();
  message();
}

function choose(index) {
  state.choice = index;
  tone(510);
  updateDesk();
  message();
}

function missing(choice, facts) {
  return choice.needs.filter(role => !facts.some(fact => fact.role === role));
}

function showResult(phase, kicker, title, text, note, button, proof = []) {
  state.phase = phase;
  $("#resultKicker").textContent = kicker;
  $("#resultTitle").textContent = title;
  $("#resultText").textContent = text;
  $("#sceneNote").textContent = note;
  $("#proofSummary").replaceChildren(...proof.map(fact => {
    const line = document.createElement("div");
    line.textContent = `${state.visible.indexOf(fact) + 1}. ${fact.typed}`;
    return line;
  }));
  $("#resultButton").textContent = button;
  result.showModal();
}

function adjustParanoia(delta, text) {
  state.paranoia = Math.max(0, Math.min(MAX_PARANOIA, state.paranoia + delta));
  updateDesk();
  message(text, delta > 0);
  if (state.paranoia === MAX_PARANOIA) {
    showResult("lost", "Paranoia 8 / 8", "You put the pen down.", text,
      `Letters answered · ${state.index} of ${CASES.length}`, "Start over");
  }
}

function testTheory() {
  if (submit.disabled || state.phase !== "play") return;
  state.attempts++;
  const data = letter();
  const choice = data.choices[state.choice];
  const gap = choice.needs && missing(choice, state.marked);
  if (!gap || gap.length) {
    tone(120, 0.13, "sawtooth");
    const cost = gap ? 1 : 2;
    const feedback = gap ? data.hints[gap[0]] : choice.reason;
    adjustParanoia(cost, `${feedback}  (+${cost})`);
    return;
  }

  const proof = choice.needs.map(role => state.marked.find(fact => fact.role === role));
  tone(580, 0.1);
  setTimeout(() => tone(870, 0.18), 100);
  showResult("answered", `Case ${number(state.index + 1)} · Your reply`, choice.text,
    choice.reason, `${data.book} · ${data.scene}`,
    state.index + 1 === CASES.length ? "Finish" : "Next letter", proof);
}

function finish() {
  const score = Math.max(0, 1000 - state.paranoia * 60 - (state.attempts - CASES.length) * 35);
  let scoreText = `Score ${score}`;
  try {
    const key = "looseEndsBest";
    const best = Math.max(Number(localStorage.getItem(key)) || 0, score);
    localStorage.setItem(key, best);
    scoreText += `  ·  Best ${best}`;
  } catch {
    // Some browsers deny storage on local files.
  }
  showResult("finished", $("#logo").textContent, "Eight letters answered.",
    `You tested ${state.attempts} theories and finished with ${state.paranoia} of ${MAX_PARANOIA} paranoia.`,
    scoreText, "Play again");
}

function advance() {
  result.close();
  if (state.phase === "answered") {
    if (state.index === CASES.length - 1) return finish();
    state.index++;
  } else {
    state.index = 0;
    state.paranoia = 0;
    state.attempts = 0;
    state.spent.clear();
  }
  startLetter();
  $("#caseTitle").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function useBeam() {
  const choices = letter().choices;
  const reading = choices[state.choice]?.needs ? choices[state.choice] :
    choices.filter(c => c.needs).sort((a, b) => missing(a, state.marked).length - missing(b, state.marked).length)[0];
  const role = missing(reading, state.marked)[0] || reading.needs[0];
  state.revealed = state.visible.find(fact => fact.role === role);
  state.spent.add("beam");
  tone(810, 0.18, "sine");
  adjustParanoia(2, `Predicate ${state.visible.indexOf(state.revealed) + 1} supports a possible reading. (+2)`);
}

// Only accept a swap if every reading remains possible. A player can keep
// a marked premise or a beam hint without losing its partner.
function useSwap() {
  const reserves = letter().facts.slice(5);
  const choices = letter().choices.filter(choice => choice.needs);
  const free = state.visible.filter(fact => !state.marked.includes(fact) && fact !== state.revealed);
  for (const first of free) {
    for (const second of free) {
      if (first === second) continue;
      const next = state.visible.map(fact => fact === first ? reserves[0] : fact === second ? reserves[1] : fact);
      if (choices.some(choice => missing(choice, next).length)) continue;
      state.visible = next;
      state.spent.add("swap");
      drawEvidence();
      tone(630);
      adjustParanoia(1, `Replaced predicates ${next.indexOf(reserves[0]) + 1} and ${next.indexOf(reserves[1]) + 1}. (+1)`);
      return;
    }
  }
  message("Too many notes are marked to swap safely. Unmark one and try again. No cost.", true);
}

slots.forEach((button, i) => button.addEventListener("click", () => {
  const fact = state.marked[i];
  toggleFact(fact);
  evidence.children[state.visible.indexOf(fact)].focus();
}));
submit.addEventListener("click", testTheory);
powers.beam.addEventListener("click", useBeam);
powers.swap.addEventListener("click", useSwap);
powers.ubik.addEventListener("click", () => {
  state.spent.add("ubik");
  tone(250, 0.2, "sine");
  adjustParanoia(-2, "Paranoia reduced.");
});
$("#soundButton").addEventListener("click", () => {
  state.sound = !state.sound;
  $("#soundLabel").textContent = state.sound ? "Sound" : "Muted";
  $("#soundButton").setAttribute("aria-pressed", state.sound);
  tone(440);
});
$("#helpButton").addEventListener("click", () => help.showModal());
$("#closeHelp").addEventListener("click", () => help.close());
$("#resumeButton").addEventListener("click", () => help.close());
$("#resultButton").addEventListener("click", advance);
result.addEventListener("cancel", event => event.preventDefault());

document.addEventListener("keydown", event => {
  if (help.open || result.open || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
  if (/^[1-5]$/.test(event.key)) {
    toggleFact(state.visible[Number(event.key) - 1]);
  } else if (/^[abc]$/i.test(event.key)) {
    choose("ABC".indexOf(event.key.toUpperCase()));
  } else {
    if (event.key === "Enter" && !event.target.closest("button")) testTheory();
    return;
  }
  if (!submit.disabled) submit.focus();
});
startLetter();
help.showModal();
