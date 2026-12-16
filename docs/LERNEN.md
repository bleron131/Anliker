# Lernliste: aus jeder Website besser werden

Vor jedem neuen Website-Projekt ganz lesen. Nach jedem Projekt (und nach jeder Rückmeldung des Nutzers) neue Punkte ergänzen.
Ziel: Jede neue Website startet auf dem Stand, den die letzte erst nach mehreren Runden erreicht hat.

## Aus Projekt 1: Elektro Peter Anliker AG (Dezember 2026)

Der Nutzer brauchte 4 Runden, bis es passte. Diese Punkte gleich in Version 1 umsetzen:

### Design
1. **Kein KI-Muster von Anfang an.** Weg mit: grossen Zahlen mit kleinem Label, nummerierten Schrittlisten (01/02/03), überall gleichem «Einblenden von unten», Floskeln, Gedankenstrich-Ketten, Punkt-Badges. Stattdessen Abwechslung im Aufbau (heller, dunkler und farbiger Abschnitt im Wechsel) und branchenbezogene Animationen (bei Anliker: Stromimpuls in Adern, Stromkreis, Messskala).
2. **Nicht zu kantig.** «Keine übermässig runden Ecken» heisst nicht null Radius. Von Anfang an: Pillen-Knöpfe mit rundem Symbol-Punkt, Bilder mit Radius ca. 14–22 px, farbige Abschnitte als eingerückte Tafeln mit grossem Radius, weiche Formularfelder mit Kontur, schwebende Handy-Leiste.
3. **Titel nicht zu schmal und hart.** Schmale Schnitte eher bei 66–70 % Breite statt 62 %.
4. **Logo nicht erfinden.** Zuerst das bestehende Logo bzw. den Schriftzug des Betriebs nehmen. Ein eigenes Zeichen nur als zusätzlichen Vorschlag zeigen.

### Inhalt
5. **Fehlende Fakten früh suchen und früh fragen.** Öffnungszeiten, Adressen und Ähnliches gleich am Anfang auf der alten Seite UND in Verzeichnissen (local.ch, search.ch, Google-Eintrag) suchen. Widersprüche (z. B. andere Adresse im Verzeichnis) sofort melden. Was fehlt, den Nutzer in der ersten Antwort gesammelt fragen, nicht erst am Schluss.
6. **Karte immer einbauen, ohne eingebetteten Dienst:** eigener Kartenausschnitt aus OpenStreetMap-Kacheln (Graustufen in den Markenfarben, lokal als WebP), ganzes Bild als Link zur Google-Maps-Route, Standort-Punkt, Quelle «© OpenStreetMap-Mitwirkende» unter der Karte und im Impressum.

### Veröffentlichung
7. **Gleich für GitHub Pages bauen:** Website-Dateien in den Hauptordner des Repos (nicht in `site/`), `.nojekyll` dazu, damit `https://<nutzer>.github.io/<repo>/` sofort die Seite zeigt. Am Ende fragen, ob nach `main` gepusht werden darf, und danach die Live-URL prüfen.
8. **Sicherheits-Header:** Bei GitHub Pages wirken `_headers` und `.htaccess` nicht. Die CSP als Meta-Tag ist dort die wichtige Schicht. Das dem Nutzer so sagen.

### Arbeitsweise
9. **Testskripte ohne fest eingebaute Pfade** schreiben (Wurzelordner als Variable), damit sie nach dem Umzug von Dateien weiterlaufen.
10. **Screenshots erst nach dem Ende der Animationen** aufnehmen (z. B. Messskala), sonst sieht es fälschlich kaputt aus.

## Aus dem Auftrag «8 Websites an einem Morgen» (15.12.2026)

