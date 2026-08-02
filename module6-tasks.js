import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

const FOLDER_NAMES = ["Schule", "Fotos", "Musik", "Projekte", "Dokumente"];
const FILE_NAMES = [
  { name: "Notizen.txt", ext: "txt" },
  { name: "Referat.docx", ext: "docx" },
  { name: "Uebersicht.xlsx", ext: "xlsx" },
];

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

function buildIcons({ folderCount = 1, fileCount = 2, rng = Math.random }) {
  const folders = pick(FOLDER_NAMES, folderCount, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
  const files = pick(FILE_NAMES, fileCount, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
  const all = shuffle([...folders, ...files], rng);
  const positions = gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

export const MODULE6_TASKS = {
  datei_erstellen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 1, fileCount: 1, rng });
      const menuOptions = [
        { id: "new-folder", label: "Neuer Ordner" },
        { id: "new-file", label: "Neue Textdatei" },
        { id: "paste", label: "Einfügen" },
      ];
      return {
        kind: "desktop",
        mode: "create-item",
        prompt: `Erstelle über das Kontextmenü einer freien Fläche eine neue Textdatei.`,
        icons,
        menuOptions,
        correctOptionId: "new-file",
        feedback: {
          correct: `Richtig – eine neue Textdatei wurde angelegt.`,
          hint1: `Rechtsklicke auf eine freie, leere Stelle (nicht auf ein Symbol).`,
          hint2: `Wähle im Menü genau „Neue Textdatei“, nicht „Neuer Ordner“.`,
          demo: `So geht's: Rechtsklick auf freie Fläche, dann „Neue Textdatei“ anklicken.`,
        },
      };
    },
  },

  datei_umbenennen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 1, fileCount: 2, rng });
      const target = icons.find((i) => i.type === "file");
      const newBase = pickOne(["Endversion", "Kopie", "Ueberarbeitet", "Final"], rng);
      const newName = `${newBase}.${target.ext}`;
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "rename", label: "Umbenennen" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rename",
        prompt: `Benenne die Datei „${target.name}“ in „${newName}“ um.`,
        icons,
        targetId: target.id,
        targetName: newName,
        menuOptions,
        correctOptionId: "rename",
        feedback: {
          correct: `Richtig umbenannt in „${newName}“.`,
          hint1: `Rechtsklicke auf „${target.name}“ und wähle „Umbenennen“.`,
          hint2: `Tippe danach genau „${newName}“ (inklusive Endung) und bestätige mit Enter.`,
          demo: `So geht's: Rechtsklick auf „${target.name}“, „Umbenennen“, „${newName}“ eintippen, Enter.`,
        },
      };
    },
  },

  datei_kopieren_menue: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 1, fileCount: 2, rng });
      const target = icons.find((i) => i.type === "file");
      const menuOptions = [
        { id: "copy", label: "Kopieren" },
        { id: "cut", label: "Ausschneiden" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Kopiere die Datei „${target.name}“ über das Kontextmenü.`,
        icons,
        targetId: target.id,
        menuOptions,
        correctOptionId: "copy",
        feedback: {
          correct: `Richtig – „${target.name}“ liegt jetzt in der Zwischenablage.`,
          hint1: `Rechtsklicke auf „${target.name}“.`,
          hint2: `Wähle im Menü genau „Kopieren“, nicht „Ausschneiden“.`,
          demo: `So geht's: Rechtsklick auf „${target.name}“, dann „Kopieren“.`,
        },
      };
    },
  },

  datei_verschieben: {
    generate(phase, rng) {
      const folder = pickOne(FOLDER_NAMES, rng);
      const file = pickOne(FILE_NAMES, rng);
      const decoyFolder = pickOne(
        FOLDER_NAMES.filter((f) => f !== folder),
        rng
      );
      const icons = shuffle(
        [
          { id: "f0", name: file.name, type: "file", ext: file.ext },
          { id: "d0", name: folder, type: "folder" },
          { id: "d1", name: decoyFolder, type: "folder" },
        ],
        rng
      );
      const positions = gridPositions(icons.length);
      const withPos = icons.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
      return {
        kind: "desktop",
        mode: "dragdrop",
        prompt: `Ziehe die Datei „${file.name}“ in den Ordner „${folder}“.`,
        icons: withPos,
        fileId: "f0",
        folderId: "d0",
        feedback: {
          correct: `Richtig verschoben – „${file.name}“ liegt jetzt in „${folder}“.`,
          hint1: `Halte die Maustaste über „${file.name}“ gedrückt und ziehe sie zu „${folder}“.`,
          hint2: `Maustaste drücken, gedrückt halten, bis über „${folder}“, dann loslassen.`,
          demo: `So geht's: „${file.name}“ anklicken und halten, zu „${folder}“ ziehen, loslassen.`,
        },
      };
    },
  },

  datei_loeschen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 1, fileCount: 2, rng });
      const target = icons.find((i) => i.type === "file");
      const menuOptions = [
        { id: "rename", label: "Umbenennen" },
        { id: "delete", label: "Löschen" },
        { id: "properties", label: "Eigenschaften" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Lösche die Datei „${target.name}“.`,
        icons,
        targetId: target.id,
        menuOptions,
        correctOptionId: "delete",
        feedback: {
          correct: `Richtig – „${target.name}“ wurde in den Papierkorb verschoben.`,
          hint1: `Rechtsklicke auf „${target.name}“.`,
          hint2: `Wähle im Menü genau „Löschen“.`,
          demo: `So geht's: Rechtsklick auf „${target.name}“, dann „Löschen“.`,
        },
      };
    },
  },

  datei_wiederherstellen: {
    generate(phase, rng) {
      const target = pickOne(FILE_NAMES, rng);
      const icons = [{ id: "f0", name: target.name, type: "file", ext: target.ext, col: 0, row: 0 }];
      const menuOptions = [
        { id: "restore", label: "Wiederherstellen" },
        { id: "delete", label: "Endgültig löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Die Datei „${target.name}“ liegt im Papierkorb. Stelle sie wieder her.`,
        icons,
        targetId: "f0",
        menuOptions,
        correctOptionId: "restore",
        feedback: {
          correct: `Richtig – „${target.name}“ ist wiederhergestellt.`,
          hint1: `Rechtsklicke auf „${target.name}“ im Papierkorb.`,
          hint2: `Wähle im Menü genau „Wiederherstellen“.`,
          demo: `So geht's: Rechtsklick auf „${target.name}“, dann „Wiederherstellen“.`,
        },
      };
    },
  },
};
