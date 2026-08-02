// Rendert und validiert alle "kind: desktop"-Aufgaben aus Modul 1.
// onAttempt(detail) wird bei jeder auswertbaren Aktion aufgerufen:
// detail = { correct: boolean, whatWasRight?: string, whatWasWrong?: string }
// Rückgabewert: eine cleanup()-Funktion, die vor dem Rendern der nächsten
// Aufgabe aufgerufen werden muss (entfernt globale Event-Listener).

function iconSvg(icon) {
  if (icon.type === "folder") {
    return `<svg viewBox="0 0 48 40" class="icon-glyph" aria-hidden="true">
      <path d="M2 6 h14 l4 5 h26 v25 a2 2 0 0 1-2 2 H4 a2 2 0 0 1-2-2 Z" fill="var(--folder-fill)"/>
      <path d="M2 6 a2 2 0 0 1 2-2 h12 l4 5 H4 a2 2 0 0 1-2-2Z" fill="var(--folder-tab)"/>
    </svg>`;
  }
  if (icon.type === "trash") {
    return `<svg viewBox="0 0 40 44" class="icon-glyph" aria-hidden="true">
      <path d="M8 10 h24 l-2 30 a2 2 0 0 1-2 2 H12 a2 2 0 0 1-2-2 Z" fill="var(--trash-fill)" stroke="var(--trash-stroke)" stroke-width="1.5"/>
      <path d="M4 10 h32 M14 10 l1.5-4 h9 l1.5 4" fill="none" stroke="var(--trash-stroke)" stroke-width="2"/>
      <path d="M16 16 v20 M20 16 v20 M24 16 v20" stroke="var(--trash-stroke)" stroke-width="1.5"/>
    </svg>`;
  }
  if (icon.type === "zip") {
    return `<svg viewBox="0 0 40 48" class="icon-glyph" aria-hidden="true">
      <path d="M4 2 h20 l12 12 v32 H4 Z" fill="var(--zip-fill)" stroke="var(--file-stroke)" stroke-width="1.5"/>
      <path d="M24 2 v12 h12 Z" fill="var(--file-fold)"/>
      <path d="M16 2 v6 M20 8 v6 M16 14 v6 M20 20 v6 M16 26 v6" stroke="var(--file-stroke)" stroke-width="1.5"/>
    </svg><span class="icon-ext">ZIP</span>`;
  }
  if (icon.type === "usb") {
    return `<svg viewBox="0 0 40 44" class="icon-glyph" aria-hidden="true">
      <path d="M10 14 h20 v22 a3 3 0 0 1-3 3 H13 a3 3 0 0 1-3-3 Z" fill="var(--usb-fill)" stroke="var(--usb-stroke)" stroke-width="1.5"/>
      <path d="M15 6 h10 v8 h-10 Z" fill="var(--usb-stroke)"/>
      <path d="M15 22 h10 M15 28 h10" stroke="var(--usb-fill)" stroke-width="1.5"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 40 48" class="icon-glyph" aria-hidden="true">
    <path d="M4 2 h20 l12 12 v32 H4 Z" fill="var(--file-fill)" stroke="var(--file-stroke)" stroke-width="1.5"/>
    <path d="M24 2 v12 h12 Z" fill="var(--file-fold)"/>
  </svg>
  <span class="icon-ext">${(icon.ext || "").toUpperCase()}</span>`;
}

function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const bs = new Set(b);
  return a.every((x) => bs.has(x));
}

