import { MODULES, STATUS, DEFAULT_THRESHOLDS, APP_VERSION } from "./config.js";
import {
  emptyStats,
  statsToPlain,
  statsFromPlain,
  computeStatus,
  currentPhase,
  pickNextCompetency,
  moduleSummary,
  markIntroSeen,
} from "./competencyModel.js";
import { buildTask, applyResult } from "./taskEngine.js";
import { buildFeedback, confirmationLine } from "./feedbackEngine.js";
import { MODULE_CONTENT } from "./registry.js";
import { renderDesktopTask } from "./desktopSim.js";
import { renderKeyboardTask } from "./keyboardTasks.js";
import { renderWindowTask } from "./windowSim.js";
import { renderQuizTask } from "./quizTask.js";
import { renderExplorerTask } from "./explorerSim.js";
import { renderDialogTask } from "./dialogTask.js";
import { renderCompetencyPath } from "./competencyPath.js";
import * as storage from "./storage.js";

const app = document.getElementById("app");

// ---------- Zustand ----------
let session = null;
let settings = loadSettings();
let sessionLog = { tasksDone: 0, newlySicher: [] };
let currentTaskCleanup = null;
let failedAttemptsThisTask = 0;
let pinnedCompetencyId = null; // manuell im Menü ausgewählte Übung (überspringt die Empfehlung)

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem("edv-settings")) || { fontGross: false, kontrast: false, weniger_bewegung: false };
  } catch {
    return { fontGross: false, kontrast: false, weniger_bewegung: false };
  }
}
function saveSettings() {
  localStorage.setItem("edv-settings", JSON.stringify(settings));
  applySettingsToDom();
}
function applySettingsToDom() {
  document.body.classList.toggle("font-gross", settings.fontGross);
  document.body.classList.toggle("kontrast-hoch", settings.kontrast);
  document.body.classList.toggle("weniger-bewegung", settings.weniger_bewegung);
}

function teardownTask() {
  if (currentTaskCleanup) {
    currentTaskCleanup();
    currentTaskCleanup = null;
  }
}

function liveStatsFor(moduleId, competencyId) {
  const plain = session.moduleStats[moduleId]?.[competencyId];
  return plain ? statsFromPlain(plain) : emptyStats();
}
function allLiveStats(moduleId) {
  const out = {};
  for (const c of MODULE_CONTENT[moduleId].competencies) out[c.id] = liveStatsFor(moduleId, c.id);
  return out;
}
function persistStats(moduleId, competencyId, liveStats) {
  if (!session.moduleStats[moduleId]) session.moduleStats[moduleId] = {};
  session.moduleStats[moduleId][competencyId] = statsToPlain(liveStats);
  storage.saveSession(session).then((saved) => (session = saved));
}

// ---------- Startbildschirm ----------
async function renderStart() {
  teardownTask();
  const sessions = await storage.listSessions();
  app.innerHTML = `
    <div class="screen screen-start">
      <h1>Digitale Windows-Grundkompetenzen</h1>
      <p class="subtitle">Schritt für Schritt Maus, Tastatur und Auswahl trainieren.</p>
      <div class="card-row">
        <button class="primary-btn" id="btn-new">Neue Sitzung starten</button>
        <label class="secondary-btn file-btn">
          Lernpass importieren
          <input type="file" id="input-import" accept="application/json" hidden />
        </label>
      </div>
      ${
        sessions.length
          ? `<h2 class="section-title">Bestehende Sitzungen fortsetzen</h2>
             <ul class="session-list">
               ${sessions
                 .map(
                   (s) => `<li>
                    <button class="session-item" data-code="${s.lerncode}">
                      <span class="lerncode-chip">${s.lerncode}</span>
                      <span class="session-date">${s.updatedAt ? new Date(s.updatedAt).toLocaleDateString("de-DE") : ""}</span>
                    </button>
                  </li>`
                 )
                 .join("")}
             </ul>`
          : ""
      }
      <p class="privacy-note">Es werden keine Namen, kein Geburtsdatum und keine E-Mail-Adresse gespeichert – nur ein zufälliger Lerncode auf diesem Gerät. <button class="link-btn" id="btn-privacy">Mehr zum Datenschutz</button></p>
    </div>
  `;
  document.getElementById("btn-new").addEventListener("click", async () => {
    session = await storage.saveSession(storage.createNewSession());
    sessionLog = { tasksDone: 0, newlySicher: [] };
    pinnedCompetencyId = null;
    renderOverview();
  });
  document.getElementById("input-import").addEventListener("change", async (evt) => {
    const file = evt.target.files[0];
    if (!file) return;
    try {
      const imported = await storage.importSessionFromFile(file);
      session = await storage.saveSession(imported);
      sessionLog = { tasksDone: 0, newlySicher: [] };
      pinnedCompetencyId = null;
      renderOverview();
    } catch (err) {
      alert(err.message);
    }
  });
  document.getElementById("btn-privacy").addEventListener("click", renderPrivacyNotice);
  app.querySelectorAll(".session-item").forEach((btn) =>
    btn.addEventListener("click", async () => {
      session = await storage.loadSession(btn.dataset.code);
      sessionLog = { tasksDone: 0, newlySicher: [] };
      pinnedCompetencyId = null;
      renderOverview();
    })
  );
}

