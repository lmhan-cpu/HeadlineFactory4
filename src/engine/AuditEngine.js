export function updateAuditFromMaterials(audit, materials = []) {
  const next = { ...audit };
  materials.forEach(material => {
    if (material.type === 'anonymous') next.anonymous += 1;
    if (material.type === 'official' || material.type === 'expert') next.verified += 1;
  });
  return next;
}

export function updateAuditFromFrame(audit, frame, sponsorDecision) {
  const next = { ...audit };
  if (frame === 'sensational') next.sensational += 1;
  if (frame === 'conspiracy') next.conspiracy += 1;
  if (sponsorDecision === 'accept' || sponsorDecision === 'negotiate') next.sponsor += 1;
  return next;
}
