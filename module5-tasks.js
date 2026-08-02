import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

const FOLDER_NAMES = ["Schule", "Fotos", "Musik", "Projekte", "Dokumente", "Sport", "Archiv"];
const FILE_NAMES = [
  { name: "Notizen.txt", ext: "txt" },
  { name: "Referat.docx", ext: "docx" },
];

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

function buildIcons({ folderCount = 2, fileCount = 1, rng = Math.random }) {
  const folders = pick(FOLDER_NAMES, folderCount, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
  const files = pick(FILE_NAMES, fileCount, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
  const all = shuffle([...folders, ...files], rng);
  const positions = gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

export const MODULE5_TASKS = {
  ordner_erstellen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 2, fileCount: 1, rng });
      const menuOptions = [
        { id: "new-folder", label: "Neuer Ordner" },
        { id: "new-file", label: "Neue Textdatei" },
        { id: "paste", label: "Einfügen" },
      ];
      return {
        kind: "desktop",
        mode: "create-item",
        prompt: `Erstelle über das Kontextmenü einer freien Fläche einen neuen Ordner.`,
        icons,
        menuOptions,
        correctOptionId: "new-folder",
        feedback: {
          correct: `Richtig – ein neuer Ordner wurde angelegt.`,
          hint1: `Rechtsklicke auf eine freie, leere Stelle (nicht auf ein Symbol).`,
          hint2: `Wähle im Menü genau „Neuer Ordner“.`,
          demo: `So geht's: Rechtsklick auf freie Fläche, dann „Neuer Ordner“ anklicken.`,
        },
      };
    },
  },

  ordner_umbenennen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 2, fileCount: 1, rng });
      const target = icons.find((i) => i.type === "folder");
      const newName = pickOne(
        FOLDER_NAMES.filter((n) => n !== target.name),
        rng
      );
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "rename", label: "Umbenennen" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rename",
        prompt: `Benenne den Ordner „${target.name}“ in „${newName}“ um.`,
        icons,
        targetId: target.id,
        targetName: newName,
        menuOptions,
        correctOptionId: "rename",
        feedback: {
          correct: `Richtig umbenannt in „${newName}“.`,
          hint1: `Rechtsklicke auf „${target.name}“ und wähle „Umbenennen“.`,
          hint2: `Tippe danach genau „${newName}“ und bestätige mit Enter.`,
          demo: `So geht's: Rechtsklick auf „${target.name}“, „Umbenennen“, „${newName}“ eintippen, Enter.`,
        },
      };
    },
  },

  ordner_kopieren_menue: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 2, fileCount: 1, rng });
      const target = icons.find((i) => i.type === "folder");
      const menuOptions = [
        { id: "copy", label: "Kopieren" },
        { id: "cut", label: "Ausschneiden" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Kopiere den Ordner „${target.name}“ über das Kontextmenü.`,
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

  ordner_verschieben: {
    generate(phase, rng) {
      const folders = pick(FOLDER_NAMES, 3, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
      const icons = shuffle(folders, rng);
      const positions = gridPositions(icons.length);
      const withPos = icons.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
      const [source, dest] = withPos;
      return {
        kind: "desktop",
        mode: "dragdrop",
        prompt: `Ziehe den Ordner „${source.name}“ in den Ordner „${dest.name}“.`,
        icons: withPos,
        fileId: source.id,
        folderId: dest.id,
        feedback: {
          correct: `Richtig verschoben – „${source.name}“ liegt jetzt in „${dest.name}“.`,
          hint1: `Halte die Maustaste über „${source.name}“ gedrückt und ziehe ihn zu „${dest.name}“.`,
          hint2: `Maustaste drücken, gedrückt halten, bis über „${dest.name}“, dann loslassen.`,
          demo: `So geht's: „${source.name}“ anklicken und halten, zu „${dest.name}“ ziehen, loslassen.`,
        },
      };
    },
  },

  ordner_loeschen: {
    generate(phase, rng) {
      const icons = buildIcons({ folderCount: 2, fileCount: 1, rng });
      const target = icons.find((i) => i.type === "folder");
      const menuOptions = [
        { id: "rename", label: "Umbenennen" },
        { id: "delete", label: "Löschen" },
        { id: "properties", label: "Eigenschaften" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Lösche den Ordner „${target.name}“.`,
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

  ordner_wiederherstellen: {
    generate(phase, rng) {
      const target = pickOne(FOLDER_NAMES, rng);
      const icons = [{ id: "d0", name: target, type: "folder", col: 0, row: 0 }];
      const menuOptions = [
        { id: "restore", label: "Wiederherstellen" },
        { id: "delete", label: "Endgültig löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Der Ordner „${target}“ liegt im Papierkorb. Stelle ihn wieder her.`,
        icons,
        targetId: "d0",
        menuOptions,
        correctOptionId: "restore",
        feedback: {
          correct: `Richtig – „${target}“ ist wiederhergestellt.`,
          hint1: `Rechtsklicke auf „${target}“ im Papierkorb.`,
          hint2: `Wähle im Menü genau „Wiederherstellen“.`,
          demo: `So geht's: Rechtsklick auf „${target}“, dann „Wiederherstellen“.`,
        },
      };
    },
  },
};
