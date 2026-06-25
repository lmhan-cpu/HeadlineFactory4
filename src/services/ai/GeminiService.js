export async function generateNewsroomCopy({ event, frame }) {
  return {
    provider: 'Gemini placeholder',
    title: `${event.title}｜${frame} 草稿`,
    body: 'Sprint 3 將在此串接 Gemini，產生新聞內文、標題與社群貼文。',
  };
}