function renderPrivacyNotice() {
  app.innerHTML = `
    <div class="screen screen-settings">
      <button class="link-btn" id="btn-back">← Zurück</button>
      <h1>Datenschutz</h1>
      <ul class="privacy-list">
        <li>Keine Registrierung, keine Klarnamen, keine zentrale Speicherung.</li>
        <li>Der Lernfortschritt wird ausschließlich lokal in diesem Browser gespeichert.</li>
        <li>Kein Tracking, keine Werbung, keine eingebundenen Analysewerkzeuge.</li>
        <li>Schriftarten und Programmcode werden nicht von externen Servern nachgeladen.</li>
        <li>Du kannst deinen Lernstand jederzeit exportieren, importieren oder vollständig löschen.</li>
      </ul>
    </div>`;
  document.getElementById("btn-back").addEventListener("click", () => (session ? renderOverview() : renderStart()));
}

// ---------- Modulübersicht ----------
function renderOverview() {
  teardownTask();
  pinnedCompetencyId = null;
  app.innerHTML = `
    <div class="screen screen-overview">
      <header class="app-header">
        <span class="lerncode-chip">${session.lerncode}</span>
        <div class="header-actions">
          <button class="icon-btn" id="btn-settings" aria-label="Einstellungen">⚙</button>
          <button class="link-btn" id="btn-exit">Startseite</button>
        </div>
      </header>
      <h1>Kompetenzbereiche</h1>
      <p class="subtitle">Alle Module sind frei zugänglich — du kannst jederzeit zwischen ihnen wechseln.</p>
      <ul class="module-list">
        ${MODULES.map(
          (m) => `
          <li class="module-tile" data-id="${m.id}" tabindex="0">
            <span class="module-num">${m.nummer}</span>
            <span class="module-title">${m.titel}</span>
            <span class="module-status">${m.verfuegbar ? "In Bearbeitung" : "Noch keine Übungen hinterlegt"}</span>
          </li>`
        ).join("")}
      </ul>
    </div>
  `;
  document.getElementById("btn-settings").addEventListener("click", renderSettings);
  document.getElementById("btn-exit").addEventListener("click", renderStart);

  app.querySelectorAll(".module-tile").forEach((tile) => {
    const mod = MODULES.find((m) => m.id === tile.dataset.id);
    const activate = () => {
      if (mod.verfuegbar && MODULE_CONTENT[mod.id]) {
        renderModuleWorkspace(mod.id);
      } else {
        renderModulePlaceholder(mod);
      }
    };
    tile.addEventListener("click", activate);
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
}

// Module ohne Registrierung in MODULE_CONTENT haben noch keine Übungen,
// sollen aber wie jedes andere Modul jederzeit erreichbar sein (kein
// "gesperrt"-Zustand).
function renderModulePlaceholder(mod) {
  teardownTask();
  app.innerHTML = `
    <div class="screen screen-module">
      <header class="app-header">
        <span class="lerncode-chip">${session.lerncode}</span>
        <div class="header-actions">
          <button class="icon-btn" id="btn-settings" aria-label="Einstellungen">⚙</button>
          <button class="link-btn" id="btn-overview">Übersicht</button>
        </div>
      </header>
      <h1>Modul ${mod.nummer} · ${mod.titel}</h1>
      <div class="task-panel">
        <p>Für dieses Modul sind noch keine Übungen hinterlegt. Es ist bereits als eigener Bereich angelegt und jederzeit erreichbar, die Inhalte folgen in einer späteren Ausbaustufe.</p>
      </div>
    </div>
  `;
  document.getElementById("btn-settings").addEventListener("click", renderSettings);
  document.getElementById("btn-overview").addEventListener("click", renderOverview);
}

// ---------- Modul-Arbeitsbereich (modulunabhängig) ----------
function nextStepText(competency, phase, moduleTitle) {
  if (!competency) return `Du hast alle Teilkompetenzen von „${moduleTitle}“ erfolgreich abgeschlossen!`;
  const label = competency.label;
  switch (phase) {
    case "einfuehrung":
      return `Dein nächster Schritt: Lies dir die Einführung zu „${label}“ durch.`;
    case "gefuehrt":
      return `Dein nächster Schritt: Übe „${label}“ mit Hilfestellung.`;
    case "selbststaendig":
      return `Dein nächster Schritt: Übe „${label}“ selbstständig weiter.`;
    case "check":
      return `Dein nächster Schritt: Kompetenzcheck zu „${label}“.`;
    default:
      return `Dein nächster Schritt: weiter mit „${label}“.`;
  }
}

function manualStepText(competency, phase) {
  const label = competency.label;
  switch (phase) {
    case "einfuehrung":
      return `Ausgewählte Übung: Einführung zu „${label}“.`;
    case "gefuehrt":
      return `Ausgewählte Übung: „${label}“ – geführte Übung.`;
    case "selbststaendig":
      return `Ausgewählte Übung: „${label}“ – selbstständige Übung.`;
    case "check":
      return `Ausgewählte Übung: „${label}“ – Kompetenzcheck.`;
    default:
      return `Ausgewählte Übung: „${label}“.`;
  }
}

function renderModuleWorkspace(moduleId) {
  teardownTask();
  failedAttemptsThisTask = 0;
  const content = MODULE_CONTENT[moduleId];
  const mod = MODULES.find((m) => m.id === moduleId);
  const allStats = allLiveStats(moduleId);
  const summary = moduleSummary(content.competencies, allStats);
  const recommended = pickNextCompetency(content.competencies, allStats);
  const pinned = pinnedCompetencyId ? content.findCompetency(pinnedCompetencyId) : null;
  const activeComp = pinned || recommended;
  const isManual = !!pinned;
  const phase = activeComp ? currentPhase(allStats[activeComp.id]) : null;
  const banner = isManual ? manualStepText(activeComp, phase) : nextStepText(activeComp, phase, mod.titel);
  const showBackToRecommended = isManual && recommended && recommended.id !== activeComp.id;

  app.innerHTML = `
    <div class="screen screen-module">
      <header class="app-header">
        <span class="lerncode-chip">${session.lerncode}</span>
        <div class="header-actions">
          <button class="icon-btn" id="btn-settings" aria-label="Einstellungen">⚙</button>
          <button class="link-btn" id="btn-overview">Übersicht</button>
          <button class="link-btn" id="btn-finish">Sitzung beenden</button>
        </div>
      </header>
      <h1>Modul ${mod.nummer} · ${mod.titel}</h1>
      <p class="next-step-banner">${banner}</p>
      ${
        showBackToRecommended
          ? `<button class="link-btn" id="btn-back-to-recommended">← Zur empfohlenen Übung („${recommended.label}“)</button>`
          : ""
      }

      <div class="module-layout">
        <div class="path-panel" aria-hidden="true"></div>
        <div class="task-panel">
          <div id="intro-or-task"></div>
          <div class="feedback-panel" id="feedback-panel" aria-live="polite"></div>
        </div>
      </div>

      <details class="status-details" open>
        <summary>Alle Teilkompetenzen im Überblick — jede Übung ist direkt anklickbar</summary>
        <p class="status-hint">Alle Übungen sind jederzeit verfügbar: Klicke direkt auf eine Übung, um sie zu bearbeiten, zu wiederholen oder zu überspringen — in beliebiger Reihenfolge.</p>
        ${content.categories
          .map(
            (cat) => `
          <h3 class="cat-heading">${cat.label}</h3>
          <ul class="status-list">
            ${summary
              .filter((s) => s.category === cat.id)
              .map(
                (s) => `<li class="status-item status-${s.status.replace(/\s/g, "-")}${
                  activeComp && s.id === activeComp.id ? " active" : ""
                }">
                  <button type="button" class="status-item-btn" data-id="${s.id}">
                    <span>${s.label}</span>
                    <span class="status-badge">${s.status}</span>
                  </button>
                </li>`
              )
              .join("")}
          </ul>`
          )
          .join("")}
      </details>
    </div>
  `;

  renderCompetencyPath(app.querySelector(".path-panel"), content.competencies, summary, activeComp?.id || null, content.categories, `Modul ${mod.nummer}`);
  document.getElementById("btn-settings").addEventListener("click", renderSettings);
  document.getElementById("btn-overview").addEventListener("click", renderOverview);
  document.getElementById("btn-finish").addEventListener("click", () => renderSessionSummary(moduleId));
  if (showBackToRecommended) {
    document.getElementById("btn-back-to-recommended").addEventListener("click", () => {
      pinnedCompetencyId = null;
      renderModuleWorkspace(moduleId);
    });
  }
  app.querySelectorAll(".status-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pinnedCompetencyId = btn.dataset.id;
      renderModuleWorkspace(moduleId);
    });
  });

  if (!activeComp) {
    document.getElementById("intro-or-task").innerHTML = `<p class="module-complete">Alle Teilkompetenzen von „${mod.titel}“ sind sicher. Sehr gut gemacht!</p>`;
    return;
  }
  renderTaskOrIntro(moduleId, activeComp, allStats[activeComp.id]);
}

