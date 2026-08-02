# Digitale Windows-Grundkompetenzen

Interaktiver Web-Trainer für grundlegende Windows-Bedienkompetenzen. Alle
12 Module und alle Übungen sind jederzeit frei zugänglich — nichts ist
gesperrt, jede Übung kann direkt angeklickt und übersprungen werden. Eine
"nächster Schritt"-Empfehlung existiert nur als Vorschlag.

**Alle 12 Module haben echte Übungen:** Maus/Tastatur/Auswahl, Orientierung
in Windows, Dateien/Ordner verstehen, Navigation im Dateisystem, Ordner
verwalten, Dateien verwalten, Dateien öffnen und speichern, Herunterladen
und Hochladen, Suchen/Sortieren/Überprüfen, ZIP-Dateien und Datenträger,
Datenschutz und Dateisicherheit, Fehler erkennen und selbstständig beheben.
Insgesamt 105 Teilkompetenzen, jede mit Einführung, geführter und
selbstständiger Übung sowie Kompetenzcheck.

Reines Vanilla-JavaScript (ES-Module), keine Build-Schritte, kein Framework,
keine externen Schriftarten/Skripte/Trackinginhalte — läuft direkt als
statische Seite, z. B. auf GitHub Pages.

## Lokal starten

Da `js/app.js` als ES-Modul eingebunden ist, muss die Seite über **http(s)**
aufgerufen werden (nicht per `file://`). Ein beliebiger statischer
Webserver genügt, zum Beispiel:

```bash
npx serve .
# oder
python3 -m http.server 8000
```

Danach die ausgegebene lokale Adresse im Browser öffnen.

## Deployment auf GitHub Pages

1. Repository-Inhalt in ein GitHub-Repository bringen — entweder diesen
   Ordner per `git push` (Unterordner bleiben dabei erhalten und sind kein
   Problem), oder die separat bereitgestellte **flache Variante** (alle
   Dateien ohne Unterordner) per „Add file → Upload files" hochladen.
2. Unter **Settings → Pages** als Quelle **Deploy from branch → main → /
   (root)** auswählen.
3. Fertig — es ist kein Build-Schritt nötig.

## Tests

Die Kernlogik ist mit Node + jsdom getestet (kein echter Browser nötig).
Zum Ausführen einmalig Dev-Abhängigkeiten installieren:

```bash
npm install
node test/registry-sanity.mjs  # Struktur-Check: jede Kompetenz aller 12 Module
                                # erzeugt gültige Aufgaben (Zufallsstreuung)
node test/smoke.mjs            # Integrationstest über die echte App: Sitzung →
                                # mehrere Module → Kompetenzen bis "Sicher"
node test/units.mjs            # Auswahl-Modi und Tastenkombinationen (Modul 1)
node test/module2.mjs          # Fenster/Taskleiste/Startmenü/Quiz (Modul 2)
node test/module3.mjs          # Dateitypen/Ordnerstruktur-Quiz (Modul 3)
node test/module456.mjs        # Navigation, Erstellen/Umbenennen/Verschieben
                                # (Module 4-6)
node test/module7-12.mjs       # Dialoge, Suche/Sortierung, ZIP/Datenträger,
                                # Datenschutz- und Fehler-Quiz (Module 7-12)
node test/primitives.mjs       # Neue UI-Bausteine isoliert (Explorer, Dialog,
                                # Erstellen/Umbenennen)
```

`node_modules` ist nicht Teil der Auslieferung und muss vor dem ersten
Testlauf per `npm install` erzeugt werden.

## Architektur

