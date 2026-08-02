export const MODULE6_CATEGORIES = [
  { id: "erstellen", label: "Erstellen" },
  { id: "bearbeiten", label: "Bearbeiten" },
  { id: "entfernen", label: "Entfernen" },
];

export const MODULE6_COMPETENCIES = [
  {
    id: "datei_erstellen",
    category: "erstellen",
    label: "Neue Textdatei erstellen",
    intro: "Mit Rechtsklick auf eine freie Fläche und „Neue Textdatei“ legst du eine neue, leere Datei an.",
    prereqs: [],
  },
  {
    id: "datei_umbenennen",
    category: "bearbeiten",
    label: "Datei umbenennen",
    intro: "Über das Kontextmenü und „Umbenennen“ vergibst du einer Datei einen neuen Namen – die Dateiendung bleibt dabei am besten unverändert.",
    prereqs: ["datei_erstellen"],
  },
  {
    id: "datei_kopieren_menue",
    category: "bearbeiten",
    label: "Datei über das Menü kopieren",
    intro: "Über das Kontextmenü und „Kopieren“ legst du eine Datei in die Zwischenablage, um sie später einzufügen.",
    prereqs: ["datei_erstellen"],
  },
  {
    id: "datei_verschieben",
    category: "bearbeiten",
    label: "Datei per Ziehen in einen Ordner verschieben",
    intro: "Ziehst du eine Datei auf einen Ordner, wird sie dort hineinverschoben.",
    prereqs: ["datei_erstellen"],
  },
  {
    id: "datei_loeschen",
    category: "entfernen",
    label: "Datei löschen",
    intro: "Über das Kontextmenü und „Löschen“ verschiebst du eine Datei in den Papierkorb.",
    prereqs: ["datei_erstellen"],
  },
  {
    id: "datei_wiederherstellen",
    category: "entfernen",
    label: "Gelöschte Datei wiederherstellen",
    intro: "Im Papierkorb kannst du versehentlich gelöschte Dateien über „Wiederherstellen“ zurückholen.",
    prereqs: ["datei_loeschen"],
  },
];

export function findCompetency(id) {
  return MODULE6_COMPETENCIES.find((c) => c.id === id);
}