function renderTaskOrIntro(moduleId, competency, stats) {
  const content = MODULE_CONTENT[moduleId];
  const target = document.getElementById("intro-or-task");
  failedAttemptsThisTask = 0;

  const spec = buildTask(competency, content.tasks, stats, DEFAULT_THRESHOLDS);

  if (spec.kind === "abgeschlossen") {
    target.innerHTML = `
      <div class="intro-card">
        <p class="module-complete">„${competency.label}“ ist bereits sicher.</p>
        <button class="secondary-btn" id="btn-bonus-ueben">Trotzdem weiter üben</button>
      </div>`;
    document.getElementById("btn-bonus-ueben").addEventListener("click", () => {
      const gen = content.tasks[competency.id];
      const bonusSpec = gen.generate("selbststaendig", Math.random);
      bonusSpec.competencyId = competency.id;
      bonusSpec.instanceIndex = stats.instanceSeq;
      bonusSpec.templateId = `${competency.id}#${stats.instanceSeq}`;
      bonusSpec.phase = "selbststaendig";
      mountTask(moduleId, competency, stats, bonusSpec);
    });
    return;
  }

  if (spec.kind === "einfuehrung") {
    target.innerHTML = `
      <div class="intro-card">
        <h2>${competency.label}</h2>
        <p>${competency.intro}</p>
        <button class="primary-btn" id="btn-intro-weiter">Weiter zur Übung</button>
      </div>`;
    document.getElementById("btn-intro-weiter").addEventListener("click", () => {
      const updated = markIntroSeen(stats);
      persistStats(moduleId, competency.id, updated);
      renderModuleWorkspace(moduleId);
    });
    return;
  }

  mountTask(moduleId, competency, stats, spec);
}

