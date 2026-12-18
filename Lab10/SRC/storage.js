import model from "./model.cjs";
const DB_KEY = "anonymous-santa-v1";
const SESSION_KEY = "anonymous-santa-session-v1";

export function loadDatabase() {
  try {
    const raw = JSON.parse(localStorage.getItem(DB_KEY) || "null");
    if (raw && Array.isArray(raw.users) && Array.isArray(raw.events)) return raw;
  } catch { /* LocalStorage может быть недоступен. */ }
  return model.seed();
}

export function saveDatabase(db) {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); return true; }
  catch { return false; }
}

export function loadSession() {
  try { return sessionStorage.getItem(SESSION_KEY); }
  catch { return null; }
}

export function saveSession(id) {
  try {
    if (id) sessionStorage.setItem(SESSION_KEY, id);
    else sessionStorage.removeItem(SESSION_KEY);
  } catch { /* Приложение продолжит работать в текущей вкладке. */ }
}
