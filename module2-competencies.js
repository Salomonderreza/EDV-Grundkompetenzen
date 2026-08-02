export const MODULE2_CATEGORIES = [
  { id: "desktop", label: "Desktop" },
  { id: "startmenu", label: "Startmenü" },
  { id: "taskleiste", label: "Taskleiste" },
  { id: "fenster", label: "Fenster" },
  { id: "papierkorb", label: "Papierkorb" },
];

export const MODULE2_COMPETENCIES = [
  // --- Desktop ---
  {
    id: "desktop_symbole",
    category: "desktop",
    label: "Desktop-Symbole erkennen",
    intro:
      "Auf dem Desktop siehst du verschiedene Symbole für Dateien, Ordner und Programme. Der Papierkorb ist eines der wichtigsten – hier landen gelöschte Dateien.",
    prereqs: [],
  },

  // --- Startmenü ---
  {
    id: "start_oeffnen",
    category: "startmenu",
    label: "Startmenü öffnen",
    intro:
      "Über die Start-Schaltfläche unten links öffnest du das Startmenü mit allen installierten Programmen.",
    prereqs: [],
  },
  {
    id: "start_programm",
    category: "startmenu",
    label: "Programm über das Startmenü starten",
    intro:
      "Im geöffneten Startmenü findest du eine Liste installierter Programme. Ein Klick startet das ausgewählte Programm.",
    prereqs: ["start_oeffnen"],
  },

  // --- Taskleiste ---
  {
    id: "tl_fenster_erkennen",
    category: "taskleiste",
    label: "Geöffnete Fenster in der Taskleiste erkennen",
    intro:
      "In der Taskleiste siehst du, welche Programme gerade geöffnet sind. Ein Klick auf ein Symbol wechselt zu diesem Fenster.",
    prereqs: [],
  },
  {
    id: "tl_uhrzeit",
    category: "taskleiste",
    label: "Uhrzeit in der Taskleiste ablesen",
    intro: "Rechts in der Taskleiste zeigt Windows die aktuelle Uhrzeit an.",
    prereqs: [],
  },

  // --- Fenster ---
  {
    id: "fenster_schliessen",
    category: "fenster",
    label: "Fenster schließen",
    intro: "Mit dem Kreuz oben rechts in der Titelleiste schließt du ein Fenster vollständig.",
    prereqs: [],
  },
  {
    id: "fenster_minimieren",
    category: "fenster",
    label: "Fenster minimieren",
    intro:
      "Mit dem Minus-Symbol verkleinerst du ein Fenster in die Taskleiste, ohne es zu schließen.",
    prereqs: [],
  },
  {
    id: "fenster_maximieren",
    category: "fenster",
    label: "Fenster maximieren",
    intro: "Mit dem Quadrat-Symbol lässt du ein Fenster den ganzen Bildschirm ausfüllen.",
    prereqs: [],
  },
  {
    id: "fenster_verschieben",
    category: "fenster",
    label: "Fenster verschieben",
    intro:
      "Halte die Titelleiste eines Fensters mit der Maus gedrückt und ziehe es an eine andere Stelle.",
    prereqs: ["fenster_minimieren", "fenster_maximieren"],
  },

  // --- Papierkorb ---
  {
    id: "pk_oeffnen",
    category: "papierkorb",
    label: "Papierkorb öffnen",
    intro: "Ein Doppelklick auf den Papierkorb öffnet ihn und zeigt die gelöschten Dateien.",
    prereqs: ["desktop_symbole"],
  },
  {
    id: "pk_leeren",
    category: "papierkorb",
    label: "Papierkorb leeren",
    intro:
      "Mit Rechtsklick auf den Papierkorb und dem Befehl „Leeren“ entfernst du alle gelöschten Dateien endgültig.",
    prereqs: ["pk_oeffnen"],
  },
];

export function findCompetency(id) {
  return MODULE2_COMPETENCIES.find((c) => c.id === id);
}
