/* BoloSaathi BoloForm - voice-first form filling engine.
 *
 * Everything runs in the browser: speech recognition (Web Speech API),
 * speech synthesis, answer parsing and the question flow. No servers,
 * no API keys, no data leaves the device.
 */
"use strict";

/* ---------- i18n strings ---------- */
const STR = {
  hi: {
    tagline: "Bol kar form bharein, apni bhasha mein",
    homeTitle: "Kaunsa form bharna hai?",
    homeNote: "Ek seva chunein. Saathi aap se ek-ek kar ke sawaal poochega.",
    safetyTitle: "Aapki suraksha:",
    safetyBody: "Ye demo hai - kalpanik (fictional) details use karein, asli nahi. BoloForm kabhi password, OTP ya paison ki jaankari nahi maangta. Bolne par aawaaz ki pehchaan aapke browser ki speech service se ho sakti hai - chahein to poora form type kar ke bhi bhar sakte hain.",
    backHome: "\u2190 Seva badlein",
    micIdle: "Mic dabayein aur boliye, ya neeche type karein",
    micListening: "Sun raha hoon... boliye",
    micError: "Mic kaam nahi kar raha. Neeche type kar ke jawab dein.",
    noSpeech: "Awaaz nahi aayi. Dobara boliye ya type karein.",
    speakBtn: "Boliye",
    sendBtn: "Bhejein",
    typePlaceholder: "Yahan type kar ke Enter dabayein",
    cmdRepeat: "Dobara sunayein",
    cmdBack: "Pichhla sawaal",
    cmdRestart: "Shuru se",
    cmdHelp: "Madad",
    summaryTitle: "Kya ye jaankari sahi hai?",
    confirmYes: "Haan, submit karo",
    confirmNo: "Nahi, badlo",
    summaryVoice: "Aap bol bhi sakte hain: \"haan submit karo\" ya \"nahi\".",
    doneTitle: "Form submit ho gaya!",
    doneRef: "Aapka reference number:",
    doneNote: "Ye demo hai - asli seva mein ye request adhikariyon tak pahunchti.",
    doneAgain: "Doosra form bharein",
    footNote: "BoloSaathi BoloForm - Build for Bharat prototype. Demo form kahin submit nahi hota.",
    greet: (s) => `Theek hai. ${s.name.hi} shuru karte hain. Kul ${s.fields.length} sawaal hain.`,
    heardBad: "Maaf kijiye, samajh nahi aaya.",
    phoneBad: "Mobile number das ankon ka hona chahiye. Dobara boliye.",
    numBad: "Number samajh nahi aaya. Sirf ank boliye, jaise paintalees.",
    dateBad: "Tareekh samajh nahi aayi. Kal, parso, ya 15 December jaise boliye.",
    choiceBad: "Ye vikalp list mein nahi hai.",
    nameBad: "Naam dobara boliye.",
    textBad: "Dobara boliye, thoda saaf awaaz mein.",
    editWhich: "Kaunsa jawab badalna hai? Uska naam boliye, jaise naam ya mobile number.",
    editNotFound: "Wo jawab nahi mila. Upar diye naam mein se ek boliye.",
    help: "Main aap se ek-ek sawaal poochunga. Jawab boliye ya type karein. Dobara sunna ho to 'dobara' kahiye. Pichhla jawab badalna ho to 'pichhla' kahiye.",
    listening: "Sun raha hoon",
    confirmPrompt: "Sab sahi hai to boliye: haan submit karo. Badalna ho to boliye: nahi.",
    yesWords: ["haan", "ha", "han", "yes", "sahi", "theek", "submit", "bilkul", "zaroor", "ok", "okay"],
    noWords: ["nahi", "nahin", "no", "galat", "badlo", "ruk", "ruko"],
    readback: (pairs) => "Aapke jawab ye hain. " + pairs.map(p => `${p.k}: ${p.v}`).join(". ") + ".",
    submitSpeak: (ref) => `Form submit ho gaya. Aapka reference number hai ${ref}. Isay likh lijiye.`,
  },
  en: {
    tagline: "Fill forms by speaking, in your own language",
    homeTitle: "Which form do you want to fill?",
    homeNote: "Pick a service. The assistant will ask you one question at a time.",
    safetyTitle: "Your safety:",
    safetyBody: "This is a demo - please use fictional details, not real ones. BoloForm never asks for passwords, OTPs or payment details. Voice recognition may be processed by your browser's speech service; you can fill the whole form by typing instead.",
    backHome: "\u2190 Change service",
    micIdle: "Tap the mic and speak, or type below",
    micListening: "Listening... speak now",
    micError: "The mic is not working. Please type your answer below.",
    noSpeech: "I did not hear anything. Speak again or type.",
    speakBtn: "Speak",
    sendBtn: "Send",
    typePlaceholder: "Type here and press Enter",
    cmdRepeat: "Repeat",
    cmdBack: "Previous question",
    cmdRestart: "Start over",
    cmdHelp: "Help",
    summaryTitle: "Is this information correct?",
    confirmYes: "Yes, submit it",
    confirmNo: "No, change it",
    summaryVoice: "You can also say: \"yes submit\" or \"no\".",
    doneTitle: "Form submitted!",
    doneRef: "Your reference number:",
    doneNote: "This is a demo - in a real service this request would reach the office.",
    doneAgain: "Fill another form",
    footNote: "BoloSaathi BoloForm - Build for Bharat prototype. The demo form is never submitted anywhere.",
    greet: (s) => `Alright. Starting: ${s.name.en}. There are ${s.fields.length} questions in total.`,
    heardBad: "Sorry, I did not catch that.",
    phoneBad: "The mobile number must have ten digits. Please say it again.",
    numBad: "I did not get the number. Say only the digits, like forty five.",
    dateBad: "I did not get the date. Say tomorrow, or something like 15 December.",
    choiceBad: "That is not one of the options.",
    nameBad: "Please say the name again.",
    textBad: "Please say that again, a little clearly.",
    editWhich: "Which answer do you want to change? Say its name, like name or mobile number.",
    editNotFound: "I could not find that answer. Say one of the names shown above.",
    help: "I will ask you one question at a time. Answer by speaking or typing. Say 'repeat' to hear the question again, or 'previous' to change the last answer.",
    listening: "Listening",
    confirmPrompt: "If everything is correct, say: yes submit. To change something, say: no.",
    yesWords: ["yes", "haan", "correct", "right", "submit", "ok", "okay", "sure"],
    noWords: ["no", "nahi", "wrong", "change", "wait", "stop"],
    readback: (pairs) => "Here are your answers. " + pairs.map(p => `${p.k}: ${p.v}`).join(". ") + ".",
    submitSpeak: (ref) => `Form submitted. Your reference number is ${ref}. Please write it down.`,
  },
};

