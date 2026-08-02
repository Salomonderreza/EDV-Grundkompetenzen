// Rendert und validiert "kind: explorer"-Aufgaben: Navigation durch eine
// simulierte Ordnerstruktur, Suche und Sortierung. onAttempt(detail) siehe
// desktopSim.js. Gibt eine cleanup()-Funktion zurück.

function folderGlyph() {
  return `<svg viewBox="0 0 48 40" class="icon-glyph" aria-hidden="true">
    <path d="M2 6 h14 l4 5 h26 v25 a2 2 0 0 1-2 2 H4 a2 2 0 0 1-2-2 Z" fill="var(--folder-fill)"/>
    <path d="M2 6 a2 2 0 0 1 2-2 h12 l4 5 H4 a2 2 0 0 1-2-2Z" fill="var(--folder-tab)"/>
  </svg>`;
}
function fileGlyph(ext) {
  return `<svg viewBox="0 0 40 48" class="icon-glyph" aria-hidden="true">
    <path d="M4 2 h20 l12 12 v32 H4 Z" fill="var(--file-fill)" stroke="var(--file-stroke)" stroke-width="1.5"/>
    <path d="M24 2 v12 h12 Z" fill="var(--file-fold)"/>
  </svg><span class="icon-ext">${(ext || "").toUpperCase()}</span>`;
}

function findNode(tree, path) {
  let node = tree;
  for (const step of path) {
    node = (node.folders || []).find((f) => f.name === step);
    if (!node) return null;
  }
  return node;
}

export function renderExplorerTask(container, spec, onAttempt) {
  container.innerHTML = "";
  let resolved = false;
  const report = (detail) => {
    if (detail.correct) resolved = true;
    onAttempt(detail);
  };

  const wrap = document.createElement("div");
  wrap.className = "explorer-stage";
  container.appendChild(wrap);

  // ---------- Navigation (enter / up / breadcrumb) ----------
  if (["enter", "up", "breadcrumb"].includes(spec.mode)) {
    let path = [...(spec.startPath || [])];

    function render() {
      wrap.innerHTML = "";
      const bar = document.createElement("div");
      bar.className = "explorer-bar";
      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "explorer-up-btn";
      upBtn.textContent = "↑ Eine Ebene nach oben";
      upBtn.disabled = path.length === 0;
      bar.appendChild(upBtn);
      const crumb = document.createElement("div");
      crumb.className = "breadcrumb";
      const segments = [spec.tree.name, ...path];
      segments.forEach((seg, i) => {
        const segBtn = document.createElement("button");
        segBtn.type = "button";
        segBtn.className = "breadcrumb-segment";
        segBtn.textContent = seg;
        segBtn.addEventListener("click", () => {
          if (resolved) return;
          if (spec.mode === "breadcrumb") {
            const clickedPath = segments.slice(1, i + 1);
            report(
              sameArray(clickedPath, spec.targetPath)
                ? { correct: true }
                : { correct: false, whatWasWrong: `„${seg}“ ist nicht der gesuchte Ordner in der Pfadleiste.` }
            );
          } else {
            path = segments.slice(1, i + 1);
            render();
          }
        });
        crumb.appendChild(segBtn);
        if (i < segments.length - 1) {
          const sep = document.createElement("span");
          sep.className = "breadcrumb-sep";
          sep.textContent = "›";
          crumb.appendChild(sep);
        }
      });
      bar.appendChild(crumb);
      wrap.appendChild(bar);

      upBtn.addEventListener("click", () => {
        if (resolved) return;
        if (spec.mode === "up") {
          const targetLen = spec.targetPath ? spec.targetPath.length : 0;
          if (path.length - 1 === targetLen) {
            path = path.slice(0, -1);
            report({ correct: true });
            render();
            return;
          }
        }
        if (path.length === 0) return;
        path = path.slice(0, -1);
        render();
      });

      const node = findNode(spec.tree, path) || spec.tree;
      const grid = document.createElement("div");
      grid.className = "explorer-grid";
      (node.folders || []).forEach((f) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "explorer-item";
        el.innerHTML = `${folderGlyph()}<span class="icon-label">${f.name}</span>`;
        el.addEventListener("click", () => {
          if (resolved) return;
          if (spec.mode === "enter") {
            const nextPath = [...path, f.name];
            const expectedNext = spec.targetPath[nextPath.length - 1];
            if (f.name === expectedNext) {
              path = nextPath;
              if (path.length === spec.targetPath.length) {
                report({ correct: true });
              }
              render();
            } else {
              report({ correct: false, whatWasWrong: `„${f.name}“ führt nicht zum gesuchten Ordner.` });
            }
          } else {
            path = [...path, f.name];
            render();
          }
        });
        grid.appendChild(el);
      });
      (node.files || []).forEach((name) => {
        const ext = name.split(".").pop();
        const el = document.createElement("div");
        el.className = "explorer-item explorer-item-file";
        el.innerHTML = `${fileGlyph(ext)}<span class="icon-label">${name}</span>`;
        grid.appendChild(el);
      });
      wrap.appendChild(grid);
    }
    render();
  }

  // ---------- Suche ----------
  if (spec.mode === "search") {
    const bar = document.createElement("div");
    bar.className = "explorer-bar";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-input explorer-search-input";
    input.placeholder = "Suchen …";
    bar.appendChild(input);
    wrap.appendChild(bar);

    const grid = document.createElement("div");
    grid.className = "explorer-grid";
    wrap.appendChild(grid);

    function renderResults() {
      const q = input.value.trim().toLowerCase();
      grid.innerHTML = "";
      const matches = q ? spec.files.filter((name) => name.toLowerCase().includes(q)) : [];
      matches.forEach((name) => {
        const ext = name.split(".").pop();
        const el = document.createElement("button");
        el.type = "button";
        el.className = "explorer-item";
        el.innerHTML = `${fileGlyph(ext)}<span class="icon-label">${name}</span>`;
        el.addEventListener("click", () => {
          if (resolved) return;
          report(
            name === spec.targetFile
              ? { correct: true }
              : { correct: false, whatWasWrong: `„${name}“ ist nicht die gesuchte Datei.` }
          );
        });
        grid.appendChild(el);
      });
    }
    input.addEventListener("input", renderResults);
  }

  // ---------- Sortieren ----------
  if (spec.mode === "sort") {
    const bar = document.createElement("div");
    bar.className = "explorer-bar";
    ["name", "datum", "groesse"].forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "explorer-sort-btn";
      btn.textContent = { name: "Name", datum: "Datum", groesse: "Größe" }[key];
      btn.addEventListener("click", () => {
        if (resolved) return;
        report(
          key === spec.sortBy
            ? { correct: true }
            : { correct: false, whatWasWrong: `Sortierung nach „${btn.textContent}“ war nicht gefragt.` }
        );
      });
      bar.appendChild(btn);
    });
    wrap.appendChild(bar);

    const grid = document.createElement("div");
    grid.className = "explorer-list";
    (spec.files || []).forEach((f) => {
      const row = document.createElement("div");
      row.className = "explorer-list-row";
      row.innerHTML = `<span>${f.name}</span><span>${f.datum}</span><span>${f.groesse}</span>`;
      grid.appendChild(row);
    });
    wrap.appendChild(grid);
  }

  return () => {};
}

function sameArray(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
