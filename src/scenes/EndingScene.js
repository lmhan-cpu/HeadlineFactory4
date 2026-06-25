export function createEndingSummary(state) {
  if (state.kpi.credibility >= 80) return '查核英雄';
  if (state.kpi.revenue >= 150000) return '流量之王';
  if (state.kpi.panic >= 60) return '恐慌製造者';
  return '平衡總編輯';
}