/* ---------- Hindi number words ---------- */
const HI_DIGITS = {
  "shunya": 0, "zero": 0, "sifar": 0,
  "ek": 1, "do": 2, "teen": 3, "tin": 3, "char": 4, "chaar": 4,
  "paanch": 5, "panch": 5, "chhe": 6, "chhah": 6, "che": 6, "saat": 7, "sat": 7,
  "aath": 8, "ath": 8, "nau": 9, "nav": 9,
  "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9,
};
const DEV_DIGITS = { "\u0966": 0, "\u0967": 1, "\u0968": 2, "\u0969": 3, "\u096A": 4, "\u096B": 5, "\u096C": 6, "\u096D": 7, "\u096E": 8, "\u096F": 9 };
const HI_NUM_WORDS = {
  "das": 10, "gyarah": 11, "barah": 12, "terah": 13, "chaudah": 14, "pandrah": 15,
  "solah": 16, "satrah": 17, "atharah": 18, "unnis": 19, "bees": 20,
  "ikkis": 21, "bais": 22, "teis": 23, "chaubis": 24, "pachchis": 25,
  "chhabbis": 26, "sattais": 27, "atthais": 28, "untees": 29,
  "iktees": 31, "battis": 32, "tentis": 33, "chautis": 34, "paintis": 35,
  "chhattis": 36, "saintis": 37, "adtees": 38, "untalis": 39,
  "iktalis": 41, "byalis": 42, "tentalis": 43, "chavalis": 44, "paintalees": 45,
  "chhiyalis": 46, "saentalis": 47, "adtalis": 48, "unchas": 49,
  "ikyavan": 51, "bavan": 52, "tirpan": 53, "chauvan": 54, "pachpan": 55,
  "chhappan": 56, "sattavan": 57, "atthavan": 58, "unsath": 59,
  "iksath": 61, "basath": 62, "tirsath": 63, "chausath": 64, "painsath": 65,
  "chhiyasath": 66, "sadsath": 67, "arsath": 68, "unhattar": 69,
  "ikattar": 71, "bahattar": 72, "tihattar": 73, "chauhattar": 74, "pachhattar": 75,
  "chihattar": 76, "satattar": 77, "athattar": 78, "unyasi": 79,
  "ikyasi": 81, "byasi": 82, "tirasi": 83, "chaurasi": 84, "pachasi": 85,
  "chhiyasi": 86, "satyasi": 87, "athasi": 88, "navyasi": 89,
  "ikyanve": 91, "banve": 92, "tiranve": 93, "chauranve": 94, "pachanve": 95,
  "chhiyanve": 96, "sattanve": 97, "atthanve": 98, "ninyanve": 99,
  "ten": 10, "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14, "fifteen": 15,
  "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19, "twenty": 20,
  "thirty": 30, "tees": 30, "forty": 40, "chalis": 40, "fifty": 50, "pachas": 50, "pachaas": 50,
  "sixty": 60, "saath": 60, "seventy": 70, "sattar": 70, "eighty": 80, "assi": 80,
  "ninety": 90, "nabbe": 90, "sau": 100, "hundred": 100,
  "hazaar": 1000, "hazar": 1000, "thousand": 1000,
  "lakh": 100000, "lakhs": 100000,
};
const HI_HALF = { "dedh": 1.5, "derh": 1.5, "dhai": 2.5, "dhaii": 2.5, "sawa": 1.25 };
const MONTHS = {
  "january": 1, "jan": 1, "janvari": 1, "february": 2, "feb": 2, "farvari": 2,
  "march": 3, "mar": 3, "april": 4, "apr": 4, "may": 5, "mai": 5, "june": 6, "jun": 6, "joon": 6,
  "july": 7, "jul": 7, "julai": 7, "august": 8, "aug": 8, "agast": 8,
  "september": 9, "sep": 9, "sept": 9, "sitambar": 9, "october": 10, "oct": 10, "aktubar": 10,
  "november": 11, "nov": 11, "navambar": 11, "december": 12, "dec": 12, "disambar": 12,
};

