# MWW Phishing Held 🎣

Een vrolijke website voor basisschoolkinderen bij een les over phishing: nepberichten waarmee hackers je wachtwoord, codes of geld proberen te stelen. De les bestaat uit drie minigames die op elkaar voortbouwen: eerst **ontdekken** welke trucjes er zijn, dan **oefenen** met herkennen en tot slot **handelen** als het echt gebeurt.

## De 6 signalen

Alle drie de opdrachten gebruiken dezelfde 6 signalen met hetzelfde icoon, zodat kinderen ze steeds herkennen:

| | Signaal | Waar let je op? |
|---|---|---|
| 👤 | Rare afzender | Klopt het adres of het nummer echt? |
| ⏰ | Haast of dreigen | Ze willen dat je snel iets doet, zonder na te denken. |
| 🎁 | Te mooi om waar te zijn | Gratis prijzen, skins of geld? |
| 🔑 | Vraagt om geheimen of geld | Een wachtwoord, code, adres of geld geef je nooit zomaar. |
| 🔗 | Rare link | Gaat de link echt naar de echte website? |
| ✏️ | Rare taal | Veel fouten, rare zinnen of heel veel uitroeptekens. |

## De opdrachten

1. **Speurneus 🔍** (`opdracht-1/`)
   Drie nepberichten, van makkelijk naar moeilijk: een e-mail over een gewonnen prijs, een sms over een pakket en een WhatsApp van een "klasgenoot" met een nieuw nummer. Het kind tikt op alles wat verdacht is. Elk gevonden trucje krijgt uitleg en komt op de **speurkaart**. Er zitten ook stukjes in die gewoon kloppen, zodat het kind echt moet nadenken. Met de knop **Hint** wiebelt een trucje dat nog niet gevonden is.
2. **Echt of nep? ✅❌** (`opdracht-2/`)
   Twaalf berichten in willekeurige volgorde: e-mail, sms, WhatsApp, gamechat, pop-ups, de schoolapp en meldingen in een spel. De helft is echt, de helft is nep. Het kind veegt naar links (nep) of rechts (echt), of drukt op de knoppen. Na elk bericht ziet het welke signalen erin zaten en waarom. Er zijn drie niveaus: Rustig (geen tijd), Snel (20 seconden) en Supersnel (10 seconden). Aan het eind volgen een rang en de trucjes waar het kind nog beter op kan letten.
3. **Wat doe jij? 💬** (`opdracht-3/`)
   Drie keuzeverhalen waarin het kind zelf beslist wat het doet:
   * **Een berichtje van Daan:** het account van een vriend is gehackt en "Daan" vraagt om een sms-code.
   * **Gratis diamanten:** een speler in een gamechat stuurt een link naar een nepwebsite om in te loggen.
   * **Een eng scherm:** een pop-up zegt dat de tablet virussen heeft en vraagt om te betalen of te bellen.

   Elk verhaal heeft goede en foute eindes. Een goed einde bij de eerste keer levert een ster op, en daarna kan het kind de andere eindes ontdekken. Bij elk einde licht een van de **3 gouden regels** op: 🛑 **Stop**, 🔍 **Check**, 🗣️ **Vertel**. Wie alle verhalen speelt, krijgt een Phishing Held-diploma.

De startpagina (`index.html`) linkt naar alle drie de opdrachten.

### ⭐ Eerder klaar?

Het eindscherm van elke opdracht heeft twee stappen. Eerst ziet het kind zijn score, de verbeterpunten en de tips. De knop **Volgende** vult zich rustig en werkt pas na 5 seconden, zodat het kind eerst de tekst leest. Daarna volgen drie rustige knoppen: **Nog een keer**, **de volgende opdracht** en **⭐ Eerder klaar?** Die laatste klapt open en toont de extra opdrachten. Een afgemaakte extra opdracht krijgt een ✅.

* **Opdracht 1:**
  * **Expert-berichten 🎓:** drie lastige nepberichten. Het zijn een Microsoft-mail, een TikTok-bericht en een Discord-bericht van een vriend.
  * **Verbeter het bericht 🛠️:** het kind tikt op de trucjes in een nepbericht. Elk trucje verandert dan in de tekst van een echt bericht.
* **Opdracht 2:**
  * **Extra berichten 🧩:** tien nieuwe, moeilijkere berichten om in te delen als echt of nep, zonder tijdslimiet.
  * **Waarom-bonus 🧐:** na een goed antwoord bij een nepbericht kiest het kind welk trucje van de speurkaart erin zat. Is dat goed, dan krijgt het een bonuspunt.
* **Opdracht 3:**
  * **Bonusverhalen ⭐:** drie nieuwe keuzeverhalen:
    * een nep-winactie van een YouTuber;
    * een QR-code op straat;
    * "Help, ik ben erin getrapt!": wat doe je als het al mis is gegaan?

## Privacy

Alles gebeurt in de browser van het kind. Er wordt niets opgeslagen en niets verstuurd. De pagina's gebruiken geen externe scripts, lettertypes of trackers, en een Content Security Policy blokkeert alle netwerkverbindingen. De berichten gebruiken bekende merknamen (Roblox, Minecraft, TikTok en PostNL), omdat oplichters zich ook echt zo voordoen. De berichten, personen, telefoonnummers en nep-websites zijn verzonnen; deze bedrijven sturen zelf geen nepberichten. De links in de berichten zijn geen echte links. Geluid staat standaard uit en kan met de knop rechtsboven aangezet worden.

## Mappen

- `assets/` gedeelde stijl (`base.css`, `game.css`), startpagina (`home.css`), confetti en geluid (`common.js`) en de 6 signalen (`signals.js`)
- `opdracht-1/`, `opdracht-2/`, `opdracht-3/` elke opdracht met een eigen pagina, stijl en script
- `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` en `manifest.webmanifest` het icoon van de website

Deze website hoort bij [MWW Wachtwoord Held](https://github.com/mediawegwijs1/MWW-Wachtwoord) en gebruikt dezelfde stijl.

## Berichten aanpassen

De berichten staan bovenaan in het script van elke opdracht (`speurneus.js`, `echtofnep.js` en `watdoejij.js`). Je kunt de teksten daar aanpassen of nieuwe berichten toevoegen. Gebruik bij een trucje een van de 6 signalen uit `assets/signals.js`.

## Publiceren met GitHub Pages

Ga naar **Settings > Pages**, kies bij Source **Deploy from a branch**, selecteer `main` en map `/ (root)` en klik op Save.

## Lokaal bekijken

Start `python3 -m http.server` in deze map en open `http://localhost:8000`.
