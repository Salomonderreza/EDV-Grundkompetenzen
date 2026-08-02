import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

// Namenspools für simulierte Dateien/Ordner. Bewusst schulnahe, neutrale
// Beispiele ohne Personenbezug (siehe Datenschutz-Vorgabe, Abschnitt 15).
const FILES = [
  { name: "Hausaufgabe.docx", ext: "docx" },
  { name: "Stundenplan.pdf", ext: "pdf" },
  { name: "Foto_Ausflug.jpg", ext: "jpg" },
  { name: "Vokabelliste.xlsx", ext: "xlsx" },
  { name: "Praesentation.pptx", ext: "pptx" },
  { name: "Einkaufsliste.txt", ext: "txt" },
  { name: "Steckbrief.docx", ext: "docx" },
  { name: "Klassenfoto.jpg", ext: "jpg" },
  { name: "Notizen.txt", ext: "txt" },
  { name: "Referat.pptx", ext: "pptx" },
];
const FOLDERS = ["Deutsch", "Mathe", "Fotos", "Musik", "Projekte", "Sport", "Kunst", "Englisch", "Ausfluege", "Vertretung"];

function buildIcons({ fileCount = 0, folderCount = 0, rng = Math.random, row = false }) {
  const files = pick(FILES, fileCount, rng).map((f, i) => ({
    id: `f${i}`,
    name: f.name,
    type: "file",
    ext: f.ext,
  }));
  const folders = pick(FOLDERS, folderCount, rng).map((name, i) => ({
    id: `d${i}`,
    name,
    type: "folder",
  }));
  const all = shuffle([...files, ...folders], rng);
  const positions = row
    ? all.map((_, i) => ({ col: i, row: 0 }))
    : gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

export const MODULE1_TASKS = {
  // ---------- Maus ----------
  m_click: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(3, 4, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke einmal auf die Datei „${target.name}“, um sie auszuwählen.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig. Du hast „${target.name}“ mit einem Klick ausgewählt.`,
          hint1: `Du brauchst nur einen kurzen Klick auf „${target.name}“ – ein Doppelklick würde sie öffnen.`,
          hint2: `Setze den Mauszeiger genau auf das Symbol von „${target.name}“ und klicke einmal.`,
          demo: `So geht's: einmal kurz auf „${target.name}“ klicken – schon ist sie ausgewählt.`,
        },
      };
    },
  },

  m_dblclick: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: randomInt(3, 4, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "dblclick",
        prompt: `Öffne den Ordner „${target.name}“ mit einem Doppelklick.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig geöffnet. Ein Doppelklick öffnet „${target.name}“.`,
          hint1: `Du brauchst zwei schnelle Klicks kurz hintereinander auf „${target.name}“.`,
          hint2: `Klicke zweimal schnell hintereinander auf dieselbe Stelle, ohne die Maus dazwischen zu bewegen.`,
          demo: `So geht's: zweimal schnell auf „${target.name}“ klicken – dann öffnet sich der Ordner.`,
        },
      };
    },
  },

  m_rightclick: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(2, 3, rng), folderCount: randomInt(1, 2, rng), rng });
      const target = pickOne(icons, rng);
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "rename", label: "Umbenennen" },
        { id: "delete", label: "Löschen" },
        { id: "properties", label: "Eigenschaften" },
      ];
      const correctOption = pickOne(menuOptions.filter((o) => o.id !== "properties"), rng);
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Öffne mit Rechtsklick das Kontextmenü von „${target.name}“ und wähle „${correctOption.label}“.`,
        icons,
        targetId: target.id,
        menuOptions,
        correctOptionId: correctOption.id,
        feedback: {
          correct: `Richtig. Das Menü von „${target.name}“ war geöffnet und du hast „${correctOption.label}“ gewählt.`,
          hint1: `Klicke mit der rechten statt der linken Maustaste auf „${target.name}“, dann öffnet sich ein Menü.`,
          hint2: `Nach dem Rechtsklick erscheint eine Liste von Befehlen. Wähle daraus „${correctOption.label}“.`,
          demo: `So geht's: rechte Maustaste auf „${target.name}“ drücken, dann im Menü „${correctOption.label}“ anklicken.`,
        },
      };
    },
  },

  m_dragdrop: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(1, 2, rng), folderCount: randomInt(2, 3, rng), rng });
      const file = icons.find((i) => i.type === "file") || icons[0];
      const folder = pickOne(icons.filter((i) => i.type === "folder"), rng);
      return {
        kind: "desktop",
        mode: "dragdrop",
        prompt: `Ziehe die Datei „${file.name}“ in den Ordner „${folder.name}“.`,
        icons,
        fileId: file.id,
        folderId: folder.id,
        feedback: {
          correct: `Richtig verschoben. „${file.name}“ liegt jetzt in „${folder.name}“.`,
          hint1: `Halte die Maustaste über „${file.name}“ gedrückt und ziehe sie erst dann zu „${folder.name}“.`,
          hint2: `Maustaste über dem Dateisymbol drücken, gedrückt halten, bis über „${folder.name}“, dann loslassen.`,
          demo: `So geht's: „${file.name}“ anklicken und halten, zu „${folder.name}“ ziehen, dort loslassen.`,
        },
      };
    },
  },

  m_distinguish: {
    generate(phase, rng) {
      const variant = pickOne(["click", "dblclick", "dragdrop"], rng);
      if (variant === "click") {
        const icons = buildIcons({ fileCount: randomInt(3, 4, rng), rng });
        const target = pickOne(icons, rng);
        return {
          kind: "desktop",
          mode: "click",
          prompt: `Wähle „${target.name}“ aus, ohne sie zu öffnen.`,
          icons,
          targetId: target.id,
          feedback: {
            correct: `Richtig. Ein einzelner Klick wählt aus, ohne zu öffnen.`,
            hint1: `Ein Doppelklick würde die Datei öffnen. Hier reicht ein einzelner Klick.`,
            hint2: `Klicke genau einmal auf „${target.name}“.`,
            demo: `So geht's: nur einmal auf „${target.name}“ klicken.`,
          },
        };
      }
      if (variant === "dblclick") {
        const icons = buildIcons({ folderCount: randomInt(3, 4, rng), rng });
        const target = pickOne(icons, rng);
        return {
          kind: "desktop",
          mode: "dblclick",
          prompt: `Öffne den Ordner „${target.name}“.`,
          icons,
          targetId: target.id,
          feedback: {
            correct: `Richtig geöffnet, mit einem Doppelklick.`,
            hint1: `Zum Öffnen brauchst du zwei schnelle Klicks hintereinander.`,
            hint2: `Doppelklicke genau auf „${target.name}“.`,
            demo: `So geht's: zweimal schnell auf „${target.name}“ klicken.`,
          },
        };
      }
      const icons = buildIcons({ fileCount: randomInt(1, 2, rng), folderCount: randomInt(2, 3, rng), rng });
      const file = icons.find((i) => i.type === "file") || icons[0];
      const folder = pickOne(icons.filter((i) => i.type === "folder"), rng);
      return {
        kind: "desktop",
        mode: "dragdrop",
        prompt: `Verschiebe „${file.name}“ in den Ordner „${folder.name}“.`,
        icons,
        fileId: file.id,
        folderId: folder.id,
        feedback: {
          correct: `Richtig verschoben – Ziehen statt Klicken war hier die passende Aktion.`,
          hint1: `Zum Verschieben musst du „${file.name}“ mit gedrückter Maustaste ziehen, nicht nur anklicken.`,
          hint2: `Maustaste über „${file.name}“ gedrückt halten, zu „${folder.name}“ ziehen, loslassen.`,
          demo: `So geht's: „${file.name}“ anklicken und halten, zu „${folder.name}“ ziehen, dort loslassen.`,
        },
      };
    },
  },

  // ---------- Tastatur ----------
  k_textentry: {
    generate() {
      const words = ["schule", "ordner", "fenster", "taste", "bildschirm", "cursor", "symbol", "programm"];
      const target = pickOne(words, Math.random);
      return {
        kind: "keyboard",
        mode: "type",
        prompt: `Tippe das Wort „${target}“ genau wie angezeigt in das Feld.`,
        targetText: target,
        feedback: {
          correct: `Richtig eingegeben: „${target}“.`,
          hint1: `Tippe genau die Buchstaben von „${target}“, ohne zusätzliche Zeichen.`,
          hint2: `Kontrolliere jeden Buchstaben einzeln mit der Vorlage „${target}“.`,
          demo: `So geht's: Buchstabe für Buchstabe „${target}“ eintippen.`,
        },
      };
    },
  },

  k_case: {
    generate(phase, rng) {
      const words = ["Klasse7B", "MeinOrdner", "PC-Raum", "WLAN-Zugang", "Team A", "Gruppe B"];
      const target = pickOne(words, rng);
      return {
        kind: "keyboard",
        mode: "case",
        prompt: `Tippe genau: „${target}“ (auf Groß- und Kleinschreibung achten).`,
        targetText: target,
        feedback: {
          correct: `Richtig – Groß- und Kleinschreibung stimmen genau.`,
          hint1: `Vergleiche jeden Buchstaben mit „${target}“: Manche müssen groß, andere klein sein.`,
          hint2: `Für Großbuchstaben kurz Shift gedrückt halten, während du die Taste drückst.`,
          demo: `So geht's: „${target}“ Zeichen für Zeichen eintippen, bei Großbuchstaben kurz Shift halten.`,
        },
      };
    },
  },

  k_space: {
    generate(phase, rng) {
      const phrases = ["Guten Morgen", "Meine Dateien", "Klasse 7 B", "Neuer Ordner", "Erste Stunde"];
      const target = pickOne(phrases, rng);
      return {
        kind: "keyboard",
        mode: "space",
        prompt: `Tippe genau: „${target}“ (auf Leerzeichen zwischen den Wörtern achten).`,
        targetText: target,
        feedback: {
          correct: `Richtig – die Leerzeichen zwischen den Wörtern stimmen.`,
          hint1: `Zwischen den Wörtern fehlt ein Leerzeichen. Nutze die lange Taste unten (Leertaste).`,
          hint2: `Vergleiche die Wortabstände genau mit „${target}“.`,
          demo: `So geht's: Wort tippen, Leertaste drücken, nächstes Wort tippen – bis „${target}“ steht.`,
        },
      };
    },
  },

  k_correct: {
    generate(phase, rng) {
      const pairs = [
        { target: "Hausaufgabe", prefill: "Hausaugfabe" },
        { target: "Ordner", prefill: "Ordnerr" },
        { target: "Stundenplan", prefill: "Studenplan" },
        { target: "Klassenliste", prefill: "Klassenlistee" },
      ];
      const chosen = pickOne(pairs, rng);
      return {
        kind: "keyboard",
        mode: "correct",
        prompt: `Im Feld steht „${chosen.prefill}“. Korrigiere es zu „${chosen.target}“ – nutze dafür Rücktaste oder Entf.`,
        targetText: chosen.target,
        prefill: chosen.prefill,
        feedback: {
          correct: `Richtig korrigiert zu „${chosen.target}“.`,
          hint1: `Setze den Cursor an die falsche Stelle und lösche mit Rücktaste (links) oder Entf (rechts).`,
          hint2: `Lösche nur die falschen Zeichen, nicht den ganzen Text, und ergänze die richtigen.`,
          demo: `So geht's: mit Rücktaste/Entf die falschen Zeichen entfernen, dann „${chosen.target}“ vervollständigen.`,
        },
      };
    },
  },

  k_enter: {
    generate(phase, rng) {
      const names = ["Notizen_neu", "Referat_v2", "Foto_bearbeitet", "Liste_final"];
      const target = pickOne(names, rng);
      return {
        kind: "keyboard",
        mode: "enter",
        prompt: `Tippe den neuen Namen „${target}“ und bestätige mit Enter.`,
        targetText: target,
        feedback: {
          correct: `Richtig – mit Enter bestätigt.`,
          hint1: `Nach dem Tippen musst du zusätzlich die Enter-Taste drücken, um zu bestätigen.`,
          hint2: `Tippe zuerst „${target}“ vollständig, dann Enter drücken.`,
          demo: `So geht's: „${target}“ eintippen, danach Enter drücken.`,
        },
      };
    },
  },

  k_esc: {
    generate(phase, rng) {
      const originals = ["Foto1.jpg", "Bericht.docx", "Tabelle.xlsx", "Skizze.png"];
      const original = pickOne(originals, rng);
      return {
        kind: "keyboard",
        mode: "esc",
        prompt: `Du hast aus Versehen das Umbenennen von „${original}“ gestartet. Brich ab, ohne etwas zu ändern (Esc).`,
        prefill: original,
        feedback: {
          correct: `Richtig abgebrochen – der Name „${original}“ blieb unverändert.`,
          hint1: `Drücke Esc, statt Enter oder woanders hinzuklicken.`,
          hint2: `Esc bricht die Aktion ab und stellt den ursprünglichen Namen „${original}“ wieder her.`,
          demo: `So geht's: einfach die Esc-Taste drücken, ohne den Text zu verändern.`,
        },
      };
    },
  },

  k_tab: {
    generate(phase, rng) {
      const sets = [
        [
          { id: "f1", label: 'Ordnername — genau eintippen: „Projekte“', value: "Projekte" },
          { id: "f2", label: 'Unterordner — genau eintippen: „Woche1“', value: "Woche1" },
          { id: "f3", label: 'Bestätigung — genau eintippen: „ok“', value: "ok" },
        ],
        [
          { id: "f1", label: 'Titel — genau eintippen: „Referat“', value: "Referat" },
          { id: "f2", label: 'Fach — genau eintippen: „Deutsch“', value: "Deutsch" },
          { id: "f3", label: 'Bestätigung — genau eintippen: „ok“', value: "ok" },
        ],
      ];
      const fields = pickOne(sets, rng);
      return {
        kind: "keyboard",
        mode: "tab",
        prompt: `Fülle alle drei Felder wie jeweils angegeben aus. Wechsle zwischen ihnen ausschließlich mit der Tab-Taste, nicht mit der Maus.`,
        fields,
        feedback: {
          correct: `Richtig – mit Tab durch alle Felder bewegt und ausgefüllt.`,
          hint1: `Drücke Tab, um zum nächsten Feld zu springen, statt es anzuklicken.`,
          hint2: `Fülle das erste Feld wie angegeben aus, drücke Tab, fülle das nächste aus, und so weiter.`,
          demo: `So geht's: Feld wie angegeben ausfüllen, Tab drücken, nächstes Feld ausfüllen, Tab drücken, letztes Feld ausfüllen.`,
        },
      };
    },
  },

  k_shift: {
    generate(phase, rng) {
      const letters = ["A", "B", "K", "M", "R", "S"];
      const target = pickOne(letters, rng);
      return {
        kind: "keyboard",
        mode: "case",
        prompt: `Tippe den Großbuchstaben „${target}“. Halte dazu kurz Shift gedrückt.`,
        targetText: target,
        feedback: {
          correct: `Richtig – mit Shift den Großbuchstaben „${target}“ getippt.`,
          hint1: `Halte Shift gedrückt, während du die Taste „${target}“ drückst.`,
          hint2: `Erst Shift-Taste unten halten, dann zusätzlich „${target}“ drücken, dann beide loslassen.`,
          demo: `So geht's: Shift gedrückt halten und dabei „${target}“ drücken.`,
        },
      };
    },
  },

  // ---------- Auswahl ----------
  s_single: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(3, 5, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Wähle genau „${target.name}“ aus.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig ausgewählt: „${target.name}“.`,
          hint1: `Klicke einmal genau auf „${target.name}“.`,
          hint2: `Nur ein einzelner Klick auf „${target.name}“ ist nötig.`,
          demo: `So geht's: einmal auf „${target.name}“ klicken.`,
        },
      };
    },
  },

  s_deselect: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(3, 5, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "select-deselect",
        prompt: `Wähle „${target.name}“ aus und hebe die Auswahl anschließend wieder auf.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig – Auswahl gesetzt und wieder aufgehoben.`,
          hint1: `Wähle zuerst „${target.name}“ mit einem Klick aus, klicke danach auf eine freie Fläche.`,
          hint2: `Ein Klick auf eine leere Stelle hebt jede Auswahl wieder auf.`,
          demo: `So geht's: „${target.name}“ anklicken (ausgewählt), dann auf freie Fläche klicken (aufgehoben).`,
        },
      };
    },
  },

  s_noncontig: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(4, 6, rng), rng });
      const count = randomInt(2, 3, rng);
      const expectedIds = pick(icons, count, rng).map((i) => i.id);
      return {
        kind: "desktop",
        mode: "select-noncontig",
        prompt: `Wähle genau diese ${count} Elemente gemeinsam aus: ${expectedIds
          .map((id) => icons.find((i) => i.id === id).name)
          .join(", ")}.`,
        icons,
        expectedIds,
        feedback: {
          correct: `Richtig – alle genannten Elemente gemeinsam ausgewählt.`,
          hint1: `Halte Strg gedrückt und klicke nacheinander jedes genannte Element an.`,
          hint2: `Erstes Element anklicken, dann Strg gedrückt halten und die weiteren dazu anklicken.`,
          demo: `So geht's: erstes Element anklicken, Strg halten, weitere Elemente dazuklicken.`,
        },
      };
    },
  },

  s_range: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(4, 5, rng), rng, row: true });
      const span = randomInt(2, Math.min(3, icons.length - 1), rng);
      const startIdx = randomInt(0, icons.length - 1 - span, rng);
      const endIdx = startIdx + span;
      const expectedIds = icons.slice(startIdx, endIdx + 1).map((i) => i.id);
      return {
        kind: "desktop",
        mode: "select-range",
        prompt: `Wähle die zusammenhängende Reihe von „${icons[startIdx].name}“ bis „${icons[endIdx].name}“ aus.`,
        icons,
        startId: icons[startIdx].id,
        endId: icons[endIdx].id,
        expectedIds,
        feedback: {
          correct: `Richtig – die ganze Reihe ist ausgewählt.`,
          hint1: `Klicke zuerst „${icons[startIdx].name}“ an, halte dann Shift gedrückt und klicke „${icons[endIdx].name}“ an.`,
          hint2: `Shift-Klick wählt automatisch alles dazwischen mit aus.`,
          demo: `So geht's: „${icons[startIdx].name}“ anklicken, Shift halten, „${icons[endIdx].name}“ anklicken.`,
        },
      };
    },
  },

  s_selectall: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(3, 4, rng), folderCount: randomInt(1, 2, rng), rng });
      return {
        kind: "desktop",
        mode: "select-all",
        prompt: `Wähle mit einer Tastenkombination alle Elemente auf einmal aus.`,
        icons,
        expectedIds: icons.map((i) => i.id),
        feedback: {
          correct: `Richtig – alle Elemente ausgewählt.`,
          hint1: `Es gibt eine Tastenkombination mit Strg für „alles auswählen“.`,
          hint2: `Halte Strg gedrückt und drücke zusätzlich die Taste A.`,
          demo: `So geht's: Strg+A drücken.`,
        },
      };
    },
  },

  // ---------- Tastenkombinationen ----------
  sc_copy: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(2, 3, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "copy",
        prompt: `Wähle „${target.name}“ aus und kopiere sie mit der Tastenkombination Strg+C.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig kopiert – „${target.name}“ liegt jetzt in der Zwischenablage.`,
          hint1: `Wähle zuerst „${target.name}“ mit einem Klick aus, drücke dann Strg+C.`,
          hint2: `Strg-Taste gedrückt halten und zusätzlich C drücken.`,
          demo: `So geht's: „${target.name}“ anklicken, dann Strg+C drücken.`,
        },
      };
    },
  },

  sc_cut: {
    generate(phase, rng) {
      const icons = buildIcons({ fileCount: randomInt(2, 3, rng), rng });
      const target = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "cut",
        prompt: `Wähle „${target.name}“ aus und schneide sie mit Strg+X aus.`,
        icons,
        targetId: target.id,
        feedback: {
          correct: `Richtig ausgeschnitten – „${target.name}“ wird beim nächsten Einfügen verschoben.`,
          hint1: `Wähle zuerst „${target.name}“ aus, drücke dann Strg+X.`,
          hint2: `Strg-Taste gedrückt halten und zusätzlich X drücken.`,
          demo: `So geht's: „${target.name}“ anklicken, dann Strg+X drücken.`,
        },
      };
    },
  },

  sc_paste: {
    generate(phase, rng) {
      const op = pickOne(["copy", "cut"], rng);
      const sourceName = pickOne(FILES, rng).name;
      const icons = buildIcons({ folderCount: randomInt(2, 3, rng), rng });
      const folder = pickOne(icons, rng);
      return {
        kind: "desktop",
        mode: "paste",
        prompt: `Du hast bereits „${sourceName}“ ${op === "copy" ? "kopiert" : "ausgeschnitten"}. Füge sie jetzt mit Strg+V in „${folder.name}“ ein.`,
        icons,
        clipboardPreset: { op, sourceName },
        targetFolderId: folder.id,
        feedback: {
          correct: `Richtig eingefügt – „${sourceName}“ liegt jetzt in „${folder.name}“.`,
          hint1: `Wähle zuerst den Ordner „${folder.name}“ aus, drücke dann Strg+V.`,
          hint2: `Strg-Taste gedrückt halten und zusätzlich V drücken, während „${folder.name}“ ausgewählt ist.`,
          demo: `So geht's: „${folder.name}“ anklicken, dann Strg+V drücken.`,
        },
      };
    },
  },

  sc_undo: {
    generate(phase, rng) {
      const file = pickOne(FILES, rng).name;
      const folder = pickOne(FOLDERS, rng);
      const icons = buildIcons({ fileCount: 1, folderCount: randomInt(1, 2, rng), rng });
      return {
        kind: "desktop",
        mode: "undo",
        prompt: `Gerade wurde „${file}“ nach „${folder}“ verschoben. Mach das mit Strg+Z rückgängig.`,
        icons,
        setupNote: `${file} → ${folder}`,
        feedback: {
          correct: `Richtig rückgängig gemacht.`,
          hint1: `Es gibt eine Tastenkombination mit Strg, um die letzte Aktion rückgängig zu machen.`,
          hint2: `Strg-Taste gedrückt halten und zusätzlich Z drücken.`,
          demo: `So geht's: Strg+Z drücken.`,
        },
      };
    },
  },
};