```
index.html               App-Shell
css/style.css            Gesamtes Styling (Design-Tokens, siehe unten)
js/app.js                Bildschirm-Steuerung & Zustandsverwaltung — kennt
                         kein Modul namentlich, liest alles aus
                         modules/registry.js
js/config/config.js      Zentrale Schwellenwerte, Modulregister, App-Version
js/competencyModel.js    Generische Statuslogik (Neu/In Übung/Fast sicher/
                         Sicher/Wiederholen); Freischaltung ist rein
                         informativ, blockiert nichts mehr
js/taskEngine.js         Aufgabenauswahl, Zufalls-/Variationshilfen,
                         Fortschritts-Update nach jeder Aufgabe
js/feedbackEngine.js     Dreiteiliges Feedback (richtig/falsch/Hinweis) und
                         vier Hilfestufen bis zur Demonstration
js/storage.js            IndexedDB (mehrere Lerncodes pro Gerät möglich),
                         Export/Import des Lernpasses als JSON
js/modules/registry.js   Verzeichnis aller Module mit echten Übungen —
                         neue Module werden NUR hier eingetragen
```

Wiederverwendbare Aufgaben-Renderer (`js/ui/`), sechs `kind`-Werte insgesamt:

```
desktopSim.js     "desktop"  — Klick, Doppelklick, Rechtsklick/Kontextmenü,
                  Drag-and-Drop, Auswahl-Modi, Tastenkombinationen, sowie
                  Erstellen/Umbenennen über das Kontextmenü. Icon-Typen:
                  Datei, Ordner, Papierkorb, ZIP, USB-Stick
keyboardTasks.js  "keyboard" — Texteingabe, Groß-/Kleinschreibung, Leerzeichen,
                  Korrektur, Enter, Esc, Tab
windowSim.js      "window"   — Taskleiste, Startmenü, Fenster (minimieren/
                  maximieren/schließen/verschieben/wechseln)
quizTask.js       "quiz"     — Multiple-Choice für konzeptionelles Wissen,
                  optional mit Visual (z. B. Mini-Ordnerbaum, Eigenschaften-
                  Fenster, Taskleisten-Uhr)
explorerSim.js    "explorer" — simulierter Datei-Explorer: Navigation (hinein/
                  zurück/Adressleiste), Suche, Sortierung
dialogTask.js     "dialog"   — Button, Texteingabe+Bestätigung, oder Auswahl
                  aus einer Liste (Speichern/Öffnen-Dialoge, Up-/Download,
                  Fehlerdialoge)
competencyPath.js  Signatur-Element: SVG-Kompetenzbaum je Modul (dekorativ,
                  aria-hidden — die barrierefreie Liste steht als Text im
                  Arbeitsbereich)
```

Modul-Inhalte (`js/modules/<modulX>/`, je eine `competencies.js` +
`tasks.js`):

| Modul | Thema | Renderer-Typen |
|---|---|---|
| 1 | Maus, Tastatur und Auswahl | desktop, keyboard |
| 2 | Orientierung in Windows | window, quiz, desktop |
| 3 | Dateien und Ordner verstehen | desktop, quiz |
| 4 | Navigation im Dateisystem | explorer, window, quiz |
| 5 | Ordner verwalten | desktop |
| 6 | Dateien verwalten | desktop |
| 7 | Dateien öffnen und speichern | dialog, quiz |
| 8 | Dateien herunterladen und hochladen | dialog, desktop, quiz |
| 9 | Dateien suchen, sortieren und überprüfen | explorer, quiz |
| 10 | ZIP-Dateien und Datenträger | desktop, quiz |
| 11 | Datenschutz und Dateisicherheit | quiz |
| 12 | Fehler erkennen und selbstständig beheben | quiz, dialog |

### Weitere Module ergänzen

Ein neues Modul braucht nach dem Muster von `js/modules/module2/` zwei
Dateien in einem neuen Ordner `js/modules/moduleX/`:

1. `competencies.js` — `MODULEX_CATEGORIES` (Kategorien für Statusliste und
   Kompetenzbaum) und `MODULEX_COMPETENCIES` mit `id`, `category`, `label`,
   `intro`, `prereqs`, plus eine `findCompetency(id)`-Hilfsfunktion.
