/* =========================================================
   Deutsch Drive — course content
   vocab:     [German, English, optional note]
   sentences: [German, English]
   Use "|" in German for accepted alternatives (first one is shown).
   "Alex" is replaced with the learner's name from Settings.
   ========================================================= */
window.DATA = {
  months: [
    { n: 1, title: "Foundations", goal: "Greet people, introduce yourself, count, name things in the office." },
    { n: 2, title: "Daily life & food", goal: "Order coffee and Wurst, describe your routine, schedule meetings." },
    { n: 3, title: "Cars, components & sourcing", goal: "Vehicle parts, exterior & interior components, suppliers, quotes, prices." },
    { n: 4, title: "Life outside work", goal: "Talk about yourself, your weekend, hobbies, shopping and errands." },
    { n: 5, title: "Communication & market intelligence", goal: "Phone and email, opinions in meetings, travel, market and cost analysis." },
    { n: 6, title: "Ready for the team", goal: "Past tense, du with colleagues, feelings, projects and plans." }
  ],
  // learning-path order (units are grouped by month in this order)
  order: ["u1", "u2", "u3", "u4", "u5", "food", "u6", "u7", "u8", "parts", "u9", "u10", "life", "free", "town", "u15", "u11", "u12", "u13", "market", "u14", "du", "feel", "u16"],

  units: [
    {
      id: "u1", month: 1, icon: "👋", title: "Hallo!", en: "Greetings & basics",
      tip: `<p><b>du vs. Sie.</b> German has two words for "you". Use <b>Sie</b> (formal, always capitalized) with colleagues you don't know well, managers, and suppliers. Use <b>du</b> with friends, or once someone offers it ("Wir können uns duzen").</p>
            <p>At work in Germany, start with <b>Sie</b> + <b>Herr/Frau + last name</b>. Let the other person offer <i>du</i>.</p>
            <p>💡 At lunchtime you'll often hear <b>"Mahlzeit!"</b> in German offices. It's a greeting, roughly "enjoy lunch!"</p>`,
      vocab: [
        ["Hallo", "hello / hi"],
        ["Guten Morgen", "good morning"],
        ["Guten Tag", "good day (formal hello)"],
        ["Guten Abend", "good evening"],
        ["Tschüss|Tschüs", "bye"],
        ["Auf Wiedersehen", "goodbye (formal)"],
        ["Bis später", "see you later"],
        ["Danke", "thanks"],
        ["Danke schön", "thank you very much"],
        ["Bitte", "please / you're welcome"],
        ["ja", "yes"],
        ["nein", "no"],
        ["Entschuldigung", "excuse me / sorry"],
        ["Wie geht's?", "how's it going?"],
        ["gut", "good / well"],
        ["ein bisschen", "a little"]
      ],
      sentences: [
        ["Guten Morgen, wie geht es Ihnen?", "Good morning, how are you? (formal)"],
        ["Mir geht es gut, danke.", "I am doing well, thanks."],
        ["Und Ihnen?", "And you? (formal)"],
        ["Hallo, wie geht's?", "Hi, how's it going?"],
        ["Entschuldigung, sprechen Sie Englisch?", "Excuse me, do you speak English?"],
        ["Ich spreche ein bisschen Deutsch.", "I speak a little German."],
        ["Tschüss, bis später!", "Bye, see you later!"],
        ["Auf Wiedersehen und bis morgen!", "Goodbye and see you tomorrow!"],
        ["Danke schön! Bitte schön.", "Thank you very much! You're welcome."]
      ]
    },
    {
      id: "u2", month: 1, icon: "🙋", title: "Ich bin…", en: "Introducing yourself",
      tip: `<p><b>Verb endings (present tense).</b> Take the stem (<i>komm-</i> from <i>kommen</i>) and add:</p>
            <table class="gt"><tr><td>ich</td><td>komm<b>e</b></td><td>wir</td><td>komm<b>en</b></td></tr>
            <tr><td>du</td><td>komm<b>st</b></td><td>ihr</td><td>komm<b>t</b></td></tr>
            <tr><td>er/sie/es</td><td>komm<b>t</b></td><td>sie/Sie</td><td>komm<b>en</b></td></tr></table>
            <p><b>sein</b> (to be) is irregular: ich <b>bin</b>, du <b>bist</b>, er <b>ist</b>, wir <b>sind</b>, ihr <b>seid</b>, Sie <b>sind</b>.</p>`,
      vocab: [
        ["ich", "I"],
        ["Sie", "you (formal)"],
        ["du", "you (informal)"],
        ["heißen", "to be called"],
        ["der Name", "the name"],
        ["kommen", "to come"],
        ["aus", "from / out of"],
        ["wohnen", "to live (reside)"],
        ["arbeiten", "to work"],
        ["bei", "at (a company) / with"],
        ["sprechen", "to speak"],
        ["lernen", "to learn"],
        ["Deutsch", "German (language)"],
        ["Englisch", "English (language)"],
        ["der Kollege", "the colleague (male)"],
        ["die Kollegin", "the colleague (female)"],
        ["neu", "new"],
        ["Freut mich!", "Nice to meet you!"]
      ],
      sentences: [
        ["Wie heißen Sie?", "What is your name? (formal)"],
        ["Ich heiße Alex.", "My name is Alex."],
        ["Woher kommen Sie?", "Where do you come from?"],
        ["Ich komme aus den USA.", "I come from the USA."],
        ["Ich wohne in Alabama.", "I live in Alabama."],
        ["Ich arbeite bei Mercedes-Benz.", "I work at Mercedes-Benz."],
        ["Ich bin neu im Team.", "I am new on the team."],
        ["Freut mich, Sie kennenzulernen.", "Nice to meet you. (formal)"],
        ["Ich lerne Deutsch.", "I am learning German."],
        ["Das ist mein Kollege.", "This is my colleague."],
        ["Mein Teamleiter heißt Craig.", "My team lead's name is Craig."]
      ]
    },
    {
      id: "u3", month: 1, icon: "🔢", title: "Zahlen & Zeit", en: "Numbers & telling time",
      tip: `<p><b>Numbers above 20 are said "backwards":</b> 21 = <i>einundzwanzig</i> (one-and-twenty), 45 = <i>fünfundvierzig</i>.</p>
            <p><b>Watch out for "halb"!</b> <i>halb neun</i> means <b>8:30</b> (half <i>to</i> nine), not 9:30.</p>
            <p>Germany uses the 24-hour clock in business: <i>Das Meeting ist um 14 Uhr</i> = 2 PM. Prices use a comma: 8,50 € = <i>acht Euro fünfzig</i>.</p>`,
      vocab: [
        ["null", "zero"], ["eins", "one"], ["zwei", "two"], ["drei", "three"],
        ["vier", "four"], ["fünf", "five"], ["sechs", "six"], ["sieben", "seven"],
        ["acht", "eight"], ["neun", "nine"], ["zehn", "ten"], ["elf", "eleven"],
        ["zwölf", "twelve"], ["zwanzig", "twenty"], ["dreißig", "thirty"],
        ["hundert", "hundred"], ["tausend", "thousand"],
        ["die Uhr", "the clock / o'clock"], ["die Stunde", "the hour"],
        ["die Minute", "the minute"], ["halb", "half"]
      ],
      sentences: [
        ["Wie spät ist es?", "What time is it?"],
        ["Es ist acht Uhr.", "It is eight o'clock."],
        ["Es ist halb neun.", "It is half past eight."],
        ["Das Meeting ist um zehn Uhr.", "The meeting is at ten o'clock."],
        ["Um wie viel Uhr?", "At what time?"],
        ["Ich habe eine Stunde Zeit.", "I have one hour of time."],
        ["Das kostet zwanzig Euro.", "That costs twenty euros."],
        ["Wir brauchen tausend Teile.", "We need a thousand parts."]
      ]
    },
    {
      id: "u4", month: 1, icon: "🏢", title: "Im Büro", en: "In the office · der / die / das",
      tip: `<p><b>Every noun has a gender:</b> <b>der</b> (masculine), <b>die</b> (feminine), <b>das</b> (neuter). Always learn nouns <i>with</i> their article, like <i>der Drucker</i>, not just <i>Drucker</i>.</p>
            <p>Nouns are <b>always capitalized</b> in German.</p>
            <p>Shortcuts: words ending in <i>-ung, -heit, -keit, -ion</i> are <b>die</b>. Words ending in <i>-chen</i> are <b>das</b>. Plural is always <b>die</b>.</p>`,
      vocab: [
        ["das Büro", "the office"],
        ["der Computer", "the computer"],
        ["der Bildschirm", "the screen / monitor"],
        ["der Tisch", "the table / desk"],
        ["der Stuhl", "the chair"],
        ["der Drucker", "the printer"],
        ["das Telefon", "the telephone"],
        ["die E-Mail", "the email"],
        ["das Dokument", "the document"],
        ["die Besprechung", "the meeting"],
        ["der Raum", "the room"],
        ["der Teamleiter", "the team lead"],
        ["der Chef", "the boss (male)"],
        ["die Chefin", "the boss (female)"],
        ["die Firma", "the company"],
        ["das Werk", "the plant / factory"],
        ["der Ausweis", "the ID badge"],
        ["groß", "big"],
        ["klein", "small"]
      ],
      sentences: [
        ["Das ist mein Büro.", "This is my office."],
        ["Wo ist der Drucker?", "Where is the printer?"],
        ["Der Computer ist neu.", "The computer is new."],
        ["Die Besprechung ist im Raum drei.", "The meeting is in room three."],
        ["Mein Ausweis ist im Auto.", "My badge is in the car."],
        ["Das Werk ist sehr groß.", "The plant is very big."],
        ["Meine Kollegin heißt Anna.", "My colleague's name is Anna."],
        ["Ich schreibe eine E-Mail.", "I am writing an email."],
        ["Die Firma ist in Stuttgart.", "The company is in Stuttgart."]
      ]
    },
    {
      id: "u5", month: 2, icon: "☕", title: "Kaffee & Kantine", en: "Coffee, food & the cafeteria",
      tip: `<p><b>Accusative case, part 1.</b> When a masculine noun is the <i>object</i> of the sentence, <b>der → den</b> and <b>ein → einen</b>:</p>
            <p><i>Der Kaffee ist heiß.</i> (subject) → <i>Ich möchte <b>einen</b> Kaffee.</i> (object)</p>
            <p>Feminine (<i>die/eine</i>) and neuter (<i>das/ein</i>) don't change. Only masculine does.</p>
            <p><b>Ordering politely:</b> <i>Ich möchte…</i> (I would like…) or <i>Ich hätte gern…</i> (I'd like to have…).</p>`,
      vocab: [
        ["der Kaffee", "the coffee"],
        ["der Tee", "the tea"],
        ["das Wasser", "the water"],
        ["die Milch", "the milk"],
        ["der Zucker", "the sugar"],
        ["das Brötchen", "the bread roll"],
        ["das Mittagessen", "the lunch"],
        ["die Mittagspause", "the lunch break"],
        ["die Kantine", "the cafeteria"],
        ["möchten", "would like"],
        ["essen", "to eat"],
        ["trinken", "to drink"],
        ["mit", "with"],
        ["ohne", "without"],
        ["lecker", "tasty"],
        ["die Rechnung", "the bill / invoice"],
        ["Ich hätte gern…", "I'd like…"]
      ],
      sentences: [
        ["Ich möchte einen Kaffee, bitte.", "I would like a coffee, please."],
        ["Mit Milch, ohne Zucker.", "With milk, without sugar."],
        ["Was möchten Sie trinken?", "What would you like to drink?"],
        ["Ich trinke Wasser.", "I am drinking water."],
        ["Gehen wir in die Kantine?", "Shall we go to the cafeteria?"],
        ["Das Essen ist lecker.", "The food is tasty."],
        ["Ich hätte gern ein Brötchen.", "I would like a bread roll."],
        ["Wann machen wir Mittagspause?", "When are we taking a lunch break?"],
        ["Die Rechnung, bitte.", "The bill, please."]
      ]
    },
    {
      id: "u6", month: 2, icon: "⏰", title: "Mein Tag", en: "Daily routine · word order",
      tip: `<p><b>The verb is always in position 2.</b> If you start with something other than the subject, the subject moves after the verb:</p>
            <p><i>Ich arbeite heute.</i> → <i>Heute <b>arbeite</b> ich.</i></p>
            <p><b>Separable verbs</b> split in two. The prefix goes to the end: <i>aufstehen</i> → <i>Ich <b>stehe</b> um sechs Uhr <b>auf</b>.</i> <i>anfangen</i> → <i>Die Arbeit <b>fängt</b> um sieben <b>an</b>.</i></p>`,
      vocab: [
        ["aufstehen", "to get up"],
        ["frühstücken", "to have breakfast"],
        ["fahren", "to drive / to go (by vehicle)"],
        ["die Arbeit", "the work"],
        ["anfangen", "to start / begin"],
        ["der Morgen", "the morning"],
        ["der Mittag", "noon / midday"],
        ["der Abend", "the evening"],
        ["heute", "today"],
        ["morgen", "tomorrow"],
        ["gestern", "yesterday"],
        ["immer", "always"],
        ["oft", "often"],
        ["manchmal", "sometimes"],
        ["nie", "never"],
        ["früh", "early"],
        ["spät", "late"]
      ],
      sentences: [
        ["Ich stehe um sechs Uhr auf.", "I get up at six o'clock."],
        ["Ich fahre mit dem Auto zur Arbeit.", "I drive to work by car."],
        ["Die Arbeit fängt um sieben Uhr an.", "Work starts at seven o'clock."],
        ["Heute arbeite ich bis fünf.", "Today I am working until five."],
        ["Morgen habe ich frei.", "Tomorrow I am off."],
        ["Am Morgen trinke ich immer Kaffee.", "In the morning I always drink coffee."],
        ["Manchmal esse ich in der Kantine.", "Sometimes I eat in the cafeteria."],
        ["Ich bin nie spät.", "I am never late."]
      ]
    },
    {
      id: "u7", month: 2, icon: "📅", title: "Termine", en: "Days, dates & scheduling",
      tip: `<p><b>am</b> + day: <i>am Montag</i> (on Monday). <b>um</b> + time: <i>um zehn Uhr</i> (at ten). <b>im</b> + month: <i>im Januar</i> (in January).</p>
            <p><b>Negating nouns:</b> use <b>kein/keine</b>: <i>Ich habe <b>keine</b> Zeit.</i> (I have no time). Use <b>nicht</b> for everything else: <i>Das passt <b>nicht</b>.</i></p>
            <p>Germans value punctuality. "Pünktlich" means on time, and 5 minutes early is normal.</p>`,
      vocab: [
        ["der Montag", "Monday"], ["der Dienstag", "Tuesday"], ["der Mittwoch", "Wednesday"],
        ["der Donnerstag", "Thursday"], ["der Freitag", "Friday"], ["der Samstag", "Saturday"],
        ["der Sonntag", "Sunday"],
        ["der Termin", "the appointment / meeting slot"],
        ["die Woche", "the week"],
        ["das Wochenende", "the weekend"],
        ["der Monat", "the month"],
        ["nächste Woche", "next week"],
        ["Zeit haben", "to have time"],
        ["passen", "to suit / to work (for someone)"],
        ["verschieben", "to postpone / reschedule"],
        ["leider", "unfortunately"],
        ["pünktlich", "on time / punctual"]
      ],
      sentences: [
        ["Haben Sie am Montag Zeit?", "Do you have time on Monday?"],
        ["Passt Ihnen Dienstag um zehn?", "Does Tuesday at ten work for you?"],
        ["Ja, das passt gut.", "Yes, that works well."],
        ["Leider habe ich am Freitag keine Zeit.", "Unfortunately I don't have time on Friday."],
        ["Wir haben nächste Woche einen Termin.", "We have an appointment next week."],
        ["Können wir den Termin verschieben?", "Can we reschedule the appointment?"],
        ["Das Meeting ist am Mittwoch.", "The meeting is on Wednesday."],
        ["Schönes Wochenende!", "Have a nice weekend!"]
      ]
    },
    {
      id: "u8", month: 3, icon: "🚗", title: "Das Auto", en: "Cars & the plant",
      tip: `<p><b>Plurals</b> are irregular, so learn them as you go: <i>das Auto → die Autos</i>, <i>das Teil → die Teile</i>, <i>der Reifen → die Reifen</i>, <i>das Fahrzeug → die Fahrzeuge</i>, <i>die Tür → die Türen</i>.</p>
            <p><b>Compound nouns</b> are just words glued together. The <i>last</i> word sets the gender: <i>das Lenk + das Rad = <b>das</b> Lenkrad</i> (steering wheel), <i>die Produktion + die Linie = die Produktionslinie</i>.</p>`,
      vocab: [
        ["das Auto", "the car"],
        ["das Fahrzeug", "the vehicle"],
        ["der Motor", "the engine / motor"],
        ["das Elektroauto", "the electric car"],
        ["die Batterie", "the battery"],
        ["das Rad", "the wheel"],
        ["der Reifen", "the tire"],
        ["die Tür", "the door"],
        ["der Sitz", "the seat"],
        ["das Lenkrad", "the steering wheel"],
        ["die Bremse", "the brake"],
        ["die Karosserie", "the car body"],
        ["der Kofferraum", "the trunk"],
        ["das Modell", "the model"],
        ["die Produktion", "the production"],
        ["die Montage", "the assembly"],
        ["bauen", "to build"],
        ["kaputt", "broken"]
      ],
      sentences: [
        ["Wir bauen SUVs in Alabama.", "We build SUVs in Alabama."],
        ["Das neue Modell ist elektrisch.", "The new model is electric."],
        ["Die Batterie ist sehr teuer.", "The battery is very expensive."],
        ["Das Fahrzeug hat einen Elektromotor.", "The vehicle has an electric motor."],
        ["Die Produktion beginnt im Januar.", "Production starts in January."],
        ["Der Reifen ist kaputt.", "The tire is broken."],
        ["Wie viele Fahrzeuge bauen wir pro Tag?", "How many vehicles do we build per day?"],
        ["Die Sitze kommen von einem Lieferanten.", "The seats come from a supplier."]
      ]
    },
    {
      id: "u9", month: 3, icon: "📦", title: "Einkauf & Lieferanten", en: "Procurement & suppliers",
      tip: `<p><b>Your job vocabulary.</b> In German companies the procurement department is <i>der Einkauf</i> (purchasing), and sourcing is <i>die Beschaffung</i>. A buyer is <i>der Einkäufer / die Einkäuferin</i>.</p>
            <p><b>zuständig für</b> = responsible for. This is a very useful phrase for explaining your role: <i>Ich bin für Batterien zuständig.</i></p>
            <p>Typical process words: <i>die Anfrage</i> (RFQ / inquiry) → <i>das Angebot</i> (quote) → <i>die Verhandlung</i> → <i>der Vertrag</i> (contract) → <i>die Bestellung</i> (purchase order) → <i>die Lieferung</i>.</p>`,
      vocab: [
        ["der Einkauf", "purchasing / procurement"],
        ["die Beschaffung", "sourcing"],
        ["der Lieferant", "the supplier"],
        ["die Lieferkette", "the supply chain"],
        ["die Anfrage", "the inquiry / RFQ"],
        ["das Angebot", "the quote / offer"],
        ["die Bestellung", "the order / purchase order"],
        ["der Vertrag", "the contract"],
        ["das Teil", "the part"],
        ["das Bauteil", "the component"],
        ["der Preis", "the price"],
        ["die Menge", "the quantity"],
        ["die Lieferung", "the delivery"],
        ["der Liefertermin", "the delivery date"],
        ["die Qualität", "the quality"],
        ["die Kosten", "the costs"],
        ["prüfen", "to check / review"],
        ["zuständig für", "responsible for"]
      ],
      sentences: [
        ["Ich arbeite im Einkauf.", "I work in purchasing."],
        ["Ich bin für Batterien zuständig.", "I am responsible for batteries."],
        ["Wir brauchen ein Angebot bis Freitag.", "We need a quote by Friday."],
        ["Der Lieferant ist in Mexiko.", "The supplier is in Mexico."],
        ["Die Qualität ist sehr gut.", "The quality is very good."],
        ["Wie hoch ist der Preis pro Teil?", "How high is the price per part?"],
        ["Die Lieferung kommt zu spät.", "The delivery is coming too late."],
        ["Wir prüfen den Vertrag.", "We are reviewing the contract."],
        ["Die Lieferkette ist stabil.", "The supply chain is stable."]
      ]
    },
    {
      id: "u10", month: 3, icon: "🤝", title: "Preise & Verhandlung", en: "Prices & negotiation",
      tip: `<p><b>Comparatives</b> add <b>-er</b>: <i>günstig → günstiger</i> (cheaper), <i>hoch → höher</i> (higher), <i>groß → größer</i>. Irregular: <i>gut → besser</i>, <i>viel → mehr</i>.</p>
            <p><b>müssen</b> (must) and <b>können</b> (can) send the main verb to the end: <i>Wir <b>müssen</b> Kosten <b>sparen</b>.</i></p>
            <p>German negotiation style is direct and fact-based. "Das ist leider nicht möglich" is a normal, polite no.</p>`,
      vocab: [
        ["teuer", "expensive"],
        ["billig", "cheap"],
        ["günstig", "affordable / good value"],
        ["der Rabatt", "the discount"],
        ["verhandeln", "to negotiate"],
        ["die Verhandlung", "the negotiation"],
        ["zu hoch", "too high"],
        ["das Budget", "the budget"],
        ["sparen", "to save"],
        ["mehr", "more"],
        ["weniger", "less"],
        ["der Zielpreis", "the target price"],
        ["der Vorschlag", "the proposal / suggestion"],
        ["die Zahlung", "the payment"],
        ["einverstanden", "agreed"],
        ["möglich", "possible"]
      ],
      sentences: [
        ["Der Preis ist zu hoch.", "The price is too high."],
        ["Können Sie uns einen Rabatt geben?", "Can you give us a discount?"],
        ["Unser Zielpreis ist zehn Euro pro Teil.", "Our target price is ten euros per part."],
        ["Das ist ein guter Vorschlag.", "That is a good proposal."],
        ["Wir müssen Kosten sparen.", "We have to save costs."],
        ["Ich bin einverstanden.", "I agree."],
        ["Das ist leider nicht möglich.", "Unfortunately that is not possible."],
        ["Bei einer größeren Menge ist der Preis günstiger.", "With a larger quantity the price is lower."]
      ]
    },
    {
      id: "u11", month: 5, icon: "📞", title: "Telefon & E-Mail", en: "Phone calls & emails",
      tip: `<p><b>On the phone</b> Germans answer with their last name: <i>"Schmidt."</i> or <i>"Firma Kessler, Wagner am Apparat."</i> Say goodbye with <b>Auf Wiederhören</b> ("until we hear again").</p>
            <p><b>Email formulas:</b><br>Formal start: <i>Sehr geehrte Frau Weber, / Sehr geehrter Herr Wagner,</i><br>Friendly start: <i>Hallo Frau Weber,</i><br>Endings: <i>Mit freundlichen Grüßen</i> (formal), <i>Viele Grüße</i> (friendly).</p>`,
      vocab: [
        ["anrufen", "to call (phone)"],
        ["zurückrufen", "to call back"],
        ["erreichen", "to reach"],
        ["die Nachricht", "the message"],
        ["schicken", "to send"],
        ["der Anhang", "the attachment"],
        ["die Frage", "the question"],
        ["die Antwort", "the answer"],
        ["verstehen", "to understand"],
        ["wiederholen", "to repeat"],
        ["langsam", "slowly"],
        ["Sehr geehrte Damen und Herren", "Dear Sir or Madam"],
        ["Mit freundlichen Grüßen", "Kind regards (formal)"],
        ["Viele Grüße", "Best regards"],
        ["Auf Wiederhören", "goodbye (on the phone)"]
      ],
      sentences: [
        ["Hier ist Alex von Mercedes-Benz.", "This is Alex from Mercedes-Benz."],
        ["Können Sie das bitte wiederholen?", "Can you please repeat that?"],
        ["Bitte sprechen Sie langsam.", "Please speak slowly."],
        ["Ich verstehe das nicht.", "I don't understand that."],
        ["Ich rufe Sie morgen zurück.", "I will call you back tomorrow."],
        ["Im Anhang finden Sie das Angebot.", "Please find the quote attached."],
        ["Vielen Dank für Ihre Nachricht.", "Thank you very much for your message."],
        ["Ich habe eine Frage.", "I have a question."]
      ]
    },
    {
      id: "u12", month: 5, icon: "💬", title: "Im Meeting", en: "Meetings & opinions",
      tip: `<p><b>dass / weil kick the verb to the end:</b></p>
            <p><i>Der Preis ist zu hoch.</i> → <i>Ich glaube, dass der Preis zu hoch <b>ist</b>.</i></p>
            <p><i>Wir brauchen mehr Zeit, weil der Lieferant ein Problem <b>hat</b>.</i></p>
            <p>Handy meeting phrases: <i>Ich denke…</i> (I think), <i>Meiner Meinung nach…</i> (in my opinion), <i>Genau!</i> (exactly), <i>Ich stimme zu.</i> (I agree).</p>`,
      vocab: [
        ["die Meinung", "the opinion"],
        ["ich denke", "I think"],
        ["ich glaube", "I believe"],
        ["Ich stimme zu.", "I agree."],
        ["Genau!", "Exactly!"],
        ["richtig", "right / correct"],
        ["falsch", "wrong"],
        ["wichtig", "important"],
        ["das Problem", "the problem"],
        ["die Lösung", "the solution"],
        ["die Frist", "the deadline"],
        ["die Präsentation", "the presentation"],
        ["zusammenfassen", "to summarize"],
        ["vielleicht", "maybe"],
        ["weil", "because"],
        ["dass", "that (conjunction)"]
      ],
      sentences: [
        ["Ich denke, das ist wichtig.", "I think that is important."],
        ["Was ist Ihre Meinung?", "What is your opinion?"],
        ["Ich stimme Ihnen zu.", "I agree with you."],
        ["Wir haben ein Problem mit dem Lieferanten.", "We have a problem with the supplier."],
        ["Was ist die Lösung?", "What is the solution?"],
        ["Ich glaube, dass der Preis zu hoch ist.", "I believe that the price is too high."],
        ["Können Sie das kurz zusammenfassen?", "Can you briefly summarize that?"],
        ["Die Frist ist Ende des Monats.", "The deadline is the end of the month."]
      ]
    },
    {
      id: "u13", month: 5, icon: "✈️", title: "Reise nach Stuttgart", en: "Business travel",
      tip: `<p><b>Going places:</b> <i>nach</i> + city/country (<i>nach Stuttgart</i>), <i>zum / zur</i> + place (<i>zum Bahnhof, zur Arbeit</i>), <i>in</i> + building (<i>ins Hotel</i>).</p>
            <p>Mercedes-Benz headquarters is in <b>Stuttgart</b>. Big plants nearby: <b>Sindelfingen</b> and <b>Untertürkheim</b>. The region speaks <i>Schwäbisch</i> (Swabian), where "tschüss" can sound like <i>"Ade!"</i></p>`,
      vocab: [
        ["der Flughafen", "the airport"],
        ["der Flug", "the flight"],
        ["der Zug", "the train"],
        ["der Bahnhof", "the train station"],
        ["die Fahrkarte", "the ticket"],
        ["das Hotel", "the hotel"],
        ["das Zimmer", "the room"],
        ["reservieren", "to reserve / book"],
        ["die Reise", "the trip"],
        ["der Koffer", "the suitcase"],
        ["links", "left"],
        ["rechts", "right"],
        ["geradeaus", "straight ahead"],
        ["ankommen", "to arrive"],
        ["abfahren", "to depart"],
        ["das Taxi", "the taxi"]
      ],
      sentences: [
        ["Ich fliege nächste Woche nach Stuttgart.", "I am flying to Stuttgart next week."],
        ["Wo ist der Bahnhof?", "Where is the train station?"],
        ["Ich habe ein Zimmer reserviert.", "I have reserved a room."],
        ["Wann fährt der Zug ab?", "When does the train depart?"],
        ["Gehen Sie geradeaus und dann links.", "Go straight ahead and then left."],
        ["Eine Fahrkarte nach Sindelfingen, bitte.", "A ticket to Sindelfingen, please."],
        ["Mein Flug kommt um acht Uhr an.", "My flight arrives at eight o'clock."],
        ["Wie komme ich zum Werk?", "How do I get to the plant?"]
      ]
    },
    {
      id: "u14", month: 6, icon: "⏪", title: "Was ist passiert?", en: "Talking about the past (Perfekt)",
      tip: `<p><b>Spoken past tense = haben/sein + past participle at the END.</b></p>
            <p><i>Ich <b>habe</b> die E-Mail <b>geschickt</b>.</i> (I sent the email.)</p>
            <p>Regular: <b>ge- + stem + -t</b> (machen → <i>gemacht</i>). Irregular: <b>ge- + … + -en</b> (sprechen → <i>gesprochen</i>).</p>
            <p>Use <b>sein</b> for movement or change of place: <i>Ich <b>bin</b> nach Stuttgart <b>gefahren</b>.</i></p>
            <p>Verbs with <i>be-, ver-, -ieren</i> drop the "ge": <i>bestellt, besprochen, reserviert</i>.</p>`,
      vocab: [
        ["gemacht", "made / done"],
        ["gearbeitet", "worked"],
        ["gesprochen", "spoken"],
        ["gegessen", "eaten"],
        ["getrunken", "drunk"],
        ["geschrieben", "written"],
        ["geschickt", "sent"],
        ["gekauft", "bought"],
        ["bestellt", "ordered"],
        ["besprochen", "discussed"],
        ["angerufen", "called (phoned)"],
        ["gefahren", "driven / traveled"],
        ["gegangen", "gone / walked"],
        ["letzte Woche", "last week"],
        ["schon", "already"],
        ["noch nicht", "not yet"]
      ],
      sentences: [
        ["Ich habe die E-Mail geschickt.", "I sent the email."],
        ["Wir haben gestern den Lieferanten angerufen.", "We called the supplier yesterday."],
        ["Was haben Sie am Wochenende gemacht?", "What did you do on the weekend?"],
        ["Ich bin nach Stuttgart gefahren.", "I traveled to Stuttgart."],
        ["Wir haben das Angebot schon besprochen.", "We have already discussed the offer."],
        ["Ich habe tausend Teile bestellt.", "I ordered a thousand parts."],
        ["Letzte Woche habe ich viel gearbeitet.", "Last week I worked a lot."],
        ["Haben Sie schon gegessen?", "Have you eaten already?"],
        ["Ich habe den Vertrag noch nicht gelesen.", "I have not read the contract yet."]
      ]
    },
    {
      id: "u15", month: 4, icon: "🌤️", title: "Small Talk", en: "Small talk & culture",
      tip: `<p><b>gern</b> = "like to do": <i>Ich koche <b>gern</b>.</i> (I like to cook.) <i>Ich koche <b>nicht gern</b>.</i> (I don't like to cook.)</p>
            <p><b>Feierabend</b> means the end of the workday. <i>Schönen Feierabend!</i> is how you say goodbye to colleagues in the evening.</p>
            <p>Safe small-talk topics: weather, weekend, travel, food, sports. German colleagues usually keep salary and politics private.</p>`,
      vocab: [
        ["das Wetter", "the weather"],
        ["die Sonne", "the sun"],
        ["der Regen", "the rain"],
        ["warm", "warm"],
        ["kalt", "cold"],
        ["die Freizeit", "free time"],
        ["das Hobby", "the hobby"],
        ["kochen", "to cook"],
        ["die Familie", "the family"],
        ["die Kinder", "the children"],
        ["der Urlaub", "the vacation"],
        ["gern", "gladly / like to"],
        ["schön", "nice / beautiful"],
        ["interessant", "interesting"],
        ["der Feierabend", "end of the workday"],
        ["Prost!", "Cheers!"]
      ],
      sentences: [
        ["Wie ist das Wetter in Alabama?", "How is the weather in Alabama?"],
        ["Es ist heute sehr warm.", "It is very warm today."],
        ["Was machen Sie gern in der Freizeit?", "What do you like to do in your free time?"],
        ["Ich koche gern.", "I like to cook."],
        ["Haben Sie Kinder?", "Do you have children?"],
        ["Wohin fahren Sie in den Urlaub?", "Where are you going on vacation?"],
        ["Schönen Feierabend!", "Have a nice evening! (after work)"],
        ["Prost! Auf gute Zusammenarbeit!", "Cheers! To good teamwork!"]
      ]
    },
    {
      id: "u16", month: 6, icon: "🎯", title: "Projekte & Pläne", en: "Projects, plans & modal verbs",
      tip: `<p><b>Modal verbs</b> + infinitive at the end:</p>
            <table class="gt"><tr><td>können</td><td>can</td><td>ich kann</td></tr>
            <tr><td>müssen</td><td>must / have to</td><td>ich muss</td></tr>
            <tr><td>wollen</td><td>want to</td><td>ich will</td></tr>
            <tr><td>sollen</td><td>should / supposed to</td><td>ich soll</td></tr>
            <tr><td>dürfen</td><td>may / allowed to</td><td>ich darf</td></tr></table>
            <p><b>Future:</b> <i>werden</i> + infinitive: <i>Wir <b>werden</b> eine Entscheidung <b>treffen</b>.</i> In everyday speech Germans often just use the present: <i>Morgen schicke ich den Bericht.</i></p>`,
      vocab: [
        ["können", "can / to be able to"],
        ["müssen", "must / to have to"],
        ["wollen", "to want to"],
        ["sollen", "should / to be supposed to"],
        ["dürfen", "may / to be allowed to"],
        ["werden", "will / to become"],
        ["das Projekt", "the project"],
        ["die Aufgabe", "the task"],
        ["der Zeitplan", "the schedule / timeline"],
        ["das Risiko", "the risk"],
        ["die Verzögerung", "the delay"],
        ["rechtzeitig", "on time / in time"],
        ["verbessern", "to improve"],
        ["die Entscheidung", "the decision"],
        ["der Bericht", "the report"],
        ["es gibt", "there is / there are"]
      ],
      sentences: [
        ["Ich kann den Bericht morgen schicken.", "I can send the report tomorrow."],
        ["Wir müssen das Projekt rechtzeitig abschließen.", "We must complete the project on time."],
        ["Es gibt eine Verzögerung bei der Lieferung.", "There is a delay with the delivery."],
        ["Wir werden eine Entscheidung treffen.", "We will make a decision."],
        ["Was ist das größte Risiko?", "What is the biggest risk?"],
        ["Wir wollen die Qualität verbessern.", "We want to improve the quality."],
        ["Ich soll den Zeitplan prüfen.", "I am supposed to check the schedule."],
        ["Darf ich eine Frage stellen?", "May I ask a question?"]
      ]
    },
    {
      id: "food", month: 2, icon: "🌭", title: "Wurst, Brezel & Bier", en: "German food culture",
      tip: `<p>Germany has <b>over 1,500 kinds of sausage</b>, and Germans have the idioms to prove it: <i>Das ist mir Wurst!</i> (literally "That's sausage to me") means <b>"I don't care."</b> More in the 🌭 <b>Fun</b> section.</p>
            <p><b>Stuttgart specialties:</b> <i>Brezeln</i> (pretzels), <i>Spätzle</i> (egg noodles), <i>Maultaschen</i> (filled pasta). Both are plural: <i>die Spätzle, die Maultaschen</i>.</p>
            <p><b>Kaffee und Kuchen</b> (coffee and cake) around 3 PM is a real tradition, especially on weekends.</p>
            <p><b>Diminutive -chen</b> makes things small and cute, and is always <b>das</b>: <i>die Wurst → das Würstchen</i> (little sausage), <i>das Brot → das Brötchen</i>.</p>`,
      vocab: [
        ["die Wurst", "the sausage"],
        ["das Würstchen", "the little sausage / hot dog"],
        ["die Bratwurst", "the grilled sausage (bratwurst)"],
        ["die Currywurst", "the curry sausage"],
        ["die Brezel", "the pretzel"],
        ["der Senf", "the mustard"],
        ["das Sauerkraut", "the sauerkraut"],
        ["die Spätzle", "Swabian egg noodles"],
        ["die Maultaschen", "Swabian filled pasta"],
        ["das Schnitzel", "the schnitzel"],
        ["der Kuchen", "the cake"],
        ["das Bier", "the beer"],
        ["das Radler", "beer mixed with lemonade"],
        ["der Biergarten", "the beer garden"],
        ["Hunger haben", "to be hungry"],
        ["satt", "full (after eating)"],
        ["das Lieblingsessen", "the favorite food"],
        ["Guten Appetit!", "Enjoy your meal!"]
      ],
      sentences: [
        ["Ich hätte gern eine Bratwurst mit Senf.", "I'd like a bratwurst with mustard."],
        ["Was ist dein Lieblingsessen?", "What is your favorite food? (du)"],
        ["Mein Lieblingsessen ist Currywurst.", "My favorite food is currywurst."],
        ["Ich habe Hunger!", "I'm hungry!"],
        ["Danke, ich bin satt.", "Thanks, I'm full."],
        ["Eine Brezel und einen Kaffee, bitte.", "A pretzel and a coffee, please."],
        ["Spätzle sind typisch schwäbisch.", "Spätzle are typically Swabian."],
        ["Um drei Uhr gibt es Kaffee und Kuchen.", "At three o'clock there's coffee and cake."],
        ["Gehen wir heute in den Biergarten?", "Shall we go to the beer garden today?"]
      ]
    },
    {
      id: "parts", month: 3, icon: "🔧", title: "Außen & Innen", en: "Exterior & interior components",
      tip: `<p><b>Your commodity vocabulary.</b> Car parts are mostly compound nouns, and the <i>last</i> part sets the gender: <i>außen + <b>der</b> Spiegel = <b>der</b> Außenspiegel</i> (side mirror).</p>
            <p><b>Made of…</b> = <b>aus</b> + material: <i>aus Kunststoff</i> (plastic), <i>aus Stahl</i> (steel), <i>aus Aluminium</i>.</p>
            <p><b>Internal vs. external</b> can mean two things in sourcing: <i>Eigenfertigung</i> (made in-house) vs. <i>Zukaufteile</i> (bought from suppliers), or <i>Innenraum</i> (interior) vs. <i>Außenteile</i> (exterior parts). This unit covers both.</p>`,
      vocab: [
        ["die Komponente", "the component"],
        ["außen", "outside / exterior"],
        ["innen", "inside / interior"],
        ["das Zukaufteil", "the purchased part (from a supplier)"],
        ["die Eigenfertigung", "in-house production"],
        ["der Stoßfänger", "the bumper"],
        ["der Scheinwerfer", "the headlight"],
        ["die Rückleuchte", "the tail light"],
        ["der Außenspiegel", "the side mirror"],
        ["der Kühlergrill", "the radiator grille"],
        ["die Windschutzscheibe", "the windshield"],
        ["die Dachreling", "the roof rail"],
        ["der Innenraum", "the interior (cabin)"],
        ["das Armaturenbrett", "the dashboard"],
        ["die Mittelkonsole", "the center console"],
        ["die Verkleidung", "the trim panel / cover"],
        ["der Kunststoff", "the plastic"],
        ["der Stahl", "the steel"],
        ["leicht", "light (weight) / easy"],
        ["schwer", "heavy / difficult"]
      ],
      sentences: [
        ["Ich bin für externe Komponenten zuständig.", "I am responsible for external components."],
        ["Der Stoßfänger ist aus Kunststoff.", "The bumper is made of plastic."],
        ["Die Scheinwerfer kommen aus Deutschland.", "The headlights come from Germany."],
        ["Wir brauchen einen neuen Lieferanten für die Außenspiegel.", "We need a new supplier for the side mirrors."],
        ["Die Mittelkonsole hat ein Qualitätsproblem.", "The center console has a quality problem."],
        ["Aluminium ist leichter als Stahl.", "Aluminum is lighter than steel."],
        ["Wie viele Komponenten kaufen wir extern?", "How many components do we buy externally?"],
        ["Das neue Modell hat einen größeren Kühlergrill.", "The new model has a bigger grille."]
      ]
    },
    {
      id: "life", month: 4, icon: "🏡", title: "Über mich", en: "About me: family, home & pets",
      tip: `<p><b>my / your:</b> <i>mein</i> (der/das words) and <i>meine</i> (die words and plural): <i>mein Bruder, meine Schwester, meine Eltern</i>. Informal "your" works the same way: <i>dein / deine</i>.</p>
            <p><b>Age uses "sein", not "haben":</b> <i>Ich <b>bin</b> 28 Jahre alt.</i></p>
            <p><b>haben + accusative:</b> <i>Ich habe <b>einen</b> Hund / <b>eine</b> Katze / <b>ein</b> Haus.</i></p>`,
      vocab: [
        ["die Wohnung", "the apartment"],
        ["das Haus", "the house"],
        ["der Hund", "the dog"],
        ["die Katze", "the cat"],
        ["die Eltern", "the parents"],
        ["die Mutter", "the mother"],
        ["der Vater", "the father"],
        ["der Bruder", "the brother"],
        ["die Schwester", "the sister"],
        ["verheiratet", "married"],
        ["ledig", "single"],
        ["alt", "old"],
        ["jung", "young"],
        ["der Geburtstag", "the birthday"],
        ["die Stadt", "the city / town"],
        ["der Nachbar", "the neighbor"],
        ["umziehen", "to move (to a new home)"],
        ["vermissen", "to miss (someone)"]
      ],
      sentences: [
        ["Ich wohne in einer Wohnung.", "I live in an apartment."],
        ["Ich habe einen Hund. Er heißt Max.", "I have a dog. His name is Max."],
        ["Meine Eltern wohnen in Alabama.", "My parents live in Alabama."],
        ["Ich habe einen Bruder und eine Schwester.", "I have a brother and a sister."],
        ["Wann hast du Geburtstag?", "When is your birthday? (du)"],
        ["Ich vermisse meine Familie.", "I miss my family."],
        ["Die Stadt ist klein, aber schön.", "The town is small but nice."],
        ["Mein Nachbar ist sehr nett.", "My neighbor is very nice."]
      ]
    },
    {
      id: "free", month: 4, icon: "⚽", title: "Freizeit", en: "Weekend, hobbies & fun",
      tip: `<p><b>gehen + activity:</b> <i>Ich gehe schwimmen / wandern / einkaufen.</i> (I'm going swimming / hiking / shopping.)</p>
            <p><b>Lust haben</b> = to feel like it: <i>Hast du Lust?</i> (Are you up for it?) <i>Ich habe keine Lust.</i> (I don't feel like it.)</p>
            <p><b>Spaß machen</b> = to be fun: <i>Das macht Spaß!</i> (That's fun!)</p>
            <p>Near Stuttgart: hiking on the <i>Schwäbische Alb</i>, the <i>Cannstatter Wasen</i> beer festival (Germany's second-biggest after Oktoberfest), and the Mercedes-Benz Museum.</p>`,
      vocab: [
        ["Sport machen", "to work out / do sports"],
        ["joggen", "to jog"],
        ["wandern", "to hike"],
        ["schwimmen", "to swim"],
        ["das Fitnessstudio", "the gym"],
        ["Fußball schauen", "to watch soccer"],
        ["ins Kino gehen", "to go to the movies"],
        ["Musik hören", "to listen to music"],
        ["lesen", "to read"],
        ["reisen", "to travel"],
        ["Freunde treffen", "to meet friends"],
        ["Lust haben", "to feel like (doing something)"],
        ["Spaß machen", "to be fun"],
        ["entspannen", "to relax"],
        ["zu Hause", "at home"],
        ["der Ausflug", "the day trip / outing"]
      ],
      sentences: [
        ["Was machst du am Wochenende?", "What are you doing on the weekend? (du)"],
        ["Ich gehe am Samstag wandern.", "I'm going hiking on Saturday."],
        ["Hast du Lust, ins Kino zu gehen?", "Do you feel like going to the movies?"],
        ["Ich gehe dreimal pro Woche ins Fitnessstudio.", "I go to the gym three times a week."],
        ["Am Sonntag entspanne ich zu Hause.", "On Sunday I relax at home."],
        ["Fußball macht mir Spaß.", "Soccer is fun for me."],
        ["Ich reise sehr gern.", "I really like to travel."],
        ["Wir machen einen Ausflug nach Heidelberg.", "We're taking a day trip to Heidelberg."]
      ]
    },
    {
      id: "town", month: 4, icon: "🛒", title: "In der Stadt", en: "Shopping & errands",
      tip: `<p><b>Careful!</b> <i>einkaufen</i> means to go shopping (groceries). <i>der Einkauf</i> is your purchasing department, but it can also mean "the shopping". Context tells you which.</p>
            <p><b>Sundays are quiet:</b> almost all shops are <i>geschlossen</i> (closed). Do your shopping on Saturday!</p>
            <p><b>Pfand:</b> most bottles and cans have a deposit (8–25 cents). Return them to the machine at the supermarket to get it back.</p>
            <p>Bring your own bag. Plastic bags (<i>Tüten</i>) cost extra.</p>`,
      vocab: [
        ["einkaufen", "to shop (for groceries)"],
        ["der Supermarkt", "the supermarket"],
        ["die Bäckerei", "the bakery"],
        ["die Apotheke", "the pharmacy"],
        ["die Bank", "the bank"],
        ["das Geld", "the money"],
        ["bar zahlen", "to pay in cash"],
        ["mit Karte zahlen", "to pay by card"],
        ["die Tüte", "the (shopping) bag"],
        ["geöffnet", "open"],
        ["geschlossen", "closed"],
        ["das Pfand", "the bottle deposit"],
        ["Wie viel kostet das?", "How much does that cost?"],
        ["Ich suche…", "I'm looking for…"],
        ["die Haltestelle", "the (bus/tram) stop"],
        ["die Straßenbahn", "the tram / streetcar"]
      ],
      sentences: [
        ["Ich gehe heute einkaufen.", "I'm going shopping today."],
        ["Wie viel kosten die Äpfel?", "How much are the apples?"],
        ["Kann ich mit Karte zahlen?", "Can I pay by card?"],
        ["Am Sonntag sind die Geschäfte geschlossen.", "On Sunday the shops are closed."],
        ["Brauchen Sie eine Tüte?", "Do you need a bag?"],
        ["Ich suche die Apotheke.", "I'm looking for the pharmacy."],
        ["Wo ist die nächste Haltestelle?", "Where is the nearest stop?"],
        ["Auf die Flasche gibt es Pfand.", "There's a deposit on the bottle."]
      ]
    },
    {
      id: "market", month: 5, icon: "📈", title: "Markt & Kosten", en: "Market intelligence, cost engineering & supplier development",
      tip: `<p><b>Your role in German:</b> market intelligence = <i>Marktbeobachtung</i> or <i>Marktanalyse</i>, cost engineering = <i>Kostenanalyse / Kalkulation</i>, supplier development = <i>Lieferantenentwicklung</i>. Many teams also just use the English terms (<i>Market Intelligence, Cost Engineering, das Audit, der Trend</i>).</p>
            <p><b>Talking about trends:</b> <i>steigen</i> (rise), <i>sinken</i> (fall), <i>stabil bleiben</i> (stay stable). Add <b>um</b> for the amount: <i>Der Preis ist <b>um</b> fünf Prozent gestiegen.</i></p>
            <p><b>Comparing suppliers:</b> <i>günstiger als</i> (cheaper than), <i>besser als</i> (better than), <i>genauso gut wie</i> (just as good as).</p>`,
      vocab: [
        ["der Markt", "the market"],
        ["die Marktanalyse", "the market analysis"],
        ["die Marktbeobachtung", "market intelligence / monitoring"],
        ["der Wettbewerber", "the competitor"],
        ["der Rohstoff", "the raw material"],
        ["der Rohstoffpreis", "the raw material price"],
        ["die Kostenanalyse", "the cost analysis"],
        ["die Kalkulation", "the cost calculation"],
        ["die Lieferantenentwicklung", "supplier development"],
        ["die Lieferantenbewertung", "the supplier evaluation"],
        ["das Audit", "the audit"],
        ["der Standort", "the location / site"],
        ["die Kapazität", "the capacity"],
        ["die Daten", "the data"],
        ["das Prozent", "the percent"],
        ["steigen", "to rise / go up"],
        ["sinken", "to fall / go down"],
        ["stabil", "stable"]
      ],
      sentences: [
        ["Ich arbeite in der Lieferantenentwicklung.", "I work in supplier development."],
        ["Ich mache Marktanalysen und Kostenanalysen.", "I do market analyses and cost analyses."],
        ["Die Rohstoffpreise steigen.", "Raw material prices are rising."],
        ["Der Wettbewerber ist günstiger.", "The competitor is cheaper."],
        ["Wir besuchen den Lieferanten für ein Audit.", "We are visiting the supplier for an audit."],
        ["Hat der Lieferant genug Kapazität?", "Does the supplier have enough capacity?"],
        ["Die Kalkulation ist nicht realistisch.", "The cost calculation is not realistic."],
        ["Die Daten zeigen einen klaren Trend.", "The data show a clear trend."],
        ["Der Stahlpreis ist um fünf Prozent gesunken.", "The steel price has fallen by five percent."]
      ]
    },
    {
      id: "du", month: 6, icon: "🤙", title: "Wir duzen uns", en: "Talking to colleagues with du",
      tip: `<p>Many teams, especially engineering and procurement teams, switch to <b>du</b> quickly. Here's how the forms map:</p>
            <table class="gt"><tr><th>formal</th><th>informal</th><th>English</th></tr>
            <tr><td>Sie haben</td><td>du ha<b>st</b></td><td>you have</td></tr>
            <tr><td>Ihnen</td><td>dir</td><td>(to) you</td></tr>
            <tr><td>Sie (object)</td><td>dich</td><td>you</td></tr>
            <tr><td>Ihr / Ihre</td><td>dein / deine</td><td>your</td></tr>
            <tr><td>Sie (group)</td><td>ihr / euch</td><td>you all</td></tr></table>
            <p><b>Regional greetings around Stuttgart:</b> <i>Grüß Gott!</i> (hello), <i>Servus!</i> (hi/bye, casual), <i>Ade!</i> (bye, Swabian).</p>`,
      vocab: [
        ["dir", "(to) you (informal)"],
        ["dich", "you (informal, object)"],
        ["dein", "your (informal)"],
        ["ihr", "you all (informal)"],
        ["euch", "you all (object)"],
        ["Na?", "Hey, how's it going? (casual)"],
        ["Alles klar?", "All good?"],
        ["Hast du kurz Zeit?", "Do you have a minute?"],
        ["Klar!", "Sure! / Of course!"],
        ["Bis gleich!", "See you in a bit!"],
        ["Bis morgen!", "See you tomorrow!"],
        ["Grüß Gott!", "Hello! (southern Germany)"],
        ["Servus!", "Hi! / Bye! (casual, southern)"],
        ["Ade!", "Bye! (Swabian)"]
      ],
      sentences: [
        ["Hallo Craig, wie geht's dir?", "Hi Craig, how are you?"],
        ["Hast du kurz Zeit?", "Do you have a minute?"],
        ["Kannst du mir helfen?", "Can you help me?"],
        ["Was machst du heute Abend?", "What are you doing tonight?"],
        ["Kommst du mit in die Kantine?", "Are you coming to the cafeteria?"],
        ["Danke dir!", "Thanks! (informal)"],
        ["Habt ihr Zeit für ein Meeting?", "Do you all have time for a meeting?"],
        ["Ich schicke dir die Datei.", "I'll send you the file."]
      ]
    },
    {
      id: "feel", month: 6, icon: "😊", title: "Wie geht's wirklich?", en: "Feelings & health",
      tip: `<p><b>Mir ist kalt</b> ("to me it is cold") means "I'm cold." Never say <i>Ich bin kalt</i>, which means you're a cold-hearted person!</p>
            <p><b>sich freuen auf</b> = look forward to: <i>Ich freue mich auf Juni!</i> <b>sich freuen über</b> = be happy about something that happened.</p>
            <p>If you're sick, Germans say <i>Gute Besserung!</i> (get well soon). Sick days require a doctor's note (<i>Krankmeldung</i>) after a few days.</p>`,
      vocab: [
        ["müde", "tired"],
        ["glücklich", "happy"],
        ["traurig", "sad"],
        ["gestresst", "stressed"],
        ["nervös", "nervous"],
        ["aufgeregt", "excited"],
        ["krank", "sick"],
        ["gesund", "healthy"],
        ["Ich bin erkältet.", "I have a cold."],
        ["die Kopfschmerzen", "the headache"],
        ["der Arzt", "the doctor (male)"],
        ["die Ärztin", "the doctor (female)"],
        ["sich freuen", "to be happy / look forward"],
        ["Gute Besserung!", "Get well soon!"],
        ["Mir ist kalt.", "I'm cold."],
        ["Mir ist warm.", "I'm warm."]
      ],
      sentences: [
        ["Ich bin heute ein bisschen müde.", "I'm a little tired today."],
        ["Ich freue mich auf das Wochenende.", "I'm looking forward to the weekend."],
        ["Ich bin krank und bleibe zu Hause.", "I'm sick and staying home."],
        ["Ich habe Kopfschmerzen.", "I have a headache."],
        ["Gute Besserung, Craig!", "Get well soon, Craig!"],
        ["Ich bin so aufgeregt!", "I'm so excited!"],
        ["Mir ist kalt. Kannst du das Fenster zumachen?", "I'm cold. Can you close the window?"],
        ["Ich freue mich, euch kennenzulernen!", "I'm happy to meet you all!"]
      ]
    }
  ],

  /* ---------------- Conversations ----------------
     lines: [speaker, German, English]   speaker "you" = the learner */
  conversations: [
    {
      id: "c1", unit: "u2", icon: "🤝", title: "Der erste Tag", en: "Your first day on the team",
      partner: "Jonas", setting: "Jonas from the purchasing team says hello at the coffee machine.",
      lines: [
        ["Jonas", "Guten Morgen! Sind Sie neu hier?", "Good morning! Are you new here?"],
        ["you", "Ja, ich bin neu im Team. Ich heiße Alex.", "Yes, I'm new on the team. My name is Alex."],
        ["Jonas", "Freut mich! Ich bin Jonas. Ich arbeite auch im Einkauf.", "Nice to meet you! I'm Jonas. I also work in purchasing."],
        ["you", "Freut mich auch. Woher kommen Sie?", "Nice to meet you too. Where are you from?"],
        ["Jonas", "Ich komme aus Stuttgart. Und Sie?", "I'm from Stuttgart. And you?"],
        ["you", "Ich komme aus den USA. Ich lerne Deutsch.", "I'm from the USA. I'm learning German."],
        ["Jonas", "Sehr gut! Ihr Deutsch ist schon gut.", "Very good! Your German is already good."],
        ["you", "Danke! Ich spreche nur ein bisschen.", "Thanks! I only speak a little."],
        ["Jonas", "Kein Problem. Wir können auch Englisch sprechen.", "No problem. We can also speak English."],
        ["you", "Lieber Deutsch, ich möchte üben!", "German, please. I want to practice!"]
      ]
    },
    {
      id: "c2", unit: "u5", icon: "🍽️", title: "In der Kantine", en: "Ordering lunch",
      partner: "Kassiererin", setting: "You're at the cafeteria counter at lunchtime.",
      lines: [
        ["Kassiererin", "Mahlzeit! Was möchten Sie?", "Enjoy your lunch! What would you like?"],
        ["you", "Ich hätte gern das Mittagessen Nummer zwei, bitte.", "I'd like lunch number two, please."],
        ["Kassiererin", "Gerne. Möchten Sie auch etwas trinken?", "Sure. Would you like something to drink too?"],
        ["you", "Ja, ein Wasser, bitte.", "Yes, a water, please."],
        ["Kassiererin", "Mit oder ohne Kohlensäure?", "Sparkling or still?"],
        ["you", "Ohne, bitte. Was kostet das?", "Still, please. How much is that?"],
        ["Kassiererin", "Das macht acht Euro fünfzig.", "That comes to eight euros fifty."],
        ["you", "Hier, bitte.", "Here you go."],
        ["Kassiererin", "Danke schön. Guten Appetit!", "Thank you. Enjoy your meal!"],
        ["you", "Danke, schönen Tag noch!", "Thanks, have a nice day!"]
      ]
    },
    {
      id: "c3", unit: "u7", icon: "📅", title: "Einen Termin finden", en: "Scheduling a meeting",
      partner: "Frau Becker", setting: "Your manager, Frau Becker, wants to set up a meeting.",
      lines: [
        ["Frau Becker", "Hallo Alex, haben Sie diese Woche Zeit für ein Meeting?", "Hi Alex, do you have time for a meeting this week?"],
        ["you", "Ja, gern. Passt Ihnen Dienstag?", "Yes, gladly. Does Tuesday work for you?"],
        ["Frau Becker", "Dienstag ist schlecht. Ich habe den ganzen Tag Termine.", "Tuesday is bad. I have meetings all day."],
        ["you", "Und Mittwoch um zehn Uhr?", "And Wednesday at ten o'clock?"],
        ["Frau Becker", "Mittwoch um zehn passt gut.", "Wednesday at ten works well."],
        ["you", "Super. Wo treffen wir uns?", "Great. Where shall we meet?"],
        ["Frau Becker", "Im Raum drei, im zweiten Stock.", "In room three, on the second floor."],
        ["you", "Perfekt. Bis Mittwoch!", "Perfect. See you Wednesday!"]
      ]
    },
    {
      id: "c4", unit: "u8", icon: "🏭", title: "Werksführung", en: "A tour of the plant",
      partner: "Herr Braun", setting: "Herr Braun, a supervisor, shows you the assembly line.",
      lines: [
        ["Herr Braun", "Willkommen in der Montage!", "Welcome to assembly!"],
        ["you", "Danke! Was machen Sie hier?", "Thanks! What do you do here?"],
        ["Herr Braun", "Hier montieren wir die Türen und die Sitze.", "Here we install the doors and the seats."],
        ["you", "Wie viele Fahrzeuge bauen Sie pro Tag?", "How many vehicles do you build per day?"],
        ["Herr Braun", "Ungefähr tausend.", "About a thousand."],
        ["you", "Woher kommen die Sitze?", "Where do the seats come from?"],
        ["Herr Braun", "Von einem Lieferanten hier in der Nähe.", "From a supplier nearby."],
        ["you", "Gibt es Probleme mit der Qualität?", "Are there any problems with quality?"],
        ["Herr Braun", "Nein, die Qualität ist sehr gut.", "No, the quality is very good."],
        ["you", "Super. Vielen Dank für die Führung!", "Great. Thank you very much for the tour!"]
      ]
    },
    {
      id: "c5", unit: "u10", icon: "💶", title: "Preisverhandlung", en: "Negotiating a price",
      partner: "Frau Schmidt", setting: "Frau Schmidt is the account manager at a parts supplier.",
      lines: [
        ["Frau Schmidt", "Haben Sie unser Angebot gesehen?", "Have you seen our quote?"],
        ["you", "Ja, danke. Aber der Preis ist leider zu hoch.", "Yes, thanks. But unfortunately the price is too high."],
        ["Frau Schmidt", "Was ist Ihr Zielpreis?", "What is your target price?"],
        ["you", "Unser Zielpreis ist zwölf Euro pro Teil.", "Our target price is twelve euros per part."],
        ["Frau Schmidt", "Zwölf Euro ist sehr wenig. Wir können vierzehn anbieten.", "Twelve euros is very little. We can offer fourteen."],
        ["you", "Wir bestellen fünfzigtausend Teile pro Jahr.", "We order fifty thousand parts per year."],
        ["Frau Schmidt", "Bei dieser Menge können wir dreizehn Euro anbieten.", "At that quantity we can offer thirteen euros."],
        ["you", "Dreizehn Euro, und die Lieferung ist kostenlos?", "Thirteen euros, and delivery is free?"],
        ["Frau Schmidt", "Einverstanden.", "Agreed."],
        ["you", "Sehr gut. Bitte schicken Sie mir ein neues Angebot.", "Very good. Please send me a new quote."]
      ]
    },
    {
      id: "c6", unit: "u11", icon: "☎️", title: "Anruf beim Lieferanten", en: "Calling a supplier",
      partner: "Herr Wagner", setting: "You call a supplier because a delivery is late.",
      lines: [
        ["Herr Wagner", "Firma Kessler, Wagner am Apparat.", "Kessler company, Wagner speaking."],
        ["you", "Guten Tag, Herr Wagner. Hier ist Alex von Mercedes-Benz.", "Good afternoon, Mr. Wagner. This is Alex from Mercedes-Benz."],
        ["Herr Wagner", "Guten Tag! Wie kann ich Ihnen helfen?", "Hello! How can I help you?"],
        ["you", "Ich rufe wegen der Lieferung an. Sie kommt zu spät.", "I'm calling about the delivery. It is late."],
        ["Herr Wagner", "Das tut mir leid. Wir haben ein Problem in der Produktion.", "I'm sorry. We have a problem in production."],
        ["you", "Wann kommt die Lieferung?", "When will the delivery arrive?"],
        ["Herr Wagner", "Spätestens am Freitag.", "On Friday at the latest."],
        ["you", "Können Sie das bitte per E-Mail bestätigen?", "Can you please confirm that by email?"],
        ["Herr Wagner", "Ja, natürlich. Ich schicke Ihnen heute eine E-Mail.", "Yes, of course. I'll send you an email today."],
        ["you", "Vielen Dank. Auf Wiederhören!", "Thank you very much. Goodbye!"]
      ]
    },
    {
      id: "c7", unit: "u12", icon: "📊", title: "Im Team-Meeting", en: "Status update for Craig (du)",
      partner: "Craig", setting: "Your team lead, Craig, asks for an update in the weekly meeting. Your team uses du.",
      lines: [
        ["Craig", "Guten Morgen zusammen. Alex, wie ist der Status bei den Scheinwerfern?", "Good morning, everyone. Alex, what's the status on the headlights?"],
        ["you", "Es gibt leider eine Verzögerung von zwei Wochen.", "Unfortunately there is a two-week delay."],
        ["Craig", "Was ist das Problem?", "What is the problem?"],
        ["you", "Der Lieferant hat nicht genug Material.", "The supplier doesn't have enough material."],
        ["Craig", "Was schlägst du vor?", "What do you suggest?"],
        ["you", "Ich denke, wir brauchen einen zweiten Lieferanten.", "I think we need a second supplier."],
        ["Craig", "Gute Idee. Kannst du bis Freitag eine Liste machen?", "Good idea. Can you make a list by Friday?"],
        ["you", "Ja, das mache ich.", "Yes, I'll do that."],
        ["Craig", "Danke dir. Nächster Punkt!", "Thanks. Next item!"]
      ]
    },
    {
      id: "c8", unit: "u13", icon: "🚕", title: "Ankunft in Stuttgart", en: "Taxi from the airport",
      partner: "Taxifahrer", setting: "You've just landed in Stuttgart for a business trip.",
      lines: [
        ["Taxifahrer", "Guten Abend! Wohin möchten Sie?", "Good evening! Where would you like to go?"],
        ["you", "Zum Hotel am Schlossplatz, bitte.", "To the hotel at Schlossplatz, please."],
        ["Taxifahrer", "Gerne. Ist das Ihr Koffer?", "Sure. Is this your suitcase?"],
        ["you", "Ja, danke. Wie lange dauert die Fahrt?", "Yes, thanks. How long does the ride take?"],
        ["Taxifahrer", "Ungefähr zwanzig Minuten. Sind Sie geschäftlich hier?", "About twenty minutes. Are you here on business?"],
        ["you", "Ja, ich besuche das Werk in Sindelfingen.", "Yes, I'm visiting the plant in Sindelfingen."],
        ["Taxifahrer", "Interessant! Woher kommen Sie?", "Interesting! Where are you from?"],
        ["you", "Aus Alabama. Ich arbeite dort im Werk.", "From Alabama. I work at the plant there."],
        ["Taxifahrer", "So, wir sind da. Das macht fünfundvierzig Euro.", "So, we're here. That's forty-five euros."],
        ["you", "Kann ich mit Karte zahlen?", "Can I pay by card?"],
        ["Taxifahrer", "Ja, natürlich. Schönen Abend!", "Yes, of course. Have a nice evening!"]
      ]
    },
    {
      id: "c9", unit: "u14", icon: "☀️", title: "Montagmorgen", en: "Monday-morning small talk",
      partner: "Jonas", setting: "Jonas asks about your weekend.",
      lines: [
        ["Jonas", "Morgen, Alex! Wie war Ihr Wochenende?", "Morning, Alex! How was your weekend?"],
        ["you", "Sehr schön, danke! Ich habe viel gekocht.", "Very nice, thanks! I cooked a lot."],
        ["Jonas", "Lecker! Was haben Sie gekocht?", "Yum! What did you cook?"],
        ["you", "Ich habe Spätzle gemacht, zum ersten Mal!", "I made Spätzle, for the first time!"],
        ["Jonas", "Wirklich? Das ist typisch schwäbisch!", "Really? That's typically Swabian!"],
        ["you", "Ja! Und Sie? Was haben Sie gemacht?", "Yes! And you? What did you do?"],
        ["Jonas", "Ich bin mit meiner Familie Fahrrad gefahren.", "I went cycling with my family."],
        ["you", "Das Wetter war perfekt dafür.", "The weather was perfect for it."],
        ["Jonas", "Genau. So, jetzt erst mal Kaffee!", "Exactly. Okay, coffee first!"]
      ]
    },
    {
      id: "c10", unit: "u15", icon: "🍺", title: "Feierabend", en: "After work: switching to \"du\"",
      partner: "Anna", setting: "Your colleague Anna invites you out after work.",
      lines: [
        ["Anna", "So, Feierabend! Kommen Sie mit auf ein Bier?", "Okay, that's it for today! Want to come for a beer?"],
        ["you", "Gerne! Wohin gehen wir?", "Gladly! Where are we going?"],
        ["Anna", "In den Biergarten. Das ist nicht weit.", "To the beer garden. It's not far."],
        ["you", "Super. Ich habe heute viel gearbeitet.", "Great. I worked a lot today."],
        ["Anna", "Ich auch. Übrigens, wollen wir uns duzen?", "Me too. By the way, shall we use \"du\" with each other?"],
        ["you", "Sehr gern! Ich bin Alex.", "I'd love to! I'm Alex."],
        ["Anna", "Prost, Alex! Auf gute Zusammenarbeit!", "Cheers, Alex! To working well together!"],
        ["you", "Prost, Anna!", "Cheers, Anna!"]
      ]
    },
    {
      id: "c11", unit: "food", icon: "🌭", title: "Am Wurststand", en: "Ordering at a sausage stand",
      partner: "Verkäufer", setting: "Lunch at a sausage stand on Stuttgart's market square.",
      lines: [
        ["Verkäufer", "Hallo! Was darf's sein?", "Hi! What can I get you?"],
        ["you", "Eine Currywurst, bitte.", "A currywurst, please."],
        ["Verkäufer", "Mit Pommes oder mit Brötchen?", "With fries or with a roll?"],
        ["you", "Mit Pommes, bitte.", "With fries, please."],
        ["Verkäufer", "Scharf oder normal?", "Spicy or regular?"],
        ["you", "Normal, bitte. Ich bin nicht so mutig!", "Regular, please. I'm not that brave!"],
        ["Verkäufer", "Kein Problem. Noch etwas zu trinken?", "No problem. Anything to drink?"],
        ["you", "Ja, ein Radler, bitte.", "Yes, a Radler, please."],
        ["Verkäufer", "Das macht neun Euro zwanzig.", "That's nine euros twenty."],
        ["you", "Hier sind zehn Euro. Stimmt so!", "Here's ten euros. Keep the change!"],
        ["Verkäufer", "Danke schön! Guten Appetit!", "Thank you! Enjoy!"],
        ["you", "Danke! Die Wurst sieht lecker aus.", "Thanks! The sausage looks delicious."]
      ]
    },
    {
      id: "c12", unit: "town", icon: "🥨", title: "Beim Bäcker", en: "Saturday morning at the bakery",
      partner: "Verkäuferin", setting: "You stop by the local bakery on a Saturday morning.",
      lines: [
        ["Verkäuferin", "Guten Morgen! Was hätten Sie gern?", "Good morning! What would you like?"],
        ["you", "Guten Morgen! Zwei Brezeln und ein Brötchen, bitte.", "Good morning! Two pretzels and a roll, please."],
        ["Verkäuferin", "Sonst noch etwas?", "Anything else?"],
        ["you", "Ja, ein Stück Kuchen. Was empfehlen Sie?", "Yes, a piece of cake. What do you recommend?"],
        ["Verkäuferin", "Der Apfelkuchen ist heute ganz frisch.", "The apple cake is really fresh today."],
        ["you", "Super, dann nehme ich den Apfelkuchen.", "Great, then I'll take the apple cake."],
        ["Verkäuferin", "Brauchen Sie eine Tüte?", "Do you need a bag?"],
        ["you", "Nein danke, ich habe eine Tasche dabei.", "No thanks, I have a bag with me."],
        ["Verkäuferin", "Das macht sechs Euro vierzig.", "That comes to six euros forty."],
        ["you", "Kann ich mit Karte zahlen?", "Can I pay by card?"],
        ["Verkäuferin", "Ja, gerne. Schönen Tag noch!", "Yes, of course. Have a nice day!"],
        ["you", "Danke, Ihnen auch!", "Thanks, you too!"]
      ]
    },
    {
      id: "c13", unit: "free", icon: "🥾", title: "Pläne fürs Wochenende", en: "Weekend plans with Anna (du)",
      partner: "Anna", setting: "Your colleague Anna invites you on a weekend hike.",
      lines: [
        ["Anna", "Na, was machst du am Wochenende?", "So, what are you doing this weekend?"],
        ["you", "Ich weiß noch nicht. Hast du eine Idee?", "I don't know yet. Do you have an idea?"],
        ["Anna", "Wir gehen am Samstag wandern. Hast du Lust?", "We're going hiking on Saturday. Want to come?"],
        ["you", "Ja, sehr gern! Wohin geht ihr?", "Yes, I'd love to! Where are you going?"],
        ["Anna", "Auf die Schwäbische Alb. Das ist wunderschön.", "To the Swabian Jura. It's beautiful."],
        ["you", "Super. Um wie viel Uhr fahren wir los?", "Great. What time do we leave?"],
        ["Anna", "Um neun Uhr. Ich hole dich ab.", "At nine. I'll pick you up."],
        ["you", "Perfekt! Soll ich etwas mitbringen?", "Perfect! Should I bring anything?"],
        ["Anna", "Vielleicht ein paar Brezeln für die Pause.", "Maybe a few pretzels for the break."],
        ["you", "Mache ich. Ich freue mich!", "Will do. I'm looking forward to it!"]
      ]
    },
    {
      id: "c14", unit: "market", icon: "🔍", title: "Lieferantenbesuch", en: "Supplier development visit",
      partner: "Herr Hoffmann", setting: "You visit a bumper supplier's plant to check capacity and quality.",
      lines: [
        ["Herr Hoffmann", "Herzlich willkommen bei uns im Werk!", "A warm welcome to our plant!"],
        ["you", "Vielen Dank für die Einladung, Herr Hoffmann.", "Thank you very much for the invitation, Mr. Hoffmann."],
        ["Herr Hoffmann", "Möchten Sie zuerst die Produktion sehen?", "Would you like to see production first?"],
        ["you", "Ja, gern. Wie hoch ist Ihre Kapazität im Moment?", "Yes, please. What is your capacity at the moment?"],
        ["Herr Hoffmann", "Wir produzieren zweitausend Stoßfänger pro Tag.", "We produce two thousand bumpers per day."],
        ["you", "Können Sie mehr produzieren, wenn wir mehr brauchen?", "Can you produce more if we need more?"],
        ["Herr Hoffmann", "Ja, mit einer zweiten Schicht ist das möglich.", "Yes, with a second shift that's possible."],
        ["you", "Sehr gut. Wie ist die Qualität im Moment?", "Very good. How is the quality at the moment?"],
        ["Herr Hoffmann", "Die Fehlerquote ist unter einem Prozent.", "The defect rate is under one percent."],
        ["you", "Prima. Dann sprechen wir gleich über die Kosten.", "Great. Then let's talk about costs next."]
      ]
    },
    {
      id: "c15", unit: "du", icon: "🤙", title: "Kurze Frage an Craig", en: "A quick question for Craig (du)",
      partner: "Craig", setting: "You stop by Craig's desk with your market analysis.",
      lines: [
        ["Craig", "Hey Alex, na? Alles klar?", "Hey Alex, how's it going? All good?"],
        ["you", "Hallo Craig! Ja, alles gut. Hast du kurz Zeit?", "Hi Craig! Yes, all good. Do you have a minute?"],
        ["Craig", "Klar. Was gibt's?", "Sure. What's up?"],
        ["you", "Ich habe die Marktanalyse für die Außenspiegel fertig.", "I've finished the market analysis for the side mirrors."],
        ["Craig", "Super! Und was zeigen die Daten?", "Great! And what does the data show?"],
        ["you", "Die Rohstoffpreise steigen. Der Lieferant will drei Prozent mehr.", "Raw material prices are rising. The supplier wants three percent more."],
        ["Craig", "Hm. Gibt es Alternativen?", "Hm. Are there alternatives?"],
        ["you", "Ja, ein Wettbewerber in Mexiko ist günstiger.", "Yes, a competitor in Mexico is cheaper."],
        ["Craig", "Gut. Kannst du mir die Kostenanalyse schicken?", "Good. Can you send me the cost analysis?"],
        ["you", "Klar, ich schicke dir die Datei heute noch.", "Sure, I'll send you the file today."],
        ["Craig", "Danke dir! Gute Arbeit.", "Thanks! Good work."]
      ]
    }
  ],

  /* ---------------- Speaking lab drills ---------------- */
  drills: [
    {
      id: "d-ue", title: "ü sound", icon: "ü",
      tip: "Say \"ee\" (as in see), then round your lips like you're saying \"oo\", without moving your tongue.",
      items: [["über", "over / about"], ["das Büro", "the office"], ["fünf", "five"], ["müssen", "must"], ["prüfen", "to check"], ["Die Tür ist im Büro.", "The door is in the office."]]
    },
    {
      id: "d-oe", title: "ö sound", icon: "ö",
      tip: "Say \"ay\" (as in day), then round your lips like for \"oh\".",
      items: [["schön", "beautiful"], ["möchten", "would like"], ["hören", "to hear"], ["möglich", "possible"], ["die Lösung", "the solution"], ["Ich möchte eine Lösung.", "I would like a solution."]]
    },
    {
      id: "d-ae", title: "ä sound", icon: "ä",
      tip: "Like the \"e\" in \"bed\". When it's long, it's like the \"ai\" in \"air\".",
      items: [["spät", "late"], ["der Käse", "the cheese"], ["erklären", "to explain"], ["die Lieferkette", "the supply chain"], ["Das ist zu spät.", "That is too late."]]
    },
    {
      id: "d-ch", title: "ch sound", icon: "ch",
      tip: "After i/e/ä/ö/ü (ich): a soft hiss, like a cat. After a/o/u (acht): a raspy sound in the back of the throat, like the \"ch\" in Scottish \"loch\".",
      items: [["ich", "I"], ["nicht", "not"], ["die Milch", "the milk"], ["acht", "eight"], ["das Buch", "the book"], ["Ich mache das nicht.", "I'm not doing that."]]
    },
    {
      id: "d-r", title: "German R", icon: "R",
      tip: "The German R is made in the back of the throat, like a soft gargle. At the end of a word (-er) it sounds almost like \"uh\": Drucker ≈ \"DROOK-uh\".",
      items: [["rot", "red"], ["der Reifen", "the tire"], ["richtig", "correct"], ["der Preis", "the price"], ["der Drucker", "the printer"], ["Der Preis ist richtig.", "The price is right."]]
    },
    {
      id: "d-sch", title: "sch · sp · st", icon: "sch",
      tip: "\"sch\" = English \"sh\". At the start of a word, sp- and st- are said \"shp-\" and \"sht-\": Stuttgart = \"SHTOOT-gart\".",
      items: [["schicken", "to send"], ["sprechen", "to speak"], ["Stuttgart", "Stuttgart"], ["die Straße", "the street"], ["der Bahnhof", "the train station"], ["Ich spreche in Stuttgart Deutsch.", "I speak German in Stuttgart."]]
    },
    {
      id: "d-z", title: "z · w · v", icon: "z",
      tip: "z = \"ts\" (zehn = \"tsayn\"). w = English \"v\" (Wagen = \"VAH-gen\"). v = usually English \"f\" (viel = \"feel\").",
      items: [["zehn", "ten"], ["die Zeit", "the time"], ["der Wagen", "the car"], ["das Wasser", "the water"], ["viel", "much / a lot"], ["Wir haben viel Zeit.", "We have a lot of time."]]
    },
    {
      id: "d-ei", title: "ei vs. ie", icon: "ei",
      tip: "ei = \"eye\" (drei = \"dry\"). ie = \"ee\" (Bier = \"beer\"). Tip: say the second letter's English name.",
      items: [["drei", "three"], ["die Zeit", "the time"], ["das Bier", "the beer"], ["vier", "four"], ["Wien", "Vienna"], ["Der Lieferant ist frei.", "The supplier is free."]]
    },
    {
      id: "d-work", title: "Work survival phrases", icon: "💼",
      tip: "These are the phrases you'll use most in your first weeks. Practice until you can say them without thinking.",
      items: [
        ["Können Sie das bitte wiederholen?", "Can you please repeat that?"],
        ["Bitte sprechen Sie langsam.", "Please speak slowly."],
        ["Wie sagt man das auf Deutsch?", "How do you say that in German?"],
        ["Was bedeutet das?", "What does that mean?"],
        ["Ich lerne noch Deutsch.", "I'm still learning German."],
        ["Können wir Englisch sprechen?", "Can we speak English?"],
        ["Ich bin für die Beschaffung zuständig.", "I am responsible for sourcing."],
        ["Ich schicke Ihnen eine E-Mail.", "I'll send you an email."],
        ["Mahlzeit!", "Enjoy your lunch! (lunchtime greeting)"],
        ["Schönen Feierabend!", "Have a nice evening! (after work)"]
      ]
    },
    {
      id: "d-tw", title: "Tongue twisters", icon: "👅",
      tip: "Start slow, then speed up. These train your mouth muscles for German sounds.",
      items: [
        ["Fischers Fritz fischt frische Fische.", "Fisher's Fritz fishes fresh fish."],
        ["Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.", "Red cabbage stays red cabbage and a wedding dress stays a wedding dress."],
        ["Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.", "Between two plum branches two swallows chirp."],
        ["Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.", "The Cottbus coachman cleans the Cottbus mail coach box."]
      ]
    }
  ],

  /* ---------------- Fun: idioms, everyday slang, culture ----------------
     sayings: [German, literal translation, real meaning] */
  fun: {
    sayings: [
      ["Das ist mir Wurst.", "That's sausage to me.", "I don't care. / Whatever works for me."],
      ["Alles hat ein Ende, nur die Wurst hat zwei.", "Everything has an end, only the sausage has two.", "All good things come to an end."],
      ["Es geht um die Wurst.", "It's about the sausage.", "This is it. It's now or never."],
      ["Du armes Würstchen!", "You poor little sausage!", "You poor thing! (playful sympathy)"],
      ["die beleidigte Leberwurst spielen", "to play the offended liver sausage", "to sulk / be in a huff"],
      ["Ich verstehe nur Bahnhof.", "I only understand 'train station'.", "It's all Greek to me."],
      ["Ich drücke dir die Daumen!", "I'm pressing my thumbs for you!", "Fingers crossed for you!"],
      ["Schwein haben", "to have pig", "to be lucky"],
      ["Das ist nicht mein Bier.", "That's not my beer.", "Not my problem. / Not my business."],
      ["Jetzt mal Butter bei die Fische!", "Now put butter with the fish!", "Let's get to the point! (great in negotiations)"],
      ["Tomaten auf den Augen haben", "to have tomatoes on your eyes", "to miss something obvious"],
      ["Ich glaub, mein Schwein pfeift!", "I think my pig is whistling!", "I can't believe it!"],
      ["Da steppt der Bär.", "The bear is tap-dancing there.", "That's where the party is."],
      ["ins Fettnäpfchen treten", "to step into the little grease pot", "to put your foot in your mouth"],
      ["auf dem Holzweg sein", "to be on the wooden path", "to be on the wrong track"],
      ["den Nagel auf den Kopf treffen", "to hit the nail on the head", "to be exactly right"],
      ["Das ist ein Katzensprung.", "That's a cat's jump.", "It's very close by."],
      ["Ich habe einen Kater.", "I have a tomcat.", "I have a hangover."],
      ["Hals- und Beinbruch!", "Break your neck and leg!", "Good luck! (like 'break a leg')"],
      ["Übung macht den Meister.", "Practice makes the master.", "Practice makes perfect."],
      ["Ende gut, alles gut.", "End good, all good.", "All's well that ends well."],
      ["Ordnung muss sein.", "There must be order.", "Rules are rules. (very German)"],
      ["Wer rastet, der rostet.", "Whoever rests, rusts.", "Use it or lose it."],
      ["Hand aufs Herz!", "Hand on heart!", "Honestly! / Be honest!"],
      ["Ich bin fix und fertig.", "I'm fixed and finished.", "I'm completely exhausted."],
      ["Was für ein Sauwetter!", "What pig weather!", "What awful weather!"],
      ["Kein Schwein war da.", "Not a pig was there.", "Nobody was there."],
      ["Lügen haben kurze Beine.", "Lies have short legs.", "Lies don't get you far."]
    ],
    expressions: [
      ["Na?", "Hey, what's up? (one-word greeting)"],
      ["Alles klar!", "Got it! / All good!"],
      ["Genau!", "Exactly! (Germans say this constantly)"],
      ["Ach so!", "Oh, I see!"],
      ["Doch!", "Yes it is! (contradicting a negative)"],
      ["Quatsch!", "Nonsense!"],
      ["Mist!", "Darn! / Shoot!"],
      ["Krass!", "Wow! / Crazy! (casual)"],
      ["Echt?", "Really?"],
      ["Na ja…", "Well… / Meh…"],
      ["Keine Ahnung.", "No idea."],
      ["Passt!", "Works for me! / Fine!"],
      ["Stimmt so!", "Keep the change!"],
      ["Mahlzeit!", "Enjoy your lunch! (lunchtime greeting)"],
      ["Schönen Feierabend!", "Have a nice evening! (after work)"],
      ["Prost!", "Cheers!"],
      ["Gesundheit!", "Bless you! (after a sneeze)"],
      ["Viel Erfolg!", "Good luck! / Much success!"]
    ],
    facts: [
      "Germany has over 1,500 kinds of sausage. Stuttgart's favorite snack, though, is the Brezel.",
      "Carl Benz built the first gasoline-powered automobile in 1886. Mercedes-Benz is headquartered in Stuttgart.",
      "The Cannstatter Wasen in Stuttgart is Germany's second-biggest beer festival, after Oktoberfest.",
      "Almost all shops close on Sundays. Sunday is a 'Ruhetag' (day of rest), so even mowing the lawn is frowned upon!",
      "'Kaffee und Kuchen' (coffee and cake) around 3 PM is a cherished weekend ritual.",
      "When toasting, look the other person in the eye. Legend says otherwise you get 7 years of bad luck!",
      "'Feierabend' (end of the workday) is sacred. Many Germans don't answer work emails after hours.",
      "Germans often answer the phone with just their last name: 'Müller.'",
      "Bottle deposits ('Pfand') are 8–25 cents. Some people collect bottles to earn extra money.",
      "Swabians (people around Stuttgart) are famous for being thrifty and for ending words with '-le': Häusle (little house), Spätzle.",
      "On birthdays, the birthday person often brings cake to the office for everyone, not the other way around!",
      "Germans take punctuality seriously. 'Pünktlich' usually means 5 minutes early.",
      "The Autobahn has stretches with no speed limit, but there's a recommended speed of 130 km/h.",
      "In German, all nouns are capitalized. That's why you see so many capital letters."
    ]
  },

  /* ---------------- Grammar & culture guide ---------------- */
  guide: [
    {
      title: "How to use this site (your road to June 21)",
      html: `<p>Aim for <b>20–30 minutes a day</b>. Doing a little every day beats long sessions now and then.</p>
      <ol><li><b>Review flashcards first</b> (5–10 min). Spaced repetition decides what's due.</li>
      <li><b>One new lesson</b> on the Learn path (8–10 min).</li>
      <li><b>Speak out loud</b> (5–10 min). Shadow a Speaking-lab drill or role-play a Conversation.</li></ol>
      <p>There are <b>24 units over about 6 months</b> (roughly one unit a week), from your first "Hallo" to talking with Craig about a market analysis in German. That gets you to <b>solid A1 and well into A2</b> (beginner-intermediate) on the European scale.</p>
      <p><b>Boosters:</b> listen to the podcast "Slow German", watch Deutsche Welle's free "Nicos Weg" A1/A2 videos, and change your phone language to German for a week.</p>`
    },
    {
      title: "Pronunciation in 2 minutes",
      html: `<table class="gt">
      <tr><th>Letters</th><th>Sound</th><th>Example</th></tr>
      <tr><td>w</td><td>English v</td><td>Wasser</td></tr>
      <tr><td>v</td><td>English f</td><td>viel</td></tr>
      <tr><td>z</td><td>ts</td><td>zehn</td></tr>
      <tr><td>j</td><td>English y</td><td>ja</td></tr>
      <tr><td>ei</td><td>"eye"</td><td>drei</td></tr>
      <tr><td>ie</td><td>"ee"</td><td>vier</td></tr>
      <tr><td>eu / äu</td><td>"oy"</td><td>neu, Häuser</td></tr>
      <tr><td>sch</td><td>sh</td><td>schön</td></tr>
      <tr><td>sp- / st-</td><td>shp / sht</td><td>sprechen, Stuttgart</td></tr>
      <tr><td>ß</td><td>ss</td><td>Straße</td></tr>
      <tr><td>-er (end)</td><td>"uh"</td><td>Drucker</td></tr></table>
      <p>Can't type umlauts? Write <b>ae, oe, ue, ss</b> (Buero = Büro). The answer checker accepts them.</p>`
    },
    {
      title: "Articles & the 4 cases",
      html: `<p>The article changes depending on a noun's job in the sentence.</p>
      <table class="gt"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>
      <tr><td><b>Nominative</b> (subject)</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
      <tr><td><b>Accusative</b> (direct object)</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
      <tr><td><b>Dative</b> (indirect object, after mit/bei/von/zu…)</td><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>den</td></tr>
      <tr><td><b>Genitive</b> (possession, rare in speech)</td><td>des</td><td>der</td><td>des</td><td>der</td></tr></table>
      <p>Beginner shortcut: focus on <b>nominative + accusative</b> first (only masculine changes: der → den). Learn dative through set phrases: <i>mit dem Auto, bei der Arbeit, zum (= zu dem) Werk</i>.</p>`
    },
    {
      title: "sein & haben (to be & to have)",
      html: `<table class="gt"><tr><th></th><th>sein</th><th>haben</th></tr>
      <tr><td>ich</td><td>bin</td><td>habe</td></tr><tr><td>du</td><td>bist</td><td>hast</td></tr>
      <tr><td>er / sie / es</td><td>ist</td><td>hat</td></tr><tr><td>wir</td><td>sind</td><td>haben</td></tr>
      <tr><td>ihr</td><td>seid</td><td>habt</td></tr><tr><td>sie / Sie</td><td>sind</td><td>haben</td></tr></table>`
    },
    {
      title: "Word order: the 3 rules",
      html: `<ol><li><b>Verb in position 2</b> in statements: <i>Heute <b>habe</b> ich ein Meeting.</i></li>
      <li><b>Verb first</b> in yes/no questions: <i><b>Haben</b> Sie Zeit?</i></li>
      <li><b>Second verb goes to the end</b> (modals, Perfekt, separable prefixes): <i>Ich <b>kann</b> heute nicht <b>kommen</b>. Ich <b>habe</b> das Angebot <b>geschickt</b>. Der Zug <b>fährt</b> um acht <b>ab</b>.</i></li></ol>
      <p>With <b>dass, weil, wenn, ob</b>, the conjugated verb goes to the very end: <i>…, weil der Lieferant spät <b>ist</b>.</i></p>`
    },
    {
      title: "Question words",
      html: `<table class="gt"><tr><td>Wer?</td><td>Who?</td><td>Wann?</td><td>When?</td></tr>
      <tr><td>Was?</td><td>What?</td><td>Warum?</td><td>Why?</td></tr>
      <tr><td>Wo?</td><td>Where?</td><td>Wie?</td><td>How?</td></tr>
      <tr><td>Woher?</td><td>From where?</td><td>Wie viel?</td><td>How much?</td></tr>
      <tr><td>Wohin?</td><td>To where?</td><td>Wie viele?</td><td>How many?</td></tr>
      <tr><td>Welche?</td><td>Which?</td><td>Wie lange?</td><td>How long?</td></tr></table>`
    },
    {
      title: "Numbers & prices",
      html: `<p>13–19: <i>dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn</i>.<br>
      Tens: <i>zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig</i>.<br>
      Compounds go "one-and-twenty": 21 <i>einundzwanzig</i>, 99 <i>neunundneunzig</i>, 250 <i>zweihundertfünfzig</i>, 50.000 <i>fünfzigtausend</i>.</p>
      <p>⚠️ German swaps the comma and period: <b>1.250,50 €</b> = $1,250.50 style. <b>Eine Milliarde</b> = one <i>billion</i>. <b>Eine Billion</b> = one <i>trillion</i>!</p>`
    },
    {
      title: "Workplace culture at a German company",
      html: `<ul><li>Use <b>Sie + Herr/Frau Lastname</b> until offered <i>du</i>. Many engineering and production teams switch to <i>du</i> quickly.</li>
      <li>Handshakes at the start of meetings are common. Say <i>Guten Tag</i> or <i>Hallo</i>.</li>
      <li><b>Mahlzeit!</b> is the standard lunchtime greeting in the hallway.</li>
      <li>Meetings start on time and follow the agenda (<i>die Tagesordnung</i>). Being direct is not considered rude.</li>
      <li>Titles matter in formal emails: <i>Sehr geehrter Herr Dr. Müller</i>.</li>
      <li>Saying "Ich lerne noch Deutsch, bitte langsam" earns a lot of goodwill. People really appreciate the effort.</li></ul>`
    }
  ]
};
