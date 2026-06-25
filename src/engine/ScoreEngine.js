import { normalizeFrame } from '../utils/scoring.js';

export function resolveOutcome(event, frame) {
  return event.outcomes[normalizeFrame(frame)] ?? event.outcomes.balanced;
}

export function calculateSponsorRevenue(event, decision) {
  if (decision === 'accept') return event.sponsor?.bonus ?? 0;
  if (decision === 'negotiate') return Math.round((event.sponsor?.bonus ?? 0) * 0.5);
  return 0;
}
