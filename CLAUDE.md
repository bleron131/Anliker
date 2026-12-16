# Kunden-Website

Dieses Projekt ist die Website für einen externen Kunden, nicht für BMWeb selbst.

## Bevor du etwas baust

Wenn noch kein Abschnitt „Kunde“ unten ausgefüllt ist, frag zuerst nach:
- Name des Kunden bzw. der Firma
- Was das Unternehmen macht und wer die Zielgruppe ist
- Welche Seiten die Website braucht (z. B. Start, Leistungen, Über uns, Kontakt)
- Vorhandenes Logo, Farben oder Schriften
- Sprache(n) der Website

Trag die Antworten dann unten unter „Kunde“ ein, damit spätere Chats sie kennen.

## Werkzeuge

- **UI/UX Pro Max** (Skill in `.claude/skills/ui-ux-pro-max`): für Design-Entscheidungen
  wie Farben, Schriften, Layout und Barrierefreiheit verwenden.
- **21st** (MCP-Server in `.mcp.json`): für fertige UI-Bausteine verwenden.
  Der API-Schlüssel wird von der Cloud-Umgebung **BMWeb** mitgeschickt,
  er gehört nie in dieses Repository.
- **find-skills** (Skill in `.claude/skills/find-skills`): **immer zuerst verwenden**, bevor
  du eine neue Aufgabe angehst (z. B. „wie mache ich X“, neue Funktion, neues Werkzeug,
  Deployment, Tests, SEO, Formulare). Prüfe damit, ob es einen passenden, gut bewerteten
  Skill gibt, und schlag ihn dem Nutzer vor, statt alles von Grund auf selbst zu bauen.

## Mit jeder Website besser werden (gilt für alle Chats)

- **Vor** jedem neuen Website-Projekt `docs/LERNEN.md` ganz lesen und die Punkte schon in Version 1 umsetzen.
- **Nach** jedem Projekt und nach jeder Rückmeldung des Nutzers neue Erkenntnisse dort ergänzen: was er bemängelt hat, was gut ankam, was beim Testen oder Veröffentlichen schiefging.
- Bei einem neuen Kunden-Repo `docs/LERNEN.md` aus dem letzten Projekt mitnehmen und weiterführen.

## E-Mail an Betriebe

Für Anfragen an Betriebe immer `vorlage-email.md` verwenden und nur wenig anpassen.
Nie anbieten, persönlich vorbeizukommen.
Mails an Betriebe nur senden, wenn der Nutzer es ausdrücklich sagt. Sonst nur Entwürfe in Outlook anlegen, der Nutzer sendet oft selbst.

## Kunde

- **Name:** Elektro Peter Anliker AG (bisherige Website: https://elektro-anliker.ch/)
- **Was:** Elektroinstallationen (Starkstrom, Telefon, EDV, TV/Multimedia), Unterhalt mit 24-Stunden-Service, periodische Sicherheitsnachweise (SiNa) nach NIV. Familienbetrieb: Peter Anliker (Fachhochschullehrer STFW) und Sohn Andreas Anliker.
- **Zielgruppe:** Haus- und Wohnungseigentümer, Verwaltungen (SiNa-Aufforderung der Netzbetreiberin), Privat und Gewerbe bei Störungen, Umbau.
- **Standorte:** Dübendorfstrasse 312, 8051 Zürich und Steig 2, 8416 Flaach. Tel. 044 321 34 62, elektro-anliker@bluewin.ch (alte Seite nennt einmal auch @bluemail.ch und Fax 044 321 34 64 – beim Kunden prüfen).
- **Seiten:** Einseiter (Hero, Intro, Leistungen, Sicherheitsnachweis, Vater und Sohn, Kontakt) + Impressum + Datenschutz. Code im Hauptordner (für GitHub Pages: https://bleron131.github.io/Anliker/), Doku in `docs/ABGABE.md`.
- **Design:** Stil «präzise, ruhig, geerdet». Leitmotiv Aderfarben (L1 #8A5634, L2 #1C2023, L3 #8E9397, N #2C63B3, PE #F0C419/#2F8A4A). Kalk #F2F2EF, Graphit #1C2023, Stein #5B6166, Signalgelb #F2B42F (vom alten Auftritt). Schrift: Archivo variabel (lokal, OFL), schmale Breite 62 % für Titel. Logo: Schriftzug «ELEKTRO PETER ANLIKER AG» (Versalien, fett), wie vom Nutzer vorgegeben.
- **Sprache:** Deutsch (Schweiz), ss statt ß. Recht: Impressum nach UWG, Datenschutz nach revDSG.
- **Karten (V4):** eigene Kartenausschnitte (OSM-Kacheln, Graustufen, lokal in `img/karte-*.webp`), ganzes Bild verlinkt auf Google-Maps-Route. Kein Karten-Einbau.
- **Offen (Platzhalter):** Bürozeiten (Mo–Fr, Sa/So; weder alte Seite noch Verzeichnisse nennen sie), vertretungsberechtigte Personen, UID/Handelsregister, MWST-Nr., ESTI-Bewilligung, Hosting-Anbieter, E-Mail-Anbieter.
- **Animationen (V2):** Licht-an-Text im Intro, Stromimpuls in den Adern, gelber Störungs-Block, Stromkreis-Ablauf, Messskala für Kontrollperioden, Bild-Aufdeckung, Hero-Parallaxe, Telefonnummer ziffernweise.
- **Formen (V3):** weicher: eingerückte Tafeln mit grossem Radius, runde Bilder, Pillen-Knöpfe mit rundem Symbol-Punkt, schwebende Handy-Leiste, weiche Formularfelder, Titel breiter (66–70 %).
- **Status:** Demo-Entwurf V4 fertig und getestet. Kontakt: 15.12.2026 angerufen (nicht erreicht), danach E-Mail nach Vorlage gesendet (Website CHF 490.–, online stellen gratis, Hosting freiwillig CHF 90.–/Monat). Vorschau bis ca. 22.12.2026 online lassen, dann ohne Rückmeldung offline nehmen.