2. `tasks.js` — je Kompetenz eine `generate(phase, rng)`-Funktion, die eine
   Aufgaben-Spezifikation zurückgibt. Unterstützte `kind`-Werte: siehe
   Tabelle oben. Reicht keiner aus, kann ein weiterer `js/ui/*.js`-Renderer
   nach demselben Muster ergänzt werden (Signatur: `render(container, spec,
   onAttempt) → cleanup()`, siehe `js/ui/quizTask.js` als einfachstes
   Beispiel).

Danach das neue Modul in `js/modules/registry.js` eintragen und in
`js/config/config.js` (`MODULES`) auf `verfuegbar: true` setzen. `js/app.js`
selbst muss dafür nicht verändert werden — die Engine (Status, Hilfestufen,
Speicherung, Navigation) ist vollständig modulunabhängig. Mit
`node test/registry-sanity.mjs` lässt sich sofort prüfen, ob alle neuen
Generatoren strukturell gültige Aufgaben liefern.

### Schwellenwerte anpassen

Alle Zahlen, ab wann eine Kompetenz als "Sicher" gilt, stehen zentral in
`js/config/config.js` (`DEFAULT_THRESHOLDS`) und gelten für alle Module
gemeinsam.

## Design-Entscheidungen

- **Schriftart:** bewusst keine extern geladene Schrift, sondern der
  native Windows-Systemfont-Stack (Segoe UI). Das ist keine Notlösung,
  sondern spiegelt die Datenschutz-Vorgabe (keine externen Ressourcen) und
  unterstützt inhaltlich den Transfer auf das echte Betriebssystem.
- **Kompetenzbaum-Diagramm:** das Signatur-Element im Arbeitsbereich zeigt
  alle Teilkompetenzen als verbundenes Knotendiagramm, eingefärbt nach
  Status. Es ist rein dekorativ/ergänzend (`aria-hidden`); die vollständige,
  screenreader-taugliche Statusliste steht daneben als Text.
- **Farben:** ruhige, kühle Grundfarbe mit Petrol/Moosgrün/Amber/Rost als
  Status-Akzente statt kindlicher Bunkarten.

## Bekannte Vereinfachungen

- Die Prüfung "nicht zusammenhängende Auswahl" (Modul 1) erzwingt keine
  echte Nicht-Benachbarheit im Raster — sie prüft nur, dass die genannten
  Elemente per Strg-Klick gemeinsam ausgewählt werden.
- "Transferaufgabe" wird technisch als erfolgreiche, hilfefreie Lösung in
  der selbstständigen Übungsphase gewertet, nicht als eigener Aufgabentyp.
- Der Status "Wiederholen" wird nur einfach heuristisch gesetzt (erneuter
  Fehlversuch nach einmal erreichtem "Sicher").
- Der Lernpass liegt ausschließlich lokal in der IndexedDB dieses Browsers;
  Export/Import ist der vorgesehene Weg, um zwischen Geräten zu wechseln.
- Modul 2: Die simulierten Fenster sind bewusst vereinfacht (keine echte
  Größenänderung durch Ziehen am Rand). Die Taskleisten-Uhr zeigt eine fest
  vorgegebene, für die Aufgabe generierte Zeit an, keine echte Systemzeit.
- Module 4 und 9: Der simulierte Datei-Explorer nutzt eine kleine, für jede
  Aufgabe vorgegebene Ordnerstruktur statt eines echten, veränderlichen
  Dateisystems. Zwei-Schritt-Aktionen wie „Kopieren, dann an anderer Stelle
  einfügen" sind in den Modulen 5 und 6 bewusst auf den ersten, entscheidenden
  Schritt vereinfacht (das tatsächliche Einfügen ist bereits über Strg+V in
  Modul 1 abgedeckt).
- Module 7, 8 und 12: Speichern-/Öffnen-Dialoge, Up-/Downloads und
  Fehlerdialoge sind als vereinfachte, aber inhaltlich stimmige Nachbildungen
  umgesetzt (kein echtes Dateisystem, kein echter Netzwerktransfer).
