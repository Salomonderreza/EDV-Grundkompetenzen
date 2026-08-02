// Erzeugt das dreiteilige Feedback (richtig / falsch / nächster Schritt) sowie
// die gestuften Hilfen. Die Engine selbst hält keinen Zustand – der
// Aufrufer (ui/desktopSim.js, ui/keyboardTasks.js) übergibt die Anzahl der
// bisherigen Fehlversuche für die aktuelle Aufgabeninstanz.

// spec.feedback wird von den Aufgaben-Generatoren mitgeliefert:
// { correct, hint1, hint2, hint3, demo }
// detail kommt vom jeweiligen Renderer und beschreibt, was konkret passiert ist:
// { correct: boolean, whatWasRight?: string, whatWasWrong?: string }

export function buildFeedback(spec, detail, failedAttemptsSoFar) {
  if (detail.correct) {
    return {
      resolved: true,
      hintLevel: 0,
      richtig: detail.whatWasRight || spec.feedback?.correct || "Richtig gelöst.",
      falsch: null,
      hinweis: null,
    };
  }

  const tier = Math.min(failedAttemptsSoFar + 1, 4); // 1..4, 4 = Demonstration
  const hintText =
    tier === 1
      ? detail.whatWasWrong || "Das war noch nicht ganz richtig."
      : tier === 2
      ? spec.feedback?.hint1 || "Achte genau auf die geforderte Aktion."
      : tier === 3
      ? spec.feedback?.hint2 || spec.feedback?.hint1 || "Versuche es mit der genannten Taste bzw. Aktion erneut."
      : spec.feedback?.demo || spec.feedback?.hint3 || "Hier noch einmal Schritt für Schritt gezeigt.";

  return {
    resolved: tier >= 4, // nach der Demonstration geht es automatisch weiter
    hintLevel: tier,
    richtig: null,
    falsch: tier === 1 ? detail.whatWasWrong || "Das war noch nicht die gesuchte Aktion." : null,
    hinweis: hintText,
    isDemo: tier >= 4,
  };
}

// Kurzer, sachlicher Bestätigungssatz nach erfolgreichem Sitzungsschritt.
export function confirmationLine() {
  return "Richtig ausgeführt. Dein Lernstand wurde aktualisiert.";
}
