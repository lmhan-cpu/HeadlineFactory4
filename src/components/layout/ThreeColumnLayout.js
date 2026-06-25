export function ThreeColumnLayout({ left = '', center = '', right = '' } = {}) {
  return `<section class="dashboard"><aside class="panel">${left}</aside><section class="panel">${center}</section><aside class="panel">${right}</aside></section>`;
}