### Recht
11. **Zuerst den Stern prüfen, dann bauen.** Auf local.ch zeigt der Stern «Wünscht keine Werbung» (im HTML `aria-label="Asterisk"`), dass der Betrieb keine Werbung will. Eine Angebots-Mail wäre dann nach UWG Art. 3 Abs. 1 lit. u unlauter. Das muss **vor** der Auswahl geprüft werden: Diesmal hatten 4 von 5 schon fertig gebauten Betrieben den Stern. Prüfskript: `scan/star.py ort/name`.
12. Betriebe ohne Handelsregister-Eintrag (Zefix leer): Im Impressum nur Name, Adresse und Kontakt angeben, keine erfundenen Inhaber oder Rechtsformen.

### Inhalte
13. Uber Eats und Just Eat sperren automatisches Lesen (403). Speisekarten mit Preisen gibt es dann nicht. Ehrlich schreiben: «Karte und Preise im Restaurant oder am Telefon». In der Mail anbieten, die Karte nachzutragen.
14. Seiten mit JavaScript-CMS (z. B. Näf) mit Playwright lesen, mit `waitUntil: 'load'` und einigen Sekunden Wartezeit.
15. Bei abweichenden Öffnungszeiten in Verzeichnissen eine Quelle wählen (local.ch) und die Abweichung in der Abgabe nennen.

### Technik
16. `.menu[hidden] { display: none; }` immer setzen, sonst überschreibt `display: flex` das hidden-Attribut.
17. Schriften nicht per `preload` laden, das scheitert bei file:// und erzeugt Konsolenfehler.
18. Fontsource-Dateien `latin-wght-normal` enthalten nur die Stärke-Achse. Für die Breiten-Achse (z. B. Anybody) `latin-standard-normal.woff2` nehmen, sonst wirkt `font-stretch` nicht.
19. Ein gemeinsamer JS-Kern (Kopfzeile, Menü, Einblenden, Öffnungszeiten, mailto-Formular) plus eine kleine `window.__seite`-Funktion pro Betrieb spart viel Zeit.
20. Gemeinsame Generatoren für Impressum und Datenschutz (aus einer JSON-Datei) verhindern Platzhalter in den Rechtstexten.

### Veröffentlichung
21. Das Hochladen auf Netlify braucht die Freigabe des Nutzers. Früh fragen, damit die Links in den Mails beim Prüfen schon funktionieren.
22. Nie auf die alte Website oder einen alten Shop verlinken. Shop, PDFs, Logos und Downloads gehören in die neue Seite: Produkte mit Preisen auslesen (bei Odoo-Shops zuerst Abholort, Tag und Empfehlung wählen, sonst bleibt die Liste leer), Bestellung als mailto-Formular, Dokumente lokal in `dokumente/`. Erlaubte externe Links: nur Routenplanung und Lizenz- oder Quellenangaben.
23. CSS und JS werden eine Woche im Browser gespeichert. Deshalb immer mit Versionsnummer einbinden (`css/style.css?v=2`) und die Nummer bei jeder Änderung erhöhen. Sonst sieht der Nutzer nach einem Update eine Seite ohne die neuen Stile.
24. Ein Shop besteht nicht nur aus der Produktliste. Auch die Auswahl vor dem Einkauf nachbauen (Abholort, Tag, Menü) und gut sichtbar anzeigen. Ausserdem prüfen, ob je nach Auswahl andere Produkte erscheinen (bei Näf: Tischgrill bringt Chipolata, Kalbs-Burgerli und Speck).

