export function buildImagePrompt(event, image) {
  return [
    'Headline Factory 4.0 editorial cover image',
    `event: ${event.title}`,
    `visual: ${image.prompt}`,
    'cyberpunk newsroom UI, media literacy education, high contrast, safe classroom simulation',
  ].join(', ');
}

export function imageFactoryPlaceholder(event, image) {
  return {
    provider: 'Image 4.0 placeholder',
    prompt: buildImagePrompt(event, image),
    note: 'Sprint 2 將把這裡替換為真實 Image 4.0 API / 選圖器。',
  };
}
