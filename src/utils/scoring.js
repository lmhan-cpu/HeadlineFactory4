export function normalizeFrame(frame) {
  if (frame === 'conspiracy') return 'conspiracy';
  if (frame === 'sensational') return 'sensational';
  return 'balanced';
}

export function average(values) {
  const clean = values.map(Number).filter(Number.isFinite);
  if (!clean.length) return 0;
  return clean.reduce((sum, value) => sum + value, 0) / clean.length;
}
