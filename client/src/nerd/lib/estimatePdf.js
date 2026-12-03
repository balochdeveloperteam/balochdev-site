import { jsPDF } from 'jspdf';
import { formatUsd } from './estimateTotals.js';

export function createEstimatePdf(data, timeframe) {
  const pdf = new jsPDF({ format: 'a4', unit: 'mm', compress: true });
  const margin = 18;
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  let y;

  function drawHeader() {
    pdf.setFont('helvetica', 'bold').setFontSize(11).setTextColor(25, 30, 43);
    pdf.text('BalochDev', margin, 17);
    pdf.setDrawColor(225, 228, 235).line(margin, 21, width - margin, 21);
    y = 31;
  }

  function write(text, { size = 11, bold = false, gap = 2, keepNext = false } = {}) {
    if (!text) return;
    const lineHeight = size * .47;
    const applyStyle = () => pdf.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(25, 30, 43);
    applyStyle();
    const lines = pdf.splitTextToSize(String(text), width - 2 * margin);

    for (const [index, line] of lines.entries()) {
      if (y + lineHeight + (keepNext && index === lines.length - 1 ? 7 : 0) > height - 19) {
        pdf.addPage();
        drawHeader();
        applyStyle();
      }
      pdf.text(line, margin, y);
      y += lineHeight;
    }
    y += gap;
  }

  const section = (title) => {
    y += 3;
    write(title, { size: 13, bold: true, keepNext: true, gap: 2 });
  };
  const range = (low, high) => `${formatUsd(low)} to ${formatUsd(high)} USD`;

  drawHeader();
  write('Project estimate', { size: 12, gap: 3 });
  write(data.projectTitle, { size: 22, bold: true, gap: 4 });
  write([data.projectType, ...data.platforms].filter(Boolean).join(' / '));
  if (data.generatedAt) {
    const date = new Date(data.generatedAt);
    if (!Number.isNaN(date.valueOf())) write(date.toLocaleDateString('en-GB', { dateStyle: 'medium' }));
  }
  write(data.summary);

  section('Pricing and timing');
  if (data.totals.high || !data.totals.monthlyHigh) write(`One-time project: ${range(data.totals.low, data.totals.high)}`);
  if (data.totals.monthlyHigh) write(`Monthly support: ${range(data.totals.monthlyLow, data.totals.monthlyHigh)} per month`);
  if (timeframe && timeframe !== '—') write(`Timing: ${timeframe}`);
  write(data.totals.notes);
  if (data.totals.requiresCall) write('A scoping call is needed before we can confirm this estimate.');

  if (data.lineItems.length) {
    section('Line items');
    for (const item of data.lineItems) {
      write(item.label, { bold: true, keepNext: true });
      const billing = item.billing === 'monthly' || item.category === 'support' ? ' per month' : '';
      const timing = item.calendarDaysLow != null && item.calendarDaysHigh != null
        ? ` | ${item.calendarDaysLow} to ${item.calendarDaysHigh} days` : '';
      write(`${range(item.low, item.high)}${billing}${timing}`);
    }
  }
  if (data.market.sizeNote || data.market.audience || data.market.monetization) {
    section('Market considerations');
    write(data.market.sizeNote);
    write(data.market.audience);
    write(data.market.monetization);
  }
  if (data.recommendations.length) {
    section('Recommendations');
    for (const { title, detail } of data.recommendations) {
      write(title, { bold: true, keepNext: Boolean(detail) });
      write(detail);
    }
  }
  if (data.nextStep) {
    section('Next step');
    write(data.nextStep.title, { bold: true, keepNext: Boolean(data.nextStep.detail) });
    write(data.nextStep.detail);
  }

  const pages = pdf.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    pdf.setPage(page).setFont('helvetica', 'normal').setFontSize(9).setTextColor(75, 85, 100);
    pdf.text('balochdev.com', margin, height - 11);
    pdf.text(`${page} / ${pages}`, width - margin, height - 11, { align: 'right' });
  }
  return pdf;
}