### Runde 2 (Häller, Engel)
25. Nur Betriebe nehmen, deren Website wirklich schlecht aussieht (Rückmeldung des Nutzers: «darf nicht schon gut aussehen, sonst lohnt es sich nicht»). Zuerst mit dem Prüfskript bewerten (kein HTTPS, kein Viewport, Tabellen, Flash, kein Impressum), dann ansehen.
26. Ausserdem prüfen, ob der Betrieb zu einer Firma gehört, die schon eine gute Website hat (z. B. Bäckerei-Filiale).
27. Unsplash blockiert inzwischen automatische Downloads. Pexels geht über `images.pexels.com`, die Namen der Fotografen per Websuche holen und im Impressum nennen.
28. Bei laufenden Bildbändern (Slideshow) den Überlauf-Test auf `document.scrollWidth` stützen, nicht auf einzelne Elemente, sonst meldet er die geklonten Bilder als Fehler.
29. Öffnungszeiten als Grafik (Balken pro Tag) und ein «Jetzt offen»-Hinweis kommen gut an und brauchen nur echte Zeiten aus local.ch.
30. Wenige Hintergrundfarben: eine helle und eine dunkle Fläche reichen. Die Markenfarbe nur als Akzent (Knöpfe, Linien), nicht als weitere Fläche (Rückmeldung zu Häller: «zu viele verschiedene Hintergrundfarben»).
31. Bei Betrieben ohne Website zuerst Instagram, TikTok und Facebook nach eigenen Fotos suchen (per Websuche mit allowed_domains). Fotos von Gästen auf Tripadvisor oder Google nicht verwenden.
32. Wenn der Nutzer ein Foto mit Logo schickt: Logo mit potrace nachzeichnen (Farbmaske für Schrift, lokaler Kontrast für feine Linien, kleine Teile per scipy.ndimage.label entfernen) und die Seitenfarben ans Logo anpassen. Das Foto selbst als echtes Bild einsetzen und im Impressum als Foto des Betriebs nennen.
33. Keine abstrakten Grafiken als Bildersatz (Riegel bei Häller wirkte «reingeschissen»). Lieber ein echtes Foto des Betriebs passend zum Thema.
34. Keine «Jetzt geschlossen»-Anzeige im Startbild: wirkt abweisend. Öffnungszeiten genügen.
35. In Mails an Betriebe ohne Website schreiben, dass Platzhalter (Speisekarte, Fotos) ersetzt werden, wenn der Betrieb mit der Website einverstanden ist und die Inhalte liefert.

### Netlify-Kosten (Gratis-Plan)
36. Jeder Produktions-Upload kostet 15 von 300 Credits pro Monat. Am 15.12.2026 waren nach rund 18 Uploads nur noch 29 Credits übrig, danach sperrt Netlify neue Uploads bis zum nächsten Abrechnungsmonat. Deshalb: Änderungen sammeln, lokal fertig testen und erst dann einmal hochladen. Live-Seiten nicht unnötig automatisch testen, Besuche kosten auch Credits (20 pro GB, 2 pro 10 000 Anfragen).
37. Sind die Credits ganz aufgebraucht, gehen alle Seiten des Teams offline («Site not available») bis zum nächsten Abrechnungsmonat.

