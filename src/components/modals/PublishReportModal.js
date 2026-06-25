export function PublishReportModal({ report } = {}) {
  if (!report) return '';
  return `<section class="report-modal"><h2>${report.headline}</h2><p>${report.society}</p></section>`;
}
