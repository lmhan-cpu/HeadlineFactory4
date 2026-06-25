import { events } from '../data/events.js';
import { getCurrentEvent } from '../store/gameStore.js';
import { steps, canEnterStep, goToStep, nextStep, toggleCollect, toggleMaterial, selectImage, selectHeadline, setSponsorDecision, setAlgoWeight, estimate, publish, nextEvent, resetGame } from '../engine/GameEngine.js';
import { money, pct } from '../utils/formatter.js';
import { imageFactoryPlaceholder } from '../ai/ImageFactory.js';

export function renderApp(root, state) {
  const event = getCurrentEvent();
  const readyToPublish = state.selectedMaterialIds.length >= 2 && state.selectedImageId && state.selectedHeadlineId;
  const projected = estimate(event, state);
  root.innerHTML = `
    <main class="app">
      <header class="topbar">
        <div class="brand">
          <h1>Headline Factory 4.0 Professional</h1>
          <small>HF4 v${state.version} · ${state.currentEventIndex + 1}/${events.length} · ${event.title}</small>
        </div>
        <div class="actions">
          <button class="btn" data-action="save">存檔</button>
          <button class="btn danger" data-action="reset">重置</button>
        </div>
      </header>

      <section class="dashboard">
        <aside class="panel">
          <h2>Command Flow</h2>
          <div class="steps">
            ${steps.map((s, i) => `<button class="step ${state.step === i ? 'active' : canEnterStep(state, i) ? 'done' : ''}" ${canEnterStep(state, i) ? '' : 'disabled'} data-step="${i}">${i + 1}. ${s}</button>`).join('')}
          </div>
          <div class="event-fact"><b>未篩選事實</b><br>${event.rawFact}</div>
          <div class="workspace">${renderWorkspace(event, state)}</div>
          <button class="btn primary" style="width:100%; margin-top:12px" data-action="next-step">${state.step < 4 ? '完成本階段 → 下一步' : '發布頭條'}</button>
        </aside>

        <section class="panel">
          <h2>New Light Times · Front Page Editor</h2>
          ${renderPaper(event, state)}
          <div class="estimator">
            <div class="metric"><small>Projected Revenue</small><b>${money(projected.revenue)}</b></div>
            <div class="metric"><small>Projected Traffic</small><b>${pct(projected.traffic)}</b></div>
          </div>
          <button class="btn primary" style="width:100%; margin-top:12px" ${readyToPublish ? '' : 'disabled'} data-action="publish">資訊鍊金・發布印報</button>
        </section>

        <aside class="panel">
          <h2>KPI Dashboard</h2>
          ${renderKpi(state)}
          <div class="report">
            <span class="badge">Latest Report</span>
            ${state.reportLog.length ? renderLastReport(state.reportLog.at(-1), state.currentEventIndex < events.length - 1) : '<p>尚未發布。完成五步驟後，這裡會顯示社會反饋與收益。</p>'}
          </div>
        </aside>
      </section>
      <p class="footer-note">Sprint 1: Core UI / Game State / First playable events. Image 4.0, Gemini and Teacher Mode are reserved for Sprint 2-4.</p>
    </main>`;
}

function renderWorkspace(event, state) {
  if (state.step === 0) return event.feed.map(item => {
    const selected = state.collectedIds.includes(item.id);
    return `<article class="card ${selected ? 'selected' : ''}"><div class="meta"><span>${item.source}</span><span>${item.type}</span></div><p>${item.text}</p><button class="btn" data-collect="${item.id}">${selected ? '取消收藏' : '收藏素材'}</button></article>`;
  }).join('');
  if (state.step === 1) return event.feed.filter(f => state.collectedIds.includes(f.id)).map(item => {
    const selected = state.selectedMaterialIds.includes(item.id);
    return `<article class="card ${selected ? 'selected' : ''}" data-material="${item.id}"><div class="meta"><span>${selected ? '已置入' : '點選置入'}</span><span>${item.source}</span></div><p>${item.text}</p></article>`;
  }).join('') || '<div class="card"><p>請先回到 Collect 收藏至少兩則素材。</p></div>';
  if (state.step === 2) return event.images.map(img => {
    const selected = state.selectedImageId === img.id;
    const pack = imageFactoryPlaceholder(event, img);
    return `<article class="card ${selected ? 'selected' : ''}" data-image="${img.id}"><div class="meta"><span>${img.label}</span><span>${img.frame}</span></div><p>${pack.prompt}</p><small>${pack.note}</small></article>`;
  }).join('');
  if (state.step === 3) return event.headlines.map(h => {
    const selected = state.selectedHeadlineId === h.id;
    return `<article class="card ${selected ? 'selected' : ''}" data-headline="${h.id}"><div class="meta"><span>${h.frame}</span><span>${selected ? '已選' : '選擇'}</span></div><strong>${h.text}</strong></article>`;
  }).join('');
  return `
    <article class="card"><div class="meta"><span>${event.sponsor.sender}</span><span>利益壓力</span></div><p>${event.sponsor.deal}</p><div class="actions"><button class="btn" data-sponsor="accept">接受</button><button class="btn" data-sponsor="negotiate">協商</button><button class="btn" data-sponsor="reject">拒絕</button></div></article>
    <article class="card"><div class="meta"><span>Algorithm</span><span>${state.algoWeight}</span></div><p>調整熱門權重會改變流量、收益與社會風險。</p><div class="actions"><button class="btn" data-algo="freeze">冷藏</button><button class="btn" data-algo="normal">普通</button><button class="btn" data-algo="boost">熱門</button></div></article>`;
}

