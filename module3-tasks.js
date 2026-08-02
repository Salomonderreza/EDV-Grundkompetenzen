import { shuffle, pick, randomInt, gridPositions } from "./taskEngine.js";

const FILES = [
  { name: "Referat.docx", ext: "docx", kind: "document" },
  { name: "Notizen.txt", ext: "txt", kind: "document" },
  { name: "Urlaubsfoto.jpg", ext: "jpg", kind: "image" },
  { name: "Profilbild.png", ext: "png", kind: "image" },
  { name: "Tabelle.xlsx", ext: "xlsx", kind: "spreadsheet" },
  { name: "Musikstueck.mp3", ext: "mp3", kind: "audio" },
  { name: "Praesentation.pptx", ext: "pptx", kind: "presentation" },
  { name: "Bericht.pdf", ext: "pdf", kind: "pdf" },
];
const FOLDERS = ["Schule", "Fotos", "Musik", "Projekte", "Dokumente"];

function pickOne(arr, rng) {
  return arr[randomInt(0, arr.length - 1, rng)];
}

// Baut ein Icon-Set, das eine bestimmte Zieldatei garantiert enthält.
function buildIconsWithTarget({ targetFile, extraFileCount = 2, folderCount = 1, rng = Math.random }) {
  const otherFiles = pick(
    FILES.filter((f) => f.name !== targetFile.name),
    extraFileCount,
    rng
  );
  const files = [targetFile, ...otherFiles].map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
  const folders = pick(FOLDERS, folderCount, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
  const all = shuffle([...files, ...folders], rng);
  const positions = gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

function buildIconsPlain({ fileCount = 2, folderCount = 2, rng = Math.random }) {
  const files = pick(FILES, fileCount, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
  const folders = pick(FOLDERS, folderCount, rng).map((name, i) => ({ id: `d${i}`, name, type: "folder" }));
  const all = shuffle([...files, ...folders], rng);
  const positions = gridPositions(all.length);
  return all.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
}

function miniTree(rows) {
  return `<div class="mini-tree">${rows
    .map(
      (r) =>
        `<div class="mini-tree-row" style="padding-left:${r.depth * 20}px"><span class="mini-tree-type">${
          r.type === "folder" ? "Ordner" : "Datei"
        }:</span> ${r.label}</div>`
    )
    .join("")}</div>`;
}

function fakeProperties(rows) {
  return `<div class="fake-properties">${rows
    .map((r) => `<div class="fake-properties-row"><span>${r.k}</span><span>${r.v}</span></div>`)
    .join("")}</div>`;
}

export const MODULE3_TASKS = {
  // ---------- Grundbegriffe ----------
  datei_vs_ordner: {
    generate(phase, rng) {
      const folder = pickOne(FOLDERS, rng);
      const files = pick(FILES, 3, rng).map((f, i) => ({ id: `f${i}`, name: f.name, type: "file", ext: f.ext }));
      const icons = shuffle([{ id: "d0", name: folder, type: "folder" }, ...files], rng);
      const positions = gridPositions(icons.length);
      const withPos = icons.map((icon, i) => ({ ...icon, col: positions[i].col, row: positions[i].row }));
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf den Ordner, nicht auf eine Datei.`,
        icons: withPos,
        targetId: "d0",
        feedback: {
          correct: `Richtig – „${folder}“ ist der Ordner.`,
          hint1: `Ein Ordner sieht aus wie eine kleine Mappe, eine Datei hat eine Ecke oben rechts und eine Endung darunter.`,
          hint2: `Suche das Symbol, das keine Dateiendung (z. B. .docx) darunter stehen hat.`,
          demo: `So geht's: auf „${folder}“ klicken – das ist der Ordner.`,
        },
      };
    },
  },

  dateiname_aufbau: {
    generate(phase, rng) {
      const file = pickOne(FILES, rng);
      const [name, ext] = [file.name.split(".")[0], file.ext];
      const options = shuffle(
        [
          { id: "correct", label: `.${ext}` },
          { id: "d1", label: name },
          { id: "d2", label: file.name },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Die Datei heißt „${file.name}“. Was davon ist die Dateiendung?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig: „.${ext}“ ist die Dateiendung.`,
          hint1: `Die Dateiendung steht ganz am Ende, nach dem letzten Punkt.`,
          hint2: `Bei „${file.name}“ ist alles vor dem Punkt der Name, alles danach die Endung.`,
          demo: `„${file.name}“ besteht aus dem Namen „${name}“ und der Endung „.${ext}“.`,
        },
      };
    },
  },

  // ---------- Dateitypen ----------
  endung_erkennen: {
    generate(phase, rng) {
      const pairs = [
        { ext: "docx", label: "Textverarbeitung" },
        { ext: "jpg", label: "Bildbetrachter/Bildbearbeitung" },
        { ext: "mp3", label: "Musik-/Audio-Player" },
        { ext: "xlsx", label: "Tabellenkalkulation" },
        { ext: "pptx", label: "Präsentationsprogramm" },
        { ext: "pdf", label: "PDF-Betrachter" },
      ];
      const chosen = pickOne(pairs, rng);
      const distractors = shuffle(
        pairs.filter((p) => p.ext !== chosen.ext),
        rng
      ).slice(0, 2);
      const options = shuffle(
        [
          { id: "correct", label: chosen.label },
          { id: "d1", label: distractors[0].label },
          { id: "d2", label: distractors[1].label },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welche Art von Programm passt typischerweise zur Dateiendung „.${chosen.ext}“?`,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig: „.${chosen.ext}“ gehört zu „${chosen.label}“.`,
          hint1: `Überlege, was für einen Inhalt diese Endung normalerweise hat.`,
          hint2: `„.${chosen.ext}“-Dateien öffnest du üblicherweise mit einem Programm für „${chosen.label}“.`,
          demo: `„.${chosen.ext}“ gehört zu „${chosen.label}“.`,
        },
      };
    },
  },

  symbol_bild: {
    generate(phase, rng) {
      const target = pickOne(
        FILES.filter((f) => f.kind === "image"),
        rng
      );
      const icons = buildIconsWithTarget({ targetFile: target, extraFileCount: 3, folderCount: 1, rng });
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf die Bilddatei.`,
        icons,
        targetId: icons.find((i) => i.name === target.name).id,
        feedback: {
          correct: `Richtig – „${target.name}“ ist eine Bilddatei.`,
          hint1: `Bilddateien haben Endungen wie .jpg oder .png – lies die Endung unter dem Symbol.`,
          hint2: `Vergleiche die Endungen aller Dateien miteinander.`,
          demo: `So geht's: auf „${target.name}“ klicken – die Endung „.${target.ext}“ zeigt ein Bild an.`,
        },
      };
    },
  },

  symbol_dokument: {
    generate(phase, rng) {
      const target = pickOne(
        FILES.filter((f) => f.kind === "document"),
        rng
      );
      const icons = buildIconsWithTarget({ targetFile: target, extraFileCount: 3, folderCount: 1, rng });
      return {
        kind: "desktop",
        mode: "click",
        prompt: `Klicke auf das Textdokument.`,
        icons,
        targetId: icons.find((i) => i.name === target.name).id,
        feedback: {
          correct: `Richtig – „${target.name}“ ist ein Textdokument.`,
          hint1: `Textdokumente haben Endungen wie .docx oder .txt.`,
          hint2: `Vergleiche die Endungen aller Dateien miteinander.`,
          demo: `So geht's: auf „${target.name}“ klicken – die Endung „.${target.ext}“ zeigt ein Textdokument an.`,
        },
      };
    },
  },

  // ---------- Ordnerstruktur ----------
  unterordner_erkennen: {
    generate(phase, rng) {
      const sets = [
        { root: "Schule", sub: "Mathe", file: "Stundenplan.pdf" },
        { root: "Fotos", sub: "Urlaub", file: "Strand.jpg" },
        { root: "Projekte", sub: "Woche1", file: "Plan.docx" },
      ];
      const s = pickOne(sets, rng);
      const visual = miniTree([
        { label: s.root, depth: 0, type: "folder" },
        { label: s.sub, depth: 1, type: "folder" },
        { label: s.file, depth: 1, type: "file" },
      ]);
      const options = shuffle(
        [
          { id: "correct", label: s.sub },
          { id: "d1", label: s.file },
          { id: "d2", label: s.root },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welcher Eintrag in „${s.root}“ ist ein Unterordner?`,
        visual,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig – „${s.sub}“ ist der Unterordner.`,
          hint1: `Ein Unterordner ist selbst wieder ein Ordner, keine Datei.`,
          hint2: `In der Übersicht steht bei jedem Eintrag „Ordner“ oder „Datei“.`,
          demo: `„${s.sub}“ ist als Ordner gekennzeichnet – das ist der Unterordner.`,
        },
      };
    },
  },

  ordner_hierarchie: {
    generate(phase, rng) {
      const visual = miniTree([
        { label: "Dokumente", depth: 0, type: "folder" },
        { label: "Schule", depth: 1, type: "folder" },
        { label: "Mathe", depth: 2, type: "folder" },
        { label: "Arbeit", depth: 1, type: "folder" },
      ]);
      const options = shuffle(
        [
          { id: "correct", label: "Schule und Arbeit" },
          { id: "d1", label: "Nur Mathe" },
          { id: "d2", label: "Dokumente" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Welche Ordner liegen direkt in „Dokumente“ (nicht tiefer verschachtelt)?`,
        visual,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig – „Schule“ und „Arbeit“ liegen direkt in „Dokumente“, „Mathe“ liegt eine Ebene tiefer in „Schule“.`,
          hint1: `Achte auf den Einzug in der Darstellung – er zeigt die Verschachtelung.`,
          hint2: `„Mathe“ ist stärker eingerückt als „Schule“ und „Arbeit“ – es liegt also tiefer.`,
          demo: `„Schule“ und „Arbeit“ sind gleich weit eingerückt und liegen direkt in „Dokumente“.`,
        },
      };
    },
  },

  // ---------- Eigenschaften ----------
  groesse_einschaetzen: {
    generate(phase, rng) {
      const variants = [
        {
          prompt: "Was ist größer: 500 KB oder 2 MB?",
          options: [
            { id: "correct", label: "2 MB" },
            { id: "d1", label: "500 KB" },
            { id: "d2", label: "Beide sind gleich groß" },
          ],
          demo: "1 MB sind 1.000 KB, also ist 2 MB (2.000 KB) größer als 500 KB.",
        },
        {
          prompt: "Welche Datei ist normalerweise am größten?",
          options: [
            { id: "correct", label: "Ein Video (.mp4)" },
            { id: "d1", label: "Ein Textdokument (.txt)" },
            { id: "d2", label: "Ein kleines Symbolbild (.ico)" },
          ],
          demo: "Videos enthalten sehr viele Bilder pro Sekunde und sind deshalb meist am größten.",
        },
      ];
      const v = pickOne(variants, rng);
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: v.prompt,
        options: shuffle(v.options, rng),
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig eingeschätzt.`,
          hint1: `Denke an Kilobyte (KB) < Megabyte (MB) < Gigabyte (GB).`,
          hint2: `Je mehr Bild-, Ton- oder Videoinhalt, desto größer meist die Datei.`,
          demo: v.demo,
        },
      };
    },
  },

  eigenschaften_oeffnen: {
    generate(phase, rng) {
      const icons = buildIconsPlain({ fileCount: 3, folderCount: 1, rng });
      const target = pickOne(icons, rng);
      const menuOptions = [
        { id: "open", label: "Öffnen" },
        { id: "properties", label: "Eigenschaften" },
        { id: "delete", label: "Löschen" },
      ];
      return {
        kind: "desktop",
        mode: "rightclick",
        prompt: `Öffne mit Rechtsklick die Eigenschaften von „${target.name}“.`,
        icons,
        targetId: target.id,
        menuOptions,
        correctOptionId: "properties",
        feedback: {
          correct: `Richtig – die Eigenschaften von „${target.name}“ sind jetzt offen.`,
          hint1: `Klicke mit der rechten statt der linken Maustaste auf „${target.name}“.`,
          hint2: `Wähle im Menü genau den Eintrag „Eigenschaften“.`,
          demo: `So geht's: rechte Maustaste auf „${target.name}“, dann „Eigenschaften“ anklicken.`,
        },
      };
    },
  },

  eigenschaften_lesen: {
    generate(phase, rng) {
      const sets = [
        { typ: "JPG-Datei", groesse: "2,4 MB", datum: "12.03.2025" },
        { typ: "Word-Dokument", groesse: "184 KB", datum: "03.09.2025" },
        { typ: "PDF-Dokument", groesse: "1,1 MB", datum: "27.01.2025" },
      ];
      const s = pickOne(sets, rng);
      const visual = fakeProperties([
        { k: "Typ", v: s.typ },
        { k: "Größe", v: s.groesse },
        { k: "Erstellt", v: s.datum },
      ]);
      const distractorSizes = shuffle(
        sets.map((x) => x.groesse).filter((g) => g !== s.groesse),
        rng
      );
      const options = shuffle(
        [
          { id: "correct", label: s.groesse },
          { id: "d1", label: distractorSizes[0] },
          { id: "d2", label: distractorSizes[1] || "512 KB" },
        ],
        rng
      );
      return {
        kind: "quiz",
        mode: "multiple-choice",
        prompt: `Wie groß ist die Datei laut dem Eigenschaften-Fenster?`,
        visual,
        options,
        correctOptionId: "correct",
        feedback: {
          correct: `Richtig abgelesen: ${s.groesse}.`,
          hint1: `Die Größe steht in der Zeile „Größe“ im Eigenschaften-Fenster.`,
          hint2: `Vergleiche die Zahl genau mit den Antwortmöglichkeiten.`,
          demo: `Im Fenster steht bei „Größe“ der Wert „${s.groesse}“.`,
        },
      };
    },
  },
};
