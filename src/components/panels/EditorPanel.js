export function EditorPanel({ headline = '尚未選擇標題', image = '尚未選擇圖片', body = '' } = {}) {
  return `<div class="editor-paper"><div class="cover">${image}</div><div class="headline">${headline}</div><div class="body-lines">${body}</div></div>`;
}
