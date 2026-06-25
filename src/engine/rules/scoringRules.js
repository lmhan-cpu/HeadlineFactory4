import { clamp } from '../../utils/formatter.js';

export function applyKpiDelta(kpi, delta) {
  return {
    ...kpi,
    trust: clamp(kpi.trust + (delta.trust ?? 0)),
    panic: clamp(kpi.panic + (delta.panic ?? 0)),
    credibility: clamp(kpi.credibility + (delta.credibility ?? 0)),
    socialImpact: clamp(kpi.socialImpact + Math.abs(delta.panic ?? 0) + Math.abs(delta.trust ?? 0)),
  };
}

export function deriveRiskLabel(frame) {
  if (frame === 'conspiracy') return '高風險陰謀擴散';
  if (frame === 'sensational') return '流量提升但恐慌增加';
  return '理性穩定';
}
