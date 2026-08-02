export const MODULE7_CATEGORIES = [
  { id: "speichern", label: "Speichern" },
  { id: "oeffnen", label: "Öffnen" },
  { id: "verstehen", label: "Verstehen" },
];

export const MODULE7_COMPETENCIES = [
  {
    id: "speichern_dialog_oeffnen",
    category: "speichern",
    label: "Speichern-unter-Dialog öffnen",
    intro: "Über „Speichern unter“ öffnest du ein Fenster, in dem du Namen, Ort und Typ einer Datei festlegst, bevor sie gespeichert wird.",
    prereqs: [],
  },
  {
    id: "dateiname_eingeben_speichern",
    category: "speichern",
    label: "Dateinamen beim Speichern eingeben",
    intro: "Im Speichern-Dialog gibst du im Namensfeld ein, wie die Datei heißen soll.",
    prereqs: ["speichern_dialog_oeffnen"],
  },
  {
    id: "speicherort_waehlen",
    category: "speichern",
    label: "Speicherort auswählen",
    intro: "Im Speichern-Dialog wählst du zusätzlich aus, in welchem Ordner die Datei landen soll.",
    prereqs: ["speichern_dialog_oeffnen"],
  },
  {
    id: "dateityp_waehlen",
    category: "speichern",
    label: "Dateityp beim Speichern auswählen",
    intro: "Manche Programme lassen dich auswählen, in welchem Format (z. B. PDF oder Word-Dokument) gespeichert wird.",
    prereqs: ["speichern_dialog_oeffnen"],
  },
  {
    id: "datei_oeffnen_dialog",
    category: "oeffnen",
    label: "Datei über den Öffnen-Dialog auswählen",
    intro: "Über „Öffnen“ zeigt ein Programm eine Liste von Dateien, aus der du die gewünschte auswählst.",
    prereqs: [],
  },
  {
    id: "ungespeicherte_aenderungen",
    category: "verstehen",
    label: "Hinweis auf ungespeicherte Änderungen verstehen",
    intro: "Ein Stern oder Punkt im Fenstertitel bedeutet oft, dass es noch ungespeicherte Änderungen gibt.",
    prereqs: [],
  },
  {
    id: "autosave_vs_manuell",
    category: "verstehen",
    label: "Automatisches und manuelles Speichern unterscheiden",
    intro: "Manche Programme speichern automatisch zwischendurch, andere nur, wenn du selbst „Speichern“ auswählst.",
    prereqs: [],
  },
];

export function findCompetency(id) {
  return MODULE7_COMPETENCIES.find((c) => c.id === id);
}
