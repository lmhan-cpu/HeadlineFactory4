export const money = value => `$${Number(value || 0).toLocaleString()} USD`;
export const pct = value => `${Math.round(Number(value || 0))}%`;
export const clamp = (value, min = 0, max = 100) => Math.max(min, Math.min(max, Number(value || 0)));
