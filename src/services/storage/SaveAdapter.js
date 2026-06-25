import { saveGame, loadGame, clearSave } from '../StorageService.js';

export const saveAdapter = {
  save: saveGame,
  load: loadGame,
  clear: clearSave,
};
