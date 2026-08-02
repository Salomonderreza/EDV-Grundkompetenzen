export const MODULE4_CATEGORIES = [
  { id: "grundlagen", label: "Grundlagen" },
  { id: "navigieren", label: "Navigieren" },
  { id: "zurueck", label: "Zurück & Pfad" },
];

export const MODULE4_COMPETENCIES = [
  {
    id: "explorer_oeffnen",
    category: "grundlagen",
    label: "Datei-Explorer öffnen",
    intro: "Der Datei-Explorer ist das Programm, mit dem du Dateien und Ordner auf deinem Computer findest und verwaltest.",
    prereqs: [],
  },
  {
    id: "dieser_pc_verstehen",
    category: "grundlagen",
    label: "„Dieser PC“ als Ausgangspunkt verstehen",
    intro: "„Dieser PC“ zeigt alle Laufwerke und ist meist der oberste Ausgangspunkt, von dem aus du zu jedem Ordner navigieren kannst.",
    prereqs: [],
  },
  {
    id: "in_ordner_navigieren",
    category: "navigieren",
    label: "In einen Ordner navigieren",
    intro: "Ein Doppelklick auf einen Ordner öffnet ihn und zeigt seinen Inhalt.",
    prereqs: ["dieser_pc_verstehen"],
  },
  {
    id: "mehrere_ebenen_navigieren",
    category: "navigieren",
    label: "Durch mehrere Ordnerebenen navigieren",
    intro: "Ordner können mehrere Ebenen tief verschachtelt sein. Du navigierst Schritt für Schritt tiefer, ein Ordner nach dem anderen.",
    prereqs: ["in_ordner_navigieren"],
  },
  {
    id: "adressleiste_lesen",
    category: "navigieren",
    label: "Adressleiste/Pfad lesen",
    intro: "Die Adressleiste oben im Explorer zeigt an, wo du dich gerade befindest – Schritt für Schritt vom Ausgangspunkt bis zum aktuellen Ordner.",
    prereqs: ["in_ordner_navigieren"],
  },
  {
    id: "eine_ebene_zurueck",
    category: "zurueck",
    label: "Eine Ebene zurücknavigieren",
    intro: "Mit „Eine Ebene nach oben“ gelangst du vom aktuellen Ordner zurück in den übergeordneten Ordner.",
    prereqs: ["in_ordner_navigieren"],
  },
  {
    id: "zu_ordner_in_pfad_springen",
    category: "zurueck",
    label: "Direkt zu einem Ordner im Pfad springen",
    intro: "Du kannst in der Adressleiste auch direkt auf einen weiter oben liegenden Ordnernamen klicken, um dorthin zu springen.",
    prereqs: ["adressleiste_lesen"],
  },
];

export function findCompetency(id) {
  return MODULE4_COMPETENCIES.find((c) => c.id === id);
}
