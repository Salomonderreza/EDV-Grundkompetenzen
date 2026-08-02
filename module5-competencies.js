export const MODULE5_CATEGORIES = [
  { id: "erstellen", label: "Erstellen" },
  { id: "bearbeiten", label: "Bearbeiten" },
  { id: "entfernen", label: "Entfernen" },
];

export const MODULE5_COMPETENCIES = [
  {
    id: "ordner_erstellen",
    category: "erstellen",
    label: "Neuen Ordner erstellen",
    intro: "Mit Rechtsklick auf eine freie Fläche und „Neuer Ordner“ legst du einen neuen, leeren Ordner an.",
    prereqs: [],
  },
  {
    id: "ordner_umbenennen",
    category: "bearbeiten",
    label: "Ordner umbenennen",
    intro: "Über das Kontextmenü und „Umbenennen“ vergibst du einem Ordner einen neuen Namen.",
    prereqs: ["ordner_erstellen"],
  },
  {
    id: "ordner_kopieren_menue",
    category: "bearbeiten",
    label: "Ordner über das Menü kopieren",
    intro: "Über das Kontextmenü und „Kopieren“ legst du einen Ordner in die Zwischenablage, um ihn später einzufügen.",
    prereqs: ["ordner_erstellen"],
  },
  {
    id: "ordner_verschieben",
    category: "bearbeiten",
    label: "Ordner per Ziehen verschieben",
    intro: "Ziehst du einen Ordner auf einen anderen Ordner, wird er dort hineinverschoben.",
    prereqs: ["ordner_erstellen"],
  },
  {
    id: "ordner_loeschen",
    category: "entfernen",
    label: "Ordner löschen",
    intro: "Über das Kontextmenü und „Löschen“ verschiebst du einen Ordner in den Papierkorb.",
    prereqs: ["ordner_erstellen"],
  },
  {
    id: "ordner_wiederherstellen",
    category: "entfernen",
    label: "Gelöschten Ordner wiederherstellen",
    intro: "Im Papierkorb kannst du versehentlich gelöschte Ordner über „Wiederherstellen“ zurückholen.",
    prereqs: ["ordner_loeschen"],
  },
];

export function findCompetency(id) {
  return MODULE5_COMPETENCIES.find((c) => c.id === id);
}
