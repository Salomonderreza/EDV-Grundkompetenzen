export const MODULE9_CATEGORIES = [
  { id: "suchen", label: "Suchen" },
  { id: "sortieren", label: "Sortieren" },
  { id: "ueberpruefen", label: "Überprüfen" },
];

export const MODULE9_COMPETENCIES = [
  {
    id: "suchleiste_nutzen",
    category: "suchen",
    label: "Suchleiste im Explorer nutzen",
    intro: "Tippst du einen Begriff in die Suchleiste, zeigt der Explorer nur noch passende Dateien an.",
    prereqs: [],
  },
  {
    id: "suchergebnis_auswaehlen",
    category: "suchen",
    label: "Richtiges Suchergebnis auswählen",
    intro: "Unter den gefundenen Treffern musst du die tatsächlich gesuchte Datei erkennen und anklicken.",
    prereqs: ["suchleiste_nutzen"],
  },
  {
    id: "nach_name_sortieren",
    category: "sortieren",
    label: "Nach Name sortieren",
    intro: "Über die Spaltenüberschrift „Name“ ordnest du Dateien alphabetisch.",
    prereqs: [],
  },
  {
    id: "nach_datum_sortieren",
    category: "sortieren",
    label: "Nach Datum sortieren",
    intro: "Über die Spaltenüberschrift „Datum“ siehst du, welche Dateien zuletzt bearbeitet wurden.",
    prereqs: [],
  },
  {
    id: "nach_groesse_sortieren",
    category: "sortieren",
    label: "Nach Größe sortieren",
    intro: "Über die Spaltenüberschrift „Größe“ findest du besonders große oder kleine Dateien.",
    prereqs: [],
  },
  {
    id: "vorschau_nutzen",
    category: "ueberpruefen",
    label: "Vorschau zum Überprüfen nutzen",
    intro: "Mit der Vorschau siehst du den Inhalt einer Datei, ohne sie vollständig zu öffnen.",
    prereqs: [],
  },
  {
    id: "doppelte_dateien_erkennen",
    category: "ueberpruefen",
    label: "Doppelte Dateien erkennen",
    intro: "Zwei Dateien mit sehr ähnlichem Namen (z. B. mit „(1)“ oder „Kopie“) sind oft doppelt vorhanden.",
    prereqs: [],
  },
];

export function findCompetency(id) {
  return MODULE9_COMPETENCIES.find((c) => c.id === id);
}
