// Zentrale, zur Laufzeit änderbare Konfiguration.
// Alle Schwellenwerte sind hier gebündelt, damit sie ohne Codeänderung
// angepasst werden können (Vorgabe: "zentral konfigurierbar").

export const APP_VERSION = "0.1.0-pilot";

// Schwellenwerte, ab denen eine Teilkompetenz als "Sicher" gilt.
// Siehe Abschnitt 7 des Entwicklungsauftrags.
export const DEFAULT_THRESHOLDS = {
  minDistinctCorrect: 3, // mehrere unterschiedliche Aufgaben erfolgreich gelöst
  minWithoutHelp: 2, // mindestens so viele Aufgaben ohne Hilfe gelöst
  transferRequired: 1, // Anzahl bestandener Transferaufgaben
  checkRequired: 1, // Anzahl bestandener Kompetenzchecks
  guidedTasksBeforeIndependent: 2, // geführte Übungen vor selbstständiger Übung
  independentTasksBeforeCheck: 2, // selbstständige Übungen vor Kompetenzcheck
};

// Register aller zwölf Kompetenzbereiche. Modul 1 ist im Piloten vollständig
// implementiert, 2–12 erscheinen als "später verfügbar" und sind bewusst
// noch ohne Inhalt, damit die Startseite schon die Gesamtstruktur zeigt.
export const MODULES = [
  { id: "modul1", nummer: 1, titel: "Maus, Tastatur und Auswahl", verfuegbar: true },
  { id: "modul2", nummer: 2, titel: "Orientierung in Windows", verfuegbar: true },
  { id: "modul3", nummer: 3, titel: "Dateien und Ordner verstehen", verfuegbar: true },
  { id: "modul4", nummer: 4, titel: "Navigation im Dateisystem", verfuegbar: true },
  { id: "modul5", nummer: 5, titel: "Ordner verwalten", verfuegbar: true },
  { id: "modul6", nummer: 6, titel: "Dateien verwalten", verfuegbar: true },
  { id: "modul7", nummer: 7, titel: "Dateien öffnen und speichern", verfuegbar: true },
  { id: "modul8", nummer: 8, titel: "Dateien herunterladen und hochladen", verfuegbar: true },
  { id: "modul9", nummer: 9, titel: "Dateien suchen, sortieren und überprüfen", verfuegbar: true },
  { id: "modul10", nummer: 10, titel: "ZIP-Dateien und Datenträger", verfuegbar: true },
  { id: "modul11", nummer: 11, titel: "Datenschutz und Dateisicherheit", verfuegbar: true },
  { id: "modul12", nummer: 12, titel: "Fehler erkennen und selbstständig beheben", verfuegbar: true },
];

// Statuslabels in fester Reihenfolge (für Sortierung/Anzeige).
export const STATUS = {
  NEU: "Neu",
  IN_UEBUNG: "In Übung",
  FAST_SICHER: "Fast sicher",
  SICHER: "Sicher",
  WIEDERHOLEN: "Wiederholen",
};
