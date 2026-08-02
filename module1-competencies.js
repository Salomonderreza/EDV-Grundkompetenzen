// Teilkompetenzen von Modul 1, in didaktischer Reihenfolge.
// Die Reihenfolge selbst dient der adaptiven Aufgabenfolge als Fallback-Pfad;
// die tatsächliche Freischaltung richtet sich nach "prereqs".

export const MODULE1_CATEGORIES = [
  { id: "maus", label: "Maus" },
  { id: "tastatur", label: "Tastatur" },
  { id: "auswahl", label: "Auswahl" },
  { id: "tastenkombinationen", label: "Tastenkombinationen" },
];

export const MODULE1_COMPETENCIES = [
  // --- Maus ---
  {
    id: "m_click",
    category: "maus",
    label: "Einfachen Klick ausführen",
    intro:
      "Mit einem einzigen, kurzen Klick der linken Maustaste wählst du ein Element aus, ohne es zu öffnen.",
    prereqs: [],
  },
  {
    id: "m_dblclick",
    category: "maus",
    label: "Doppelklick ausführen",
    intro:
      "Zwei schnell aufeinanderfolgende Klicks öffnen ein Element, zum Beispiel einen Ordner oder eine Datei.",
    prereqs: ["m_click"],
  },
  {
    id: "m_rightclick",
    category: "maus",
    label: "Rechtsklick / Kontextmenü öffnen",
    intro:
      "Ein Klick mit der rechten Maustaste öffnet ein Menü mit weiteren Befehlen für das angeklickte Element.",
    prereqs: ["m_click"],
  },
  {
    id: "m_dragdrop",
    category: "maus",
    label: "Elemente mit Drag-and-Drop verschieben",
    intro:
      "Halte die linke Maustaste über einem Element gedrückt, ziehe es an die gewünschte Stelle und lasse dort los.",
    prereqs: ["m_click"],
  },
  {
    id: "m_distinguish",
    category: "maus",
    label: "Anklicken, Öffnen und Verschieben unterscheiden",
    intro:
      "Je nach Ziel brauchst du unterschiedliche Aktionen: auswählen (Klick), öffnen (Doppelklick) oder verschieben (Ziehen).",
    prereqs: ["m_click", "m_dblclick", "m_dragdrop"],
  },

  // --- Tastatur ---
  {
    id: "k_textentry",
    category: "tastatur",
    label: "Text eingeben",
    intro: "Tippe den vorgegebenen Text genau wie angezeigt in das Eingabefeld.",
    prereqs: ["m_click"],
  },
  {
    id: "k_case",
    category: "tastatur",
    label: "Groß- und Kleinschreibung verwenden",
    intro:
      "Achte beim Tippen genau auf Großbuchstaben und Kleinbuchstaben – sie müssen exakt übereinstimmen.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_space",
    category: "tastatur",
    label: "Leerzeichen setzen",
    intro: "Zwischen Wörtern brauchst du ein Leerzeichen – drücke dafür die lange Taste unten.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_correct",
    category: "tastatur",
    label: "Eingaben mit Rücktaste und Entf korrigieren",
    intro:
      "Mit der Rücktaste löschst du das Zeichen links vom Cursor, mit Entf das Zeichen rechts davon.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_enter",
    category: "tastatur",
    label: "Enter verwenden",
    intro: "Mit Enter bestätigst du eine Eingabe, zum Beispiel einen neuen Dateinamen.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_esc",
    category: "tastatur",
    label: "Esc verwenden",
    intro: "Mit Esc brichst du eine begonnene Aktion ab, ohne etwas zu verändern.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_tab",
    category: "tastatur",
    label: "Tab verwenden",
    intro: "Mit Tab springst du ohne Maus zum nächsten Eingabefeld oder Element.",
    prereqs: ["k_textentry"],
  },
  {
    id: "k_shift",
    category: "tastatur",
    label: "Shift verwenden",
    intro:
      "Shift gedrückt halten verändert eine andere Aktion – zum Beispiel für Großbuchstaben oder eine zusammenhängende Auswahl.",
    prereqs: ["k_case"],
  },

  // --- Auswahl ---
  {
    id: "s_single",
    category: "auswahl",
    label: "Ein einzelnes Element auswählen",
    intro: "Ein Klick auf ein Element markiert genau dieses eine Element.",
    prereqs: ["m_click"],
  },
  {
    id: "s_deselect",
    category: "auswahl",
    label: "Auswahl wieder aufheben",
    intro: "Ein Klick auf eine leere Fläche hebt die aktuelle Auswahl wieder auf.",
    prereqs: ["s_single"],
  },
  {
    id: "s_noncontig",
    category: "auswahl",
    label: "Mehrere nicht zusammenhängende Elemente auswählen (Strg)",
    intro:
      "Halte Strg gedrückt und klicke nacheinander auf mehrere Elemente, um sie gemeinsam auszuwählen.",
    prereqs: ["s_single"],
  },
  {
    id: "s_range",
    category: "auswahl",
    label: "Mehrere zusammenhängende Elemente auswählen (Shift)",
    intro:
      "Klicke das erste Element an, halte Shift gedrückt und klicke das letzte Element der Reihe an.",
    prereqs: ["s_single", "k_shift"],
  },
  {
    id: "s_selectall",
    category: "auswahl",
    label: "Alle Elemente auswählen (Strg+A)",
    intro: "Mit Strg+A wählst du auf einen Schlag alle Elemente in der Ansicht aus.",
    prereqs: ["s_noncontig", "s_range"],
  },

  // --- Tastenkombinationen ---
  {
    id: "sc_copy",
    category: "tastenkombinationen",
    label: "Strg+C – Kopieren",
    intro: "Strg+C kopiert das ausgewählte Element, ohne es vom ursprünglichen Ort zu entfernen.",
    prereqs: ["s_single"],
  },
  {
    id: "sc_cut",
    category: "tastenkombinationen",
    label: "Strg+X – Ausschneiden",
    intro: "Strg+X merkt sich das Element zum Verschieben und entfernt es vom ursprünglichen Ort.",
    prereqs: ["s_single"],
  },
  {
    id: "sc_paste",
    category: "tastenkombinationen",
    label: "Strg+V – Einfügen",
    intro: "Strg+V fügt ein zuvor kopiertes oder ausgeschnittenes Element an der aktuellen Stelle ein.",
    prereqs: ["sc_copy", "sc_cut"],
  },
  {
    id: "sc_undo",
    category: "tastenkombinationen",
    label: "Strg+Z – Rückgängig machen",
    intro: "Strg+Z macht die letzte Aktion rückgängig, zum Beispiel ein Verschieben oder Einfügen.",
    prereqs: ["sc_paste", "m_dragdrop"],
  },
];

export function findCompetency(id) {
  return MODULE1_COMPETENCIES.find((c) => c.id === id);
}
