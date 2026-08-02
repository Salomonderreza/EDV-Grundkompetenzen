import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

const DOWNLOAD_FILES = [
  { name: "Arbeitsblatt.pdf", ext: "pdf" },
  { name: "Formular.pdf", ext: "pdf" },
  { name: "Bild.jpg", ext: "jpg" },
  { name: "Programm-Setup.exe", ext: "exe" },
];

export const MODULE8_TASKS = {
  download_button_klicken: {
    generate(phase, rng) {
      const file = pickOne(DOWNLOAD_FILES, rng);
      return {
        kind: "dialog",
        mode: "button",
        title: file.name,
        buttonLabel: "Herunterladen",
        prompt: `Lade die Datei „${file.name}“ herunter.`,
        feedback: {
          correct: `Richtig heruntergeladen.`,
          hint1: `Klicke auf die Schaltfläche „Herunterladen“.`,
          hint2: `Es gibt genau einen Download-Button auf dieser Seite.`,
          demo: `So geht's: „Herunterladen“ anklicken.`,
        },
      };
    },
  },

  download_ordner_finden: {
    generate(phase, rng) {
      const target = pickOne(DOWNLOAD_FILES, rng);
      const others = pick(
        DOWNLOAD_FILES.filter((f) => f.name !== target.name),
        2,
        rng
      );
      const icons = shuffle([target, ...others], rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
      const positions = gridPositions(icons.length);
      const withPos = icons.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Finde im Downloads-Ordner die Datei „${target.name}“.`,
        icons: withPos,
        targetId: withPos.find((i) => i.name === target.name).id,
        feedback: {
          correct: `Richtig gefunden: „${target.name}“.`,
          hint1: `Vergleiche die Dateinamen im Downloads-Ordner genau miteinander.`,
          hint2: `Achte auch auf die Dateiendung, nicht nur den Anfang des Namens.`,
          demo: `So geht's: auf „${target.name}“ klicken.`,
        },
      };
    },
  },

  upload_dialog_oeffnen: {
    generate() {
      return {
        kind: "dialog",
        mode: "button",
        title: "Datei hochladen",
        buttonLabel: "Datei auswählen",
        prompt: `Öffne den Dialog zur Auswahl einer hochzuladenden Datei.`,
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Klicke auf „Datei auswählen“.`,
          hint2: `Diese Schaltfläche öffnet das Auswahlfenster.`,
          demo: `So geht's: „Datei auswählen“ anklicken.`,
        },
      };
    },
  },

  datei_fuer_upload_auswaehlen: {
    generate(phase, rng) {
      const files = shuffle(
        DOWNLOAD_FILES.map((f) => f.name),
        rng
      );
      const target = pickOne(files, rng);
      return {
        kind: "dialog",
        mode: "pick-one",
        title: "Datei auswählen",
        items: files,
        targetItem: target,
        prompt: `Wähle die Datei „${target}“ für den Upload aus.`,
        feedback: {
          correct: `Richtig ausgewählt: „${target}“.`,
          hint1: `Klicke in der Liste auf „${target}“.`,
          hint2: `Vergleiche die Dateinamen genau miteinander.`,
          demo: `So geht's: „${target}“ in der Liste anklicken.`,
        },
      };
    },
  },

  upload_bestaetigen: {
    generate() {
      return {
        kind: "dialog",
        mode: "button",
        title: "Upload",
        buttonLabel: "Hochladen",
        prompt: `Bestätige den Upload der ausgewählten Datei.`,
        feedback: {
          correct: `Richtig bestätigt – die Datei wird hochgeladen.`,
          hint1: `Klicke auf die Schaltfläche „Hochladen“.`,
          hint2: `Erst der Klick auf „Hochladen“ startet die Übertragung.`,
          demo: `So geht's: „Hochladen“ anklicken.`,
        },
      };
    },
  },

  ladebalken_verstehen: {
    generate(phase, rng) {
      const percent = pickOne([25, 60, 100], rng);
      const options = shuffle(
        percent === 100
          ? [
              { id: "correct", label: "Die Übertragung ist abgeschlossen" },
              { id: "d1", label: "Die Übertragung hat gerade erst begonnen" },
              { id: "d2", label: "Es ist ein Fehler aufgetreten" },
            ]
          : [
              { id: "correct", label: "Die Übertragung läuft noch und ist noch nicht fertig" },
              { id: "d1", label: "Die Übertragung ist bereits abgeschlossen" },
              { id: "d2", label: "Die Datei wurde gelöscht" },
            ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Der Ladebalken zeigt „${percent} %“ an. Was bedeutet das?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Denk daran, was 0 % und was 100 % bedeuten.`,
          hint2: `Der Balken zeigt den Fortschritt der Übertragung an.`,
          demo:
            percent === 100
              ? `100 % bedeutet: die Übertragung ist fertig.`
              : `${percent} % bedeutet: die Übertragung läuft noch.`,
        },
      };
    },
  },
};