### Runde 3 (16.12.2026: Obstmühle Schwyz, Coiffeur Viktoria Frauenfeld)
38. Kandidaten-Suche: Die meisten wirklich veralteten Websites haben auf local.ch den Stern «Wünscht keine Werbung». Deshalb gleich viele Betriebe prüfen (Stern zuerst) und nur die ohne Stern vorschlagen. Shops ausschliessen, wenn der Nutzer keinen will.
39. Jeder Kunde bekommt ein eigenes Repo aus der Vorlage. Die Vorlage hat neue Preise: Website einmalig CHF 690.–, online stellen gratis, Hosting freiwillig CHF 90.–/Monat. Immer die `vorlage-email.md` im Kunden-Repo lesen, sie kann neuer sein als frühere Mails.
40. Netlify ohne Credits: stattdessen GitHub Pages (Dateien im Hauptordner, `.nojekyll`). Erst fragen, bevor auf `main` gepusht und Pages eingeschaltet wird.
41. Pexels-Suchseiten liefern 403. Foto-IDs über die Websuche (nur pexels.com) finden, dann direkt `images.pexels.com/photos/ID/pexels-photo-ID.jpeg` laden.
42. Bestell- und Reservations-Mails aus Formularen immer als Brief aufbauen: Anrede, Abschnitte, Datum als «Freitag, 18.12.2026» statt «2026-12-18», Gruss mit Namen. Gilt für jedes mailto-Formular (gemeinsamer Kern: `form.__mailText`).
43. Langen Wörtern im Hero-Titel (z. B. «Thundorferstrasse.») auf 375 px Platz geben: Schriftgrösse mit vw so wählen, dass das längste Wort passt, und `overflow-wrap: break-word` setzen.
44. Gibt es im Hero keinen Firmennamen, muss das Logo in der Kopfzeile von Anfang an sichtbar sein (bei der Obstmühle war es nur ausgeblendet, weil das grosse Logo im Hero steht).
45. Keine Punkte (farbige Kreise) in Knöpfen, in der Handy-Leiste, bei «Route planen» oder vor Statuszeilen. Keine Marke «heute» bei den Öffnungszeiten. Der Nutzer will das nie mehr sehen.
46. Hat der Betrieb WhatsApp, einen gut sichtbaren WhatsApp-Knopf bauen (grün #25D366, Zeichen von Simple Icons, CC0) und WhatsApp auch in die Handy-Leiste nehmen. Nicht nur als Textlink in einer Liste.
47. Schickt der Nutzer eine Stil-Vorlage (z. B. ein TikTok-Video), Bilder pro Sekunde herausziehen (`ffmpeg -vf fps=1`) und die Merkmale genau übernehmen: Farben, Schriftart-Typ, Bildformen, Übergänge, Abschnittsfolge. Inhalte trotzdem nur echt: keine erfundenen Bewertungen oder Preise, auch wenn die Vorlage welche zeigt.
48. Coiffeur-Stil, der dem Nutzer gefällt: Creme und Sand, feine Serifen-Versalien mit hellem ersten Wort, Schreibschrift über dem Namen, gerissene Papierkanten, Bogenbilder, Pillen-Knöpfe in Sand, Formular auf Sandfläche. Laufende Slideshows bleiben rechteckig (Bögen nur bei Einzelbildern).
49. Telefonnummern nie in einer Schrift mit Mediävalziffern (z. B. Cormorant) setzen, die Ziffern hüpfen auf und ab. Nummern in der Textschrift mit `font-variant-numeric: lining-nums tabular-nums`.
50. Vor «keine Website» immer prüfen: Domain direkt aufrufen (z. B. name-ort.ch, coiffeur-name.ch) und die Links im Instagram- und TikTok-Profil ansehen. Bei Viktoria gab es eine Website, die Suche hatte sie nicht gefunden.
51. In der Mail nur Mängel nennen, die der Kunde selbst sofort sieht. Technische Messwerte (z. B. ein 404-Status im Test) wirken falsch, wenn die Seite beim Kunden normal lädt. Besser: zeigen, was die neue Seite ihm bringt (Preise direkt sichtbar, Termin in Sekunden, sein Foto, Recht sauber).
52. Wenn der Betrieb eine Website hat: Logo, eigene Fotos, Preisliste und Social-Media-Links von dort übernehmen und in der neuen Seite verlinken (Instagram, TikTok).
53. Bilder aus TikTok: öffentliche Videos lassen sich ohne Login mit yt-dlp laden (aus Agent Reach), Standbilder mit ffmpeg. Instagram geht ohne Login nicht. Standbilder ohne eingeblendetes Logo wählen oder das Logo wegschneiden.
54. Bei einem Umbau nach Vorbildern zuerst Entwurfsbilder zeigen (Desktop, Handy-Start, ganze Handy-Seite), erst nach dem OK programmieren. Bei der Obstmühle hat der Nutzer so das unscharfe Braten-Bild vor dem Bauen bemerkt.
55. Auf der alten Website nach grösseren Bildern suchen (Ordner `images/`, Banner, Hintergründe). Oft gibt es das gleiche Foto in 1600 px, während die Seite nur einen kleinen Ausschnitt zeigt.
56. Umriss-Titel mit `-webkit-text-stroke` immer in `@supports` setzen und die Farbe für Browser ohne Unterstützung davor; sonst überschreibt eine spätere Regel `color: transparent` und der Titel wird voll statt Umriss.
57. Keine Schrift-Preloads mit `crossorigin` für Seiten, die auch per `file://` laufen müssen: Chrome blockiert sie dort.
