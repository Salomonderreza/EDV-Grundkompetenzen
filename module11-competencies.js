export const MODULE11_CATEGORIES = [
  { id: "passwoerter", label: "Passwörter" },
  { id: "kommunikation", label: "Kommunikation" },
  { id: "daten", label: "Daten & Freigaben" },
  { id: "sicherung", label: "Sicherung" },
];

export const MODULE11_COMPETENCIES = [
  {
    id: "passwort_sicher_erkennen",
    category: "passwoerter",
    label: "Sicheres Passwort erkennen",
    intro: "Ein sicheres Passwort ist lang, enthält verschiedene Zeichenarten und lässt sich nicht leicht erraten.",
    prereqs: [],
  },
  {
    id: "passwort_nicht_teilen",
    category: "passwoerter",
    label: "Richtig auf Passwort-Anfragen reagieren",
    intro: "Seriöse Anbieter fragen niemals per E-Mail oder Chat nach deinem Passwort.",
    prereqs: ["passwort_sicher_erkennen"],
  },
  {
    id: "phishing_erkennen",
    category: "kommunikation",
    label: "Verdächtige Nachrichten (Phishing) erkennen",
    intro: "Phishing-Nachrichten wirken oft dringend, enthalten Rechtschreibfehler oder fordern zur Eingabe persönlicher Daten auf.",
    prereqs: [],
  },
  {
    id: "daten_weitergabe",
    category: "daten",
    label: "Welche Daten man nicht einfach weitergibt",
    intro: "Persönliche Daten wie Adresse, Passwörter oder Ausweisdaten gibst du nicht ohne guten Grund weiter.",
    prereqs: [],
  },
  {
    id: "berechtigungen_verstehen",
    category: "daten",
    label: "Berechtigungen verstehen (Lesen/Schreiben)",
    intro: "„Lesen“ bedeutet, eine Datei nur ansehen zu dürfen. „Schreiben“ bedeutet, sie auch verändern zu dürfen.",
    prereqs: [],
  },
  {
    id: "oeffentlich_vs_privat",
    category: "daten",
    label: "Öffentliche und private Freigaben unterscheiden",
    intro: "Ein öffentlich freigegebener Ordner kann von vielen Personen eingesehen werden, ein privater nur von dir.",
    prereqs: ["berechtigungen_verstehen"],
  },
  {
    id: "backup_verstehen",
    category: "sicherung",
    label: "Warum Backups wichtig sind",
    intro: "Ein Backup ist eine zusätzliche Kopie deiner Dateien, damit bei einem Defekt oder Verlust nichts verloren geht.",
    prereqs: [],
  },
  {
    id: "sicheres_loeschen",
    category: "sicherung",
    label: "Sensible Daten sicher löschen",
    intro: "Eine gelöschte Datei liegt zunächst nur im Papierkorb. Erst „Papierkorb leeren“ entfernt sie wirklich – und selbst dann bleiben Spuren möglich.",
    prereqs: [],
  },
];

export function findCompetency(id) {
  return MODULE11_COMPETENCIES.find((c) => c.id === id);
}
