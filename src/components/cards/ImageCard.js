export function ImageCard({ image, selected = false } = {}) {
  return `<article class="card ${selected ? 'selected' : ''}"><div class="meta"><span>${image.label}</span><span>${image.frame}</span></div><p>${image.prompt}</p></article>`;
}
