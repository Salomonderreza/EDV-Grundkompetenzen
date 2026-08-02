import { APP_VERSION } from "./config.js";

const DB_NAME = "edv-grundkompetenzen";
const DB_VERSION = 1;
const STORE = "sessions";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "lerncode" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function withStore(mode, fn) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const store = tx.objectStore(STORE);
    const result = fn(store);
    tx.oncomplete = () => resolve(result?.__req ? result.__req.result : result);
    tx.onerror = () => reject(tx.error);
  });
}

// Erzeugt einen zufälligen, nicht personenbezogenen lokalen Lerncode,
// z. B. "K7M4". Zeichen O/0 und I/1 werden ausgelassen, um Verwechslungen
// beim Abschreiben/Eintippen zu vermeiden.
export function generateLerncode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const digits = "23456789";
  const pick = (set) => set[Math.floor(Math.random() * set.length)];
  return `${pick(letters)}${pick(digits)}${pick(letters)}${pick(digits)}`;
}

export function listSessions() {
  return withStore("readonly", (store) => {
    const req = store.getAll();
    return new Promise((resolve, reject) => {
      req.onsuccess = () =>
        resolve(
          req.result
            .map((r) => ({ lerncode: r.lerncode, updatedAt: r.updatedAt }))
            .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
        );
      req.onerror = () => reject(req.error);
    });
  }).then((p) => p);
}

export function loadSession(lerncode) {
  return withStore("readonly", (store) => {
    const req = store.get(lerncode);
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }).then((p) => p);
}

export function saveSession(record) {
  const toSave = { ...record, appVersion: APP_VERSION, updatedAt: new Date().toISOString() };
  return withStore("readwrite", (store) => {
    store.put(toSave);
    return toSave;
  });
}

export function deleteSession(lerncode) {
  return withStore("readwrite", (store) => {
    store.delete(lerncode);
    return true;
  });
}

export function createNewSession() {
  const lerncode = generateLerncode();
  return {
    lerncode,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    appVersion: APP_VERSION,
    moduleStats: {},
  };
}

// ---------- Digitaler Lernpass (Export / Import) ----------

export function exportSession(record) {
  const payload = {
    lerncode: record.lerncode,
    appVersion: record.appVersion || APP_VERSION,
    createdAt: record.createdAt,
    exportedAt: new Date().toISOString(),
    moduleStats: record.moduleStats,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `EDV-Lernpass-${record.lerncode}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function importSessionFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.lerncode || !data.moduleStats) {
          reject(new Error("Diese Datei enthält keinen gültigen Lernpass."));
          return;
        }
        resolve({
          lerncode: data.lerncode,
          createdAt: data.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          appVersion: data.appVersion || APP_VERSION,
          moduleStats: data.moduleStats,
        });
      } catch (err) {
        reject(new Error("Die Datei konnte nicht gelesen werden. Ist es ein gültiger Lernpass (.json)?"));
      }
    };
    reader.onerror = () => reject(new Error("Die Datei konnte nicht gelesen werden."));
    reader.readAsText(file);
  });
}