function mountTask(moduleId, competency, stats, spec) {
  const target = document.getElementById("intro-or-task");
  const feedbackPanel = document.getElementById("feedback-panel");
  feedbackPanel.innerHTML = "";
  failedAttemptsThisTask = 0;

  target.innerHTML = `<p class="task-prompt">${spec.prompt}</p><div class="task-stage-wrap" id="task-stage"></div>`;
  const stage = document.getElementById("task-stage");

  const onAttempt = (detail) => {
    // Im Kompetenzcheck gibt es bewusst keine gestuften Hilfen ("ohne
    // direkte Anleitung") – ein Fehlversuch schließt den Check-Durchlauf
    // ab, ein neuer Check folgt später erneut.
    if (spec.phase === "check") {
      renderFeedback(feedbackPanel, {
        resolved: true,
        richtig: detail.correct ? "Kompetenzcheck bestanden." : null,
        falsch: detail.correct ? null : "Das war im Kompetenzcheck noch nicht richtig. Du bekommst später einen neuen Check.",
        hinweis: null,
      });
      finalizeTask(moduleId, competency, spec, { correct: detail.correct, hintLevel: 0 });
      return;
    }

    const feedback = buildFeedback(spec, detail, failedAttemptsThisTask);
    renderFeedback(feedbackPanel, feedback);

    if (detail.correct) {
      finalizeTask(moduleId, competency, spec, { correct: true, hintLevel: 0 });
    } else if (feedback.resolved) {
      // Nach Demonstration automatisch weiter.
      finalizeTask(moduleId, competency, spec, { correct: false, hintLevel: 4 });
    } else {
      failedAttemptsThisTask += 1;
    }
  };

  const renderers = {
    desktop: renderDesktopTask,
    keyboard: renderKeyboardTask,
    window: renderWindowTask,
    quiz: renderQuizTask,
    explorer: renderExplorerTask,
    dialog: renderDialogTask,
  };
  currentTaskCleanup = renderers[spec.kind](stage, spec, onAttempt);
}

