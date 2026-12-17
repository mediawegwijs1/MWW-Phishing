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
      from: { t: "Roblocks Team <prijs@roblocks-gratis.xyz>", s: "afzender", e: "Het echte Roblocks mailt nooit vanaf een raar adres als roblocks-gratis.xyz." },
      subject: { t: "GEFELICITEERD!!! Jij hebt 10.000 Robucks gewonnen 🎉🎉🎉", s: "cadeau", e: "Zomaar 10.000 Robucks winnen, terwijl je nergens aan meedeed? Dat is te mooi om waar te zijn!" },
      body: [
        [{ t: "Beste speler,", ok: "Een gewone begroeting. Daar is niks mis mee." }],
        [{ t: "Jij bent gekozen als de geluksige winaar van deze maand!!", s: "taal", e: "'Geluksige winaar' is fout gespeld, en er staan veel uitroeptekens. Echte bedrijven controleren hun teksten goed." }],
        [{ t: "Let op: je hebt maar 1 uur om je prijs op te halen, anders is hij voor altijd weg!", s: "haast", e: "Ze maken je gehaast, zodat je niet gaat nadenken. Dat is een trucje!" }],
        [{ t: "Vul je gebruikersnaam en wachtwoord in om je prijs te krijgen.", s: "geheim", e: "Je wachtwoord is geheim! Geen enkel echt bedrijf vraagt daarom in een e-mail." }],
        [{ button: true, t: "🎁 Haal mijn prijs op", s: "link", e: "Deze knop gaat écht naar robl0cks-login.xyz. Zie je de nul in plaats van de o? Dat is niet de echte website!" }],
        [{ t: "Groetjes, het Roblocks Team", ok: "Een gewone afsluiting. Niks mis mee, maar iedereen kan zo'n naam onder een bericht zetten." }],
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
          { t: "PakketPost:", ok: "Een bekende naam bovenaan zetten kan iedereen. Daaraan zie je nog niet of het echt is." }, " ",
          { t: "Je pakket kon vandaag niet bezorgd worden.", ok: "Dit klinkt heel gewoon. Juist daarom trappen mensen erin!" },
        ],
        [
          { t: "Betaal €1,99 extra voor een nieuwe bezorging.", s: "geheim", e: "Ze vragen om geld. Betalen via een link in een sms is bijna altijd nep. En jij had niks besteld!" }, " ",
          { t: "Doe dit binnen 24 uur, anders gaat je pakket terug.", s: "haast", e: "Weer dat haast-trucje. Zo hopen ze dat je snel betaalt zonder na te denken." },
        ],
        [{ link: true, t: "pakketpost-bezorging.info/betaal", s: "link", e: "Dit is niet de website van PakketPost. Een rare website met .info erachter: niet op klikken!" }],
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

  const $ = (id) => document.getElementById(id);
  const startScreen = $("start-screen");
  const game = $("game");
  const stage = $("message");
  const overlay = $("overlay");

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
    const phone = el("article", `phone ${m.type}`);
    const top = el("div", "phone-top");
    top.append(el("span", "avatar", m.type === "chat" ? "👤" : "💬"));
    const who = el("div", "who");
    who.append(piece(m.from), el("small", null, m.type === "chat" ? "online" : "Sms"));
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
    if (btn.classList.contains("found")) {
      explain(S[p.s].icon, S[p.s].title, p.e, "bad");
      return;
    }
    btn.classList.remove("hint");
    if (p.ok) {
      misses++;
      btn.classList.add("checked");
      explain("👍", "Dit klopt gewoon", p.ok, "ok");
      window.MWW.play("tick");
      return;
    }
    btn.classList.add("found");
    btn.dataset.icon = S[p.s].icon;
    const isNew = !unlocked.has(p.s);
    unlocked.add(p.s);
    explain(S[p.s].icon, `Gevonden: ${S[p.s].title}!`, p.e, "bad");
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
    const m = MESSAGES[msgIndex];
    spots = [];
    stage.replaceChildren(m.type === "mail" ? renderMail(m) : renderPhone(m));
    $("msg-num").textContent = msgIndex + 1;
    $("msg-context").textContent = m.context;
    $("found-count").textContent = 0;
    $("found-total").textContent = spots.length;
    explain("👆", "Tik op iets wat jij verdacht vindt", "Er zitten " + spots.length + " trucjes in dit bericht.", "");
  }

  function setChips(keys) {
    const box = $("dialog-chips");
    box.replaceChildren();
    [...new Set(keys)].forEach((k) => box.append(el("li", "chip", `${S[k].icon} ${S[k].title}`)));
  }

  function openOverlay() {
    overlay.hidden = false;
    overlay.querySelector(".actions .btn:not([hidden])").focus();
  }

  function messageDone() {
    const m = MESSAGES[msgIndex];
    const last = msgIndex === MESSAGES.length - 1;
    window.MWW.play(last ? "win" : "good");
    window.MWW.confetti(last ? 160 : 60);
    $("dialog-stats").replaceChildren();
    if (!last) {
      $("dialog-emoji").textContent = "🕵️";
      $("dialog-titel").textContent = "Ontmaskerd!";
      $("dialog-text").textContent = `Je hebt alle ${spots.length} trucjes in dit bericht gevonden:`;
      setChips(spots.map((s) => s.data.s));
      $("dialog-lesson").textContent = "💡 " + m.lesson;
      $("next-msg-btn").hidden = false;
      $("again-btn").hidden = true;
      $("next-btn").hidden = true;
    } else {
      $("dialog-emoji").textContent = "🏅";
      $("dialog-titel").textContent = "Je bent een echte Speurneus!";
      $("dialog-text").textContent = "Je hebt alle drie de nepberichten ontmaskerd. Deze 6 trucjes ken jij nu:";
      setChips(Object.keys(S));
      const stats = $("dialog-stats");
      [["💡", hints, "hints gebruikt"], ["👍", misses, "keer gecheckt"]].forEach(([icon, n, label]) => {
        const s = el("div", "stat");
        s.append(el("b", null, `${icon} ${n}`), document.createTextNode(label));
        stats.append(s);
      });
      $("dialog-lesson").textContent = "💡 " + m.lesson + " In opdracht 2 ga je deze trucjes zo snel mogelijk herkennen!";
      $("next-msg-btn").hidden = true;
      $("again-btn").hidden = false;
      $("next-btn").hidden = false;
    }
    openOverlay();
  }

  function start() {
    msgIndex = 0;
    hints = 0;
    misses = 0;
    unlocked = new Set();
    renderSignals();
    startScreen.hidden = true;
    game.hidden = false;
    overlay.hidden = true;
    showMessage();
    window.scrollTo({ top: 0 });
  }

  $("start-btn").addEventListener("click", start);
  $("again-btn").addEventListener("click", start);
  $("next-msg-btn").addEventListener("click", () => {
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
