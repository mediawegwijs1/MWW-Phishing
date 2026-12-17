// Opdracht 3: Wat doe jij? Drie keuzeverhalen over phishing.
(() => {
  "use strict";

  // Een bericht is { them }, { me }, { info }, { notif } of { screen }.
  // Een keuze is { say } (je typt iets terug) of { act } (je doet iets).
  const STORIES = [
    {
      title: "Een berichtje van Daan",
      avatar: "⚽", name: "Daan ⚽", app: "WhatsApp · in je contacten", theme: "whatsapp",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { them: "Hé! Ik doe mee aan een wedstrijd voor het beste voetbalfilmpje 🏆" },
            { them: "Wil je op me stemmen? Je krijgt zo een code van 6 cijfers per sms. Stuur die even naar mij 🙏" },
            { notif: "📩 Sms: Je WhatsApp-code is 482-913. Deel deze code met niemand!" },
          ],
          choices: [
            { say: "Oké! Hier: 482-913", next: "bad" },
            { say: "Waarom heb jij mijn code nodig?", next: "b" },
            { act: "Ik laat het eerst aan papa of mama zien", next: "tell" },
          ],
        },
        b: {
          msgs: [{ them: "Gewoon voor het stemmen joh. Snel, het sluit over 5 minuten!! ⏰" }],
          choices: [
            { say: "Oké dan... 482-913", next: "bad" },
            { act: "Ik bel Daan even op om te checken", next: "call" },
            { act: "Ik stop en laat het aan een volwassene zien", next: "tell" },
          ],
        },
        call: {
          msgs: [
            { info: "📞 Je belt Daan op..." },
            { them: "Huh? Ik heb jou niks gestuurd! Iemand heeft mijn account gehackt 😨" },
          ],
          end: "good", rule: "check",
          title: "Goed gecheckt! 🕵️",
          text: "Je belde Daan op een andere manier. Zo ontdekte je dat zijn account gehackt was. Jouw account is veilig!",
          lesson: "Twijfel je of het echt je vriend is? Bel of vraag het in het echt. Vertel het daarna ook aan een volwassene.",
        },
        tell: {
          msgs: [{ info: "👨 Papa kijkt mee: \"Niemand heeft jouw code nodig om te stemmen. Ik bel even met de ouders van Daan.\"" }],
          end: "good", rule: "vertel",
          title: "Super slim! 🦸",
          text: "Daans account was gehackt. Omdat jij het liet zien, kon papa de ouders van Daan waarschuwen. Jouw account is veilig!",
          lesson: "Een volwassene laten meekijken is altijd een goed idee.",
        },
        bad: {
          msgs: [
            { info: "⏳ Een paar minuten later..." },
            { notif: "⚠️ Je bent uitgelogd uit WhatsApp op deze telefoon." },
          ],
          end: "bad", rule: "stop",
          title: "Oei! Dit was niet Daan 😱",
          text: "Daans account was gehackt. Met jouw code heeft de hacker nu ook jouw WhatsApp overgenomen. Hij stuurt nu hetzelfde berichtje naar al jouw vrienden...",
          lesson: "Een code die je per sms krijgt, deel je met niemand. Ook niet met een vriend. Dat stond er zelfs bij!",
        },
      },
    },
    {
      title: "Gratis diamanten",
      avatar: "👾", name: "xX_DiamondKing_Xx", app: "Gamechat in Minecraft", theme: "game",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { them: "Yo! Ik geef vandaag 5000 gratis diamanten weg 💎💎💎" },
            { them: "Wil je ook? Log even in op mijn site: minecraft-gratis.net" },
          ],
          choices: [
            { act: "Ik druk op de link", next: "login" },
            { say: "Waarom geef je dat gratis weg?", next: "b" },
            { act: "Ik blokkeer hem en meld hem in het spel", next: "block" },
          ],
        },
        b: {
          msgs: [{ them: "Omdat ik aardig ben 😇 Of geef mij gewoon je wachtwoord, dan zet ik ze er zelf op!" }],
          choices: [
            { say: "Oké, mijn wachtwoord is...", next: "bad" },
            { act: "Ik druk op de link", next: "login" },
            { act: "Ik blokkeer hem en vertel het aan de juf", next: "block" },
          ],
        },
        login: {
          msgs: [{
            screen: {
              kind: "login", url: "minecraft-gratis.net/login",
              title: "💎 Minecraft", lines: ["Log in en krijg 5000 gratis diamanten!"],
              fields: ["Gebruikersnaam", "Wachtwoord"], button: "Inloggen",
            },
          }],
          choices: [
            { act: "Ik vul mijn naam en wachtwoord in", next: "bad" },
            { act: "Ik kijk eerst goed naar het adres bovenin", next: "c" },
          ],
        },
        c: {
          msgs: [{ info: "🔍 Het adres is minecraft-gratis.net. Maar de echte website is minecraft.net!" }],
          choices: [
            { act: "Ik log toch in, het ziet er echt uit", next: "bad" },
            { act: "Ik ga terug en vertel het aan een volwassene", next: "link" },
          ],
        },
        block: {
          msgs: [{ info: "🚫 xX_DiamondKing_Xx is geblokkeerd en gemeld." }],
          end: "good", rule: "vertel",
          title: "Geblokkeerd! 🚫",
          text: "Je trapte er niet in. En doordat je hem meldde, beschermde je ook andere spelers.",
          lesson: "Gratis diamanten, skins of Robux van een vreemde? Altijd een trucje. Blokkeren en melden!",
        },
        link: {
          end: "good", rule: "check",
          title: "Goed gezien! 🔍",
          text: "De website leek echt, maar het adres klopte niet. Jij hebt je wachtwoord veilig gehouden!",
          lesson: "Kijk altijd naar het adres bovenin voordat je ergens inlogt.",
        },
        bad: {
          msgs: [
            { info: "⏳ Je wacht op je diamanten..." },
            { notif: "⚠️ Je wachtwoord is veranderd. Je kunt niet meer inloggen." },
          ],
          end: "bad", rule: "stop",
          title: "Account gestolen 😱",
          text: "Er kwamen geen diamanten. De hacker heeft nu je wachtwoord. Hij pakt al je spullen en jij kunt zelf niet meer inloggen.",
          lesson: "Gratis dingen in ruil voor je wachtwoord? Dat is altijd een trucje!",
        },
      },
    },
    {
      title: "Een eng scherm",
      avatar: "🌐", name: "leuke-spelletjes.xyz", app: "Website op je tablet", theme: "browser",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { info: "🎮 Je speelt een spelletje op een website. Opeens verschijnt dit:" },
            {
              screen: {
                kind: "alert", url: "leuke-spelletjes.xyz",
                title: "⚠️ WAARSCHUWING!",
                lines: ["Je tablet heeft 3 VIRUSSEN!", "Over 60 seconden gaat je tablet KAPOT!", "Druk op REPAREREN of bel meteen 088-1234567"],
                button: "REPAREREN",
              },
            },
          ],
          choices: [
            { act: "Ik druk op REPAREREN", next: "repair" },
            { act: "Ik bel het nummer", next: "call" },
            { act: "Ik sluit het scherm en roep een volwassene", next: "tell" },
          ],
        },
        repair: {
          msgs: [{
            screen: {
              kind: "pay", url: "virusweg-pro.xyz/betalen",
              title: "🛡️ VirusWeg Pro",
              lines: ["Repareer je tablet voor maar €49,95!", "Vul de pincode van de bankpas van je ouders in:"],
              fields: ["Pincode"], button: "Betalen",
            },
          }],
          choices: [
            { act: "Ik pak de bankpas van papa en vul de pincode in", next: "pay" },
            { act: "Ik stop! Dit klopt niet. Ik haal een volwassene", next: "late" },
          ],
        },
        call: {
          msgs: [{ them: "Goedendag, met de computerhelpdesk. Installeer de app HulpOpAfstand, dan repareer ik je tablet." }],
          choices: [
            { act: "Ik installeer de app", next: "app" },
            { act: "Ik hang op en vertel het aan papa of mama", next: "late" },
          ],
        },
        tell: {
          msgs: [{ info: "👩 Mama kijkt: \"Er is helemaal geen virus. Deze website wil je bang maken.\" Ze sluit het tabblad." }],
          end: "good", rule: "vertel",
          title: "Heel goed! 🦸",
          text: "Er was helemaal geen virus. De website probeerde je bang te maken, zodat je snel iets zou doen.",
          lesson: "Een eng scherm dat aftelt is een haast-trucje. Niet op drukken en niet bellen!",
        },
        late: {
          end: "ok", rule: "vertel",
          title: "Net op tijd! 😅",
          text: "Je trapte er bijna in, maar je stopte op tijd. Goed dat je een volwassene haalde!",
          lesson: "Ook als je al iets hebt aangeklikt, kun je nog stoppen. Vertel het meteen!",
        },
        pay: {
          end: "bad", rule: "stop",
          title: "Geld kwijt 😱",
          text: "Er was helemaal geen virus. De hacker heeft nu €49,95 van papa en ook de pincode van zijn bankpas!",
          lesson: "Een pop-up die je bang maakt is een trucje. Je tablet gaat er niet kapot van!",
        },
        app: {
          msgs: [{ info: "📲 De app staat op je tablet. Opeens beweegt alles vanzelf..." }],
          end: "bad", rule: "stop",
          title: "De hacker zit in je tablet 😱",
          text: "Met die app kan de hacker alles op je tablet zien en besturen. Je ouders moeten nu alles laten nakijken.",
          lesson: "Een echte helpdesk waarschuwt je nooit met een pop-up op een website.",
        },
      },
    },
  ];

  // Extra: bonusverhalen voor wie eerder klaar is.
  const BONUS = [
    {
      title: "De YouTuber-winactie",
      avatar: "🎬", name: "Timo Gaming ✔️", app: "Privébericht · 12 volgers", theme: "social",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { them: "Gefeliciteerd!! 🎉 Je hebt gewonnen in mijn giveaway!" },
            { them: "Je wint een nieuwe spelcomputer 🎮 Je hoeft alleen €2,95 verzendkosten te betalen: timo-giveaway.shop" },
          ],
          choices: [
            { act: "Ik druk op de link", next: "site" },
            { say: "Echt?? Ik heb niet eens meegedaan...", next: "b" },
            { act: "Ik laat het aan mama zien", next: "tell" },
          ],
        },
        b: {
          msgs: [{ them: "Jawel! Iedereen die mij volgt doet automatisch mee 😉 Maar snel, over 1 uur kies ik een andere winnaar!" }],
          choices: [
            { say: "Oké, ik betaal snel!", next: "site" },
            { act: "Ik kijk eerst op het echte kanaal van Timo", next: "check" },
            { act: "Ik laat het aan mama zien", next: "tell" },
          ],
        },
        site: {
          msgs: [{
            screen: {
              kind: "pay", url: "timo-giveaway.shop/betalen",
              title: "🎁 Jouw prijs", lines: ["Betaal €2,95 verzendkosten.", "Vul je naam, je adres en het rekeningnummer van je ouders in:"],
              fields: ["Naam", "Adres", "Rekeningnummer"], button: "Betalen",
            },
          }],
          choices: [
            { act: "Ik vul alles in", next: "bad" },
            { act: "Ik stop en kijk eerst op het echte kanaal van Timo", next: "check" },
          ],
        },
        check: {
          msgs: [{ info: "🔍 Op het echte kanaal van Timo staat: \"Let op! Nep-accounts zeggen dat je gewonnen hebt. Ik stuur NOOIT zelf berichtjes!\"" }],
          end: "good", rule: "check",
          title: "Nep-account ontmaskerd! 🔍",
          text: "Het was een nep-account met bijna dezelfde naam en maar 12 volgers. Jij hebt niks betaald!",
          lesson: "Win je iets waar je niet aan meedeed? Dan is het nep. Voor een echte prijs hoef je niks te betalen.",
        },
        tell: {
          msgs: [{ info: "👩 Mama kijkt mee: \"Dit account heeft maar 12 volgers. Het echte account van Timo heeft er 2 miljoen. Dit is nep!\"" }],
          end: "good", rule: "vertel",
          title: "Super slim! 🦸",
          text: "Samen met mama zag je dat het een nep-account was. Jullie hebben het geblokkeerd en gemeld.",
          lesson: "Twijfel je over een prijs? Laat het altijd eerst aan een volwassene zien.",
        },
        bad: {
          msgs: [
            { info: "⏳ Een week later..." },
            { notif: "📭 Geen spelcomputer. Wel een rare afschrijving op de bankrekening van je ouders." },
          ],
          end: "bad", rule: "stop",
          title: "Geen prijs, wel geld kwijt 😱",
          text: "Er was helemaal geen winactie. De oplichter heeft nu jullie adres en het rekeningnummer van je ouders.",
          lesson: "Gewonnen zonder mee te doen? Te mooi om waar te zijn! En betalen voor een prijs is altijd een trucje.",
        },
      },
    },
    {
      title: "De QR-code op straat",
      avatar: "📷", name: "Camera", app: "QR-code scannen", theme: "browser",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { info: "🚶 Op weg naar school zie je een poster op een lantaarnpaal:" },
            {
              screen: {
                kind: "poster",
                title: "🍦 GRATIS IJSJE!",
                lines: ["Scan de QR-code en krijg een gratis ijsje bij elke ijssalon!", "▚▞▚▞▚\n▞▚▞▚▞\n▚▞▚▞▚"],
                button: "📷 Scan mij",
              },
            },
          ],
          choices: [
            { act: "Ik scan de QR-code", next: "scan" },
            { act: "Ik loop door. Gratis ijs voor iedereen? Te mooi om waar te zijn!", next: "stop" },
            { act: "Ik maak een foto en vraag het thuis", next: "tell" },
          ],
        },
        scan: {
          msgs: [{
            screen: {
              kind: "login", url: "gratis-ijsje-nl.win/claim",
              title: "🍦 Gratis ijsje", lines: ["Vul je gegevens in voor je ijsbon:"],
              fields: ["Je naam", "Je adres", "Telefoonnummer van je ouders"], button: "Ik wil mijn ijsje!",
            },
          }],
          choices: [
            { act: "Ik vul alles in", next: "bad" },
            { act: "Ik kijk eerst naar het adres bovenin", next: "c" },
          ],
        },
        c: {
          msgs: [{ info: "🔍 gratis-ijsje-nl.win? Dat is geen ijssalon die je kent. En waarom willen ze je adres?" }],
          choices: [
            { act: "Ik vul het toch in. Gratis ijs!", next: "bad" },
            { act: "Ik sluit de website en vertel het thuis", next: "close" },
          ],
        },
        stop: {
          end: "good", rule: "stop",
          title: "Slim! 🛑",
          text: "Je liet je niet verleiden. Er was helemaal geen gratis ijsje: de poster was van oplichters.",
          lesson: "Een QR-code is ook een soort link. Scan niet zomaar codes op onbekende posters of stickers.",
        },
        tell: {
          msgs: [{ info: "👨 Papa kijkt naar de foto: \"Geen enkele ijssalon doet hieraan mee. Dit is nep. Goed dat je het liet zien!\"" }],
          end: "good", rule: "vertel",
          title: "Goed gedaan! 🦸",
          text: "Je vroeg het eerst thuis. Zo kwam je erachter dat de poster nep was.",
          lesson: "Twijfel je over een QR-code? Vraag het eerst aan een volwassene.",
        },
        close: {
          end: "good", rule: "check",
          title: "Goed gecheckt! 🔍",
          text: "Het adres klopte niet en ze wilden je gegevens. Jij hebt niks ingevuld!",
          lesson: "Kijk na het scannen altijd eerst naar het adres bovenin, voordat je iets invult.",
        },
        bad: {
          msgs: [
            { info: "⏳ Die avond..." },
            { notif: "📞 Je ouders krijgen steeds rare telefoontjes en nepberichten." },
          ],
          end: "bad", rule: "stop",
          title: "Geen ijsje, wel rare berichten 😱",
          text: "Er was geen gratis ijsje. De oplichters hebben nu jullie adres en telefoonnummer en sturen er nepberichten naartoe.",
          lesson: "Vul nooit je gegevens in op een website die je via een onbekende QR-code vindt.",
        },
      },
    },
    {
      title: "Help, ik ben erin getrapt!",
      avatar: "🎮", name: "Roblox", app: "Melding op je tablet", theme: "game",
      start: "a",
      nodes: {
        a: {
          msgs: [
            { info: "😬 Gisteren heb je per ongeluk je wachtwoord ingevuld op een nepwebsite." },
            { notif: "⚠️ Roblox: Er is ingelogd op je account vanaf een onbekend apparaat." },
          ],
          choices: [
            { act: "Ik vertel het meteen aan papa of mama", next: "tell" },
            { act: "Ik schaam me. Ik verander stiekem zelf mijn wachtwoord", next: "b" },
            { act: "Ik doe niks en hoop dat het goed komt", next: "bad" },
          ],
        },
        b: {
          msgs: [
            { info: "🔑 Je verandert je wachtwoord... Gelukt!" },
            { info: "🤔 Maar je gebruikte datzelfde wachtwoord ook voor je e-mail en je andere spellen..." },
          ],
          choices: [
            { act: "Ik vertel het nu toch aan papa of mama", next: "late" },
            { act: "Ik laat het zo. Het is nu toch opgelost?", next: "bad2" },
          ],
        },
        tell: {
          msgs: [{ info: "👨 Papa: \"Goed dat je het meteen zegt! We veranderen samen je wachtwoorden, zetten de extra beveiliging met een code aan en waarschuwen je vrienden.\"" }],
          end: "good", rule: "vertel",
          title: "Held! 🦸",
          text: "Jij durfde het te vertellen. Daardoor kon papa snel alles veilig maken. De hacker kan er niet meer in!",
          lesson: "Erin getrapt? Schaam je niet. Iedereen kan erin trappen, ook volwassenen. Vertel het meteen!",
        },
        late: {
          end: "ok", rule: "vertel",
          title: "Goed dat je het toch vertelt! 😅",
          text: "Samen met papa verander je de wachtwoorden van al je accounts. Gelukkig was je op tijd.",
          lesson: "Gebruik voor elk account een ander wachtwoord. Dan kan een hacker met één wachtwoord niet overal in.",
        },
        bad: {
          msgs: [
            { info: "⏳ Een dag later..." },
            { notif: "⚠️ Je wachtwoord is veranderd. Je kunt niet meer inloggen." },
          ],
          end: "bad", rule: "vertel",
          title: "Te laat 😢",
          text: "Omdat niemand het wist, had de hacker alle tijd. Hij nam je account over en stuurde nepberichten naar je vrienden.",
          lesson: "Ben je erin getrapt? Vertel het METEEN. Hoe sneller, hoe meer je nog kunt redden.",
        },
        bad2: {
          msgs: [
            { info: "⏳ Een paar dagen later..." },
            { notif: "📧 Er is ingelogd op je e-mail vanaf een onbekend apparaat." },
          ],
          end: "bad", rule: "vertel",
          title: "De hacker gaat verder 😱",
          text: "Met je oude wachtwoord kwam de hacker ook in je e-mail en je andere spellen.",
          lesson: "Gebruik voor elk account een ander wachtwoord. En vertel het altijd als er iets misgaat!",
        },
      },
    },
  ];

  const MODES = {
    basis: { list: STORIES },
    bonus: { list: BONUS, pill: true },
  };
  const doneModes = new Set();

  const $ = (id) => document.getElementById(id);
  const startScreen = $("start-screen");
  const game = $("game");
  const feed = $("feed");
  const answers = $("answers");
  const ending = $("ending");
  const overlay = $("overlay");
  const endScreen = window.MWW.endScreen(overlay);

  let mode = "basis";
  let stories = STORIES;
  let storyIndex = 0;
  let stars = [];
  let firstTry = true;
  let run = 0; // verandert bij opnieuw beginnen, zodat oude timers stoppen

  const wait = (ms) => new Promise((r) => setTimeout(r, window.MWW.reduceMotion.matches ? 0 : ms));

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function scrollFeed() {
    feed.scrollTop = feed.scrollHeight;
  }

  function renderScreen(s) {
    const box = el("div", `fake-site ${s.kind}`);
    if (s.url) {
      const bar = el("div", "url-bar");
      bar.append(el("span", null, "🔒"), el("span", "url", s.url));
      box.append(bar);
    }
    const page = el("div", "site-page");
    page.append(el("strong", "site-title", s.title));
    s.lines.forEach((l) => page.append(el("p", null, l)));
    (s.fields || []).forEach((f) => page.append(el("span", "site-field", f)));
    page.append(el("span", "site-button", s.button));
    box.append(page);
    return box;
  }

  async function showMsg(m, myRun) {
    if (m.them) {
      const typing = el("div", "bubble them typing");
      typing.setAttribute("aria-label", "typt...");
      typing.append(el("span"), el("span"), el("span"));
      feed.append(typing);
      scrollFeed();
      await wait(700 + Math.min(m.them.length * 10, 700));
      if (myRun !== run) return;
      typing.remove();
      feed.append(el("p", "bubble them", m.them));
      window.MWW.play("click");
    } else if (m.me) {
      feed.append(el("p", "bubble me", m.me));
    } else if (m.info) {
      await wait(400);
      if (myRun !== run) return;
      feed.append(el("p", "info", m.info));
    } else if (m.notif) {
      await wait(700);
      if (myRun !== run) return;
      feed.append(el("p", "notif", m.notif));
      window.MWW.play("tick");
    } else if (m.screen) {
      await wait(600);
      if (myRun !== run) return;
      feed.append(renderScreen(m.screen));
      window.MWW.play(m.screen.kind === "alert" ? "wrong" : "click");
    }
    scrollFeed();
    await wait(350);
  }

  async function goTo(key) {
    const myRun = run;
    const node = stories[storyIndex].nodes[key];
    answers.replaceChildren();
    for (const m of node.msgs || []) {
      await showMsg(m, myRun);
      if (myRun !== run) return;
    }
    if (node.end) showEnding(node);
    else showChoices(node.choices);
  }

  function showChoices(choices) {
    answers.replaceChildren();
    choices.forEach((c) => {
      const b = el("button", `answer ${c.say ? "say" : "act"}`);
      b.type = "button";
      b.append(el("span", "answer-icon", c.say ? "💬" : "👉"), el("span", null, c.say || c.act));
      b.addEventListener("click", () => {
        window.MWW.play("click");
        answers.replaceChildren();
        if (c.say) feed.append(el("p", "bubble me", c.say));
        else feed.append(el("p", "action", `👉 ${c.act}`));
        scrollFeed();
        goTo(c.next);
      });
      answers.append(b);
    });
    answers.querySelector("button").focus({ preventScroll: true });
  }

  function highlightRule(rule) {
    document.querySelectorAll(".rule-list li").forEach((li) =>
      li.classList.toggle("active", li.dataset.rule === rule));
  }

  function renderStars() {
    $("stars").textContent = stories.map((_, i) => i).map((i) => (stars[i] ? "⭐" : "☆")).join("");
    $("stars").setAttribute("aria-label", `${stars.filter(Boolean).length} van ${stories.length} sterren`);
  }

  function showEnding(node) {
    if (firstTry) {
      stars[storyIndex] = node.end !== "bad";
      firstTry = false;
      renderStars();
    }
    ending.dataset.end = node.end;
    $("ending-emoji").textContent = node.end === "bad" ? "😱" : node.end === "ok" ? "😅" : "🦸";
    $("ending-title").textContent = node.title;
    $("ending-text").textContent = node.text;
    $("ending-lesson").textContent = "💡 " + node.lesson;
    const last = storyIndex === stories.length - 1;
    $("next-story-btn").textContent = !last ? "Volgend verhaal 👉" : mode === "bonus" ? "Afronden 🏆" : "Naar je diploma 🏅";
    ending.hidden = false;
    highlightRule(node.rule);
    if (node.end === "bad") window.MWW.play("lose");
    else {
      window.MWW.play("win");
      window.MWW.confetti(node.end === "good" ? 80 : 30);
    }
    ending.scrollIntoView({ behavior: window.MWW.reduceMotion.matches ? "auto" : "smooth", block: "nearest" });
  }

  function startStory() {
    run++;
    const s = stories[storyIndex];
    $("story-num").textContent = storyIndex + 1;
    $("story-total").textContent = stories.length;
    $("story-title").textContent = s.title;
    $("screen").dataset.theme = s.theme;
    $("screen-avatar").textContent = s.avatar;
    $("screen-name").textContent = s.name;
    $("screen-app").textContent = s.app;
    feed.replaceChildren();
    answers.replaceChildren();
    ending.hidden = true;
    highlightRule(null);
    goTo(s.start);
  }

  function finish() {
    const n = stars.filter(Boolean).length;
    const all = n === stories.length;
    $("dialog-stars").textContent = n ? "⭐".repeat(n) : "0";
    doneModes.add(mode);
    document.querySelectorAll(".btn.extra").forEach((b) =>
      b.classList.toggle("done", doneModes.has(b.dataset.mode)));
    if (mode === "bonus") {
      $("dialog-emoji").textContent = "🏆";
      $("dialog-badge").textContent = "Bonus";
      $("dialog-titel").textContent = "Bonus-Held!";
      $("dialog-text").textContent = all
        ? "Ook alle bonusverhalen liepen meteen goed af. Jij bent een echte expert!"
        : "Je hebt ook de bonusverhalen uitgespeeld. Onthoud deze 3 regels:";
    } else {
      $("dialog-emoji").textContent = "🏅";
      $("dialog-badge").textContent = "Diploma";
      $("dialog-titel").textContent = "Phishing Held!";
      $("dialog-text").textContent = all
        ? "Alle drie de verhalen liepen meteen goed af. Jij trapt nergens in!"
        : "Je hebt alle verhalen uitgespeeld en weet nu wat je moet doen. Onthoud deze 3 regels:";
    }
    endScreen.showResult(true);
    window.MWW.play("win");
    window.MWW.confetti(180);
  }

  function start(newMode) {
    if (typeof newMode === "string") mode = newMode;
    stories = MODES[mode].list;
    $("mode-pill").hidden = !MODES[mode].pill;
    storyIndex = 0;
    stars = [];
    firstTry = true;
    renderStars();
    startScreen.hidden = true;
    overlay.hidden = true;
    game.hidden = false;
    window.scrollTo({ top: 0 });
    startStory();
  }

  $("start-btn").addEventListener("click", () => start("basis"));
  $("again-btn").addEventListener("click", () => start());
  document.querySelectorAll(".btn.extra").forEach((b) =>
    b.addEventListener("click", () => start(b.dataset.mode)));
  $("retry-btn").addEventListener("click", startStory);
  $("next-story-btn").addEventListener("click", () => {
    if (storyIndex === stories.length - 1) {
      finish();
      return;
    }
    storyIndex++;
    firstTry = true;
    startStory();
    $("story-title").scrollIntoView({ block: "nearest" });
  });
})();