function renderPaper(event, state) {
  const image = event.images.find(i => i.id === state.selectedImageId);
  const headline = event.headlines.find(h => h.id === state.selectedHeadlineId);
  const materials = event.feed.filter(f => state.selectedMaterialIds.includes(f.id));
  return `<div class="editor-paper"><div class="paper-head"><b>NEW LIGHT TIMES</b><span>2026/06/25</span></div><div class="cover">${image ? `<b>${image.label}</b><br><small>${image.prompt}</small>` : '尚未置入頭版圖片'}</div><div class="headline">${headline?.text || '請選擇主標題框架'}</div><div class="body-lines">${materials.length ? materials.map(m => `<p>• ${m.text}</p>`).join('') : '<p>請從素材庫選擇兩則內容拼裝成文。</p>'}</div></div>`;
}

function renderKpi(state) {
  const items = [['社會信任', state.kpi.trust], ['恐慌值', state.kpi.panic], ['媒體公信力', state.kpi.credibility], ['平均流量', state.kpi.traffic], ['社會影響', state.kpi.socialImpact]];
  return `<div class="bars">${items.map(([label, value]) => `<div class="bar-line"><span>${label}</span><div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div><b>${pct(value)}</b></div>`).join('')}</div><div class="metric" style="margin-top:14px"><small>Total Revenue</small><b>${money(state.kpi.revenue)}</b></div><div class="report"><b>Audit</b><p>匿名來源 ${state.audit.anonymous} · 查核來源 ${state.audit.verified} · 煽動 ${state.audit.sensational} · 陰謀 ${state.audit.conspiracy} · 廣告干預 ${state.audit.sponsor}</p></div>`;
}

function renderLastReport(report, hasNext) {
  return `<h3>${report.headline}</h3><p><b>圖片：</b>${report.image}</p><p><b>分類：</b>${report.frame}</p><p><b>收益：</b>${money(report.revenue)} · <b>流量：</b>${pct(report.traffic)}</p><p>${report.society}</p>${hasNext ? '<button class="btn primary" data-action="next-event">進入下一事件</button>' : '<p><b>Alpha 結束：</b>Sprint 1 已完成兩個可玩事件，後續 Sprint 擴充五事件與 AI 工具。</p>'}`;
}

export function bindEvents(root) {
  root.addEventListener('click', event => {
    const el = event.target.closest('button, article');
    if (!el) return;
    if (el.dataset.step) goToStep(Number(el.dataset.step));
    if (el.dataset.collect) toggleCollect(el.dataset.collect);
    if (el.dataset.material) toggleMaterial(el.dataset.material);
    if (el.dataset.image) selectImage(el.dataset.image);
    if (el.dataset.headline) selectHeadline(el.dataset.headline);
    if (el.dataset.sponsor) setSponsorDecision(el.dataset.sponsor);
    if (el.dataset.algo) setAlgoWeight(el.dataset.algo);
    if (el.dataset.action === 'next-step') statefulNext();
    if (el.dataset.action === 'publish') publish();
    if (el.dataset.action === 'next-event') nextEvent();
    if (el.dataset.action === 'reset') resetGame();
    if (el.dataset.action === 'save') import('../store/gameStore.js').then(m => localStorage.setItem('hf4-save-v1', JSON.stringify(m.getState())));
  });
}

function statefulNext() { nextStep(); }
