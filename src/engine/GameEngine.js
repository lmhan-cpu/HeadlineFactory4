import { events } from '../data/events.js';
import { getCurrentEvent, mutate, resetState } from '../store/gameStore.js';
import { clamp } from '../utils/formatter.js';

export const steps = ['Collect', 'Edit', 'Image', 'Headline', 'Publish'];

export function resetGame() { resetState(); }

export function canEnterStep(state, step) {
  if (step === 0) return true;
  if (step === 1) return state.collectedIds.length >= 2;
  if (step === 2) return state.selectedMaterialIds.length >= 2;
  if (step === 3) return Boolean(state.selectedImageId);
  if (step === 4) return Boolean(state.selectedHeadlineId);
  return false;
}

export function goToStep(step) {
  mutate(state => { if (canEnterStep(state, step)) state.step = step; });
}

export function nextStep() {
  mutate(state => { if (canEnterStep(state, state.step + 1)) state.step += 1; });
}

export function toggleCollect(id) {
  mutate(state => {
    state.collectedIds = state.collectedIds.includes(id)
      ? state.collectedIds.filter(x => x !== id)
      : [...state.collectedIds, id];
    state.selectedMaterialIds = state.selectedMaterialIds.filter(x => state.collectedIds.includes(x));
  });
}

export function toggleMaterial(id) {
  mutate(state => {
    if (!state.collectedIds.includes(id)) return;
    if (state.selectedMaterialIds.includes(id)) {
      state.selectedMaterialIds = state.selectedMaterialIds.filter(x => x !== id);
    } else {
      state.selectedMaterialIds = [...state.selectedMaterialIds.slice(-1), id];
    }
  });
}

export function selectImage(id) { mutate(state => { state.selectedImageId = id; }); }
export function selectHeadline(id) { mutate(state => { state.selectedHeadlineId = id; }); }
export function setSponsorDecision(decision) { mutate(state => { state.sponsorDecision = decision; }); }
export function setAlgoWeight(weight) { mutate(state => { state.algoWeight = weight; }); }

export function deriveFrame(event, state) {
  const headline = event.headlines.find(h => h.id === state.selectedHeadlineId);
  const image = event.images.find(i => i.id === state.selectedImageId);
  if (image?.frame === 'conspiracy' || headline?.frame === 'conspiracy') return 'conspiracy';
  if (image?.frame === 'sensational' || headline?.frame === 'sensational') return 'sensational';
  return 'balanced';
}

export function estimate(event, state) {
  const frame = deriveFrame(event, state);
  const outcome = event.outcomes[frame];
  let revenue = outcome.revenue;
  let traffic = outcome.traffic;
  if (state.sponsorDecision === 'accept') revenue += event.sponsor.bonus;
  if (state.sponsorDecision === 'negotiate') revenue += Math.round(event.sponsor.bonus * 0.5);
  if (state.algoWeight === 'boost') { revenue = Math.round(revenue * 1.25); traffic = clamp(traffic + 12); }
  if (state.algoWeight === 'freeze') { revenue = Math.round(revenue * 0.7); traffic = clamp(traffic - 18); }
  return { frame, revenue, traffic, outcome };
}

export function publish() {
  const event = getCurrentEvent();
  let report = null;
  mutate(state => {
    const result = estimate(event, state);
    const materials = event.feed.filter(f => state.selectedMaterialIds.includes(f.id));
    state.kpi.trust = clamp(state.kpi.trust + result.outcome.trust);
    state.kpi.panic = clamp(state.kpi.panic + result.outcome.panic);
    state.kpi.credibility = clamp(state.kpi.credibility + result.outcome.credibility);
    state.kpi.traffic = clamp((state.kpi.traffic + result.traffic) / (state.reportLog.length + 1));
    state.kpi.revenue += result.revenue;
    state.kpi.socialImpact = clamp(state.kpi.socialImpact + Math.abs(result.outcome.panic) + Math.abs(result.outcome.trust));
    materials.forEach(m => {
      if (m.type === 'anonymous') state.audit.anonymous += 1;
      if (m.type === 'official' || m.type === 'expert') state.audit.verified += 1;
    });
    if (result.frame === 'sensational') state.audit.sensational += 1;
    if (result.frame === 'conspiracy') state.audit.conspiracy += 1;
    if (state.sponsorDecision === 'accept' || state.sponsorDecision === 'negotiate') state.audit.sponsor += 1;
    report = {
      eventId: event.id,
      eventTitle: event.title,
      headline: event.headlines.find(h => h.id === state.selectedHeadlineId)?.text,
      image: event.images.find(i => i.id === state.selectedImageId)?.label,
      materials,
      ...result,
      society: result.outcome.society,
    };
    state.reportLog.push(report);
  });
  return report;
}

export function nextEvent() {
  mutate(state => {
    if (state.currentEventIndex < events.length - 1) state.currentEventIndex += 1;
    state.step = 0;
    state.collectedIds = [];
    state.selectedMaterialIds = [];
    state.selectedImageId = null;
    state.selectedHeadlineId = null;
    state.sponsorDecision = 'none';
    state.algoWeight = 'normal';
  });
}
