export const MODULE12_CATEGORIES = [
  { id: "erkennen", label: "Erkennen" },
  { id: "beheben", label: "Beheben" },
  { id: "hilfe", label: "Hilfe holen" },
];

export const MODULE12_COMPETENCIES = [
  {
    id: "fehlermeldung_lesen",
    category: "erkennen",
    label: "Fehlermeldungen richtig lesen",
    intro: "Eine Fehlermeldung beschreibt meist genau, was nicht funktioniert hat. Ruhiges Lesen hilft mehr als schnelles Wegklicken.",
    prereqs: [],
  },
  {
    id: "datei_nicht_gefunden",
    category: "erkennen",
    label: "Auf „Datei nicht gefunden“ reagieren",
    intro: "Diese Meldung bedeutet meist: falscher Ort, falscher Name, oder die Datei wurde verschoben oder gelöscht.",
    prereqs: ["fehlermeldung_lesen"],
  },
  {
    id: "programm_reagiert_nicht",
    category: "beheben",
    label: "Mit einem eingefrorenen Programm umgehen",
    intro: "Reagiert ein Programm länger nicht, hilft oft Warten, danach ein kontrolliertes Schließen über den Task-Manager.",
    prereqs: [],
  },
  {
    id: "fehlerdialog_reagieren",
    category: "beheben",
    label: "Passend auf einen Fehlerdialog reagieren",
    intro: "Ein Fehlerdialog bietet meist mehrere Schaltflächen an, zum Beispiel „Wiederholen“, „Abbrechen“ oder „Ignorieren“ – welche richtig ist, hängt von der Situation ab.",
    prereqs: ["fehlermeldung_lesen"],
  },
  {
    id: "neu_starten_wann",
    category: "beheben",
    label: "Wissen, wann ein Neustart hilft",
    intro: "Ein Neustart hilft oft bei allgemeinen Störungen, aber nicht bei jedem Problem – er sollte kein automatischer erster Reflex sein.",
    prereqs: [],
  },
  {
    id: "drucker_fehler_beispiel",
    category: "beheben",
    label: "Einfache Fehlerursachen praktisch prüfen (Beispiel Drucker)",
    intro: "Bevor du Hilfe holst, lohnt sich ein Blick auf naheliegende Ursachen wie Kabel, Papier oder Einschaltzustand.",
    prereqs: [],
  },
  {
    id: "hilfe_suchen",
    category: "hilfe",
    label: "Passende Hilfequelle auswählen",
    intro: "Je nach Problem hilft die eingebaute Hilfefunktion, eine Suche im Internet oder eine Person zu fragen, die sich auskennt.",
    prereqs: [],
  },
  {
    id: "fehler_melden",
    category: "hilfe",
    label: "Ein Problem verständlich melden",
    intro: "Beim Melden eines Problems hilft es, genau zu beschreiben, was du gemacht hast und was stattdessen passiert ist.",
    prereqs: ["hilfe_suchen"],
  },
];

export function findCompetency(id) {
  return MODULE12_COMPETENCIES.find((c) => c.id === id);
}
