import { shuffle, pick, randomInt } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

const SEARCH_FILES = ["Referat_Deutsch.docx", "Referat_Geschichte.docx", "Urlaubsfoto.jpg", "Stundenplan.pdf", "Einkaufsliste.txt"];

const SORT_FILE_SETS = [
  [
    { name: "Anmeldung.pdf", datum: "03.01.2025", groesse: "120 KB" },
    { name: "Bewerbung.docx", datum: "18.06.2025", groesse: "45 KB" },
    { name: "Video.mp4", datum: "22.02.2025", groesse: "850 MB" },
  ],
];

export const MODULE9_TASKS = {
  suchleiste_nutzen: {
    generate(phase, rng) {
      const target = pickOne(SEARCH_FILES, rng);
      const query = target.split(/[_.]/)[0].toLowerCase();
      return {
        kind: "explorer",
        mode: "search",
        prompt: `Suche über die Suchleiste nach „${query}“ und wähle „${target}“ aus.`,
        files: SEARCH_FILES,
        targetFile: target,
        feedback: {
          correct: `Richtig gefunden: „${target}“.`,
          hint1: `Tippe „${query}“ in das Suchfeld.`,
          hint2: `Klicke danach auf das passende Ergebnis „${target}“.`,
          demo: `So geht's: „${query}“ eintippen, dann „${target}“ anklicken.`,
        },
      };
    },
  },

  suchergebnis_auswaehlen: {
    generate(phase, rng) {
      const target = pickOne(SEARCH_FILES, rng);
      return {
        kind: "explorer",
        mode: "search",
        prompt: `Suche nach „referat“ und wähle genau „${target.startsWith("Referat") ? target : "Referat_Deutsch.docx"}“ aus (nicht das andere Referat).`,
        files: SEARCH_FILES,
        targetFile: target.startsWith("Referat") ? target : "Referat_Deutsch.docx",
        feedback: {
          correct: `Richtig ausgewählt.`,
          hint1: `Die Suche nach „referat“ findet mehrere Treffer – lies die Namen genau.`,
          hint2: `Achte auf den Teil nach dem Unterstrich im Dateinamen.`,
          demo: `Unter den Treffern ist die genannte Datei die richtige Wahl.`,
        },
      };
    },
  },

  nach_name_sortieren: {
    generate(phase, rng) {
      return {
        kind: "explorer",
        mode: "sort",
        sortBy: "name",
        files: pickOne(SORT_FILE_SETS, rng),
        prompt: `Sortiere die Liste nach Name.`,
        feedback: {
          correct: `Richtig nach Name sortiert.`,
          hint1: `Klicke auf die Schaltfläche „Name“.`,
          hint2: `Es gibt drei Sortier-Schaltflächen – wähle genau „Name“.`,
          demo: `So geht's: „Name“ anklicken.`,
        },
      };
    },
  },

  nach_datum_sortieren: {
    generate(phase, rng) {
      return {
        kind: "explorer",
        mode: "sort",
        sortBy: "datum",
        files: pickOne(SORT_FILE_SETS, rng),
        prompt: `Sortiere die Liste nach Datum.`,
        feedback: {
          correct: `Richtig nach Datum sortiert.`,
          hint1: `Klicke auf die Schaltfläche „Datum“.`,
          hint2: `Es gibt drei Sortier-Schaltflächen – wähle genau „Datum“.`,
          demo: `So geht's: „Datum“ anklicken.`,
        },
      };
    },
  },

  nach_groesse_sortieren: {
    generate(phase, rng) {
      return {
        kind: "explorer",
        mode: "sort",
        sortBy: "groesse",
        files: pickOne(SORT_FILE_SETS, rng),
        prompt: `Sortiere die Liste nach Größe.`,
        feedback: {
          correct: `Richtig nach Größe sortiert.`,
          hint1: `Klicke auf die Schaltfläche „Größe“.`,
          hint2: `Es gibt drei Sortier-Schaltflächen – wähle genau „Größe“.`,
          demo: `So geht's: „Größe“ anklicken.`,
        },
      };
    },
  },

  vorschau_nutzen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Die Vorschau nutzen, ohne die Datei zu öffnen" },
          { id: "d1", label: "Die Datei löschen und neu herunterladen" },
          { id: "d2", label: "Die Datei umbenennen" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Du willst kurz prüfen, ob eine Datei die richtige ist, ohne etwas zu verändern. Was ist am sinnvollsten?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Es gibt eine Möglichkeit, den Inhalt zu sehen, ohne das Programm vollständig zu öffnen.`,
          hint2: `Diese Möglichkeit verändert die Datei nicht.`,
          demo: `Die Vorschau zeigt den Inhalt an, ohne die Datei zu verändern oder vollständig zu öffnen.`,
        },
      };
    },
  },

  doppelte_dateien_erkennen: {
    generate(phase, rng) {
      const sets = [
        { a: "Referat.docx", b: "Referat (1).docx" },
        { a: "Urlaubsfoto.jpg", b: "Urlaubsfoto - Kopie.jpg" },
        { a: "Liste.xlsx", b: "Liste (2).xlsx" },
      ];
      const s = pickOne(sets, rng);
      const options = shuffle(
        [
          { id: "correct", label: `„${s.a}“ und „${s.b}“ sind wahrscheinlich doppelt` },
          { id: "d1", label: `„${s.a}“ ist beschädigt` },
          { id: "d2", label: `„${s.b}“ ist ein anderer Dateityp` },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `In einem Ordner liegen „${s.a}“ und „${s.b}“. Was fällt dir auf?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig erkannt.`,
          hint1: `Vergleiche die beiden Namen genau – bis auf einen Zusatz sind sie identisch.`,
          hint2: `Zusätze wie „(1)“ oder „Kopie“ entstehen oft beim zweiten Speichern derselben Datei.`,
          demo: `„${s.a}“ und „${s.b}“ unterscheiden sich nur durch einen Kopier-Zusatz – vermutlich doppelt.`,
        },
      };
    },
  },
};
