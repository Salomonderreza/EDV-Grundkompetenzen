// Rendert und validiert "kind: quiz"-Aufgaben: eine optionale visuelle
// Anzeige (z. B. eine simulierte Uhr) plus mehrere Antwort-Buttons, von
// denen genau einer richtig ist. Generisch für alle Module nutzbar, bei
// denen Wissen statt einer Mausbewegung geprüft wird.
// spec: { kind:"quiz", prompt, visual?, options:[{id,label}], correctOptionId, feedback }
// onAttempt(detail) siehe desktopSim.js. Gibt eine cleanup()-Funktion zurück.

export function renderQuizTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  const report = (detail) => {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  };

  const wrap = document.createElement("div");
  wrap.className = "quiz-wrap";

  if (spec.visual) {
    const visual = document.createElement("div");
    visual.className = "quiz-visual";
    visual.innerHTML = spec.visual;
    wrap.appendChild(visual);
  }

  const optionsWrap = document.createElement("div");
  optionsWrap.className = "quiz-options";
  (spec.options || []).forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      if (resolved) return;
      report(
        opt.id === spec.correctOptionId
          ? { correct: true }
          : { correct: false, whatWasWrong: `„${opt.label}“ ist nicht richtig.` }
      );
    });
    optionsWrap.appendChild(btn);
  });
  wrap.appendChild(optionsWrap);
  container.appendChild(wrap);

  return () => {};
}
