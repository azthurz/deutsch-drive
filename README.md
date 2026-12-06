# 🇩🇪 Deutsch Drive: learn German for work in 5 months

A free, Duolingo-style German course that runs entirely in your browser and is hosted on GitHub Pages. It's built for a professional joining a German automotive team in a **strategic sourcing / procurement** role, going from zero to **beginner-intermediate (A1 → A2)** in about 5 months.

No account, no server, no ads. Progress is saved in your browser.

## What's inside

| Section | What you do |
|---|---|
| 🛣️ **Learn** | 16 units, 60+ lessons, ordered month by month. Each lesson mixes exercise types: new-word cards, multiple choice, "what do you hear?", **type the German** (with ä ö ü ß keys), **tap words to build sentences**, matching pairs, dictation, and **speak it out loud**. Mistakes come back at the end of the lesson until you get them right. |
| 🃏 **Cards** | Flashcards with **spaced repetition**: easy cards come back less often, hard ones sooner. Every word you learn gets added automatically. You can practice DE→EN, EN→DE or mixed, and keyboard shortcuts work (Space to flip, 1–4 to grade). |
| 🎙️ **Speak** | Pronunciation drills (ü, ö, ch, R, sch/st/sp, z/w/v, ei/ie), work survival phrases and tongue twisters. **Hear it** at normal or slow speed, **say it** and get a % match score with the missed words highlighted, and **record yourself** to compare with the audio (shadowing). |
| 💬 **Talk** | 10 workplace conversations: first day, cafeteria, scheduling, plant tour, **price negotiation with a supplier**, **calling about a late delivery**, team status meeting, taxi in Stuttgart, Monday small talk, and switching to "du" after work. **Listen** to both voices, then **role-play**: the app speaks your colleague's lines and you answer out loud. |
| 📘 **Guide** | Grammar cheat sheets (articles and cases, word order, verbs, past tense, numbers), German workplace culture, and a searchable dictionary with audio. |
| 🏠 **Home** | Daily goal ring, streak, a 25-minute "today's workout", a 14-day activity chart, and the 5-month roadmap. |

### The 5-month roadmap
1. **Foundations:** greetings, introducing yourself, numbers and time, office vocabulary (der/die/das)
2. **Daily life at work:** cafeteria, daily routine (word order), scheduling meetings
3. **Cars & sourcing:** vehicle parts, procurement vocabulary (Lieferant, Angebot, Anfrage, Vertrag…), prices and negotiation
4. **Communication:** phone and email phrases, opinions in meetings, business travel to Stuttgart
5. **Beginner-intermediate:** past tense (Perfekt), small talk, projects and modal verbs

## Publish it as a website (GitHub Pages, about 2 minutes)

1. Merge this branch into `main`, or pick this branch in step 3.
2. On GitHub, open the repository → **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then click **Save**.
4. After about a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

Add it to your phone's home screen (Share → *Add to Home Screen*) so it works like an app.

> **Tip:** your progress lives in the browser you use. Use **Settings → Export / Import progress** to move it between your laptop and your phone.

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

Doing a little every day beats long sessions now and then. *Viel Erfolg!* 🚗
