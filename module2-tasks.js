import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

const APP_NAMES = ["Taschenrechner", "Editor", "Datei-Explorer", "Kalender", "Fotos", "Einstellungen", "Musik-Player"];
const FILES = [
  { name: "Hausaufgabe.docx", ext: "docx" },
  { name: "Foto_Ausflug.jpg", ext: "jpg" },
  { name: "Notizen.txt", ext: "txt" },
];
const FOLDERS = ["Deutsch", "Mathe", "Fotos"];

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

function buildDesktopIcons({ fileCount = 0, folderCount = 0, includeTrash = false, rng = Math.random }) {
  const files = pick(FILES, fileCount, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
  const folders = pick(FOLDERS, folderCount, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
  const all = [...files, ...folders];
  if (includeTrash) all.push({ id: "trash", name: "Papierkorb", type: "trash" });
  const shuffled = shuffle(all, rng);
  const positions = gridPositions(shuffled.length);
  return shuffled.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

export const MODULE2_TASKS = {
  // ---------- Desktop ----------
  desktop_symbole: {
    generate(phase, rng) {
      const icons = buildDesktopIcons({ fileCount: randomInt(2, 3, rng), folderCount: 1, includeTrash: true, rng });
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf das Papierkorb-Symbol.`,
        icons,
        targetId: "trash",
        feedback: {
          correct: `Richtig – das ist der Papierkorb.`,
          hint1: `Der Papierkorb sieht aus wie ein kleiner Mülleimer.`,
          hint2: `Suche das Symbol mit den senkrechten Streifen, das an einen Mülleimer erinnert.`,
          demo: `So geht's: einmal auf das Papierkorb-Symbol klicken.`,
        },
      };
    },
  },

  // ---------- Startmenü ----------
  start_oeffnen: {
    generate() {
      return {
        kind: "window",
        mode: "start-open",
        prompt: `Öffne das Startmenü.`,
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Klicke unten links auf die Schaltfläche „Start“.`,
          hint2: `Das Startmenü öffnet sich über die Start-Schaltfläche in der Taskleiste.`,
          demo: `So geht's: einmal auf „Start“ unten links klicken.`,
        },
      };
    },
  },

  start_programm: {
    generate(phase, rng) {
      const apps = pick(APP_NAMES, 4, rng);
      const target = pickOne(apps, rng);
      return {
        kind: "window",
        mode: "start-launch",
        prompt: `Starte das Programm „${target}“ über das geöffnete Startmenü.`,
        apps,
        appName: target,
        feedback: {
          correct: `Richtig gestartet: „${target}“.`,
          hint1: `Suche „${target}“ in der Liste und klicke einmal darauf.`,
          hint2: `Die Liste zeigt alle installierten Programme – „${target}“ ist eines davon.`,
          demo: `So geht's: „${target}“ in der Liste anklicken.`,
        },
      };
    },
  },

  // ---------- Taskleiste ----------
  tl_fenster_erkennen: {
    generate(phase, rng) {
      const apps = pick(APP_NAMES, 3, rng);
      const target = pickOne(apps, rng);
      return {
        kind: "window",
        mode: "taskbar-find",
        prompt: `„${target}“ ist gerade geöffnet. Klicke in der Taskleiste auf das passende Symbol, um dorthin zu wechseln.`,
        apps,
        appName: target,
        feedback: {
          correct: `Richtig – „${target}“ war in der Taskleiste zu finden.`,
          hint1: `Jedes offene Programm zeigt ein eigenes Symbol in der Taskleiste.`,
          hint2: `Fahre mit der Maus über die Symbole, der Name „${target}“ steht dabei.`,
          demo: `So geht's: das Symbol von „${target}“ in der Taskleiste anklicken.`,
        },
      };
    },
  },

  tl_uhrzeit: {
    generate(phase, rng) {
      const hour = randomInt(6, 21, rng);
      const minute = pickOne(["00", "15", "30", "45"], rng);
      const correctTime = `${String(hour).padStart(2, "0")}:${minute}`;
      const distractors = shuffle(
        [0, 1, 2, 3]
          .map((h) => `${String((hour + h + 1) % 24).padStart(2, "0")}:${minute}`)
          .filter((t) => t !== correctTime),
        rng
      ).slice(0, 2);
      const options = shuffle(
        [
          { id: "correct", label: correctTime },
          { id: "d1", label: distractors[0] },
          { id: "d2", label: distractors[1] },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welche Uhrzeit zeigt die Taskleiste gerade an?`,
        visual: `<div class="fake-taskbar-clock">${correctTime}</div>`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig abgelesen: ${correctTime}.`,
          hint1: `Die Uhrzeit steht rechts in der Taskleiste, ganz oben in der Anzeige.`,
          hint2: `Vergleiche die angezeigten Ziffern genau mit den Antwortmöglichkeiten.`,
          demo: `Die Taskleiste zeigt „${correctTime}“ an – das ist die richtige Antwort.`,
        },
      };
    },
  },

  // ---------- Fenster ----------
  fenster_schliessen: {
    generate(phase, rng) {
      const title = pickOne(APP_NAMES, rng);
      return {
        kind: "window",
        mode: "win-close",
        prompt: `Schließe das Fenster „${title}“ vollständig.`,
        windowTitle: title,
        feedback: {
          correct: `Richtig geschlossen.`,
          hint1: `Nutze das Kreuz (✕) oben rechts in der Titelleiste.`,
          hint2: `Von den drei Schaltflächen ist das Kreuz ganz rechts zum Schließen.`,
          demo: `So geht's: auf das Kreuz (✕) oben rechts klicken.`,
        },
      };
    },
  },

  fenster_minimieren: {
    generate(phase, rng) {
      const title = pickOne(APP_NAMES, rng);
      return {
        kind: "window",
        mode: "win-minimize",
        prompt: `Minimiere das Fenster „${title}“ in die Taskleiste.`,
        windowTitle: title,
        feedback: {
          correct: `Richtig minimiert.`,
          hint1: `Nutze das Minus-Symbol (–) in der Titelleiste.`,
          hint2: `Das Minus-Symbol ist die linke der drei Schaltflächen.`,
          demo: `So geht's: auf das Minus-Symbol (–) klicken.`,
        },
      };
    },
  },

  fenster_maximieren: {
    generate(phase, rng) {
      const title = pickOne(APP_NAMES, rng);
      return {
        kind: "window",
        mode: "win-maximize",
        prompt: `Vergrößere das Fenster „${title}“ auf Bildschirmgröße.`,
        windowTitle: title,
        feedback: {
          correct: `Richtig maximiert.`,
          hint1: `Nutze das Quadrat-Symbol (▢) in der Titelleiste.`,
          hint2: `Das Quadrat-Symbol ist die mittlere der drei Schaltflächen.`,
          demo: `So geht's: auf das Quadrat-Symbol (▢) klicken.`,
        },
      };
    },
  },

  fenster_verschieben: {
    generate(phase, rng) {
      const title = pickOne(APP_NAMES, rng);
      return {
        kind: "window",
        mode: "win-drag",
        prompt: `Ziehe das Fenster „${title}“ an seiner Titelleiste in den markierten Zielbereich.`,
        windowTitle: title,
        feedback: {
          correct: `Richtig verschoben.`,
          hint1: `Halte die Titelleiste (oben im Fenster) mit der Maus gedrückt und ziehe sie.`,
          hint2: `Maustaste auf der Titelleiste drücken, gedrückt halten, in den Zielbereich ziehen, loslassen.`,
          demo: `So geht's: Titelleiste anklicken und halten, in den Zielbereich ziehen, loslassen.`,
        },
      };
    },
  },

  // ---------- Papierkorb ----------
  pk_oeffnen: {
    generate(phase, rng) {
      const icons = buildDesktopIcons({ fileCount: randomInt(1, 2, rng), folderCount: 1, includeTrash: true, rng });
      return {
        kind: "desktop",
        mode: "dblclick",
        prompt: `Öffne den Papierkorb mit einem Doppelklick.`,
        icons,
        targetId: "trash",
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Du brauchst zwei schnelle Klicks kurz hintereinander auf den Papierkorb.`,
          hint2: `Doppelklicke genau auf das Papierkorb-Symbol.`,
          demo: `So geht's: zweimal schnell auf den Papierkorb klicken.`,
        },
      };
    },
  },

  pk_leeren: {
    generate(phase, rng) {
      const icons = buildDesktopIcons({ fileCount: randomInt(1, 2, rng), folderCount: 1, includeTrash: true, rng });
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "empty", label: "Leeren" },
        { id: "properties", label: "Eigenschaften" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Öffne mit Rechtsklick das Kontextmenü des Papierkorbs und wähle „Leeren“.`,
        icons,
        targetId: "trash",
        menuOptions,
        correctOptionId: "empty",
        feedback: {
          correct: `Richtig – der Papierkorb wurde geleert.`,
          hint1: `Klicke mit der rechten statt der linken Maustaste auf den Papierkorb.`,
          hint2: `Wähle im Menü genau den Eintrag „Leeren“.`,
          demo: `So geht's: rechte Maustaste auf den Papierkorb, dann „Leeren“ anklicken.`,
        },
      };
    },
  },
};
