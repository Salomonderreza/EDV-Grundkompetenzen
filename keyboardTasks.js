// Rendert und validiert alle "kind: keyboard"-Aufgaben aus Modul 1.
// onAttempt(detail) siehe desktopSim.js. Gibt eine cleanup()-Funktion zurück
// (hier meist ohne globale Listener, daher i. d. R. ein No-op).

function makeInput(placeholder = "") {
  const input = document.createElement("input");
  input.type = "text";
  input.className = "task-input";
  input.autocomplete = "off";
  input.autocapitalize = "off";
  input.spellcheck = false;
  if (placeholder) input.placeholder = placeholder;
  return input;
}

function makeButton(label) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "check-btn";
  btn.textContent = label;
  return btn;
}

export function renderKeyboardTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  const report = (detail) => {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  };

  if (["type", "case", "space", "correct"].includes(spec.mode)) {
    const input = makeInput();
    if (spec.mode === "correct") input.value = spec.prefill;
    let usedDeletionKey = spec.mode === "correct" ? false : true;
    if (spec.mode === "correct") {
      input.addEventListener("keydown", (evt) => {
        if (evt.key === "Backspace" || evt.key === "Delete") usedDeletionKey = true;
      });
      // Cursor ans Ende, damit Rücktaste sinnvoll funktioniert.
      requestAnimationFrame(() => input.setSelectionRange(input.value.length, input.value.length));
    }
    const btn = makeButton("Prüfen");
    btn.addEventListener("click", () => {
      if (resolved) return;
      const value = input.value;
      if (value === spec.targetText && usedDeletionKey) {
        report({ correct: true });
      } else if (value !== spec.targetText) {
        report({ correct: false, whatWasWrong: "Der eingegebene Text stimmt noch nicht genau mit der Vorgabe überein." });
      } else {
        report({ correct: false, whatWasWrong: "Nutze zum Korrigieren die Rücktaste oder Entf, nicht nur Neueingabe." });
      }
    });
    container.append(input, btn);
    input.focus();
    return () => {};
  }

  if (spec.mode === "enter") {
    const input = makeInput();
    input.addEventListener("keydown", (evt) => {
      if (resolved) return;
      if (evt.key === "Enter") {
        const correct = input.value === spec.targetText;
        report(
          correct
            ? { correct: true }
            : { correct: false, whatWasWrong: "Der Text stimmte beim Bestätigen mit Enter noch nicht genau." }
        );
      }
    });
    const hint = document.createElement("p");
    hint.className = "desktop-note";
    hint.textContent = "Bestätige mit der Enter-Taste, nicht mit einer Schaltfläche.";
    container.append(input, hint);
    input.focus();
    return () => {};
  }

  if (spec.mode === "esc") {
    const input = makeInput();
    input.value = spec.prefill;
    input.addEventListener("keydown", (evt) => {
      if (resolved) return;
      if (evt.key === "Escape") {
        evt.preventDefault();
        input.value = spec.prefill;
        report({ correct: true });
      } else if (evt.key === "Enter") {
        report({ correct: false, whatWasWrong: "Das hätte die Änderung bestätigt statt sie abzubrechen. Drücke stattdessen Esc." });
        input.value = spec.prefill;
      }
    });
    const hint = document.createElement("p");
    hint.className = "desktop-note";
    hint.textContent = "Brich mit der Esc-Taste ab, nicht mit einer Schaltfläche.";
    container.append(input, hint);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    return () => {};
  }

  if (spec.mode === "tab") {
    const wrap = document.createElement("div");
    wrap.className = "tab-fields";
    const inputs = [];
    spec.fields.forEach((field, idx) => {
      const row = document.createElement("label");
      row.className = "tab-field-row";
      const span = document.createElement("span");
      span.textContent = field.label;
      const input = makeInput();
      if (idx > 0) input.style.pointerEvents = "none"; // nur per Tab erreichbar
      row.append(span, input);
      wrap.appendChild(row);
      inputs.push(input);
    });
    const btn = makeButton("Fertig");
    btn.addEventListener("click", () => {
      if (resolved) return;
      const allCorrect = spec.fields.every((f, i) => inputs[i].value.trim().toLowerCase() === f.value.toLowerCase());
      report(
        allCorrect
          ? { correct: true }
          : { correct: false, whatWasWrong: "Noch nicht alle Felder sind richtig ausgefüllt." }
      );
    });
    container.append(wrap, btn);
    inputs[0].focus();
    return () => {};
  }

  return () => {};
}