export function renderDesktopTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  let selected = [];
  let anchorId = null;
  let reachedTargetForDeselect = false;

  const stage = document.createElement("div");
  stage.className = "desktop-stage";
  stage.tabIndex = 0;

  const needsToolbar = ["copy", "cut", "paste", "undo"].includes(spec.mode);
  if (needsToolbar) {
    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";
    const buttons = {
      copy: "Kopieren",
      cut: "Ausschneiden",
      paste: "Einfügen",
      undo: "Rückgängig",
    };
    Object.entries(buttons).forEach(([key, label]) => {
      const btn = document.createElement("button");
      btn.className = "toolbar-btn";
      btn.type = "button";
      btn.textContent = label;
      btn.addEventListener("click", () => {
        if (resolved) return;
        report({
          correct: false,
          whatWasWrong: `Nutze hier die passende Tastenkombination statt der Schaltfläche „${label}“.`,
        });
      });
      toolbar.appendChild(btn);
    });
    container.appendChild(toolbar);
  }

  if (spec.setupNote) {
    const note = document.createElement("p");
    note.className = "desktop-note";
    note.textContent = spec.setupNote;
    container.appendChild(note);
  }

  container.appendChild(stage);

  const iconEls = new Map();
  for (const icon of spec.icons || []) {
    const el = document.createElement("div");
    el.className = "desktop-icon";
    el.style.gridColumn = String(icon.col + 1);
    el.style.gridRow = String(icon.row + 1);
    el.draggable = spec.mode === "dragdrop" && icon.id === spec.fileId;
    el.innerHTML = `${iconSvg(icon)}<span class="icon-label">${icon.name}</span>`;
    el.dataset.id = icon.id;
    iconEls.set(icon.id, el);
    stage.appendChild(el);
    wireIcon(el, icon);
  }

  let checkBtn = null;
  if (["select-noncontig", "select-range", "select-all"].includes(spec.mode)) {
    checkBtn = document.createElement("button");
    checkBtn.className = "check-btn";
    checkBtn.type = "button";
    checkBtn.textContent = "Auswahl prüfen";
    container.appendChild(checkBtn);
    checkBtn.addEventListener("click", () => {
      if (resolved) return;
      const expected = spec.expectedIds;
      if (sameSet(selected, expected)) {
        report({ correct: true });
      } else {
        report({ correct: false, whatWasWrong: "Die ausgewählten Elemente stimmen noch nicht mit dem Auftrag überein." });
      }
    });
  }

  function report(detail) {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  }

  function updateSelectionVisuals() {
    iconEls.forEach((el, id) => el.classList.toggle("selected", selected.includes(id)));
  }

  function orderedIds() {
    return (spec.icons || []).map((i) => i.id);
  }

  function handlePlainClick(icon, evt) {
    if (resolved) return;
    const ids = orderedIds();
    if (evt.shiftKey && anchorId && ["select-range"].includes(spec.mode)) {
      const a = ids.indexOf(anchorId);
      const b = ids.indexOf(icon.id);
      const [lo, hi] = a < b ? [a, b] : [b, a];
      selected = ids.slice(lo, hi + 1);
      updateSelectionVisuals();
      return;
    }
    if ((evt.ctrlKey || evt.metaKey) && ["select-noncontig", "copy", "cut", "paste"].includes(spec.mode) === false) {
      // Strg+Klick außerhalb der Mehrfachauswahl-Aufgabe: wie normaler Klick behandeln
    }
    if ((evt.ctrlKey || evt.metaKey) && spec.mode === "select-noncontig") {
      if (selected.includes(icon.id)) selected = selected.filter((x) => x !== icon.id);
      else selected = [...selected, icon.id];
      anchorId = icon.id;
      updateSelectionVisuals();
      return;
    }

    // Normaler Einzelklick: Auswahl auf genau dieses Element setzen.
    selected = [icon.id];
    anchorId = icon.id;
    updateSelectionVisuals();

    switch (spec.mode) {
      case "click":
        report(
          icon.id === spec.targetId
            ? { correct: true }
            : { correct: false, whatWasWrong: `Du hast „${icon.name}“ angeklickt, gesucht war eine andere Datei.` }
        );
        break;
      case "select-deselect":
        if (icon.id === spec.targetId) {
          reachedTargetForDeselect = true;
        } else {
          report({ correct: false, whatWasWrong: "Das ist nicht das im Auftrag genannte Element." });
        }
        break;
      default:
        break;
    }
  }

  function handleEmptyClick() {
    if (resolved) return;
    if (spec.mode === "select-deselect") {
      if (reachedTargetForDeselect) {
        selected = [];
        updateSelectionVisuals();
        report({ correct: true });
      } else {
        report({ correct: false, whatWasWrong: "Wähle zuerst das genannte Element aus, bevor du die Auswahl aufhebst." });
      }
      return;
    }
    selected = [];
    anchorId = null;
    updateSelectionVisuals();
  }

  stage.addEventListener("click", (evt) => {
    if (evt.target === stage) handleEmptyClick();
  });

  stage.addEventListener("contextmenu", (evt) => {
    if (spec.mode !== "create-item" || evt.target !== stage) return;
    evt.preventDefault();
    if (resolved) return;
    openContextMenu(evt.clientX, evt.clientY);
  });

  function wireIcon(el, icon) {
    el.addEventListener("click", (evt) => {
      evt.stopPropagation();
      handlePlainClick(icon, evt);
    });

    if (spec.mode === "dblclick" || spec.mode === "distinguish") {
      el.addEventListener("dblclick", (evt) => {
        evt.stopPropagation();
        if (resolved || spec.mode !== "dblclick") return;
        report(
          icon.id === spec.targetId
            ? { correct: true }
            : { correct: false, whatWasWrong: `Doppelklick war auf „${icon.name}“, nicht auf das gesuchte Element.` }
        );
      });
    }

    el.addEventListener("contextmenu", (evt) => {
      evt.preventDefault();
      evt.stopPropagation();
      if (resolved || !["rightclick", "rename"].includes(spec.mode)) return;
      if (icon.id !== spec.targetId) {
        report({ correct: false, whatWasWrong: `Rechtsklick war auf „${icon.name}“, nicht auf das gesuchte Element.` });
        return;
      }
      if (spec.mode === "rename") {
        openContextMenu(evt.clientX, evt.clientY, () => startRename(el, icon));
      } else {
        openContextMenu(evt.clientX, evt.clientY);
      }
    });

    if (spec.mode === "dragdrop" || spec.mode === "distinguish") {
      el.addEventListener("dragstart", (evt) => {
        evt.dataTransfer.setData("text/plain", icon.id);
      });
      if (icon.type === "folder") {
        el.addEventListener("dragover", (evt) => evt.preventDefault());
        el.addEventListener("drop", (evt) => {
          evt.preventDefault();
          if (resolved) return;
          const draggedId = evt.dataTransfer.getData("text/plain");
          const correct = draggedId === spec.fileId && icon.id === spec.folderId;
          report(
            correct
              ? { correct: true }
              : { correct: false, whatWasWrong: "Diese Kombination aus Datei und Zielordner passt noch nicht zum Auftrag." }
          );
        });
      }
    }
  }

  function startRename(el, icon) {
    const labelEl = el.querySelector(".icon-label");
    const input = document.createElement("input");
    input.type = "text";
    input.className = "rename-input";
    input.value = icon.name;
    labelEl.replaceWith(input);
    input.focus();
    input.select();
    input.addEventListener("click", (e) => e.stopPropagation());
    input.addEventListener("keydown", (evt) => {
      evt.stopPropagation();
      if (resolved) return;
      if (evt.key === "Enter") {
        report(
          input.value === spec.targetName
            ? { correct: true }
            : { correct: false, whatWasWrong: "Der neue Name stimmt noch nicht genau mit der Vorgabe überein." }
        );
      }
    });
  }

  function openContextMenu(x, y, onCorrect) {
    const existing = document.querySelector(".context-menu");
    if (existing) existing.remove();
    const menu = document.createElement("div");
    menu.className = "context-menu";
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    for (const opt of spec.menuOptions) {
      const item = document.createElement("button");
      item.className = "context-menu-item";
      item.type = "button";
      item.textContent = opt.label;
      item.addEventListener("click", () => {
        menu.remove();
        if (resolved) return;
        if (opt.id === spec.correctOptionId) {
          if (onCorrect) onCorrect();
          else report({ correct: true });
        } else {
          report({ correct: false, whatWasWrong: `„${opt.label}“ war nicht der gesuchte Befehl.` });
        }
      });
      menu.appendChild(item);
    }
    document.body.appendChild(menu);
    const closeOnOutsideClick = (evt) => {
      if (!menu.contains(evt.target)) {
        menu.remove();
        document.removeEventListener("click", closeOnOutsideClick, true);
      }
    };
    setTimeout(() => document.addEventListener("click", closeOnOutsideClick, true), 0);
  }

  function onKeyDown(evt) {
    if (resolved) return;
    const ctrl = evt.ctrlKey || evt.metaKey;
    const key = evt.key.toLowerCase();

    if (spec.mode === "select-all" && ctrl && key === "a") {
      evt.preventDefault();
      selected = orderedIds();
      updateSelectionVisuals();
      return;
    }
    if (spec.mode === "copy" && ctrl && key === "c") {
      evt.preventDefault();
      report(
        selected.length === 1 && selected[0] === spec.targetId
          ? { correct: true }
          : { correct: false, whatWasWrong: "Wähle zuerst das genannte Element aus, bevor du Strg+C drückst." }
      );
      return;
    }
    if (spec.mode === "cut" && ctrl && key === "x") {
      evt.preventDefault();
      report(
        selected.length === 1 && selected[0] === spec.targetId
          ? { correct: true }
          : { correct: false, whatWasWrong: "Wähle zuerst das genannte Element aus, bevor du Strg+X drückst." }
      );
      return;
    }
    if (spec.mode === "paste" && ctrl && key === "v") {
      evt.preventDefault();
      report(
        selected.length === 1 && selected[0] === spec.targetFolderId
          ? { correct: true }
          : { correct: false, whatWasWrong: "Wähle zuerst den genannten Zielordner aus, bevor du Strg+V drückst." }
      );
      return;
    }
    if (spec.mode === "undo" && ctrl && key === "z") {
      evt.preventDefault();
      report({ correct: true });
      return;
    }
  }

  window.addEventListener("keydown", onKeyDown);

  return function cleanup() {
    window.removeEventListener("keydown", onKeyDown);
    const menu = document.querySelector(".context-menu");
    if (menu) menu.remove();
  };
}