function finalizeTask(moduleId, competency, spec, resolution) {
  resolution.isTransfer = spec.phase === "selbststaendig";
  const before = liveStatsFor(moduleId, competency.id);
  const wasSicherBefore = computeStatus(before) === STATUS.SICHER;
  const updated = applyResult(before, spec, resolution);
  persistStats(moduleId, competency.id, updated);
  sessionLog.tasksDone += 1;
  if (!wasSicherBefore && computeStatus(updated) === STATUS.SICHER) {
    sessionLog.newlySicher.push(competency.label);
  }
  teardownTask();
  window.setTimeout(() => renderModuleWorkspace(moduleId), 900);
}

function renderFeedback(panel, feedback) {
  const lines = [];
  if (feedback.richtig) lines.push(`<p class="fb-richtig">${feedback.richtig}</p>`);
  if (feedback.falsch) lines.push(`<p class="fb-falsch">${feedback.falsch}</p>`);
  if (feedback.hinweis) lines.push(`<p class="fb-hinweis">${feedback.hinweis}</p>`);
  if (feedback.resolved && !feedback.richtig) lines.push(`<p class="fb-info">${confirmationLine()}</p>`);
  panel.innerHTML = lines.join("");
}

// ---------- Sitzungsabschluss ----------
function renderSessionSummary(moduleId) {
  teardownTask();
  const content = MODULE_CONTENT[moduleId];
  const mod = MODULES.find((m) => m.id === moduleId);
  const allStats = allLiveStats(moduleId);
  const summary = moduleSummary(content.competencies, allStats);
  const stillPracticing = summary.filter((s) => s.status !== STATUS.SICHER).map((s) => s.label);
  const nextComp = pickNextCompetency(content.competencies, allStats);

  app.innerHTML = `
    <div class="screen screen-summary">
      <h1>Sitzungszusammenfassung</h1>
      <ul class="summary-list">
        <li>Heute bearbeitet: <strong>${sessionLog.tasksDone} Aufgaben</strong></li>
        <li>Neu sicher: <strong>${sessionLog.newlySicher.length ? sessionLog.newlySicher.join(", ") : "—"}</strong></li>
        <li>Weiter üben: <strong>${stillPracticing.length ? stillPracticing.slice(0, 3).join(", ") : "—"}</strong></li>
        <li>${nextStepText(nextComp, nextComp ? currentPhase(allStats[nextComp.id]) : null, mod.titel)}</li>
      </ul>
      <div class="self-assessment">
        <p>Wie sicher fühlst du dich gerade insgesamt?</p>
        <div class="card-row">
          <button class="secondary-btn" data-val="unsicher">Noch unsicher</button>
          <button class="secondary-btn" data-val="teilweise">Teilweise sicher</button>
          <button class="secondary-btn" data-val="sicher">Sicher</button>
        </div>
        <p class="hint-text" id="self-assessment-note" hidden>Danke für deine Einschätzung. Der tatsächliche Lernstand richtet sich weiterhin nach den bearbeiteten Aufgaben.</p>
      </div>
      <div class="card-row">
        <button class="primary-btn" id="btn-continue">Weiter üben</button>
        <button class="secondary-btn" id="btn-export">Lernpass exportieren</button>
        <button class="link-btn" id="btn-exit">Startseite</button>
      </div>
    </div>
  `;
  app.querySelectorAll(".self-assessment button").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("self-assessment-note").hidden = false;
    })
  );
  document.getElementById("btn-continue").addEventListener("click", () => {
    sessionLog = { tasksDone: 0, newlySicher: [] };
    renderModuleWorkspace(moduleId);
  });
  document.getElementById("btn-export").addEventListener("click", () => storage.exportSession(session));
  document.getElementById("btn-exit").addEventListener("click", renderStart);
}

