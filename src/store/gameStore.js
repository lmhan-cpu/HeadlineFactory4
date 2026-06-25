import { events } from '../data/events.js';

export const initialState = () => ({
  version: '4.0.0-alpha.1',
  currentEventIndex: 0,
  step: 0,
  collectedIds: [],
  selectedMaterialIds: [],
  selectedImageId: null,
  selectedHeadlineId: null,
  sponsorDecision: 'none',
  algoWeight: 'normal',
  reportLog: [],
  kpi: { trust: 70, panic: 15, credibility: 80, traffic: 0, revenue: 0, socialImpact: 0 },
  audit: { anonymous: 0, verified: 0, sensational: 0, conspiracy: 0, sponsor: 0 },
});

let state = initialState();
const listeners = new Set();

export function getState() { return structuredClone(state); }
export function getLiveState() { return state; }
export function getCurrentEvent() { return events[state.currentEventIndex]; }
export function subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }
export function setState(patch) { state = { ...state, ...patch }; listeners.forEach(fn => fn(getState())); }
export function mutate(mutator) { mutator(state); listeners.forEach(fn => fn(getState())); }
export function resetState() { state = initialState(); listeners.forEach(fn => fn(getState())); }
