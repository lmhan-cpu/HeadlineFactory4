export function WorkspacePanel({ title = 'Workspace', content = '' } = {}) {
  return `<section class="workspace-panel"><h2>${title}</h2><div class="workspace">${content}</div></section>`;
}
