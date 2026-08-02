import { STATUS, DEFAULT_THRESHOLDS } from "./config.js";

// Leerer Statistik-Datensatz für eine einzelne Teilkompetenz.
export function emptyStats() {
  return {
    introSeen: false,
    instanceSeq: 0,
    attempts: 0,
    correct: 0,
    distinctTemplatesCorrect: new Set(),
    withoutHelpCorrect: 0,
    transferPassed: 0,
    checkPassed: 0,
    checkAttempts: 0,
    hintsUsed: { stufe1: 0, stufe2: 0, stufe3: 0, demo: 0 },
    lastResult: null, // "ohneHilfe" | "mitHinweis" | "mitAnleitung" | "mitDemonstration"
    lastTimestamp: null,
    guidedDone: 0,
    independentDone: 0,
    wasEverSicher: false,
    recentFailAfterSicher: 0,
  };
}

// Serialisierbare Form (Set -> Array) für IndexedDB / Export.
export function statsToPlain(stats) {
  return { ...stats, distinctTemplatesCorrect: Array.from(stats.distinctTemplatesCorrect) };
}
export function statsFromPlain(plain) {
  return {
    ...emptyStats(),
    ...plain,
    distinctTemplatesCorrect: new Set(plain.distinctTemplatesCorrect || []),
  };
}

// Ermittelt den didaktischen Status einer Teilkompetenz aus ihren Statistiken.
export function computeStatus(stats, thresholds = DEFAULT_THRESHOLDS) {
  const meetsDistinct = stats.distinctTemplatesCorrect.size >= thresholds.minDistinctCorrect;
  const meetsWithoutHelp = stats.withoutHelpCorrect >= thresholds.minWithoutHelp;
  const meetsTransfer = stats.transferPassed >= thresholds.transferRequired;
  const meetsCheck = stats.checkPassed >= thresholds.checkRequired;

  const isSicher = meetsDistinct && meetsWithoutHelp && meetsTransfer && meetsCheck;

  if (isSicher) {
    if (stats.recentFailAfterSicher > 0) return STATUS.WIEDERHOLEN;
    return STATUS.SICHER;
  }
  if (stats.attempts === 0) return STATUS.NEU;

  // "Fast sicher": knapp an den Schwellenwerten, aber noch nicht alle erfüllt.
  const nearDistinct = stats.distinctTemplatesCorrect.size >= thresholds.minDistinctCorrect - 1;
  const nearWithoutHelp = stats.withoutHelpCorrect >= thresholds.minWithoutHelp - 1;
  const nearCheck = stats.checkAttempts > 0;
  if ((nearDistinct && nearWithoutHelp) || (nearCheck && (meetsDistinct || meetsWithoutHelp))) {
    return STATUS.FAST_SICHER;
  }
  return STATUS.IN_UEBUNG;
}

// Bestimmt, in welcher der vier Lernphasen sich eine Kompetenz gerade befindet.
// Die Phase richtet sich danach, welche der Schwellenwert-Bedingungen aus
// computeStatus() noch nicht erfüllt sind – nicht nach starren Zählern –
// damit eine Kompetenz nie in einer Sackgasse landet (z. B. Check bestanden,
// aber "ohne Hilfe" noch nicht oft genug erreicht).
export function currentPhase(stats, thresholds = DEFAULT_THRESHOLDS) {
  if (!stats.introSeen) return "einfuehrung";
  const status = computeStatus(stats, thresholds);
  if (status === STATUS.SICHER) return "abgeschlossen";
  if (stats.guidedDone < thresholds.guidedTasksBeforeIndependent) return "gefuehrt";

  const distinctMet = stats.distinctTemplatesCorrect.size >= thresholds.minDistinctCorrect;
  const withoutHelpMet = stats.withoutHelpCorrect >= thresholds.minWithoutHelp;
  const transferMet = stats.transferPassed >= thresholds.transferRequired;
  if (!distinctMet || !withoutHelpMet || !transferMet) return "selbststaendig";

  if (stats.checkPassed < thresholds.checkRequired) return "check";
  return "selbststaendig";
}

// Eine Kompetenz ist freigeschaltet, wenn alle Voraussetzungen "Sicher" sind.
// Informativ: ob die Voraussetzungen einer Kompetenz laut Kompetenzbaum
// erfüllt sind. Wird NICHT mehr zum Sperren von Aufgaben verwendet — alle
// Kompetenzen sind laut Vorgabe jederzeit frei anwählbar. Der Wert dient nur
// noch der Darstellung der Abhängigkeiten im Kompetenzbaum-Diagramm.
export function isUnlocked(competency, allStats, thresholds = DEFAULT_THRESHOLDS) {
  if (!competency.prereqs || competency.prereqs.length === 0) return true;
  return competency.prereqs.every((prereqId) => {
    const s = allStats[prereqId];
    if (!s) return false;
    return computeStatus(s, thresholds) === STATUS.SICHER;
  });
}

// Wählt die nächste zu bearbeitende Kompetenz als Vorschlag: erste noch
// nicht "Sichere" Kompetenz in der definierten Reihenfolge. Dies ist eine
// Empfehlung, keine Sperre — jede Kompetenz bleibt jederzeit direkt
// anwählbar (siehe app.js), unabhängig von den hier hinterlegten
// Voraussetzungen.
export function pickNextCompetency(competencies, allStats, thresholds = DEFAULT_THRESHOLDS) {
  for (const comp of competencies) {
    const stats = allStats[comp.id] || emptyStats();
    const status = computeStatus(stats, thresholds);
    if (status === STATUS.SICHER) continue;
    return comp;
  }
  return null; // alle Kompetenzen sind sicher
}

export function markIntroSeen(stats) {
  return { ...stats, introSeen: true };
}

export function moduleSummary(competencies, allStats, thresholds = DEFAULT_THRESHOLDS) {
  return competencies.map((c) => ({
    id: c.id,
    label: c.label,
    category: c.category,
    status: computeStatus(allStats[c.id] || emptyStats(), thresholds),
    unlocked: isUnlocked(c, allStats, thresholds),
  }));
}
