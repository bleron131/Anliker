# Elektro Peter Anliker AG – Abgabe Demo-Entwurf

Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website. Stand: 14. Dezember 2026.
Bisherige Website: https://elektro-anliker.ch/ · Neue Dateien: Hauptordner des Repositorys bzw. `elektro-anliker-demo.zip` · Live: https://bleron131.github.io/Anliker/

Betrieb: Elektro Peter Anliker AG · Elektriker / Sicherheitsnachweise · Zürich (Dübendorfstrasse 312, 8051) und Flaach (Steig 2, 8416) · Schweiz

---

## 1. Analyse der alten Website

**Was schlecht ist (geprüft am 14.12.2026):**
- Nicht für Handys gemacht: kein `viewport`-Meta-Tag. Auf 375 px wird die Desktop-Seite auf ca. ⅓ verkleinert; Navigation und Text sind kaum lesbar.
- Veraltete Technik: XHTML-1.0-Doctype, IE6-Stylesheet-Kommentare, Bootstrap auskommentiert, `<base href="http://…">` im Code.
- Google Analytics mit `UA-56121790-1` (Universal Analytics, seit 2023/2024 abgeschaltet) – wird trotzdem bei jedem Aufruf geladen, **ohne Einwilligung**. Gemessene externe Anfragen: `www.google-analytics.com`, `www.googletagmanager.com`.
- Google Fonts (Source Sans Pro) direkt von `fonts.gstatic.com` → IP-Adresse geht an Google.
- Gemischte Links: alle Menülinks und Hintergrundbilder zeigen auf `http://` statt `https://`.
- **Kein Impressum und keine Datenschutzerklärung** (`/impressum.html` und `/datenschutz.html` → 404).
- Startseite ohne Inhalt: nur Titel, «24 Stunden Service», Knopf «Angebot». Telefon und Adresse nur im Copyright-Fuss in hellgrau auf schwarz, Grossbuchstaben, ca. 11 px.
- Telefonnummer nicht anklickbar (kein `tel:`-Link).
- Widersprüche: E-Mail auf der Dienstleistungsseite `elektro-anliker@bluemail.ch`, sonst `@bluewin.ch`; Fax nur dort genannt; Flaach fehlt dort.
- Leere `keywords`/`description` doppelt im Kopf; `<meta>`-Tags ausserhalb des `<head>`.
- Prüfungen-Seite: hellgrauer Text auf halbtransparentem Dunkelgrau über einem Kabelbild, Zeilenumbrüche mitten im Satz, Tippfehler («weitgehenst», «Fusstapfen»).
- Keine Öffnungszeiten, keine Preise, kein Kontaktformular.