/* ---------- State ---------- */
const state = {
  lang: "hi",
  scenario: null,
  qIndex: 0,
  answers: {},
  attempts: 0,
  awaitingConfirm: false,
  awaitingEditPick: false,
  recognizing: false,
};

const $ = (id) => document.getElementById(id);
const S = () => STR[state.lang];
const L = (obj) => obj[state.lang] || obj.hi;

/* ---------- Speech synthesis ---------- */
let voicesCache = [];
function loadVoices() { voicesCache = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function pickVoice() {
  const want = state.lang === "hi" ? ["hi", "hi-in"] : ["en-in", "en"];
  for (const w of want) {
    const v = voicesCache.find(v => v.lang && v.lang.toLowerCase().startsWith(w));
    if (v) return v;
  }
  return null;
}

function speak(text) {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) return resolve();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
    u.rate = 0.95;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
    setTimeout(resolve, 12000); // never hang the flow
  });
}

/* ---------- Speech recognition ---------- */
const Recog = window.SpeechRecognition || window.webkitSpeechRecognition || null;

function listen() {
  return new Promise((resolve, reject) => {
    if (!Recog) return reject(new Error("no-support"));
    const r = new Recog();
    r.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 1;
    state.recognizing = true;
    setMicUI(true);
    let done = false;
    const finish = (fn, val) => { if (!done) { done = true; state.recognizing = false; setMicUI(false); fn(val); } };
    r.onresult = (e) => {
      const res = e.results[0][0];
      finish(resolve, { text: res.transcript, confidence: res.confidence });
    };
    r.onerror = (e) => finish(reject, new Error(e.error || "error"));
    r.onend = () => finish(reject, new Error("no-speech"));
    try { r.start(); } catch (err) { finish(reject, err); }
    setTimeout(() => { try { r.stop(); } catch (_) {} }, 15000);
  });
}

