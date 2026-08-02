import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

const FILES = [
  { name: "Referat.docx", ext: "docx", type: "file" },
  { name: "Urlaubsfoto.jpg", ext: "jpg", type: "file" },
  { name: "Musik.mp3", ext: "mp3", type: "file" },
];
const ZIP_NAMES = ["Unterlagen.zip", "Fotos.zip", "Projekt.zip"];

function buildIcons({ extraCount = 2, special, rng = Math.random }) {
  const extras = pick(FILES, extraCount, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: f.type, ext: f.ext }));
  const all = shuffle([special, ...extras], rng);
  const positions = gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

export const MODULE10_TASKS = {
  zip_erkennen: {
    generate(phase, rng) {
      const zipName = pickOne(ZIP_NAMES, rng);
      const icons = buildIcons({ extraCount: 3, special: { id: "z0", name: zipName, type: "zip" }, rng });
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf die ZIP-Datei.`,
        icons,
        targetId: "z0",
        feedback: {
          correct: `Richtig – „${zipName}“ ist die ZIP-Datei.`,
          hint1: `Die ZIP-Datei zeigt kleine Reißverschluss-Striche auf dem Symbol und die Endung „ZIP“.`,
          hint2: `Vergleiche die Endungen aller Dateien miteinander.`,
          demo: `So geht's: auf „${zipName}“ klicken.`,
        },
      };
    },
  },

  zip_entpacken: {
    generate(phase, rng) {
      const zipName = pickOne(ZIP_NAMES, rng);
      const icons = buildIcons({ extraCount: 2, special: { id: "z0", name: zipName, type: "zip" }, rng });
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "extract", label: "Alle extrahieren …" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Entpacke die ZIP-Datei „${zipName}“.`,
        icons,
        targetId: "z0",
        menuOptions,
        correctOptionId: "extract",
        feedback: {
          correct: `Richtig – „${zipName}“ wurde entpackt.`,
          hint1: `Rechtsklicke auf „${zipName}“.`,
          hint2: `Wähle im Menü genau „Alle extrahieren …“.`,
          demo: `So geht's: Rechtsklick auf „${zipName}“, dann „Alle extrahieren …“.`,
        },
      };
    },
  },

  zip_erstellen: {
    generate(phase, rng) {
      const file = pickOne(FILES, rng);
      const icons = buildIcons({ extraCount: 2, special: { id: "f9", name: file.name, type: "file", ext: file.ext }, rng });
      const menuOptions = [
        { id: "copy", label: "Kopieren" },
        { id: "compress", label: "Senden an → ZIP-komprimierter Ordner" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Verpacke die Datei „${file.name}“ in eine neue ZIP-Datei.`,
        icons,
        targetId: "f9",
        menuOptions,
        correctOptionId: "compress",
        feedback: {
          correct: `Richtig – „${file.name}“ wurde als ZIP-Datei verpackt.`,
          hint1: `Rechtsklicke auf „${file.name}“.`,
          hint2: `Wähle im Menü genau „Senden an → ZIP-komprimierter Ordner“.`,
          demo: `So geht's: Rechtsklick auf „${file.name}“, dann „Senden an → ZIP-komprimierter Ordner“.`,
        },
      };
    },
  },

  usb_erkennen: {
    generate(phase, rng) {
      const icons = buildIcons({ extraCount: 3, special: { id: "u0", name: "USB-Stick (E:)", type: "usb" }, rng });
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf den USB-Stick.`,
        icons,
        targetId: "u0",
        feedback: {
          correct: `Richtig – das ist der USB-Stick.`,
          hint1: `Der USB-Stick hat ein eigenes, längliches Laufwerk-Symbol.`,
          hint2: `Er trägt zusätzlich einen Laufwerksbuchstaben wie „(E:)“.`,
          demo: `So geht's: auf „USB-Stick (E:)“ klicken.`,
        },
      };
    },
  },

  usb_oeffnen: {
    generate(phase, rng) {
      const icons = buildIcons({ extraCount: 2, special: { id: "u0", name: "USB-Stick (E:)", type: "usb" }, rng });
      return {
        kind: "desktop",
        mode: "dblclick",
        prompt: `Öffne den USB-Stick mit einem Doppelklick.`,
        icons,
        targetId: "u0",
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Du brauchst zwei schnelle Klicks auf den USB-Stick.`,
          hint2: `Doppelklicke genau auf „USB-Stick (E:)“.`,
          demo: `So geht's: zweimal schnell auf den USB-Stick klicken.`,
        },
      };
    },
  },

  usb_sicher_entfernen: {
    generate(phase, rng) {
      const icons = buildIcons({ extraCount: 2, special: { id: "u0", name: "USB-Stick (E:)", type: "usb" }, rng });
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "eject", label: "Auswerfen" },
        { id: "properties", label: "Eigenschaften" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Entferne den USB-Stick sicher.`,
        icons,
        targetId: "u0",
        menuOptions,
        correctOptionId: "eject",
        feedback: {
          correct: `Richtig – der USB-Stick kann jetzt sicher abgezogen werden.`,
          hint1: `Rechtsklicke auf den USB-Stick.`,
          hint2: `Wähle im Menü genau „Auswerfen“.`,
          demo: `So geht's: Rechtsklick auf den USB-Stick, dann „Auswerfen“.`,
        },
      };
    },
  },

  datentraeger_unterscheiden: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Cloud-Speicher liegt im Internet, USB-Stick und Festplatte sind physische Geräte" },
          { id: "d1", label: "Alle drei speichern die Daten am selben Ort" },
          { id: "d2", label: "Cloud-Speicher gibt es nur für Fotos" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Was unterscheidet Cloud-Speicher von USB-Stick und interner Festplatte?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Überlege, wo die Daten physisch liegen.`,
          hint2: `Ein USB-Stick und eine Festplatte kannst du anfassen – Cloud-Speicher nicht.`,
          demo: `Cloud-Speicher liegt auf Servern im Internet, die anderen beiden sind Geräte bei dir.`,
        },
      };
    },
  },
};
