# 🇩🇪 Deutsch Drive: learn German by June 21

A free, Duolingo-style German course that runs entirely in your browser and is hosted on GitHub Pages. It's built for a professional joining a German automotive team in a **strategic sourcing / procurement** role, going from zero to **beginner-intermediate (A1 → A2)** in about 6 months, for work *and* everyday life. Your buddy **Wurstl the dachshund** 🐶 cheers you on.

No account, no server, no ads. Progress is saved in your browser.

## What's inside

| Section | What you do |
|---|---|
| 🛣️ **Learn** | 24 units, about 90 lessons, ordered month by month. Each lesson mixes exercise types: new-word cards, multiple choice, "what do you hear?", **type the German** (with ä ö ü ß keys), **tap words to build sentences**, matching pairs, dictation, and **speak it out loud**. Mistakes come back at the end of the lesson until you get them right. |
| 🃏 **Cards** | Flashcards with **spaced repetition**: easy cards come back less often, hard ones sooner. Every word you learn gets added automatically. You can practice DE→EN, EN→DE or mixed, and keyboard shortcuts work (Space to flip, 1–4 to grade). |
| 🎙️ **Speak** | Pronunciation drills (ü, ö, ch, R, sch/st/sp, z/w/v, ei/ie), work survival phrases and tongue twisters. **Hear it** at normal or slow speed, **say it** and get a % match score with the missed words highlighted, and **record yourself** to compare with the audio (shadowing). |
| 💬 **Talk** | 15 conversations: first day, cafeteria, **a sausage stand**, **the bakery**, scheduling, plant tour, **price negotiation**, **calling about a late delivery**, **status update for Craig (du)**, **supplier development visit**, **market-analysis chat with Craig**, taxi in Stuttgart, weekend hiking plans, Monday small talk, and switching to "du" after work. **Listen** to both voices, then **role-play**: the app speaks your colleague's lines and you answer out loud. |
| 🌭 **Fun** | 28 German sayings (*Das ist mir Wurst!*, *Ich verstehe nur Bahnhof*, *Butter bei die Fische!*), everyday slang (*Na?*, *Genau!*, *Passt!*), and culture facts. Add them all to your flashcards with one tap. |
| 📘 **Guide** | Grammar cheat sheets (articles and cases, word order, verbs, past tense, numbers), German workplace culture, and a searchable dictionary with audio. |
| 🏠 **Home** | Daily goal ring, streak, a 25-minute "today's workout", a 14-day activity chart, and the 5-month roadmap. |

### The roadmap to June 21
1. **Foundations:** greetings, introducing yourself, numbers and time, office vocabulary (der/die/das)
2. **Daily life & food:** cafeteria, *Wurst, Brezel & Bier*, daily routine, scheduling
3. **Cars, components & sourcing:** vehicle parts, **exterior & interior components**, suppliers, quotes, negotiation
4. **Life outside work:** about me and family, weekend and hobbies, shopping and errands, small talk
5. **Communication & market intelligence:** phone and email, meetings, travel, **market analysis, cost engineering, supplier development**
6. **Ready for the team:** past tense, **du with colleagues**, feelings and health, projects and plans

### 🎤 Real native-speaker audio (free)
Single words play **real human recordings** by volunteer native speakers from [Lingua Libre](https://lingualibre.org) and Wiktionary, hosted on Wikimedia Commons under free licenses (mostly CC BY-SA). Your browser looks them up live, and you can see the credits in Settings. Whole sentences and dialogues use your device's built-in German voice, because there are no free human recordings of custom sentences. Edge and Safari offer the most natural-sounding voices.

## Publish it as a website (free)

GitHub Pages is free for **public** repositories. Private repos need a paid plan.

1. Repo → **Settings** → **General** → scroll to **Danger Zone** → **Change visibility** → **Public**.
2. Repo → **Settings** → **Pages** → **Source: Deploy from a branch** → **Branch: `main`**, folder **`/ (root)`** → **Save**.
3. After about a minute it's live at **https://thursbyavery-bot.github.io/desktop-tutorial/**

On your phone, open the link and tap **Share → Add to Home Screen**. It installs like an app, with Wurstl as the icon.

> Progress lives in each browser. Use **Settings → Export / Import progress** to move it between your laptop and phone.

## Browser notes
- **Audio (text-to-speech):** works everywhere, using your device's German voice. **Chrome and Edge** have the most natural voices. If you hear no German voice, see Settings for how to install one on your device.
- **Speech checking (microphone):** works in **Chrome, Edge and Safari** (desktop, Android and iPhone). Firefox can play audio and record you, but it can't score your pronunciation.
- The mic needs HTTPS. GitHub Pages provides it automatically.

## Run locally
Open `index.html` in a browser. For microphone features, serve it over localhost instead:
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Customize
All course content is in [`js/data.js`](js/data.js): units, vocabulary, sentences, conversations, drills and grammar notes. To add a word, append `["der Liefertermin", "the delivery date"]` to a unit's `vocab` list. New lessons are generated automatically (about 6 words per lesson, plus a unit review).

## Recommended daily routine (20–30 min)
1. **Cards:** clear your due reviews (5–10 min)
2. **Learn:** one new lesson (8–10 min)
3. **Speak or Talk:** one drill or one role-play, out loud (5–10 min)

Doing a little every day beats long sessions now and then. *Viel Erfolg, und ich drücke dir die Daumen!* 🚗🌭
