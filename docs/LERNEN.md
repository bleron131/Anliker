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
