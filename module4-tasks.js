import { shuffle, randomInt } from "./taskEngine.js";

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

const TREES = [
  {
    name: "Dieser PC",
    folders: [
      {
        name: "Dokumente",
        folders: [
          { name: "Schule", folders: [], files: ["Stundenplan.pdf"] },
          { name: "Vereine", folders: [], files: [] },
        ],
        files: ["Lebenslauf.docx"],
      },
      { name: "Bilder", folders: [{ name: "Urlaub", folders: [], files: ["Strand.jpg"] }], files: [] },
    ],
    files: [],
  },
  {
    name: "Dieser PC",
    folders: [
      {
        name: "Projekte",
        folders: [
          { name: "Woche1", folders: [], files: ["Plan.docx"] },
          { name: "Woche2", folders: [], files: [] },
        ],
        files: [],
      },
      { name: "Musik", folders: [], files: ["Lied.mp3"] },
    ],
    files: [],
  },
];

export const MODULE4_TASKS = {
  explorer_oeffnen: {
    generate() {
      return {
        kind: "window",
        mode: "start-launch",
        prompt: `Öffne den „Datei-Explorer“ über das Startmenü.`,
        apps: ["Datei-Explorer", "Taschenrechner", "Kalender", "Fotos"],
        appName: "Datei-Explorer",
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Suche „Datei-Explorer“ in der Liste und klicke einmal darauf.`,
          hint2: `Der Datei-Explorer ist eines der aufgelisteten Programme.`,
          demo: `So geht's: „Datei-Explorer“ in der Liste anklicken.`,
        },
      };
    },
  },

  dieser_pc_verstehen: {
    generate(phase, rng) {
      const options = shuffle(
        [
          { id: "correct", label: "Ein Überblick über alle Laufwerke, von dem aus man zu jedem Ordner gelangt" },
          { id: "d1", label: "Ein einzelnes Dokument auf dem Desktop" },
          { id: "d2", label: "Ein Programm zum Bearbeiten von Fotos" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Was ist „Dieser PC“ im Datei-Explorer?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig.`,
          hint1: `Denk an den Ausgangspunkt, von dem aus du überall hin navigieren kannst.`,
          hint2: `Es geht um Laufwerke und Speicherorte, nicht um eine einzelne Datei.`,
          demo: `„Dieser PC“ zeigt alle Laufwerke – der Ausgangspunkt für die Navigation.`,
        },
      };
    },
  },

  in_ordner_navigieren: {
    generate(phase, rng) {
      const tree = pickOne(TREES, rng);
      const target = tree.folders[0].name;
      return {
        kind: "explorer",
        mode: "enter",
        prompt: `Öffne den Ordner „${target}“.`,
        tree,
        startPath: [],
        targetPath: [target],
        feedback: {
          correct: `Richtig geöffnet.`,
          hint1: `Klicke auf den Ordner „${target}“.`,
          hint2: `Ein einzelner Klick genügt, um in den Ordner zu wechseln.`,
          demo: `So geht's: auf „${target}“ klicken.`,
        },
      };
    },
  },

  mehrere_ebenen_navigieren: {
    generate(phase, rng) {
      const tree = pickOne(TREES, rng);
      const level1 = tree.folders.find((f) => f.folders.length > 0);
      const level2 = level1.folders[0].name;
      return {
        kind: "explorer",
        mode: "enter",
        prompt: `Navigiere über „${level1.name}“ in den Ordner „${level2}“.`,
        tree,
        startPath: [],
        targetPath: [level1.name, level2],
        feedback: {
          correct: `Richtig – beide Ebenen erfolgreich durchquert.`,
          hint1: `Klicke zuerst „${level1.name}“, danach im neuen Inhalt „${level2}“.`,
          hint2: `Jeder Klick auf einen Ordner bringt dich eine Ebene tiefer.`,
          demo: `So geht's: „${level1.name}“ anklicken, dann „${level2}“ anklicken.`,
        },
      };
    },
  },

  adressleiste_lesen: {
    generate(phase, rng) {
      const sets = [
        { path: "Dieser PC › Dokumente › Schule", answer: "Schule" },
        { path: "Dieser PC › Projekte › Woche1", answer: "Woche1" },
        { path: "Dieser PC › Bilder › Urlaub", answer: "Urlaub" },
      ];
      const s = pickOne(sets, rng);
      const parts = s.path.split(" › ");
      const distractors = shuffle(parts.filter((p) => p !== s.answer), rng);
      const options = shuffle(
        [{ id: "correct", label: s.answer }, { id: "d1", label: distractors[0] }, { id: "d2", label: distractors[1] || "Dieser PC" }],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Die Adressleiste zeigt: „${s.path}“. In welchem Ordner befindest du dich gerade?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig: „${s.answer}“.`,
          hint1: `Der aktuelle Ordner steht ganz am Ende der Adressleiste, rechts.`,
          hint2: `Die Einträge davor sind übergeordnete Ordner, nicht der aktuelle.`,
          demo: `Der letzte Eintrag „${s.answer}“ ist der aktuelle Ordner.`,
        },
      };
    },
  },

  eine_ebene_zurueck: {
    generate(phase, rng) {
      const tree = pickOne(TREES, rng);
      const level1 = tree.folders[0].name;
      return {
        kind: "explorer",
        mode: "up",
        prompt: `Du bist im Ordner „${level1}“. Gehe eine Ebene zurück.`,
        tree,
        startPath: [level1],
        targetPath: [],
        feedback: {
          correct: `Richtig zurücknavigiert.`,
          hint1: `Nutze die Schaltfläche „Eine Ebene nach oben“.`,
          hint2: `Der Pfeil-Button oben links bringt dich zurück.`,
          demo: `So geht's: „Eine Ebene nach oben“ anklicken.`,
        },
      };
    },
  },

  zu_ordner_in_pfad_springen: {
    generate(phase, rng) {
      const tree = pickOne(TREES, rng);
      const level1 = tree.folders.find((f) => f.folders.length > 0);
      const level2 = level1.folders[0].name;
      return {
        kind: "explorer",
        mode: "breadcrumb",
        prompt: `Du bist im Ordner „${level2}“. Springe über die Adressleiste direkt zu „${level1.name}“.`,
        tree,
        startPath: [level1.name, level2],
        targetPath: [level1.name],
        feedback: {
          correct: `Richtig gesprungen.`,
          hint1: `Klicke in der Adressleiste direkt auf „${level1.name}“, nicht auf einen Ordner in der Liste.`,
          hint2: `Die Adressleiste oben zeigt anklickbare Stationen deines Pfads.`,
          demo: `So geht's: in der Adressleiste auf „${level1.name}“ klicken.`,
        },
      };
    },
  },
};