function setMicUI(listening) {
  const btn = $("btn-mic");
  const status = $("mic-status");
  btn.classList.toggle("listening", listening);
  status.classList.toggle("listening", listening);
  status.classList.remove("error");
  status.textContent = listening ? S().micListening : S().micIdle;
}

function micFail(err) {
  const status = $("mic-status");
  status.classList.add("error");
  status.textContent = (err && err.message === "no-speech") ? S().noSpeech : S().micError;
}

/* ---------- Parsing helpers ---------- */
function norm(s) {
  return (s || "").toLowerCase()
    .replace(/[\u0966-\u096F]/g, (c) => String(DEV_DIGITS[c]))
    .replace(/[.,!?;:'"\u0964]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordsToDigits(text) {
  // turn spoken digit words into a digit string: "nau aath do ek ..." -> "9821..."
  let out = "";
  for (const w of norm(text).split(" ")) {
    if (/^\d+$/.test(w)) out += w;
    else if (w in HI_DIGITS) out += String(HI_DIGITS[w]);
  }
  return out;
}

function parsePhone(text) {
  let digits = wordsToDigits(text);
  if (digits.length > 10) digits = digits.slice(-10);
  if (digits.length === 10 && /^[6-9]/.test(digits)) return digits;
  if (digits.length === 10) return digits; // accept anyway, read-back catches mistakes
  return null;
}

function parseNumber(text) {
  const t = norm(text);
  const plain = t.replace(/,/g, "").match(/\d+/);
  if (plain && plain[0].length > 2) return parseInt(plain[0], 10);
  const words = t.split(" ");
  let total = 0, current = 0, used = false, pendingHalf = 0;
  for (const w of words) {
    if (/^\d+$/.test(w)) { current += parseInt(w, 10); used = true; }
    else if (w in HI_DIGITS) { current += HI_DIGITS[w]; used = true; }
    else if (w in HI_HALF) { pendingHalf = HI_HALF[w]; used = true; }
    else if (w in HI_NUM_WORDS) {
      const n = HI_NUM_WORDS[w]; used = true;
      if (n >= 1000 && pendingHalf) { total += pendingHalf * n; pendingHalf = 0; current = 0; }
      else if (n >= 1000) { total += (current || 1) * n; current = 0; }
      else if (n === 100) { current = (current || 1) * 100; }
      else current += n;
    }
  }
  const val = total + current;
  if (!used) return null;
  return Math.round(val);
}

function parseDate(text) {
  const t = norm(text);
  const now = new Date();
  const mk = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  if (/\b(kal|tomorrow)\b/.test(t)) { const d = new Date(now); d.setDate(d.getDate() + 1); return mk(d); }
  if (/\b(parso|day after)\b/.test(t)) { const d = new Date(now); d.setDate(d.getDate() + 2); return mk(d); }
  if (/\b(aaj|today)\b/.test(t)) return mk(now);
  const iso = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) { const d = new Date(+iso[1], +iso[2] - 1, +iso[3]); return isNaN(d) ? null : mk(d); }
  const dm = t.match(/(\d{1,2})\s*(?:\/|-)?\s*([a-z]+)/);
  if (dm && MONTHS[dm[2]]) {
    const day = parseInt(dm[1], 10);
    if (day >= 1 && day <= 31) {
      const d = new Date(now.getFullYear(), MONTHS[dm[2]] - 1, day);
      if (d < now) d.setFullYear(d.getFullYear() + 1);
      return mk(d);
    }
  }
  const md = t.match(/([a-z]+)\s*(\d{1,2})/);
  if (md && MONTHS[md[1]]) {
    const day = parseInt(md[2], 10);
    if (day >= 1 && day <= 31) {
      const d = new Date(now.getFullYear(), MONTHS[md[1]] - 1, day);
      if (d < now) d.setFullYear(d.getFullYear() + 1);
      return mk(d);
    }
  }
  return null;
}

function matchChoice(field, text) {
  // word-boundary match; prefer the option mentioned earliest in the sentence
  const t = " " + norm(text) + " ";
  let best = null;
  for (const c of field.choices) {
    for (const k of c.keys) {
      const idx = t.indexOf(" " + k + " ");
      if (idx === -1) continue;
      if (!best || idx < best.idx || (idx === best.idx && k.length > best.len)) {
        best = { c, idx, len: k.length };
      }
    }
  }
  return best ? L(best.c) : null;
}

function validate(field, raw) {
  const t = (raw || "").trim();
  if (!t) return { ok: false, msg: S().heardBad };
  switch (field.type) {
    case "name": {
      const v = t.replace(/\s+/g, " ");
      if (v.length < 2 || /^[\d\s]+$/.test(v)) return { ok: false, msg: S().nameBad };
      return { ok: true, value: v };
    }
    case "text": {
      if (t.length < 2) return { ok: false, msg: S().textBad };
      return { ok: true, value: t };
    }
    case "phone": {
      const v = parsePhone(t);
      return v ? { ok: true, value: v } : { ok: false, msg: S().phoneBad };
    }
    case "number": {
      const v = parseNumber(t);
      if (v === null || isNaN(v)) return { ok: false, msg: S().numBad };
      if (field.min !== undefined && v < field.min) return { ok: false, msg: S().numBad };
      if (field.max !== undefined && v > field.max) return { ok: false, msg: S().numBad };
      return { ok: true, value: String(v) };
    }
    case "date": {
      const v = parseDate(t);
      return v ? { ok: true, value: v } : { ok: false, msg: S().dateBad };
    }
    case "choice": {
      const v = matchChoice(field, t);
      return v ? { ok: true, value: v } : { ok: false, msg: S().choiceBad + " " + L(field.hint) };
    }
    default:
      return { ok: true, value: t };
  }
}

/* ---------- Voice commands ---------- */
function detectCommand(text) {
  const t = norm(text);
  const has = (...ws) => ws.some(w => t.split(" ").includes(w) || t === w);
  if (has("dobara", "repeat", "phir", "fir")) return "repeat";
  if (has("pichhla", "pichla", "back", "wapas", "peeche")) return "back";
  if (has("shuru", "restart")) return "restart";
  if (has("madad", "help")) return "help";
  return null;
}

/* ---------- Rendering ---------- */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
}

