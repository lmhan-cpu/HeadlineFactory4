export function TopBar({ title, subtitle } = {}) {
  return `<header class="topbar"><div class="brand"><h1>${title}</h1><small>${subtitle}</small></div></header>`;
}
