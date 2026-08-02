import { shuffle, randomInt } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

const DOC_NAMES = ["Bericht", "Referat", "Praesentation", "Uebersicht", "Protokoll"];
const FOLDERS = ["Dokumente", "Schule", "Projekte", "Bilder"];
const FILETYPES = ["Word-Dokument (.docx)", "PDF-Dokument (.pdf)", "Textdatei (.txt)"];

export const MODULE7_TASKS = {
  speichern_dialog_oeffnen: {
    generate() {
      return {
        kind: "dialog",
        mode: "button",
        title: "Datei",
        buttonLabel: "Speichern unter …",
        prompt: `Öffne den „Speichern unter“-Dialog.`,
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Klicke auf die Schaltfläche „Speichern unter …“.`,
          hint2: `Der Dialog öffnet sich über genau diese Schaltfläche.`,
          demo: `So geht's: „Speichern unter …“ anklicken.`,
        },
      };
    },
  },

  dateiname_eingeben_speichern: {
    generate(phase, rng) {
      const name = `${pickOne(DOC_NAMES, rng)}.docx`;
      return {
        kind: "dialog",
        mode: "filename-input",
        title: "Speichern unter",
        targetText: name,
        confirmLabel: "Speichern",
        prompt: `Gib den Dateinamen „${name}“ ein und speichere.`,
        feedback: {
          correct: `Richtig gespeichert als „${name}“.`,
          hint1: `Tippe genau „${name}“ in das Namensfeld.`,
          hint2: `Klicke danach auf „Speichern“, um zu bestätigen.`,
          demo: `So geht's: „${name}“ eintippen, dann „Speichern“ anklicken.`,
        },
      };
    },
  },

  speicherort_waehlen: {
    generate(phase, rng) {
      const target = pickOne(FOLDERS, rng);
      const items = shuffle(FOLDERS, rng);
      return {
        kind: "dialog",
        mode: "pick-one",
        title: "Speichern unter",
        items,
        targetItem: target,
        prompt: `Wähle „${target}“ als Speicherort aus.`,
        feedback: {
          correct: `Richtig – „${target}“ ausgewählt.`,
          hint1: `Klicke in der Liste auf „${target}“.`,
          hint2: `Es gibt mehrere Ordner zur Auswahl – achte auf den genannten Namen.`,
          demo: `So geht's: „${target}“ in der Liste anklicken.`,
        },
      };
    },
  },

  dateityp_waehlen: {
    generate(phase, rng) {
      const target = pickOne(FILETYPES, rng);
      const items = shuffle(FILETYPES, rng);
      return {
        kind: "dialog",
        mode: "pick-one",
        title: "Speichern unter",
        items,
        targetItem: target,
        prompt: `Wähle als Dateityp „${target}“ aus.`,
        feedback: {
          correct: `Richtig – „${target}“ ausgewählt.`,
          hint1: `Klicke in der Liste auf „${target}“.`,
          hint2: `Vergleiche die Bezeichnungen genau mit der Vorgabe.`,
          demo: `So geht's: „${target}“ in der Liste anklicken.`,
        },
      };
    },
  },

  datei_oeffnen_dialog: {
    generate(phase, rng) {
      const files = shuffle(
        DOC_NAMES.map((n) => `${n}.docx`),
        rng
      ).slice(0, 4);
      const target = pickOne(files, rng);
      return {
        kind: "dialog",
        mode: "pick-one",
        title: "Öffnen",
        items: files,
        targetItem: target,
        prompt: `Wähle im Öffnen-Dialog die Datei „${target}“ aus.`,
        feedback: {
          correct: `Richtig geöffnet: „${target}“.`,
          hint1: `Klicke in der Liste auf „${target}“.`,
          hint2: `Vergleiche die Dateinamen genau miteinander.`,
          demo: `So geht's: „${target}“ in der Liste anklicken.`,
        },
      };
    },
  },

  ungespeicherte_aenderungen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Es gibt Änderungen, die noch nicht gespeichert wurden" },
          { id: "d1", label: "Die Datei ist beschädigt" },
          { id: "d2", label: "Die Datei ist schreibgeschützt" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Im Fenstertitel steht „Bericht.docx*“ mit einem Stern. Was bedeutet das?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Der Stern ist ein Hinweis-Symbol, keine Fehlermeldung.`,
          hint2: `Er verschwindet normalerweise, sobald du speicherst.`,
          demo: `Ein Stern/Punkt im Titel zeigt ungespeicherte Änderungen an.`,
        },
      };
    },
  },

  autosave_vs_manuell: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Bei automatischem Speichern musst du selbst nichts tun, bei manuellem schon" },
          { id: "d1", label: "Automatisches Speichern gibt es nur bei Fotos" },
          { id: "d2", label: "Manuelles Speichern ist immer schneller" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Was unterscheidet automatisches von manuellem Speichern?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Denk daran, wer bei welcher Variante aktiv werden muss.`,
          hint2: `Bei manuellem Speichern brauchst du einen bewussten Klick auf „Speichern“.`,
          demo: `Automatisches Speichern läuft von selbst, manuelles braucht deinen Klick.`,
        },
      };
    },
  },
};
