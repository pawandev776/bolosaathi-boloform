# BoloSaathi BoloForm

Bol kar form bharein - fill everyday Indian forms by speaking, in Hindi or English.

BoloSaathi BoloForm turns confusing English online forms into spoken questions.
The assistant asks one question at a time, maps your spoken answers to the form
fields, reads everything back, and only "submits" after an explicit voice
confirmation ("haan, submit karo").

Built for **Build for Bharat (Scaler x Wispr Flow), Round 2** - theme:
*Everyday access for all*.

## Demo scenarios

1. **Doctor appointment** - OPD booking at a government hospital
2. **Municipal complaint** - streetlight, garbage, water leak, pothole
3. **Scholarship registration** - basic student registration

## Run it (one command)

```bash
docker compose up
```

Then open http://localhost:8080 in Chrome or Edge.

No build step, no environment variables, no API keys. Everything runs in the
browser: speech recognition, speech synthesis, answer parsing and the
question flow. Nothing leaves the device.

## Use it

1. Pick a service on the home screen.
2. Tap **Boliye** (or the mic) and answer each question by speaking.
   Typing works everywhere as a fallback.
3. Voice commands at any time: **dobara** (repeat), **pichhla** (previous
   question), **shuru se** (start over), **madad** (help).
4. At the end the assistant reads back every answer. Say **"haan submit karo"**
   (or tap the button) to submit, or **"nahi"** to change an answer.
5. You get a reference number on screen and spoken aloud.

Language toggle (Hindi / English) is in the top bar - it switches the
questions, the voice recognition language and the spoken voice.

## What it handles

- Spoken numbers: digits one by one, Hindi number words
  ("paintalees", "assi hazaar", "dedh lakh"), Devanagari digits
- Spoken dates: "kal", "parso", "15 December", "2026-12-15"
- 10-digit mobile number extraction from natural speech
- Low-confidence / misheard answers: re-asks, then offers typing
- Editing a single answer from the summary (by voice or the Change buttons)

## Safety by design

- Never asks for passwords, OTPs or payment details
- Nothing is sent anywhere; the submit step is a local demo confirmation
- Every answer is read back and explicitly confirmed before submit

## Stack

- Plain HTML/CSS/JS (no frameworks, no dependencies)
- Web Speech API: `SpeechRecognition` (hi-IN / en-IN) + `speechSynthesis`
- nginx:alpine serves the static files; `docker-compose.yml` starts it

## Files

- `index.html` - screens: home, conversation, summary, confirmation
- `styles.css` - large-type, high-contrast, mobile-friendly UI
- `scenarios.js` - the three demo form definitions
- `app.js` - voice engine, parsers, question flow, confirmation gate
- `docker-compose.yml` - one-command start
