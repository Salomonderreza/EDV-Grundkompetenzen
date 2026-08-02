export const MODULE3_CATEGORIES = [
  { id: "grundbegriffe", label: "Grundbegriffe" },
  { id: "dateitypen", label: "Dateitypen" },
  { id: "ordnerstruktur", label: "Ordnerstruktur" },
  { id: "eigenschaften", label: "Eigenschaften" },
];

export const MODULE3_COMPETENCIES = [
  // --- Grundbegriffe ---
  {
    id: "datei_vs_ordner",
    category: "grundbegriffe",
    label: "Datei und Ordner unterscheiden",
    intro:
      "Ein Ordner sammelt und organisiert Dateien, so wie eine Mappe im Regal. Eine Datei enthält den eigentlichen Inhalt, zum Beispiel einen Text oder ein Foto.",
    prereqs: [],
  },
  {
    id: "dateiname_aufbau",
    category: "grundbegriffe",
    label: "Aufbau eines Dateinamens verstehen",
    intro:
      "Ein Dateiname besteht aus zwei Teilen: dem eigentlichen Namen und der Dateiendung nach dem Punkt, zum Beispiel „Referat.docx“.",
    prereqs: [],
  },

  // --- Dateitypen ---
  {
    id: "endung_erkennen",
    category: "dateitypen",
    label: "Dateiendungen Programmarten zuordnen",
    intro:
      "Die Dateiendung verrät, welche Art von Inhalt in der Datei steckt und mit welcher Art Programm sie sich öffnen lässt.",
    prereqs: ["dateiname_aufbau"],
  },
  {
    id: "symbol_bild",
    category: "dateitypen",
    label: "Bilddateien am Symbol erkennen",
    intro: "Bilddateien wie .jpg oder .png zeigen ein eigenes Symbol mit der Endung darunter.",
    prereqs: ["datei_vs_ordner"],
  },
  {
    id: "symbol_dokument",
    category: "dateitypen",
    label: "Textdokumente am Symbol erkennen",
    intro: "Textdokumente wie .docx oder .txt zeigen ein eigenes Symbol mit der Endung darunter.",
    prereqs: ["datei_vs_ordner"],
  },

  // --- Ordnerstruktur ---
  {
    id: "unterordner_erkennen",
    category: "ordnerstruktur",
    label: "Unterordner in einer Ordnerstruktur erkennen",
    intro: "Ordner können weitere Ordner enthalten. Diese nennt man Unterordner.",
    prereqs: ["datei_vs_ordner"],
  },
  {
    id: "ordner_hierarchie",
    category: "ordnerstruktur",
    label: "Ordnerhierarchie lesen",
    intro:
      "In einer Ordnerstruktur liegt jeder Unterordner direkt in genau einem übergeordneten Ordner. So entsteht eine Baumstruktur.",
    prereqs: ["unterordner_erkennen"],
  },

  // --- Eigenschaften ---
  {
    id: "groesse_einschaetzen",
    category: "eigenschaften",
    label: "Dateigrößen grob einschätzen",
    intro:
      "Dateigrößen werden in Byte, Kilobyte (KB), Megabyte (MB) und Gigabyte (GB) angegeben. Videos sind meist deutlich größer als Textdateien.",
    prereqs: [],
  },
  {
    id: "eigenschaften_oeffnen",
    category: "eigenschaften",
    label: "Eigenschaften-Dialog öffnen",
    intro:
      "Über das Kontextmenü und „Eigenschaften“ öffnest du ein Fenster mit Zusatzinformationen zu einer Datei.",
    prereqs: ["datei_vs_ordner"],
  },
  {
    id: "eigenschaften_lesen",
    category: "eigenschaften",
    label: "Informationen aus den Eigenschaften ablesen",
    intro:
      "Im Eigenschaften-Fenster stehen unter anderem Dateityp, Größe und Erstellungsdatum.",
    prereqs: ["eigenschaften_oeffnen"],
  },
];

export function findCompetency(id) {
  return MODULE3_COMPETENCIES.find((c) => c.id === id);
}
