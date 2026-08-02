// Rendert und validiert "kind: window"-Aufgaben: Startmenü öffnen/nutzen,
// Taskleiste, sowie Fenster minimieren/maximieren/schließen/verschieben/
// wechseln. onAttempt(detail) siehe desktopSim.js. Gibt eine cleanup()-
// Funktion zurück (entfernt ggf. globale Tastatur-Listener).

function makeStage() {
  const stage = document.createElement("div");
  stage.className = "window-stage";
  return stage;
}

function makeTaskbar() {
  const bar = document.createElement("div");
  bar.className = "taskbar";
  const start = document.createElement("button");
  start.type = "button";
  start.className = "start-btn";
  start.textContent = "Start";
  bar.appendChild(start);
  const appsWrap = document.createElement("div");
  appsWrap.className = "taskbar-apps";
  bar.appendChild(appsWrap);
  const clock = document.createElement("div");
  clock.className = "taskbar-clock";
  clock.textContent = "12:41";
  bar.appendChild(clock);
  return { bar, start, appsWrap };
}

function windowButtons(onMin, onMax, onClose) {
  const wrap = document.createElement("div");
  wrap.className = "window-controls";
  const btn = (symbol, cls, handler) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `window-ctrl-btn ${cls}`;
    b.textContent = symbol;
    b.addEventListener("click", handler);
    return b;
  };
  wrap.append(btn("–", "win-min", onMin), btn("▢", "win-max", onMax), btn("✕", "win-close", onClose));
  return wrap;
}

export function renderWindowTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  const report = (detail) => {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  };
  let cleanupKeydown = null;

  const stage = makeStage();
  container.appendChild(stage);

  if (spec.mode === "start-open") {
    const { bar, start } = makeTaskbar();
    stage.appendChild(bar);
    start.addEventListener("click", () => report({ correct: true }));
  }

  if (spec.mode === "start-launch") {
    const { bar } = makeTaskbar();
    stage.appendChild(bar);
    const menu = document.createElement("div");
    menu.className = "start-menu";
    (spec.apps || []).forEach((name) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "start-menu-item";
      item.textContent = name;
      item.addEventListener("click", () => {
        report(
          name === spec.appName
            ? { correct: true }
            : { correct: false, whatWasWrong: `„${name}“ ist nicht das gesuchte Programm.` }
        );
      });
      menu.appendChild(item);
    });
    stage.appendChild(menu);
  }

  if (spec.mode === "taskbar-find") {
    const { bar, appsWrap } = makeTaskbar();
    (spec.apps || []).forEach((name) => {
      const icon = document.createElement("button");
      icon.type = "button";
      icon.className = "taskbar-app-icon";
      icon.textContent = name.slice(0, 1);
      icon.title = name;
      icon.setAttribute("aria-label", name);
      icon.addEventListener("click", () => {
        report(
          name === spec.appName
            ? { correct: true }
            : { correct: false, whatWasWrong: `Das war „${name}“, nicht das gesuchte Fenster.` }
        );
      });
      appsWrap.appendChild(icon);
    });
    stage.appendChild(bar);
  }

  if (["win-close", "win-minimize", "win-maximize"].includes(spec.mode)) {
    const win = document.createElement("div");
    win.className = "window-box";
    const titlebar = document.createElement("div");
    titlebar.className = "window-titlebar";
    const title = document.createElement("span");
    title.textContent = spec.windowTitle || "Programm";
    titlebar.appendChild(title);
    const targetMode = spec.mode;
    titlebar.appendChild(
      windowButtons(
        () =>
          report(
            targetMode === "win-minimize"
              ? { correct: true }
              : { correct: false, whatWasWrong: "Das war die Schaltfläche zum Minimieren, nicht die gesuchte." }
          ),
        () =>
          report(
            targetMode === "win-maximize"
              ? { correct: true }
              : { correct: false, whatWasWrong: "Das war die Schaltfläche zum Maximieren, nicht die gesuchte." }
          ),
        () =>
          report(
            targetMode === "win-close"
              ? { correct: true }
              : { correct: false, whatWasWrong: "Das war die Schaltfläche zum Schließen, nicht die gesuchte." }
          )
      )
    );
    win.appendChild(titlebar);
    const body = document.createElement("div");
    body.className = "window-body";
    win.appendChild(body);
    stage.appendChild(win);
  }

  if (spec.mode === "win-drag") {
    const win = document.createElement("div");
    win.className = "window-box draggable-window";
    win.draggable = true;
    const titlebar = document.createElement("div");
    titlebar.className = "window-titlebar";
    titlebar.textContent = spec.windowTitle || "Programm";
    win.appendChild(titlebar);
    const body = document.createElement("div");
    body.className = "window-body";
    win.appendChild(body);
    stage.appendChild(win);

    const zone = document.createElement("div");
    zone.className = "drop-zone";
    zone.textContent = "Zielbereich";
    stage.appendChild(zone);

    win.addEventListener("dragstart", (evt) => {
      evt.dataTransfer.setData("text/plain", "window");
    });
    zone.addEventListener("dragover", (evt) => evt.preventDefault());
    zone.addEventListener("drop", (evt) => {
      evt.preventDefault();
      const dragged = evt.dataTransfer.getData("text/plain");
      report(
        dragged === "window"
          ? { correct: true }
          : { correct: false, whatWasWrong: "Das Fenster wurde nicht im Zielbereich losgelassen." }
      );
    });
  }

  if (spec.mode === "win-switch-alttab") {
    (spec.windowTitles || []).forEach((title, i) => {
      const win = document.createElement("div");
      win.className = "window-box stacked-window";
      win.style.setProperty("--stack-index", String(i));
      const titlebar = document.createElement("div");
      titlebar.className = "window-titlebar";
      titlebar.textContent = title;
      win.appendChild(titlebar);
      stage.appendChild(win);
    });
    const onKeydown = (evt) => {
      if (resolved) return;
      if (evt.key === "Tab" && evt.altKey) {
        evt.preventDefault();
        report({ correct: true });
      }
    };
    window.addEventListener("keydown", onKeydown);
    cleanupKeydown = () => window.removeEventListener("keydown", onKeydown);
  }

  return () => {
    if (cleanupKeydown) cleanupKeydown();
  };
}
