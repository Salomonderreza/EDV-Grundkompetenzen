// Rendert und validiert "kind: dialog"-Aufgaben in drei Varianten:
// - mode "button": ein einzelner Bestätigungs-Button
// - mode "filename-input": Texteingabe + Bestätigungs-Button
// - mode "pick-one": Liste von Optionen, eine ist richtig
// onAttempt(detail) siehe desktopSim.js. Gibt eine cleanup()-Funktion zurück.

export function renderDialogTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  const report = (detail) => {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  };

  const box = document.createElement("div");
  box.className = "dialog-box";
  container.appendChild(box);

  if (spec.title) {
    const title = document.createElement("div");
    title.className = "dialog-title";
    title.textContent = spec.title;
    box.appendChild(title);
  }

  if (spec.mode === "button") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary-btn dialog-action-btn";
    btn.textContent = spec.buttonLabel;
    btn.addEventListener("click", () => {
      if (resolved) return;
      report({ correct: true });
    });
    box.appendChild(btn);
  }

  if (spec.mode === "filename-input") {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-input";
    if (spec.prefill) input.value = spec.prefill;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary-btn dialog-action-btn";
    btn.textContent = spec.confirmLabel || "Speichern";
    btn.addEventListener("click", () => {
      if (resolved) return;
      report(
        input.value === spec.targetText
          ? { correct: true }
          : { correct: false, whatWasWrong: "Der eingegebene Name stimmt noch nicht genau." }
      );
    });
    box.append(input, btn);
  }

  if (spec.mode === "pick-one") {
    const list = document.createElement("div");
    list.className = "dialog-option-list";
    (spec.items || []).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dialog-option-btn";
      btn.textContent = item;
      btn.addEventListener("click", () => {
        if (resolved) return;
        report(
          item === spec.targetItem
            ? { correct: true }
            : { correct: false, whatWasWrong: `„${item}“ ist nicht die gesuchte Auswahl.` }
        );
      });
      list.appendChild(btn);
    });
    box.appendChild(list);
  }

  return () => {};
}
