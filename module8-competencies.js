export const MODULE8_CATEGORIES = [
  { id: "download", label: "Herunterladen" },
  { id: "upload", label: "Hochladen" },
  { id: "verstehen", label: "Verstehen" },
];

export const MODULE8_COMPETENCIES = [
  {
    id: "download_button_klicken",
    category: "download",
    label: "Download-Schaltfläche anklicken",
    intro: "Ein Klick auf „Herunterladen“ speichert eine Datei von einer Internetseite auf deinem Computer.",
    prereqs: [],
  },
  {
    id: "download_ordner_finden",
    category: "download",
    label: "Heruntergeladene Datei im Downloads-Ordner finden",
    intro: "Heruntergeladene Dateien landen meist automatisch im Ordner „Downloads“.",
    prereqs: ["download_button_klicken"],
  },
  {
    id: "upload_dialog_oeffnen",
    category: "upload",
    label: "Datei-hochladen-Dialog öffnen",
    intro: "Über „Datei hochladen“ öffnest du ein Fenster, in dem du eine Datei von deinem Computer auswählst.",
    prereqs: [],
  },
  {
    id: "datei_fuer_upload_auswaehlen",
    category: "upload",
    label: "Richtige Datei für den Upload auswählen",
    intro: "Im Auswahlfenster musst du die passende Datei aus einer Liste auswählen.",
    prereqs: ["upload_dialog_oeffnen"],
  },
  {
    id: "upload_bestaetigen",
    category: "upload",
    label: "Upload bestätigen",
    intro: "Nach der Auswahl bestätigst du mit einer Schaltfläche wie „Hochladen“, dass die Datei übertragen werden soll.",
    prereqs: ["datei_fuer_upload_auswaehlen"],
  },
  {
    id: "ladebalken_verstehen",
    category: "verstehen",
    label: "Fortschrittsanzeige beim Hoch-/Herunterladen verstehen",
    intro: "Ein Ladebalken zeigt an, wie weit eine Übertragung fortgeschritten ist – bei 100 % ist sie abgeschlossen.",
    prereqs: [],
  },
];

export function findCompetency(id) {
  return MODULE8_COMPETENCIES.find((c) => c.id === id);
}
