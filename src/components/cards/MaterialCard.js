export function MaterialCard({ item, selected = false } = {}) {
  return `<article class="card ${selected ? 'selected' : ''}"><div class="meta"><span>${item.source}</span><span>${item.type}</span></div><p>${item.text}</p></article>`;
}
