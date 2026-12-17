// Opdracht 1: Speurneus. Zoek de trucjes in drie nepberichten.
(() => {
  "use strict";

  const S = window.SIGNALS;

  // Een stukje tekst is een gewone string, een trucje { t, s, e } of een
  // stukje dat gewoon klopt { t, ok }. Zo moet het kind echt nadenken.
  const MESSAGES = [
    {
      type: "mail",
      context: "📧 Je krijgt deze e-mail. Tik op alles wat jij verdacht vindt!",
      from: { t: "Roblox Team <prijs@roblox-gratis.xyz>", s: "afzender", e: "Het echte Roblox mailt nooit vanaf een raar adres als roblox-gratis.xyz." },
      subject: { t: "GEFELICITEERD!!! Jij hebt 10.000 Robux gewonnen 🎉🎉🎉", s: "cadeau", e: "Zomaar 10.000 Robux winnen, terwijl je nergens aan meedeed? Dat is te mooi om waar te zijn!" },
      body: [
        [{ t: "Beste speler,", ok: "Een gewone begroeting. Daar is niks mis mee." }],
        [{ t: "Jij bent gekozen als de geluksige winaar van deze maand!!", s: "taal", e: "'Geluksige winaar' is fout gespeld, en er staan veel uitroeptekens. Echte bedrijven controleren hun teksten goed." }],
        [{ t: "Let op: je hebt maar 1 uur om je prijs op te halen, anders is hij voor altijd weg!", s: "haast", e: "Ze maken je gehaast, zodat je niet gaat nadenken. Dat is een trucje!" }],
        [{ t: "Vul je gebruikersnaam en wachtwoord in om je prijs te krijgen.", s: "geheim", e: "Je wachtwoord is geheim! Geen enkel echt bedrijf vraagt daarom in een e-mail." }],
        [{ button: true, t: "🎁 Haal mijn prijs op", s: "link", e: "Deze knop gaat écht naar r0blox-login.xyz. Zie je de nul in plaats van de o? Dat is niet de echte website!" }],
        [{ t: "Groetjes, het Roblox Team", ok: "Een gewone afsluiting. Niks mis mee, maar iedereen kan zo'n naam onder een bericht zetten." }],
      ],
      lesson: "In dit bericht zaten wel 6 trucjes! Meestal zijn het er minder. Eén trucje is al genoeg om op te passen.",
    },
    {
      type: "sms",
      context: "📱 Je krijgt deze sms. Maar jij hebt helemaal niks besteld...",
      from: { t: "+44 7700 900123", s: "afzender", e: "Een onbekend nummer uit het buitenland (+44 is Engeland). Een Nederlandse bezorger stuurt geen sms vanaf zo'n nummer." },
      time: "09:41",
      body: [
        [
          { t: "PostNL:", ok: "Een bekende naam bovenaan zetten kan iedereen. Daaraan zie je nog niet of het echt is." }, " ",
          { t: "Je pakket kon vandaag niet bezorgd worden.", ok: "Dit klinkt heel gewoon. Juist daarom trappen mensen erin!" },
        ],
        [
          { t: "Betaal €1,99 extra voor een nieuwe bezorging.", s: "geheim", e: "Ze vragen om geld. Betalen via een link in een sms is bijna altijd nep. En jij had niks besteld!" }, " ",
          { t: "Doe dit binnen 24 uur, anders gaat je pakket terug.", s: "haast", e: "Weer dat haast-trucje. Zo hopen ze dat je snel betaalt zonder na te denken." },
        ],
        [{ link: true, t: "postnl-bezorging.info/betaal", s: "link", e: "Dit is niet de website van PostNL. Een rare website met .info erachter: niet op klikken!" }],
      ],
      lesson: "Geen taalfouten dit keer! Toch was het nep. Let daarom altijd op álle trucjes, niet alleen op fouten.",
    },
    {
      type: "chat",
      context: "💬 Je krijgt een WhatsApp-bericht van een nummer dat je niet kent.",
      from: { t: "+31 6 12345678", s: "afzender", e: "Dit nummer staat niet in jouw telefoon. Iedereen kan zeggen dat hij Sam is!" },
      time: "16:05",
      body: [
        [{ t: "Hoi! Met Sam uit jouw klas 😊", ok: "Een vriendelijk berichtje. Hackers doen vaak heel aardig. Hier zie je nog niks raars." }],
        [{ t: "Mijn telefoon is kapot, dit is mijn nieuwe nummer.", ok: "Dat kan echt gebeuren. Maar check het altijd even: vraag het aan Sam zelf, in de klas of via het oude nummer." }],
        [{ t: "Je krijgt zo een sms met een code van 6 cijfers. Wil je die naar mij sturen?", s: "geheim", e: "Met zo'n code kan een hacker jouw account overnemen. Een code stuur je NOOIT door, ook niet aan vrienden!" }],
        [{ t: "Snel aub, het moet echt nu! 🙏", s: "haast", e: "Waarom zo'n haast? Ze willen niet dat je eerst gaat checken of het echt Sam is." }],
      ],
      lesson: "Geen fouten, geen link en het lijkt een vriend. Toch nep! Twijfel je? Vraag het in het echt aan Sam, of aan een volwassene.",
    },
  ];

  // Extra: nepberichten met minder en lastigere trucjes.
  const EXPERT = [
    {
      type: "mail",
      context: "🎓 Deze e-mail ziet er heel echt uit. Geen taalfouten! Of zit er toch iets niet goed?",
      from: { t: "Microsoft-account <beveiliging@microsoft-accounthulp.com>", s: "afzender", e: "Het lijkt echt, maar het adres eindigt op microsoft-accounthulp.com. Echte mails van Microsoft komen van een adres dat eindigt op microsoft.com." },
      subject: { t: "Ongebruikelijke aanmelding bij je account", ok: "Zo'n onderwerp kan ook in een echte mail staan. Hieraan zie je het dus nog niet." },
      body: [
        [{ t: "Hallo,", ok: "Een gewone begroeting. Niks mis mee." }],
        [{ t: "We hebben een aanmelding op je account gezien vanaf een nieuw apparaat in Brazilië.", ok: "Dit klinkt eng, maar zulke meldingen bestaan echt. Kijk dus goed naar de andere stukjes!" }],
        [{ t: "Was jij dit niet? Bevestig dan binnen 12 uur je account, anders wordt het geblokkeerd.", s: "haast", e: "Binnen 12 uur, anders geblokkeerd! Een echt bedrijf dreigt niet. Het zegt: verander zelf je wachtwoord in de app." }],
        [{ button: true, t: "Account bevestigen", s: "link", e: "Deze knop gaat naar microsoft.account-bevestigen.net. Het echte deel van een webadres staat vlak voor de .net of .com. Dat is hier account-bevestigen.net, en dus niet Microsoft!" }],
        [{ t: "Met vriendelijke groet, het Microsoft-accountteam", ok: "Een nette afsluiting. Maar die kan iedereen eronder zetten." }],
      ],
      lesson: "Geen taalfouten en een nette toon. Toch nep! Experts kijken altijd naar de afzender en waar een knop echt naartoe gaat.",
    },
    {
      type: "chat", skin: "dark", avatar: "🎵", sub: "TikTok · privébericht",
      context: "🎓 Je krijgt een privébericht op TikTok. Met een blauw vinkje!",
      from: { t: "TikTok Support ✔️", s: "afzender", e: "Iedereen kan een vinkje-emoji ✔️ in zijn naam zetten! Belangrijke meldingen van TikTok zie je bij je meldingen in de app, niet in een privébericht." },
      time: "19:12",
      body: [
        [{ t: "Hoi! Je laatste video breekt onze regels over muziek.", ok: "Dat kan echt gebeuren. Maar wie stuurt dit eigenlijk? Kijk goed naar de andere stukjes." }],
        [{ t: "Je account wordt morgen verwijderd als je geen bezwaar maakt.", s: "haast", e: "Dreigen dat je account weg is. Zo willen ze dat je bang wordt en snel iets doet." }],
        [{ t: "Vul je gebruikersnaam en wachtwoord in om bezwaar te maken:", s: "geheim", e: "Voor bezwaar heeft niemand jouw wachtwoord nodig. Je wachtwoord vul je alleen in de echte app in." }],
        [{ link: true, t: "tiktok-bezwaar.com/login", s: "link", e: "Het lijkt op TikTok, maar het adres is tiktok-bezwaar.com en niet tiktok.com. Niet op klikken!" }],
      ],
      lesson: "Een vinkje in een naam bewijst niks. Echte meldingen zie je in de app zelf, niet via een link in een privébericht.",
    },
    {
      type: "chat", skin: "discord", avatar: "🦊", sub: "Discord · privébericht",
      context: "🎓 Je vriend Jayden stuurt je een berichtje op Discord.",
      from: { t: "Jayden 🦊", ok: "Jayden is echt je vriend. Maar ook het account van een vriend kan gehackt zijn!" },
      time: "20:47",
      body: [
        [{ t: "yooo ben jij dit in deze video?? 😂😂", ok: "Dit lijkt een grapje van een vriend. Maar let op: je nieuwsgierig maken is ook een manier om je te laten klikken!" }],
        [{ link: true, t: "youtube.com.video-kijken.ru/watch", s: "link", e: "Het begint met youtube.com, maar het echte deel staat achteraan: video-kijken.ru. Dat is niet YouTube!" }],
        [{ t: "je moet wel even inloggen met discord om hem te zien", s: "geheim", e: "Waarom zou je moeten inloggen om een video te kijken? Zo stelen ze je wachtwoord. Daarna sturen ze dit bericht naar al jouw vrienden!" }],
      ],
      lesson: "Ook een bericht van een vriend kan nep zijn als zijn account gehackt is. Klopt er iets niet? Vraag het hem in het echt of bel hem.",
    },
  ];

  // Extra: verbeter een nepbericht. Tik op een trucje en het wordt vervangen
  // door wat er in een echt bericht zou staan (f), met uitleg (fe).
  const FIX = [
    {
      type: "mail",
      context: "🛠️ Maak van deze nepmail een échte mail. Tik op elk trucje om het te verbeteren!",
      from: { t: "Roblox Team <prijs@roblox-gratis.xyz>", s: "afzender", f: "Roblox <info@roblox.com>", fe: "Nu komt de mail van een adres dat eindigt op roblox.com, de echte website van Roblox." },
      subject: { t: "GEFELICITEERD!!! Jij hebt 10.000 Robux gewonnen 🎉🎉🎉", s: "cadeau", f: "Het winterevenement is begonnen ❄️", fe: "Geen prijs meer die te mooi is om waar te zijn. Gewoon nieuws over het spel." },
      body: [
        [{ t: "Beste speler,", ok: "Een gewone begroeting. Daar is niks mis mee." }],
        [{ t: "Jij bent gekozen als de geluksige winaar van deze maand!!", s: "taal", f: "Vanaf vandaag kun je meedoen aan ons winterevenement.", fe: "Geen fouten en geen rij uitroeptekens meer. Nette taal, zoals een echt bedrijf schrijft." }],
        [{ t: "Let op: je hebt maar 1 uur om je prijs op te halen, anders is hij voor altijd weg!", s: "haast", f: "Het evenement duurt de hele maand, dus je hebt alle tijd.", fe: "Geen haast meer. Een echt bedrijf geeft je de tijd." }],
        [{ t: "Vul je gebruikersnaam en wachtwoord in om je prijs te krijgen.", s: "geheim", f: "Let op: Roblox vraagt nooit om je wachtwoord.", fe: "Echte bedrijven vragen nooit om je wachtwoord. Vaak waarschuwen ze je er zelfs voor!" }],
        [{ button: true, t: "🎁 Haal mijn prijs op", s: "link", f: "Open zelf de Roblox-app om mee te doen.", fe: "Geen knop meer naar een rare website. Je opent zelf de echte app." }],
        [{ t: "Groetjes, het Roblox Team", ok: "Een gewone afsluiting. Daar is niks mis mee." }],
      ],
      lesson: "Zo ziet een echt bericht eruit: een echte afzender, nette taal, geen haast, geen geheimen en geen rare links.",
    },
    {
      type: "sms",
      context: "🛠️ Maak van deze nep-sms een échte sms. Tik op elk trucje om het te verbeteren!",
      from: { t: "+44 7700 900123", s: "afzender", f: "PostNL", fe: "Nu komt de sms van PostNL zelf, en niet van een onbekend nummer uit het buitenland." },
      time: "09:41",
      body: [
        [
          { t: "PostNL:", ok: "De naam van de bezorger hoort er gewoon bij." }, " ",
          { t: "Je pakket kon vandaag niet bezorgd worden.", ok: "Dat kan echt gebeuren. Daar is niks mis mee." },
        ],
        [
          { t: "Betaal €1,99 extra voor een nieuwe bezorging.", s: "geheim", f: "Je hoeft niks te betalen.", fe: "Een echte bezorger vraagt niet om geld via een sms." }, " ",
          { t: "Doe dit binnen 24 uur, anders gaat je pakket terug.", s: "haast", f: "We komen morgen gewoon opnieuw langs.", fe: "Geen dreigen en geen haast meer." },
        ],
        [{ link: true, t: "postnl-bezorging.info/betaal", s: "link", f: "Bekijk je pakket in de PostNL-app.", fe: "Geen rare link meer. Je kijkt zelf in de echte app." }],
      ],
      lesson: "Een echt bericht vraagt niet om geld via een link en maakt je niet bang.",
    },
  ];

  const MODES = {
    basis: { list: MESSAGES },
    expert: { list: EXPERT, pill: "🎓 Expert" },
    verbeter: { list: FIX, pill: "🛠️ Verbeteren", fix: true },
  };
  const doneModes = new Set();

  const $ = (id) => document.getElementById(id);
  const startScreen = $("start-screen");
  const game = $("game");
  const stage = $("message");
  const overlay = $("overlay");

  let mode = "basis";
  let list = MESSAGES;
  let msgIndex = 0;
  let spots = [];
  let unlocked = new Set();
  let hints = 0;
  let misses = 0;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Maakt van een stukje tekst een knop (verdacht of niet) of gewone tekst.
  function piece(p) {
    if (typeof p === "string") return document.createTextNode(p);
    const b = el("button", "spot", p.t);
    b.type = "button";
    if (p.button) b.classList.add("fake-button");
    if (p.link) b.classList.add("fake-link");
    b.addEventListener("click", () => onSpot(b, p));
    if (p.s) spots.push({ btn: b, data: p });
    return b;
  }

  function line(parts, cls) {
    const n = el("p", cls);
    (Array.isArray(parts) ? parts : [parts]).forEach((p) => n.append(piece(p)));
    return n;
  }

  function renderMail(m) {
    const box = el("article", "mail");
    const head = el("div", "mail-head");
    const from = el("div", "mail-row");
    from.append(el("span", "mail-label", "Van:"), piece(m.from));
    const subj = el("div", "mail-row");
    subj.append(el("span", "mail-label", "Onderwerp:"), piece(m.subject));
    head.append(from, subj);
    const body = el("div", "mail-body");
    m.body.forEach((parts) => body.append(line(parts)));
    box.append(el("div", "mail-bar", "✉️ Inbox"), head, body);
    return box;
  }

  function renderPhone(m) {
    const phone = el("article", `phone ${m.type}${m.skin ? " " + m.skin : ""}`);
    const top = el("div", "phone-top");
    top.append(el("span", "avatar", m.avatar || (m.type === "chat" ? "👤" : "💬")));
    const who = el("div", "who");
    who.append(piece(m.from), el("small", null, m.sub || (m.type === "chat" ? "online" : "Sms")));
    top.append(who);
    const screen = el("div", "phone-screen");
    m.body.forEach((parts) => screen.append(line(parts, "bubble")));
    screen.append(el("span", "msg-time", m.time));
    phone.append(top, screen);
    return phone;
  }

  function renderSignals() {
    const list = $("signal-list");
    list.replaceChildren();
    Object.entries(S).forEach(([key, sig]) => {
      const li = el("li", "signal");
      li.dataset.key = key;
      const known = unlocked.has(key);
      li.classList.toggle("locked", !known);
      li.append(el("span", "signal-icon", sig.icon));
      const txt = el("div");
      txt.append(el("strong", null, known ? sig.title : "???"), el("small", null, known ? sig.tip : "Nog niet gevonden"));
      li.append(txt);
      list.append(li);
    });
    $("signals-found").textContent = unlocked.size;
  }

  function explain(icon, title, text, mood) {
    $("explain-icon").textContent = icon;
    $("explain-title").textContent = title;
    $("explain-text").textContent = text;
    const box = $("explain");
    box.dataset.mood = mood;
    box.classList.remove("flash");
    void box.offsetWidth;
    box.classList.add("flash");
  }

  function foundCount() {
    return spots.filter((s) => s.btn.classList.contains("found")).length;
  }

  function onSpot(btn, p) {
    const fix = MODES[mode].fix;
    if (btn.classList.contains("found")) {
      if (fix) explain("✨", "Al verbeterd", p.fe, "ok");
      else explain(S[p.s].icon, S[p.s].title, p.e, "bad");
      return;
    }
    btn.classList.remove("hint");
    if (p.ok) {
      misses++;
      btn.classList.add("checked");
      explain("👍", fix ? "Dit mag blijven" : "Dit klopt gewoon", p.ok, "ok");
      window.MWW.play("tick");
      return;
    }
    btn.classList.add("found");
    if (fix) {
      btn.textContent = p.f;
      btn.classList.add("fixed");
      btn.classList.remove("fake-link", "fake-button");
      btn.dataset.icon = "✅";
      explain("✨", `Verbeterd: ${S[p.s].title} is weg!`, p.fe, "ok");
    } else {
      btn.dataset.icon = S[p.s].icon;
      explain(S[p.s].icon, `Gevonden: ${S[p.s].title}!`, p.e, "bad");
    }
    const isNew = !unlocked.has(p.s);
    unlocked.add(p.s);
    window.MWW.play("good");
    renderSignals();
    if (isNew) {
      const card = document.querySelector(`.signal[data-key="${p.s}"]`);
      card.classList.remove("locked");
      card.classList.add("found");
    }
    $("found-count").textContent = foundCount();
    if (foundCount() === spots.length) setTimeout(messageDone, 900);
  }

  function showMessage() {
    const m = list[msgIndex];
    spots = [];
    stage.replaceChildren(m.type === "mail" ? renderMail(m) : renderPhone(m));
    $("msg-num").textContent = msgIndex + 1;
    $("msg-total").textContent = list.length;
    $("msg-context").textContent = m.context;
    $("found-count").textContent = 0;
    $("found-total").textContent = spots.length;
    if (MODES[mode].fix) explain("🛠️", "Tik op een trucje om het te verbeteren", "Er zitten " + spots.length + " trucjes in dit bericht.", "");
    else explain("👆", "Tik op iets wat jij verdacht vindt", "Er zitten " + spots.length + " trucjes in dit bericht.", "");
  }

  function setChips(keys) {
    const box = $("dialog-chips");
    box.replaceChildren();
    [...new Set(keys)].forEach((k) => box.append(el("li", "chip", `${S[k].icon} ${S[k].title}`)));
  }

  function openOverlay() {
    overlay.querySelector(".dialog").classList.toggle("wide", !$("extra-box").hidden);
    overlay.hidden = false;
    overlay.querySelector(".actions .btn:not([hidden])").focus();
  }

  function showExtras() {
    document.querySelectorAll(".btn.extra").forEach((b) =>
      b.classList.toggle("done", doneModes.has(b.dataset.mode)));
    $("extra-box").hidden = false;
  }

  function addStats() {
    const stats = $("dialog-stats");
    [["💡", hints, "hints gebruikt"], ["👍", misses, "keer gecheckt"]].forEach(([icon, n, label]) => {
      const s = el("div", "stat");
      s.append(el("b", null, `${icon} ${n}`), document.createTextNode(label));
      stats.append(s);
    });
  }

  function messageDone() {
    const m = list[msgIndex];
    const last = msgIndex === list.length - 1;
    const fix = MODES[mode].fix;
    window.MWW.play(last ? "win" : "good");
    window.MWW.confetti(last ? 160 : 60);
    $("dialog-stats").replaceChildren();
    $("extra-box").hidden = true;
    $("dialog-lesson").textContent = "💡 " + m.lesson;
    if (!last) {
      $("dialog-emoji").textContent = fix ? "✨" : "🕵️";
      $("dialog-titel").textContent = fix ? "Verbeterd!" : "Ontmaskerd!";
      $("dialog-text").textContent = fix
        ? `Dit is nu een echt bericht. Je hebt deze ${spots.length} trucjes weggehaald:`
        : `Je hebt alle ${spots.length} trucjes in dit bericht gevonden:`;
      setChips(spots.map((s) => s.data.s));
      $("next-msg-btn").hidden = false;
      $("again-btn").hidden = true;
      $("next-btn").hidden = true;
      openOverlay();
      return;
    }
    doneModes.add(mode);
    if (mode === "basis") {
      $("dialog-emoji").textContent = "🏅";
      $("dialog-titel").textContent = "Je bent een echte Speurneus!";
      $("dialog-text").textContent = "Je hebt alle drie de nepberichten ontmaskerd. Deze 6 trucjes ken jij nu:";
      setChips(Object.keys(S));
      $("dialog-lesson").textContent += " In opdracht 2 ga je deze trucjes zo snel mogelijk herkennen!";
    } else if (mode === "expert") {
      $("dialog-emoji").textContent = "🎓";
      $("dialog-titel").textContent = "Expert-Speurneus!";
      $("dialog-text").textContent = "Je hebt ook de lastigste nepberichten ontmaskerd. Deze trucjes zaten erin:";
      setChips(EXPERT.flatMap((x) => [x.from, x.subject, ...x.body.flat()]).filter((p) => p && p.s).map((p) => p.s));
    } else {
      $("dialog-emoji").textContent = "🛠️";
      $("dialog-titel").textContent = "Berichten-fixer!";
      $("dialog-text").textContent = "Je hebt van nepberichten echte berichten gemaakt. Je hebt deze trucjes weggehaald:";
      setChips(FIX.flatMap((x) => [x.from, x.subject, ...x.body.flat()]).filter((p) => p && p.s).map((p) => p.s));
    }
    addStats();
    $("next-msg-btn").hidden = true;
    $("again-btn").hidden = false;
    $("next-btn").hidden = false;
    showExtras();
    openOverlay();
  }

  function start(newMode) {
    mode = typeof newMode === "string" ? newMode : mode;
    list = MODES[mode].list;
    msgIndex = 0;
    hints = 0;
    misses = 0;
    // In de extra opdrachten ken je de trucjes al.
    unlocked = mode === "basis" ? new Set() : new Set(Object.keys(S));
    $("mode-pill").hidden = !MODES[mode].pill;
    $("mode-pill").textContent = MODES[mode].pill || "";
    $("found-icon").textContent = MODES[mode].fix ? "🛠️" : "🔍";
    $("found-word").textContent = MODES[mode].fix ? "verbeterd" : "gevonden";
    renderSignals();
    startScreen.hidden = true;
    game.hidden = false;
    overlay.hidden = true;
    showMessage();
    window.scrollTo({ top: 0 });
  }

  $("start-btn").addEventListener("click", () => start("basis"));
  $("again-btn").addEventListener("click", () => start());
  document.querySelectorAll(".btn.extra").forEach((b) =>
    b.addEventListener("click", () => start(b.dataset.mode)));
  $("next-msg-btn").addEventListener("click", () => {
    if (overlay.hidden || msgIndex >= list.length - 1) return;
    overlay.hidden = true;
    msgIndex++;
    showMessage();
    stage.scrollIntoView({ block: "nearest" });
  });

  $("hint-btn").addEventListener("click", () => {
    const next = spots.find((s) => !s.btn.classList.contains("found"));
    if (!next) return;
    hints++;
    next.btn.classList.remove("hint");
    void next.btn.offsetWidth;
    next.btn.classList.add("hint");
    explain("💡", "Hint", "Kijk eens goed naar het stukje dat wiebelt! " + S[next.data.s].tip, "hint");
    window.MWW.play("click");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden && !$("next-msg-btn").hidden) $("next-msg-btn").click();
  });
})();
