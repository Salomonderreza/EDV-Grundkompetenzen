import { currentPhase, computeStatus } from "./competencyModel.js";
import { STATUS, DEFAULT_THRESHOLDS } from "./config.js";

// ---------- Allgemeine Zufalls-/Variationshilfen ----------
// (werden von den Aufgaben-Generatoren der Module genutzt, damit Aufgaben
// nicht immer an denselben Positionen mit denselben Namen erscheinen)

export function shuffle(array, rng = Math.random) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(array, n, rng = Math.random) {
  return shuffle(array, rng).slice(0, n);
}

export function randomInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

// Feste Icon-Positionen in einem Raster, damit Aufgaben nicht exakt gleich
// aussehen, aber trotzdem eindeutig prüfbar bleiben.
export function gridPositions(count) {
  const cols = count <= 4 ? 2 : 3;
  const positions = [];
  for (let i = 0; i < count; i++) {
    positions.push({ col: i % cols, row: Math.floor(i / cols) });
  }
  return positions;
}

// ---------- Auswahl der nächsten Aufgabe ----------

// generators: { [competencyId]: { generate: (phase, rng) => spec } }
// Jede generate()-Funktion randomisiert Namen/Positionen/Anzahl intern
// (siehe Abschnitt 19, Aufgabenvariation), sodass jede neu erzeugte Instanz
// bereits für sich unterschiedlich ist. Für die Zählung "mehrere
// unterschiedliche Aufgaben erfolgreich bearbeitet" bekommt jede neu
// gezogene Instanz eine fortlaufende, eindeutige Kennung (instanceSeq).
export function buildTask(competency, generators, stats, thresholds = DEFAULT_THRESHOLDS, rng = Math.random) {
  const phase = currentPhase(stats, thresholds);
  if (phase === "einfuehrung" || phase === "abgeschlossen") {
    return { kind: phase, competencyId: competency.id, phase };
  }
  const gen = generators[competency.id];
  if (!gen) return null;
  const spec = gen.generate(phase, rng);
  spec.competencyId = competency.id;
  spec.instanceIndex = stats.instanceSeq;
  spec.templateId = `${competency.id}#${stats.instanceSeq}`;
  spec.phase = phase;
  return spec;
}

// Aktualisiert die Statistik einer Teilkompetenz, nachdem eine Aufgabe
// abgeschlossen wurde (erfolgreich gelöst, ggf. mit Hilfestufe, oder per
// Kompetenzcheck bewertet).
// resolution: { correct, hintLevel (0-4, 4=Demonstration), isTransfer }
export function applyResult(stats, spec, resolution) {
  const s = { ...stats, hintsUsed: { ...stats.hintsUsed } };
  s.instanceSeq = stats.instanceSeq + 1;
  s.lastTimestamp = new Date().toISOString();

  if (spec.phase === "check") {
    s.checkAttempts += 1;
    if (resolution.correct) {
      s.checkPassed += 1;
      if (s.wasEverSicher) s.recentFailAfterSicher = Math.max(0, s.recentFailAfterSicher - 1);
    }
    s.lastResult = resolution.correct ? "ohneHilfe" : "nichtBestanden";
    return finalizeSicherFlag(s);
  }

  s.attempts += 1;
  const hintLevel = resolution.hintLevel || 0;
  if (hintLevel >= 4) s.hintsUsed.demo += 1;
  else if (hintLevel === 3) s.hintsUsed.stufe3 += 1;
  else if (hintLevel === 2) s.hintsUsed.stufe2 += 1;
  else if (hintLevel === 1) s.hintsUsed.stufe1 += 1;

  if (resolution.correct || hintLevel >= 4) {
    // Aufgabe gilt als bearbeitet, sobald sie gelöst oder demonstriert wurde.
    s.correct += 1;
    s.distinctTemplatesCorrect.add(spec.templateId);
    if (hintLevel === 0) {
      s.withoutHelpCorrect += 1;
      if (resolution.isTransfer) s.transferPassed += 1;
    }
    s.lastResult =
      hintLevel === 0
        ? "ohneHilfe"
        : hintLevel >= 4
        ? "mitDemonstration"
        : hintLevel >= 2
        ? "mitAnleitung"
        : "mitHinweis";

    if (spec.phase === "gefuehrt") s.guidedDone += 1;
    if (spec.phase === "selbststaendig") s.independentDone += 1;
  }

  return finalizeSicherFlag(s);
}

function finalizeSicherFlag(stats) {
  const wasSicher = stats.wasEverSicher;
  const isSicherNow = computeStatus(stats) === STATUS.SICHER;
  if (isSicherNow) stats.wasEverSicher = true;
  if (wasSicher && !isSicherNow && stats.lastResult === "nichtBestanden") {
    stats.recentFailAfterSicher += 1;
  }
  return stats;
}