function addBubble(kind, text, hint) {
  const log = $("chat-log");
  const div = document.createElement("div");
  div.className = "bubble " + kind;
  div.textContent = text;
  if (hint) {
    const h = document.createElement("span");
    h.className = "bubble-hint";
    h.textContent = hint;
    div.appendChild(h);
  }
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function renderScenarios() {
  const list = $("scenario-list");
  list.innerHTML = "";
  for (const sc of SCENARIOS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "scenario-card";
    b.innerHTML = `<span class="scenario-emoji">${sc.emoji}</span>
      <span class="scenario-text">${L(sc.name)}<small>${L(sc.desc)}</small></span>`;
    b.addEventListener("click", () => startScenario(sc));
    list.appendChild(b);
  }
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (S()[k]) el.textContent = S()[k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (S()[k]) el.placeholder = S()[k];
  });
  $("lang-hi").classList.toggle("active", state.lang === "hi");
  $("lang-en").classList.toggle("active", state.lang === "en");
  renderScenarios();
}

function updateProgress() {
  const total = state.scenario ? state.scenario.fields.length : 1;
  $("progress-bar").style.width = Math.round((state.qIndex / total) * 100) + "%";
}

/* ---------- Flow ---------- */
async function startScenario(sc) {
  state.scenario = sc;
  state.qIndex = 0;
  state.answers = {};
  state.attempts = 0;
  state.awaitingConfirm = false;
  $("chat-log").innerHTML = "";
  showScreen("screen-chat");
  updateProgress();
  const g = S().greet(sc);
  addBubble("bot", g);
  await speak(g);
  askCurrent();
}