**Was gut ist und bleibt:**
- Das Signalgelb (#F2B42F / #FCC44B) und das Kabel-Motiv → übernommen als Akzentfarbe und als Aderfarben-System.
- Die echten Portraits von Peter und Andreas Anliker → übernommen (einheitlich schwarzweiss).
- Fachlich starke Texte zur periodischen Kontrolle (NIV, ESTI, Perioden 1/5/10/20 Jahre) → übernommen, sprachlich bereinigt.
- «24 Stunden Service» → prominent gemacht.
- Vater-und-Sohn-Geschichte → eigener Abschnitt.

**Kunden und was sie schnell finden wollen:**
- Haus- und Wohnungseigentümer, Verwaltungen: Brief der Netzbetreiberin erhalten → «Wer macht mir den Sicherheitsnachweis?» → Ablauf, Kontakt.
- Privatkunden und Gewerbe mit Störung → Telefonnummer, sofort.
- Bauherren / Umbau → Leistungen, Ansprechpartner, Kontakt.

**Ziel-Handlung:** Anrufen (044 321 34 62), zweitens Anfrage per E-Mail.

**Rechtliche und Sicherheits-Probleme der alten Seite:**
- Fehlendes Impressum (Art. 3 Abs. 1 lit. s UWG verlangt bei Online-Angeboten Name, Adresse, E-Mail).
- Keine Datenschutzerklärung, obwohl Personendaten an Google gehen (Informationspflicht Art. 19 revDSG).
- Analytics und Google Fonts ohne Information/Einwilligung.
- Keine Sicherheits-Header gefunden (kein CSP, kein HSTS, kein X-Frame-Options, kein X-Content-Type-Options).
- `http://`-Links (gemischte Inhalte, Umleitung nötig).

---

## 2. Vorbild-Recherche

| # | Website | Was ich gelernt habe |
|---|---------|----------------------|
| 1 | [modelec.com](https://www.modelec.com) (Awwwards Site of the Day, Elektro-Hersteller, FR) | Typografie: grosse, ruhige Grotesk, viel Schwarz. Farbe: Dunkelgrau + Weiss, Material spricht. Layout: Text versetzt neben Bild, grosser Weissraum. Animation: ruhige Bild-Einblendungen. Navigation: schlank, wenige Punkte. Conversion: Konfigurator als ein klarer Knopf. |
| 2 | [dietschiborner.ch](https://www.dietschiborner.ch) (Elektroinstallateur, CH, Webflow-Relaunch) | Typografie: Standard-Sans, wenig Charakter. Farbe: Rot/Navy. Layout: zentrierter Hero mit 2 Knöpfen. Navigation: klassisch. Conversion: Telefon und E-Mail als Icons oben, «24h Pikettdienst» als Knopf. Lehre: Pikett gehört nach oben – aber ohne Knopf-Reihe und Cookie-Banner. |
| 3 | [holzbau-mayer.at](https://www.holzbau-mayer.at/) (Meisterbetrieb Holzbau, AT) | Typografie: helle Grotesk, Zweifarb-Titel. Farbe: Holz/Braun. Layout: Vollbild-Foto, Titel unten links. Animation: dezent. Navigation: Telefon direkt in der Leiste. Conversion: «Projekt anfragen» immer sichtbar. Lehre: Titel unten links auf Vollbild-Foto wirkt ruhig und hochwertig. |
| 4 | [zimmerei-levsen.de](https://www.zimmerei-levsen.de/) (Zimmerei, DE, Framer-Galerie) | Typografie: grosse Headline. Layout: asymmetrische Bildcollage mit echten Mitarbeiterfotos. Conversion: Kontakt + WhatsApp. Lehre: echte Menschen schlagen Stockfotos; aber: Zahlen-Badges und Bewertungs-Box im Hero wirken überladen. |
| 5 | [herzogdemeuron.com](https://www.herzogdemeuron.com) (Architektur, Basel) | Typografie: Schweizer Grotesk, sehr reduziert. Layout: grossformatige Bilder, strenge Ränder, kein Schmuck. Navigation: «Menu» als Wort statt Icon. Lehre: Bild + Typografie reichen; Navigation als Wort ist klarer. |

**Was ich daraus lerne:**
1. Die Telefonnummer ist für einen Elektriker die wichtigste Handlung – sie gehört in Kopfzeile, Hero und eine feste Leiste am Handy, nicht in einen Knopf-Wald.
2. Echte Fotos der Inhaber schaffen mehr Vertrauen als jede Stock-Collage.
3. Ein Vollbild-Hero mit einem einzigen, kurzen Titel unten links wirkt hochwertiger als zentrierte Titel mit mehreren Knöpfen.
4. Schweizer Reduktion: wenige Farben, eine Schriftfamilie, Linien statt Boxen.
5. Kein Cookie-Banner nötig, wenn man nichts trackt – das ist selbst ein Qualitätsmerkmal.

**Eigene Designrichtung:** Das Fachgebiet selbst liefert das Gestaltungssystem: die **Aderfarben** einer Elektroinstallation (L1 braun, L2 schwarz, L3 grau, N blau, PE grün-gelb). Sie erscheinen als feine Linien, die sich beim Scrollen wie verlegte Leitungen ziehen, und im Logo als Querschnitt eines 5-adrigen Kabels. Nichts davon ist von einer Vorbild-Seite übernommen.

---

## 3. Konzept

**Seitenstruktur (Einseiter + Rechtsseiten), Version 2 mit wechselndem Grund:**
1. Hero (Foto, dunkel): Titel, 24-Stunden-Nummer
2. Intro (Kalk): ein grosser Satz, der beim Scrollen Wort für Wort «aufleuchtet»; Bild und Text versetzt
3. Leistungen (Graphit): fünf Leitungen in Aderfarben, Stromimpuls beim Hover
4. Störung (Signalgelb, wie ein Warnschild): «Strom weg?» + Anruf-Knopf
5. Bildband (Foto, Parallaxe)
6. Sicherheitsnachweis (Kalk): Ablauf als Stromkreis, Kontrollperioden als Messskala, ausklappbare Fachtexte
7. Vater und Sohn (Kalk): zwei Portraits, versetzt, Bilder werden aufgedeckt
8. Kontakt (Graphit): Telefonnummer baut sich ziffernweise auf, Standorte, Formular
+ `impressum.html`, `datenschutz.html`

**Farbpalette:**
| Name | Hex | Begründung |
|------|-----|-----------|
| Kalk | `#F2F2EF` | Kühles Weiss wie verputzte Wand / Verteilerkasten – nicht das übliche Crème |
| Graphit | `#1C2023` | Kabelmantel; Text 14.6:1 auf Kalk |
| Stein | `#5B6166` | Sekundärtext, 5.6:1 auf Kalk |
| Signalgelb | `#F2B42F` | Aus dem bisherigen Auftritt übernommen; Knöpfe, Fokus auf Dunkel, Telefon-Unterstreichung |
| Aderfarben | `#8A5634` `#1C2023` `#8E9397` `#2C63B3` `#F0C419`/`#2F8A4A` | Normfarben L1, L2, L3, N, PE – das Leitmotiv |

**Schrift:** Archivo (variabel, Breite 62–125 %, Gewicht 100–900), eine Familie für alles. Grotesk von Omnibus-Type mit technischem, sachlichem Charakter. Die schmale Breite (62 %) ergibt kräftige, platzsparende Titel, die an Beschriftungen auf Kabeln und Schaltschränken erinnern; die normale Breite bleibt gut lesbar für Fliesstext. Keine Inter/Roboto/Montserrat.
Legal herunterladen: Google Fonts https://fonts.google.com/specimen/Archivo («Get font»), Quelle des Projekts https://github.com/Omnibus-Type/Archivo oder npm `@fontsource-variable/archivo` (daraus stammt die Datei). Lizenz: SIL Open Font License 1.1 (liegt bei: `site/fonts/OFL-Archivo.txt`).

**Stil in 3 Wörtern:** präzise, ruhig, geerdet.

**Hero:** Foto «Prüfspitzen am Verteiler» (Hände mit Handschuhen messen Spannung). Titel: **«Sicher unter Spannung.»** – Doppelsinn aus Sicherheitsprüfung und elektrischer Spannung. Handy erhält einen eigenen Hochformat-Zuschnitt, der die Prüfspitzen zeigt.

**Asymmetrische Komposition (Desktop, 12 Spalten):**
- Intro: Absendertext in Spalten 1–3, Aussage in 4–12; Text in 4–7, Bild in 9–12 nach unten versetzt.
- Leistungen: Titel klebt links (1–4), Liste rechts (6–12); Weissraum in Spalte 5.
- Sicherheitsnachweis: Bild läuft links bis an den Bildschirmrand (1–6, klebt beim Scrollen), Text rechts schmal (8–12).
- Team: Peter gross (1–7), Andreas kleiner (9–12) deutlich tiefer gesetzt.
- Kontakt: Telefonnummer als typografisches Bild (1–7), Formular schmal rechts (9–12).
- Feine Haarlinien gliedern statt Boxen; keine Karten, keine Schatten.

**Formen (Version 3, weicher):** Runde Enden wie bei Kabeln, Klemmen und Aderendhülsen statt harter Kanten.
- Leistungen (Graphit), Störung (Gelb) und Bildband liegen als eingerückte Tafeln mit grossem Radius (24–44 px) auf dem Kalkgrund. Der Hero endet unten gerundet, der dunkle Kontaktbereich beginnt oben gerundet.
- Fotos mit Radius 14–22 px, die Aufdeck-Animation folgt der Rundung.
- Knöpfe sind Pillen mit einem runden «Kontaktpunkt» rechts (Telefon- oder Brief-Symbol). Beim Hover füllt sich die Pille von links (nur `transform`), das Symbol kippt leicht.
- Telefon und Menü im Kopf als Pillen mit feiner Kontur; Plus-Zeichen der Fachtexte im Kreis; Adern und Messzeiger mit runden Enden.
- Formularfelder als weiche Flächen mit Kontur (Radius 14 px) statt nur Unterstrich.
- Handy-Leiste schwebt als Pille mit Abstand zum Rand.
- Titel etwas breiter und leichter (Breite 66–70 % statt 62–64 %), dadurch weniger hart.

**Animationen (nur transform/opacity, bei `prefers-reduced-motion` aus, ohne JavaScript ist alles sichtbar):**
- Hero: Titelzeilen schieben aus einer Maske, Bild zoomt langsam ein; beim Scrollen gleitet der Text schneller weg als das Bild (Parallaxe).
- Intro: «Licht an» – die Wörter des Einleitungssatzes gehen beim Scrollen nacheinander an wie Lampen.
- Leistungen: jede Ader wird «verlegt» (scaleX), danach läuft einmal ein heller Stromimpuls durch; beim Hover läuft der Impuls dauernd, die Ader wird dicker, der Titel rückt nach.
- Störung: «Strom weg?» schiebt Zeile für Zeile aus der Kante.
- Bilder: eine kalkweisse Abdeckung zieht sich nach oben weg, das Foto setzt sich von 114 % auf 100 %.
- Stromkreis: die Leitung füllt sich mit dem Scrollen, jeder Kontakt schaltet gelb ein, sobald der Strom ihn erreicht.
- Messskala: gelber Zeiger fährt von 0 bis 20 Jahre, die Marken 1/5/10/20 erscheinen genau, wenn er sie passiert.
- Kontakt: die Telefonnummer baut sich in vier Ziffergruppen auf.
- Kopfzeile wird nach dem Hero hell; Handy-Menü mit gestaffelten Links; Handy-Leiste blendet sich über dem Störungs- und Kontaktbereich aus.

**Entfernt, weil KI-typisch:** grosse Zahlen mit kleinem Label als Selbstzweck, nummerierte Schrittliste, gleiches «Einblenden von unten» überall, Floskeln («aus einer Hand», «von … bis …»), Gedankenstrich-Ketten, gelbe Status-Punkte, Grauzeilen unter Überschriften, Meta-Spalte im Intro.

**Version 4:**
- Logo: Schriftzug «ELEKTRO PETER ANLIKER AG» in Versalien (Archivo, sehr fett, leicht schmal), ersetzt das Kabel-Zeichen.
- Karten: pro Standort ein eigener Kartenausschnitt (OpenStreetMap-Daten, in Graustufen umgefärbt, lokal gespeichert). Das ganze Bild ist ein Link zur Route in Google Maps; gelber Standortpunkt mit leisem Puls. Kein eingebetteter Kartendienst, daher keine Datenübermittlung beim Anzeigen. Quelle © OpenStreetMap-Mitwirkende (ODbL) unter der Karte und im Impressum.
- Öffnungszeiten: Tabelle Montag bis Freitag / Samstag und Sonntag / 24-Stunden-Service. Bürozeiten bleiben Platzhalter, weil weder die alte Website noch Verzeichnisse sie nennen.

**Wichtigste Handlungen:**
- Handy: schwebende Leiste unten «Anrufen» (gelb) + «Anfrage», erscheint nach dem Hero, verschwindet im Störungs- und Kontaktbereich.
- Desktop: Telefonnummer immer in der Kopfzeile als Pille.
- «Sicherheitsnachweis anfragen» wählt im Formular das Anliegen gleich vor.

---

## 4. Dateien

```
(Hauptordner)
├── index.html
├── impressum.html
├── datenschutz.html
├── css/style.css
├── js/main.js
├── fonts/archivo-variable.woff2, OFL-Archivo.txt
├── img/ (WebP in mehreren Grössen, favicon.svg)
├── _headers        (Netlify)
├── .htaccess       (Apache)
├── robots.txt      (Demo: nicht indexieren)
└── .nojekyll       (GitHub Pages: Dateien unverändert ausliefern)
```

**Welche Datei bei welchem Hosting:** Bei **Netlify** (oder Cloudflare Pages) wirkt nur die Datei `_headers`; die `.htaccess` wird ignoriert. Bei klassischem **Apache-Webhosting** (z. B. Hostpoint, Cyon, Infomaniak) wirkt nur die `.htaccess`, `_headers` ist dort bedeutungslos. Beide können gefahrlos zusammen hochgeladen werden; die CSP steht zusätzlich als Meta-Tag in jeder Seite.

**Bildquellen (alle Unsplash-Lizenz, https://unsplash.com/license):**
- Hero: Toolmash Expo – https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk
- Verteiler (SiNa): Mark Kats – https://unsplash.com/photos/white-circuit-breakers-oj1zW_PNI4k
- Bildband Verteilung: mostafa mahmoudi – https://unsplash.com/photos/a-bunch-of-wires-are-plugged-into-a-switch-box-47jO5Y8nsYo
- Zangenmessgerät: Hobi industri – https://unsplash.com/photos/black-and-yellow-clamp-meter-NLBJ2I0lNr4
- Portraits Peter und Andreas Anliker: von der bisherigen Website (Eigentum des Betriebs), in Schwarzweiss umgewandelt.

**Empfehlung für den Echtbetrieb:** Die Unsplash-Fotos durch eigene Fotos ersetzen – Andreas bei einer Messung in einem echten Zürcher Verteiler (Hero), ein Verteiler aus einem eigenen Projekt (SiNa), Werkzeug im Firmenfahrzeug (Intro).

**Platzhalter, die der Kunde liefern muss:** Bürozeiten · vertretungsberechtigte Personen · UID / Handelsregister · MWST-Nr. · ESTI-Bewilligung · Hosting-Anbieter und Log-Dauer · E-Mail-Anbieter · Fax-Nummer bestätigen · richtige E-Mail bestätigen (bluewin vs. bluemail).

---

## 5. Vorher / Nachher

![Vorher/Nachher](vorher-nachher.png)

1. **Handy:** vorher verkleinerte Desktop-Seite ohne Viewport → jetzt «mobile first», feste Anrufen-Leiste, Vollbild-Menü.
2. **Anrufen:** Nummer vorher nur grau im Fuss, nicht klickbar → jetzt an 5 Stellen als `tel:`-Link, inkl. 24-Stunden-Service im Hero.
3. **Recht:** vorher kein Impressum, keine Datenschutzerklärung → beide vorhanden, nach UWG und revDSG.
4. **Datenschutz:** vorher Google Analytics + Google Fonts ohne Einwilligung → 0 externe Anfragen, keine Cookies, kein Banner nötig.
5. **Sicherheit:** vorher keine Header, http-Links → strenge CSP, HSTS, X-Frame-Options, nosniff, Permissions-Policy; nur https.
6. **Inhalt:** vorher leere Startseite und 4 dünne Unterseiten → eine klare Seite mit Leistungen, SiNa-Ablauf, Kontrollperioden, Team, Standorten.
7. **Gestaltung:** vorher Template von 2014 mit Grossbuchstaben-Menü → eigenständige Identität mit Aderfarben-System und Kabel-Querschnitt als Zeichen.
8. **Tempo:** Hero 32–54 KB (WebP, passende Grösse je Gerät), eine Schriftdatei 90 KB, ca. 12 KB eigenes JavaScript, Bilder darunter lazy.

---

## 6. Checkliste (getestet mit Chromium/Playwright, 375 / 768 / 1440 px)

| Punkt | Ergebnis |
|---|---|
| Handy (375 px) | ✅ kein horizontales Scrollen, Touch-Ziele ≥ 44 px |
| Tablet (768 px) | ✅ |
| Desktop (1440 px) | ✅ |
| Hero | ✅ Vollbild, ein Titel, Kontrast gemessen: Kleintext ≥ 5.2:1, Titel ≥ 4.6:1 am hellsten Pixel |
| Navigation beim Scrollen | ✅ wird nach dem Hero hell und lesbar |
| Handy-Menü | ✅ öffnet/schliesst, ESC, Fokus bleibt im Menü, Fokus kehrt zurück |
| Formulare | ✅ Pflichtfelder, E-Mail-Format, Längen, Honeypot, Fehlermeldungen am Feld, Vorwahl «Sicherheitsnachweis» |
| Animationen | ✅ 9 verschiedene, nur transform/opacity, reduced motion schaltet ab, ohne JS alles sichtbar |
| Alle Links | ✅ alle internen Dateien und Anker existieren; externe Links mit `noopener noreferrer` |
| Keine externen Anfragen | ✅ 0 auf allen 3 Seiten |
| CSP aktiv | ✅ Meta-Tag + `_headers` + `.htaccess`, 0 Verstösse in der Konsole |
| Impressum | ✅ (mit markierten Platzhaltern) |
| Datenschutz | ✅ (mit markierten Platzhaltern) |
| Kontrast | ✅ alle Textfarben ≥ 4.5:1 |
| Alt-Texte | ✅ alle Bilder; Bildband dekorativ mit `alt=""` |
| Kein KI-Look | ✅ keine Karten, Schatten, Verläufe, Emojis, Badges; Rhythmus Foto/Kalk/Graphit/Gelb; Stromkreis, Messskala, Aderfarben |
| Lokal per Doppelklick (file://) | ✅ Schrift, Bilder, JS laden ohne Fehler |
| Benutzte Skills | ✅ find-skills, ui-ux-pro-max, frontend-design, design:accessibility-review |

**Was du selbst noch testen solltest:** echtes iPhone (Safari) und Android (Chrome) – v. a. Anruf-Link und das Öffnen des Mail-Programms über das Formular; Firefox per Doppelklick; Header nach dem Hochladen mit https://securityheaders.com prüfen.
