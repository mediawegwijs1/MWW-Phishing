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

  const $ = (id) => document.getElementById(id);
  const startScreen = $("start-screen");
  const game = $("game");
  const deck = $("deck");
  const cardEl = $("card");
  const overlay = $("overlay");

  let order = [];
  let index = 0;
  let score = 0;
  let seconds = 0;
  let timeLeft = 0;
  let timerId = null;
  let answered = false;
  let missed = [];
  let wrongReal = 0;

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

    setTimeout(() => {
      cardEl.classList.remove("out-left", "out-right", "enter");
      cardEl.style.transform = "";
      deck.dataset.lean = "";
      $("choices").hidden = true;
      fb.hidden = false;
      $("next-card-btn").focus();
    }, dir && !window.MWW.reduceMotion.matches ? 350 : 0);
  }

  function next() {
    index++;
    if (index >= order.length) finish();
    else showCard();
  }

  function rank() {
    if (score === order.length) return ["🦸", "Phishing Held!", "Alles goed! Jij trapt nergens in."];
    if (score >= 10) return ["🕵️", "Super Speurneus!", "Bijna alles goed. Knap gedaan!"];
    if (score >= 7) return ["🔍", "Goede speurder!", "Je herkent al veel trucjes. Oefen nog even, dan word jij een Phishing Held."];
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
    overlay.hidden = false;
    if (score >= 10) {
      window.MWW.play("win");
      window.MWW.confetti();
    } else {
      window.MWW.play("lose");
    }
    $("again-btn").focus();
  }

  function start(sec) {
    seconds = sec;
    order = shuffle(CARDS);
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
    b.addEventListener("click", () => start(Number(b.dataset.seconds))));
  $("again-btn").addEventListener("click", () => start(seconds));
  $("level-btn").addEventListener("click", () => {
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