function currentField() {
  return state.scenario.fields[state.qIndex];
}

async function askCurrent() {
  const f = currentField();
  if (!f) return showSummary();
  const q = L(f.ask);
  const hint = L(f.hint);
  addBubble("bot", q, hint);
  await speak(q + ". " + hint);
  const ans = await listen().catch((e) => { micFail(e); return null; });
  if (ans === null) return; // wait for typed input
  handleAnswer(ans.text);
}

async function handleAnswer(raw) {
  if (!state.scenario) return;
  const cmd = detectCommand(raw);
  if (cmd) return runCommand(cmd);

  if (state.awaitingEditPick) {
    return handleEditPick(raw);
  }

  const f = currentField();
  if (!f) return;
  const res = validate(f, raw);
  if (!res.ok) {
    state.attempts++;
    addBubble("bot warn", res.msg, state.attempts >= 2 ? S().typePlaceholder : undefined);
    await speak(res.msg);
    if (state.attempts < 3) {
      const ans = await listen().catch((e) => { micFail(e); return null; });
      if (ans !== null) return handleAnswer(ans.text);
    }
    return; // typed input remains available
  }
  state.attempts = 0;
  state.answers[f.key] = res.value;
  addBubble("user", res.value);
  if (state.editSingle) {
    // single-field edit from the summary screen: go straight back to read-back
    state.editSingle = false;
    return showSummary();
  }
  state.qIndex++;
  updateProgress();
  if (state.qIndex >= state.scenario.fields.length) return showSummary();
  askCurrent();
}

async function runCommand(cmd) {
  switch (cmd) {
    case "repeat": {
      const f = currentField();
      if (f) await speak(L(f.ask) + ". " + L(f.hint));
      const ans = await listen().catch((e) => { micFail(e); return null; });
      if (ans !== null) handleAnswer(ans.text);
      break;
    }
    case "back": {
      if (state.qIndex > 0) {
        state.qIndex--;
        delete state.answers[currentField().key];
        updateProgress();
        askCurrent();
      } else {
        await speak(S().heardBad);
      }
      break;
    }
    case "restart": {
      startScenario(state.scenario);
      break;
    }
    case "help": {
      addBubble("bot", S().help);
      await speak(S().help);
      const ans = await listen().catch((e) => { micFail(e); return null; });
      if (ans !== null) handleAnswer(ans.text);
      break;
    }
  }
}

/* ---------- Summary, edit, submit ---------- */
function answerPairs() {
  return state.scenario.fields.map(f => ({ key: f.key, k: L(f.label), v: state.answers[f.key] }));
}

async function showSummary() {
  showScreen("screen-summary");
  const list = $("summary-list");
  list.innerHTML = "";
  for (const p of answerPairs()) {
    const row = document.createElement("div");
    row.className = "summary-item";
    const ks = document.createElement("span"); ks.className = "k"; ks.textContent = p.k;
    const vs = document.createElement("span"); vs.className = "v"; vs.textContent = p.v;
    const btn = document.createElement("button");
    btn.className = "btn btn-cmd"; btn.type = "button";
    btn.textContent = state.lang === "hi" ? "Badlo" : "Change";
    btn.addEventListener("click", () => editField(p.key));
    row.appendChild(ks); row.appendChild(vs); row.appendChild(btn);
    list.appendChild(row);
  }
  const rb = S().readback(answerPairs()) + " " + S().confirmPrompt;
  await speak(rb);
  state.awaitingConfirm = true;
  const ans = await listen().catch(() => null);
  state.awaitingConfirm = false;
  if (ans === null) return; // buttons remain
  handleConfirmSpeech(ans.text);
}

function handleConfirmSpeech(text) {
  const t = norm(text);
  const words = t.split(" ");
  if (S().yesWords.some(w => words.includes(w))) return submit();
  if (S().noWords.some(w => words.includes(w))) {
    state.awaitingEditPick = true;
    speak(S().editWhich).then(async () => {
      const ans = await listen().catch(() => null);
      if (ans !== null) handleEditPick(ans.text);
      else showScreen("screen-summary"); // they can tap a Change button
    });
    return;
  }
  // unclear: stay on summary
  speak(S().confirmPrompt);
}

