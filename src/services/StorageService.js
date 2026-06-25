const KEY = 'hf4-save-v1';
export function saveGame(snapshot) { localStorage.setItem(KEY, JSON.stringify(snapshot)); }
export function loadGame() {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
}
export function clearSave() { localStorage.removeItem(KEY); }
