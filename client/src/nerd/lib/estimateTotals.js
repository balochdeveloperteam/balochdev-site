export function estimateTotals(report) {
  const saved = report?.totals || report?.cost || {};
  const items = report?.lineItems;
  if (!Array.isArray(items) || !items.length) return saved;

  const totals = { ...saved, low: 0, high: 0, monthlyLow: 0, monthlyHigh: 0 };
  for (const item of items) {
    if (item.billing === 'monthly' || item.category === 'support') {
      totals.monthlyLow += Number(item.low) || 0;
      totals.monthlyHigh += Number(item.high) || 0;
    } else {
      totals.low += Number(item.low) || 0;
      totals.high += Number(item.high) || 0;
    }
  }
  if (totals.monthlyHigh) totals.notes = 'Monthly support is billed separately. This estimate is a planning range.';
  return totals;
}

export function formatUsd(value) {
  if (value == null || value === '' || !Number.isFinite(Number(value))) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