function handleEditPick(raw) {
  const t = norm(raw);
  const f = state.scenario.fields.find(fl =>
    t.includes(norm(fl.key.replace(/_/g, " "))) ||
    t.includes(norm(fl.label.hi)) ||
    t.includes(norm(fl.label.en)));
  state.awaitingEditPick = false;
  if (!f) { speak(S().editNotFound); return; }
  editField(f.key);
}

function editField(key) {
  state.awaitingEditPick = false;
  state.awaitingConfirm = false;
  const idx = state.scenario.fields.findIndex(f => f.key === key);
  if (idx < 0) return;
  state.qIndex = idx;
  showScreen("screen-chat");
  $("chat-log").innerHTML = "";
  updateProgress();
  // re-ask only this field, then jump back to summary
  const f = currentField();
  (async () => {
    addBubble("bot", L(f.ask), L(f.hint));
    await speak(L(f.ask) + ". " + L(f.hint));
    const ans = await listen().catch((e) => { micFail(e); return null; });
    if (ans === null) { state.editSingle = true; return; }
    state.editSingle = true;
    handleAnswer(ans.text);
  })();
}

function makeRef() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BS-${ymd}-${rand}`;
}

async function submit() {
  state.awaitingConfirm = false;
  const ref = makeRef();
  $("ref-id").textContent = ref;
  showScreen("screen-done");
  await speak(S().submitSpeak(ref));
}

/* ---------- Wire up ---------- */
function init() {
  applyI18n();

  $("lang-hi").addEventListener("click", () => { state.lang = "hi"; applyI18n(); });
  $("lang-en").addEventListener("click", () => { state.lang = "en"; applyI18n(); });

  $("btn-home").addEventListener("click", () => { state.scenario = null; showScreen("screen-home"); });
  $("btn-again").addEventListener("click", () => { state.scenario = null; showScreen("screen-home"); });

  $("btn-mic").addEventListener("click", async () => {
    if (state.recognizing) return;
    const ans = await listen().catch((e) => { micFail(e); return null; });
    if (ans === null) return;
    if (state.awaitingConfirm) { state.awaitingConfirm = false; handleConfirmSpeech(ans.text); return; }
    if (state.awaitingEditPick) { handleEditPick(ans.text); return; }
    handleAnswer(ans.text);
  });

  const sendTyped = () => {
    const inp = $("typed-input");
    const v = inp.value.trim();
    if (!v) return;
    inp.value = "";
    if (state.editSingle) {
      state.editSingle = false;
      const f = currentField();
      const res = validate(f, v);
      if (!res.ok) { addBubble("bot warn", res.msg); speak(res.msg); state.editSingle = true; return; }
      state.answers[f.key] = res.value;
      addBubble("user", res.value);
      showSummary();
      return;
    }
    handleAnswer(v);
  };
  $("btn-send").addEventListener("click", sendTyped);
  $("typed-input").addEventListener("keydown", (e) => { if (e.key === "Enter") sendTyped(); });

  document.querySelectorAll(".btn-cmd[data-cmd]").forEach(b =>
    b.addEventListener("click", () => runCommand(b.getAttribute("data-cmd"))));

  $("btn-confirm-yes").addEventListener("click", submit);
  $("btn-confirm-no").addEventListener("click", () => {
    state.awaitingEditPick = true;
    speak(S().editWhich);
  });

  if (!Recog) {
    const status = $("mic-status");
    status.classList.add("error");
    status.textContent = state.lang === "hi"
      ? "Is browser mein voice input nahi hai - type kar ke form bharein."
      : "This browser has no voice input - you can still fill the form by typing.";
  }

  // deep link: index.html#doctor / #complaint / #scholarship jumps straight into a scenario
  const h = (location.hash || "").slice(1);
  const sc = SCENARIOS.find(s => s.id === h);
  if (sc) startScenario(sc);
}

document.addEventListener("DOMContentLoaded", init);
