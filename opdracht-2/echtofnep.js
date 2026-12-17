// Opdracht 2: Echt of nep? Veeg berichten naar links (nep) of rechts (echt).
(() => {
  "use strict";

  const S = window.SIGNALS;

  const CHANNELS = {
    mail: "✉️ E-mail",
    sms: "💬 Sms",
    whatsapp: "🟢 WhatsApp",
    game: "🎮 Gamechat",
    popup: "⚠️ Pop-up op een website",
    school: "🏫 Schoolapp",
    melding: "🔔 Melding in een spel",
  };

  // Merknamen zijn echt, maar de nepberichten en nep-websites zijn verzonnen.
  const CARDS = [
    {
      channel: "school", from: "Juf Fatima (groep 6)", contact: true,
      text: "Morgen hebben we gym. Vergeet je gymschoenen niet! 👟",
      real: true,
      why: "Dit komt uit de echte schoolapp, van je eigen juf. Er wordt niks geheims gevraagd en er is geen haast.",
    },
    {
      channel: "popup", from: "www.gratis-spellen-nu.com",
      text: "🎉 GEFELICITEERD! Jij bent de 1.000.000ste bezoeker! Klik binnen 30 seconden voor je GRATIS tablet!",
      real: false, signals: ["cadeau", "haast"],
      why: "Niemand geeft zomaar een gratis tablet weg. En met die 30 seconden wil de pop-up dat je snel klikt.",
    },
    {
      channel: "whatsapp", from: "Opa Henk 👴", contact: true,
      text: "Fijn dat je zondag komt! Oma bakt een appeltaart 🍎",
      real: true,
      why: "Opa staat in je contacten en vraagt niks geheims. Gewoon een lief berichtje!",
    },
    {
      channel: "mail", from: "TikTok <beveiliging@tiktok-veilig.co>",
      subject: "Je account wordt VANDAAG verwijderd",
      text: "Er is iets mis met je account. Log binnen 2 uur in om het te redden, anders ben je alles kwijt.",
      link: "tiktok-veilig.co/login",
      real: false, signals: ["afzender", "haast", "link"],
      why: "Een raar adres, een rare link en ze maken je bang zodat je snel inlogt. Bang maken is ook een haast-trucje!",
    },
    {
      channel: "mail", from: "Bibliotheek Stad <info@bibliotheekstad.nl>",
      subject: "Je boek moet bijna terug",
      text: "Hoi! Je boek 'Het geheim van de zolder' moet over 3 dagen terug. Wil je het langer houden? Verleng het dan in de app van de bibliotheek.",
      real: true,
      why: "Een gewoon adres, geen haast en geen link. Ze sturen je naar de echte app. Zo doen echte bedrijven het.",
    },
    {
      channel: "game", from: "Roblox_Support_Official",
      text: "Hoi! Ik werk bij Roblox. Geef mij je wachtwoord, dan krijg je 5000 gratis Robux 💰",
      real: false, signals: ["geheim", "cadeau", "afzender"],
      why: "Echte medewerkers vragen nooit om je wachtwoord. En iedereen kan zichzelf 'Support_Official' noemen.",
    },
    {
      channel: "melding", from: "Roblox",
      text: "Daan wil met je spelen! Open het spel om mee te doen 🎮",
      real: true,
      why: "Een gewone melding in het spel zelf. Er wordt niks gevraagd en er is geen link.",
    },
    {
      channel: "sms", from: "+44 7700 900456",
      text: "PostNL: je pakket staat klaar! Volg het hier:",
      link: "p0stnl.top/volg",
      real: false, signals: ["afzender", "link"],
      why: "Een buitenlands nummer en een rare link met een 0 in plaats van een o. Niet klikken!",
    },
    {
      channel: "sms", from: "Mama ❤️", contact: true,
      text: "Ik sta om 3 uur bij het hek. Tot straks! 😘",
      real: true,
      why: "Mama staat in je contacten en vraagt niks geheims. Helemaal goed!",
    },
    {
      channel: "whatsapp", from: "+31 6 98765432",
      text: "Hoi, ik ben de nieuwe meester van groep 7. Stuur me even je wachtwoord van de schoolapp, dan zet ik je huiswerk klaar.",
      real: false, signals: ["afzender", "geheim"],
      why: "Een onbekend nummer dat om je wachtwoord vraagt. Een echte meester vraagt nooit om je wachtwoord!",
    },
    {
      channel: "mail", from: "Microsoft-account <account-security-noreply@accountprotection.microsoft.com>",
      subject: "Nieuwe inlog op je account",
      text: "Iemand heeft net ingelogd op jouw account (die je ook voor Minecraft gebruikt) op een nieuwe tablet. Was jij dit? Dan hoef je niks te doen. Was jij het niet? Vraag een volwassene om samen je wachtwoord te veranderen.",
      real: true,
      why: "Lastig! Dit is echt: het adres eindigt op microsoft.com, er is geen link en ze vragen niks geheims. Twijfel je? Vraag het aan een volwassene.",
    },
    {
      channel: "mail", from: "Minecraft Skins <minecraft.skins.gratis@gmail.com>",
      subject: "Gratiss skins!!! Alleen vandaag!!!",
      text: "Wil jij de zeldzame Gouden Draak skin? Vul je gebruikersnaam en wachtwoord in en hij is van jou!!",
      link: "minecraft-skinz.net",
      real: false, signals: ["afzender", "cadeau", "taal", "haast", "geheim", "link"],
      why: "Alle 6 de trucjes zitten erin! Een gmail-adres, gratis skins, fouten, haast, je wachtwoord en een rare link.",
    },
  ];

  // Extra: lastigere berichten. Nep zonder taalfouten, of echt maar eng.
  const EXTRA_CARDS = [
    {
      channel: "sms", from: "PostNL",
      text: "Je pakket wordt vandaag tussen 14:00 en 16:00 bezorgd. Bekijk de details in de PostNL-app.",
      real: true,
      why: "Geen link, niks betalen en geen haast. Ze sturen je naar de echte app. Let op: oplichters kunnen soms ook een echte naam als afzender gebruiken. Kijk daarom altijd ook naar de rest van het bericht.",
    },
    {
      channel: "mail", from: "Roblox <support@roblox-help.com>",
      subject: "Je account wordt gecontroleerd",
      text: "We controleren alle accounts. Bevestig binnen 48 uur je wachtwoord, anders worden je Robux verwijderd.",
      link: "roblox-help.com/bevestig",
      real: false, signals: ["afzender", "haast", "geheim", "link"],
      why: "Geen taalfouten en een rustige toon. Toch nep: een raar adres, een link, haast en ze willen je wachtwoord.",
    },
    {
      channel: "mail", from: "Google <no-reply@accounts.google.com>",
      subject: "Beveiligingsmelding",
      text: "Er is een nieuwe inlog op je account op een Samsung-tablet. Was jij dit? Dan hoef je niks te doen. Zo niet, ga dan zelf naar je Google-account.",
      real: true,
      why: "Het klinkt eng, maar dit is echt: het adres eindigt op google.com, er is geen link en ze vragen niks geheims. Twijfel je? Kijk samen met een volwassene.",
    },
    {
      channel: "whatsapp", from: "+31 6 24681357",
      text: "Hoi schat, met mama! Mijn telefoon is kapot, dit is mijn nieuwe nummer. Kun je me snel de code sturen die je zo krijgt? 🙏",
      real: false, signals: ["afzender", "geheim", "haast"],
      why: "Een onbekend nummer dat zegt dat het mama is. Bel mama op haar oude nummer of vraag het thuis. Een code stuur je nooit door!",
    },
    {
      channel: "melding", from: "Minecraft",
      text: "De nieuwe update is klaar! Start het spel opnieuw om de nieuwe blokken te zien. 🧱",
      real: true,
      why: "Een gewone melding in het spel zelf. Geen link en er wordt niks gevraagd.",
    },
    {
      channel: "popup", from: "www.minecraft-mods-gratis.net",
      text: "Download GRATIS de mod 'Super Zwaard'! Vul eerst je naam, je adres en het telefoonnummer van je ouders in.",
      real: false, signals: ["afzender", "cadeau", "geheim"],
      why: "Een onbekende website met iets gratis. En dan ook nog je adres en telefoonnummer? Die geef je nooit zomaar.",
    },
    {
      channel: "school", from: "Meester Bas (groep 7)", contact: true,
      text: "LET OP: er gaan nepberichten rond die zeggen dat ze van school komen. Wij vragen NOOIT om je wachtwoord!",
      real: true,
      why: "Dit is juist een waarschuwing van je echte meester, in de echte schoolapp. Hoofdletters betekenen niet altijd dat het nep is!",
    },
    {
      channel: "game", from: "Fortnite_Giveaway_2026",
      text: "🎮 Wij geven 100 accounts met ALLE skins weg! Stuur je inlognaam en wachtwoord, dan zetten wij de skins erop.",
      real: false, signals: ["afzender", "cadeau", "geheim"],
      why: "Een vreemde speler met een officieel klinkende naam, gratis skins en hij wil je wachtwoord. Drie trucjes tegelijk!",
    },
    {
      channel: "whatsapp", from: "Daan ⚽", contact: true,
      text: "Morgen voetballen na school? Neem jij de bal mee? ⚽",
      real: true,
      why: "Daan staat in je contacten en vraagt niks geheims. Gewoon een berichtje van een vriend.",
    },
    {
      channel: "mail", from: "Juf Fatima <juf.fatima.groep6@gmail.com>",
      text: "Hallo! De schoolapp doet raar. Log even in via deze link, anders kun je morgen je huiswerk niet inleveren.",
      link: "schoolapp-inloggen.nl/login",
      real: false, signals: ["afzender", "haast", "link", "geheim"],
      why: "Je juf stuurt berichten via de schoolapp, niet vanaf een gmail-adres. Inloggen via een link? Niet doen. Vraag het morgen aan je juf zelf.",
    },
  ];

  const MODES = {
    basis: {},
    extra: { pill: "🧩 Extra" },
    waarom: { pill: "🧐 Waarom-bonus", why: true },
  };
  const doneModes = new Set();

  const $ = (id) => document.getElementById(id);
  const startScreen = $("start-screen");
  const game = $("game");
  const deck = $("deck");
  const cardEl = $("card");
  const overlay = $("overlay");
  const endScreen = window.MWW.endScreen(overlay);

  let order = [];
  let index = 0;
  let score = 0;
  let seconds = 0;
  let timeLeft = 0;
  let timerId = null;
  let answered = false;
  let missed = [];
  let wrongReal = 0;
  let mode = "basis";
  let bonus = 0;
  let bonusTotal = 0;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Startscherm: de signalen uit opdracht 1 als geheugensteuntje.
  Object.values(S).forEach((sig) => {
    const li = el("li", "signal");
    li.append(el("span", "signal-icon", sig.icon));
    const t = el("div");
    t.append(el("strong", null, sig.title), el("small", null, sig.tip));
    li.append(t);
    $("start-signals").append(li);
  });

  function renderCard(c) {
    cardEl.replaceChildren();
    cardEl.className = `msg-card ch-${c.channel}`;
    cardEl.style.transform = "";
    deck.dataset.lean = "";
    cardEl.append(el("p", "channel", CHANNELS[c.channel]));
    const from = el("p", "from");
    from.append(el("span", "from-label", c.channel === "popup" ? "Website:" : "Van:"), el("strong", null, c.from));
    if (c.contact) from.append(el("span", "contact", "📒 in je contacten"));
    cardEl.append(from);
    if (c.subject) {
      const s = el("p", "subject");
      s.append(el("span", "from-label", "Onderwerp:"), el("strong", null, c.subject));
      cardEl.append(s);
    }
    cardEl.append(el("p", "text", c.text));
    if (c.link) {
      const l = el("p", "link");
      l.append(el("span", null, "🔗 "), el("u", null, c.link));
      cardEl.append(l);
    }
  }

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
    $("timer").classList.remove("hurry");
  }

  function startTimer() {
    stopTimer();
    if (!seconds) return;
    timeLeft = seconds;
    $("time-left").textContent = timeLeft;
    timerId = setInterval(() => {
      timeLeft--;
      $("time-left").textContent = timeLeft;
      $("timer").classList.toggle("hurry", timeLeft <= 3);
      if (timeLeft <= 3 && timeLeft > 0) window.MWW.play("tick");
      if (timeLeft <= 0) answer(null);
    }, 1000);
  }

  function showCard() {
    answered = false;
    const c = order[index];
    renderCard(c);
    cardEl.classList.add("enter");
    $("card-num").textContent = index + 1;
    $("choices").hidden = false;
    $("feedback").hidden = true;
    $("why-box").hidden = true;
    $("fb-bonus").hidden = true;
    startTimer();
  }

  // saysReal: true (echt), false (nep) of null (tijd op)
  function answer(saysReal) {
    if (answered) return;
    answered = true;
    stopTimer();
    const c = order[index];
    const good = saysReal === c.real;
    if (good) score++;
    else if (!c.real) missed.push(...c.signals);
    else wrongReal++;
    $("score").textContent = score;

    const dir = saysReal === null ? "" : saysReal ? "out-right" : "out-left";
    if (dir) cardEl.classList.add(dir);
    window.MWW.play(good ? "good" : "wrong");

    const fb = $("feedback");
    fb.dataset.good = String(good);
    const verdict = c.real ? "ECHT ✅" : "NEP ❌";
    $("fb-title").textContent = saysReal === null
      ? `⏰ Te laat! Dit bericht was ${verdict}`
      : good ? `🎉 Goed zo! Dit bericht was ${verdict}` : `😮 Oeps! Dit bericht was ${verdict}`;
    $("fb-text").textContent = c.why;
    const chips = $("fb-chips");
    chips.replaceChildren();
    (c.signals || []).forEach((k) => chips.append(el("li", "chip", `${S[k].icon} ${S[k].title}`)));

    const askWhy = MODES[mode].why && good && !c.real;
    setTimeout(() => {
      cardEl.classList.remove("out-left", "out-right", "enter");
      cardEl.style.transform = "";
      deck.dataset.lean = "";
      $("choices").hidden = true;
      if (askWhy) showWhy(c);
      else {
        fb.hidden = false;
        $("next-card-btn").focus();
      }
    }, dir && !window.MWW.reduceMotion.matches ? 350 : 0);
  }

  // Waarom-bonus: welk trucje van de speurkaart zat in het bericht?
  function showWhy(c) {
    bonusTotal++;
    const box = $("why-options");
    box.replaceChildren();
    Object.entries(S).forEach(([key, sig]) => {
      const b = el("button", "why-opt");
      b.type = "button";
      b.append(el("span", "why-icon", sig.icon), el("span", null, sig.title));
      b.addEventListener("click", () => pickWhy(c, key));
      box.append(b);
    });
    $("why-box").hidden = false;
    box.querySelector("button").focus({ preventScroll: true });
    $("why-box").scrollIntoView({ block: "nearest" });
  }

  function pickWhy(c, key) {
    const right = c.signals.includes(key);
    if (right) bonus++;
    $("bonus").textContent = bonus;
    window.MWW.play(right ? "good" : "wrong");
    const fbBonus = $("fb-bonus");
    fbBonus.dataset.good = String(right);
    fbBonus.textContent = right
      ? `🧐 +1 bonus! Ja, "${S[key].title}" zat erin.`
      : `🧐 Helaas, "${S[key].title}" zat er niet in. Deze trucjes wel:`;
    fbBonus.hidden = false;
    $("why-box").hidden = true;
    $("feedback").hidden = false;
    $("next-card-btn").focus();
  }

  function next() {
    index++;
    if (index >= order.length) finish();
    else showCard();
  }

  function rank() {
    const r = score / order.length;
    if (score === order.length) return ["🦸", "Phishing Held!", "Alles goed! Jij trapt nergens in."];
    if (r >= 0.8) return ["🕵️", "Super Speurneus!", "Bijna alles goed. Knap gedaan!"];
    if (r >= 0.6) return ["🔍", "Goede speurder!", "Je herkent al veel trucjes. Oefen nog even, dan word jij een Phishing Held."];
    return ["🐣", "Leerling-speurder", "Phishing is lastig! Kijk nog eens naar je speurkaart en probeer het opnieuw."];
  }

  function finish() {
    stopTimer();
    const [emoji, title, text] = rank();
    $("dialog-emoji").textContent = emoji;
    $("dialog-titel").textContent = title;
    $("dialog-text").textContent = text;
    const stats = $("dialog-stats");
    stats.replaceChildren();
    const s = el("div", "stat");
    s.append(el("b", null, `⭐ ${score} / ${order.length}`), document.createTextNode("goed"));
    stats.append(s);
    if (MODES[mode].why) {
      const b = el("div", "stat");
      b.append(el("b", null, `🧐 ${bonus} / ${bonusTotal}`), document.createTextNode("waarom-bonus"));
      stats.append(b);
    }
    doneModes.add(mode);
    document.querySelectorAll(".btn.extra").forEach((x) =>
      x.classList.toggle("done", doneModes.has(x.dataset.mode)));

    const box = $("dialog-missed");
    box.replaceChildren();
    const uniq = [...new Set(missed)];
    if (uniq.length) {
      box.append(el("p", "missed-title", "Op deze trucjes kun je nog beter letten:"));
      const ul = el("ul", "chips missed-chips");
      uniq.forEach((k) => ul.append(el("li", "chip", `${S[k].icon} ${S[k].title}`)));
      box.append(ul);
    }
    if (wrongReal) {
      box.append(el("p", "missed-title", `Je dacht ${wrongReal} keer dat een echt bericht nep was. Niet álles is nep! Een bekende afzender die niks geheims vraagt en geen haast maakt, is meestal gewoon echt.`));
    }
    endScreen.showResult(true);
    if (score / order.length >= 0.8) {
      window.MWW.play("win");
      window.MWW.confetti();
    } else {
      window.MWW.play("lose");
    }
  }

  function pickDeck() {
    if (mode === "extra") return shuffle(EXTRA_CARDS);
    if (mode === "waarom") {
      // Vooral nepberichten, want daar hoort de waarom-vraag bij.
      const all = CARDS.concat(EXTRA_CARDS);
      const fakes = shuffle(all.filter((c) => !c.real)).slice(0, 8);
      const reals = shuffle(all.filter((c) => c.real)).slice(0, 4);
      return shuffle(fakes.concat(reals));
    }
    return shuffle(CARDS);
  }

  function start(sec, newMode) {
    seconds = sec;
    if (newMode) mode = newMode;
    order = pickDeck();
    bonus = 0;
    bonusTotal = 0;
    $("bonus").textContent = 0;
    $("bonus-pill").hidden = !MODES[mode].why;
    $("mode-pill").hidden = !MODES[mode].pill;
    $("mode-pill").textContent = MODES[mode].pill || "";
    index = 0;
    score = 0;
    missed = [];
    wrongReal = 0;
    $("score").textContent = 0;
    $("card-total").textContent = order.length;
    $("timer").hidden = !seconds;
    startScreen.hidden = true;
    overlay.hidden = true;
    game.hidden = false;
    window.scrollTo({ top: 0 });
    showCard();
  }

  document.querySelectorAll(".level").forEach((b) =>
    b.addEventListener("click", () => start(Number(b.dataset.seconds), "basis")));
  // Extra opdrachten zonder tijd, zodat je rustig kunt nadenken.
  document.querySelectorAll(".btn.extra").forEach((b) =>
    b.addEventListener("click", () => start(0, b.dataset.mode)));
  // Nog een keer: bij de gewone opdracht kies je opnieuw een niveau.
  $("again-btn").addEventListener("click", () => {
    if (mode !== "basis") {
      start(0);
      return;
    }
    overlay.hidden = true;
    game.hidden = true;
    startScreen.hidden = false;
    window.scrollTo({ top: 0 });
  });
  $("fake-btn").addEventListener("click", () => answer(false));
  $("real-btn").addEventListener("click", () => answer(true));
  $("next-card-btn").addEventListener("click", next);

  document.addEventListener("keydown", (e) => {
    if (game.hidden || !overlay.hidden) return;
    if (!answered && e.key === "ArrowLeft") answer(false);
    if (!answered && e.key === "ArrowRight") answer(true);
  });

  // ---------- Vegen ----------
  const THRESHOLD = 100;
  let dragX = null;
  let dx = 0;

  cardEl.addEventListener("pointerdown", (e) => {
    if (answered) return;
    dragX = e.clientX;
    dx = 0;
    try { cardEl.setPointerCapture(e.pointerId); } catch (err) { /* niet nodig om te vegen */ }
    cardEl.classList.add("dragging");
  });
  cardEl.addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    dx = e.clientX - dragX;
    cardEl.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    deck.dataset.lean = dx > 40 ? "real" : dx < -40 ? "fake" : "";
  });
  const endDrag = () => {
    if (dragX === null) return;
    dragX = null;
    cardEl.classList.remove("dragging");
    if (dx > THRESHOLD) answer(true);
    else if (dx < -THRESHOLD) answer(false);
    else {
      cardEl.style.transform = "";
      deck.dataset.lean = "";
    }
  };
  cardEl.addEventListener("pointerup", endDrag);
  cardEl.addEventListener("pointercancel", endDrag);
})();
