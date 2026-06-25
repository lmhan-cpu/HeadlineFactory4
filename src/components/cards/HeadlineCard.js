export function HeadlineCard({ headline, selected = false } = {}) {
  return `<article class="card ${selected ? 'selected' : ''}"><div class="meta"><span>${headline.frame}</span><span>${selected ? '已選' : '候選'}</span></div><strong>${headline.text}</strong></article>`;
}
