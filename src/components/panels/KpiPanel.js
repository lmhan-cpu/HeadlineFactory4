import { pct, money } from '../../utils/formatter.js';

export function KpiPanel({ kpi } = {}) {
  return `<div class="kpi-panel"><p>信任 ${pct(kpi.trust)} · 恐慌 ${pct(kpi.panic)} · 公信力 ${pct(kpi.credibility)}</p><p>收益 ${money(kpi.revenue)}</p></div>`;
}