// ---------- Einstellungen ----------
function renderSettings() {
  teardownTask();
  const previousScreen = session ? renderOverview : renderStart;
  app.innerHTML = `
    <div class="screen screen-settings">
      <button class="link-btn" id="btn-back">← Zurück</button>
      <h1>Einstellungen</h1>
      <div class="settings-group">
        <label class="switch-row"><input type="checkbox" id="chk-font" ${settings.fontGross ? "checked" : ""}/> Größere Schrift</label>
        <label class="switch-row"><input type="checkbox" id="chk-kontrast" ${settings.kontrast ? "checked" : ""}/> Hoher Kontrast</label>
        <label class="switch-row"><input type="checkbox" id="chk-bewegung" ${settings.weniger_bewegung ? "checked" : ""}/> Weniger Bewegung/Animation</label>
      </div>
      ${
        session
          ? `<div class="settings-group">
              <h2 class="section-title">Lernstand (${session.lerncode})</h2>
              <div class="card-row">
                <button class="secondary-btn" id="btn-export">Lernstand exportieren</button>
                <label class="secondary-btn file-btn">Lernstand importieren<input type="file" id="input-import" accept="application/json" hidden /></label>
              </div>
              <button class="danger-btn" id="btn-delete">Lernstand löschen</button>
            </div>`
          : ""
      }
      <button class="link-btn" id="btn-privacy">Datenschutzhinweis</button>
    </div>
  `;
  document.getElementById("btn-back").addEventListener("click", () => previousScreen());
  document.getElementById("chk-font").addEventListener("change", (e) => {
    settings.fontGross = e.target.checked;
    saveSettings();
  });
  document.getElementById("chk-kontrast").addEventListener("change", (e) => {
    settings.kontrast = e.target.checked;
    saveSettings();
  });
  document.getElementById("chk-bewegung").addEventListener("change", (e) => {
    settings.weniger_bewegung = e.target.checked;
    saveSettings();
  });
  document.getElementById("btn-privacy").addEventListener("click", renderPrivacyNotice);
  if (session) {
    document.getElementById("btn-export").addEventListener("click", () => storage.exportSession(session));
    document.getElementById("input-import").addEventListener("change", async (evt) => {
      const file = evt.target.files[0];
      if (!file) return;
      try {
        const imported = await storage.importSessionFromFile(file);
        session = await storage.saveSession(imported);
        renderOverview();
      } catch (err) {
        alert(err.message);
      }
    });
    document.getElementById("btn-delete").addEventListener("click", async () => {
      if (confirm(`Lernstand ${session.lerncode} wirklich unwiderruflich löschen?`)) {
        await storage.deleteSession(session.lerncode);
        session = null;
        renderStart();
      }
    });
  }
}

// ---------- Start ----------
applySettingsToDom();
renderStart();
