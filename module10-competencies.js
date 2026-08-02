export const MODULE10_CATEGORIES = [
  { id: "zip", label: "ZIP-Dateien" },
  { id: "datentraeger", label: "Datenträger" },
];

export const MODULE10_COMPETENCIES = [
  {
    id: "zip_erkennen",
    category: "zip",
    label: "ZIP-Datei am Symbol erkennen",
    intro: "ZIP-Dateien fassen mehrere Dateien komprimiert in einer einzigen Datei zusammen und zeigen ein eigenes Symbol.",
    prereqs: [],
  },
  {
    id: "zip_entpacken",
    category: "zip",
    label: "ZIP-Datei entpacken",
    intro: "Über das Kontextmenü und „Alle extrahieren“ entpackst du eine ZIP-Datei in einen normalen Ordner.",
    prereqs: ["zip_erkennen"],
  },
  {
    id: "zip_erstellen",
    category: "zip",
    label: "ZIP-Datei erstellen",
    intro: "Über das Kontextmenü und „Senden an → ZIP-komprimierter Ordner“ verpackst du eine Datei in eine neue ZIP-Datei.",
    prereqs: ["zip_erkennen"],
  },
  {
    id: "usb_erkennen",
    category: "datentraeger",
    label: "USB-Stick am Symbol erkennen",
    intro: "Ein angeschlossener USB-Stick erscheint als eigenes Laufwerk-Symbol unter „Dieser PC“.",
    prereqs: [],
  },
  {
    id: "usb_oeffnen",
    category: "datentraeger",
    label: "USB-Stick öffnen",
    intro: "Ein Doppelklick auf das USB-Stick-Symbol zeigt dir die darauf gespeicherten Dateien.",
    prereqs: ["usb_erkennen"],
  },
  {
    id: "usb_sicher_entfernen",
    category: "datentraeger",
    label: "USB-Stick sicher entfernen",
    intro: "Über das Kontextmenü und „Auswerfen“ trennst du einen USB-Stick sicher, bevor du ihn abziehst.",
    prereqs: ["usb_oeffnen"],
  },
  {
    id: "datentraeger_unterscheiden",
    category: "datentraeger",
    label: "Datenträger-Arten unterscheiden",
    intro: "USB-Stick, interne Festplatte und Cloud-Speicher unterscheiden sich darin, wo und wie die Daten gespeichert werden.",
    prereqs: [],
  },
];

export function findCompetency(id) {
  return MODULE10_COMPETENCIES.find((c) => c.id === id);
}
