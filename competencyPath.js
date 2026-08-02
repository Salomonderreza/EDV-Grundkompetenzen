import { STATUS } from "./config.js";

const COL_W = 168;
const ROW_H = 46;
const PAD = 28;
const R = 9;

function statusColorVar(status) {
  switch (status) {
    case STATUS.SICHER:
      return "var(--node-sicher)";
    case STATUS.FAST_SICHER:
      return "var(--node-fast)";
    case STATUS.IN_UEBUNG:
      return "var(--node-uebung)";
    case STATUS.WIEDERHOLEN:
      return "var(--node-wiederholen)";
    default:
      return "var(--node-neu)";
  }
}

function layout(competencies, categories) {
  const byCat = {};
  categories.forEach((c) => (byCat[c.id] = []));
  competencies.forEach((c) => byCat[c.category]?.push(c));
  const pos = {};
  categories.forEach((cat, colIdx) => {
    byCat[cat.id].forEach((c, rowIdx) => {
      pos[c.id] = {
        x: PAD + colIdx * COL_W,
        y: PAD + rowIdx * ROW_H,
      };
    });
  });
  const maxRows = Math.max(1, ...categories.map((c) => byCat[c.id].length));
  return { pos, byCat, maxRows };
}

// competencies: Kompetenzliste eines Moduls; summary: Ausgabe von moduleSummary()
// nextId: id der aktuell empfohlenen Kompetenz (oder null)
// categories: [{id, label}, ...] in Anzeigereihenfolge (modulspezifisch)
// moduleLabel: für das aria-label des Diagramms (z. B. "Modul 2")
export function renderCompetencyPath(container, competencies, summary, nextId, categories, moduleLabel = "") {
  const { pos, maxRows } = layout(competencies, categories);
  const statusById = Object.fromEntries(summary.map((s) => [s.id, s]));
  const width = PAD * 2 + Math.max(0, categories.length - 1) * COL_W + 120;
  const height = PAD * 2 + maxRows * ROW_H;

  const edges = [];
  competencies.forEach((c) => {
    (c.prereqs || []).forEach((p) => {
      if (pos[p] && pos[c.id]) edges.push([pos[p], pos[c.id]]);
    });
  });

  const edgeLines = edges
    .map(
      ([a, b]) =>
        `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="path-edge" />`
    )
    .join("");

  const nodes = competencies
    .map((c) => {
      const p = pos[c.id];
      const s = statusById[c.id];
      if (!p || !s) return "";
      const color = statusColorVar(s.status);
      const isNext = c.id === nextId;
      return `<g class="path-node${isNext ? " path-node-next" : ""}" data-id="${c.id}">
        <circle cx="${p.x}" cy="${p.y}" r="${R}" fill="${color}" stroke="var(--ink)" stroke-width="1" />
        <title>${c.label} — ${s.status}</title>
      </g>`;
    })
    .join("");

  const columnLabels = categories
    .map(
      (cat, i) =>
        `<text x="${PAD + i * COL_W}" y="${PAD - 14}" class="path-col-label" text-anchor="middle">${cat.label}</text>`
    )
    .join("");

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${Math.max(height, 60)}" class="competency-path" role="img" aria-label="Kompetenzbaum von ${moduleLabel}">
      ${columnLabels}
      ${edgeLines}
      ${nodes}
    </svg>
  `;
}
