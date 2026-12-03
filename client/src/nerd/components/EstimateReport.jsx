import { forwardRef, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import botLogo from '../../assets/BalochDevLogo/botlogo.webp';
import './estimate.css';
import { estimateTotals, formatUsd } from '../lib/estimateTotals';

function normalizeReport(report) {
  if (!report) return null;

  if (Array.isArray(report.lineItems) && report.totals) {
    const recs = Array.isArray(report.recommendations)
      ? report.recommendations.map((r) =>
          typeof r === 'string' ? { title: r, detail: '' } : { title: r?.title || '', detail: r?.detail || '' },
        )
      : [];
    return {
      schema: 'v2',
      projectTitle: report.meta?.projectTitle || 'Project estimate',
      projectType: report.meta?.projectType || '',
      platforms: Array.isArray(report.meta?.platforms) ? report.meta.platforms : [],
      summary: report.summary || '',
      lineItems: report.lineItems,
      totals: estimateTotals(report),
      timeframe: report.timeframe || {},
      market: report.market || {},
      recommendations: recs.filter((r) => r.title),
      nextStep: report.nextStep || null,
      generatedAt: report.meta?.generatedAt || null,
    };
  }

  return {
    schema: 'legacy',
    projectTitle: report.project_title || 'Project estimate',
    projectType: report.project_type || '',
    platforms: Array.isArray(report.platforms) ? report.platforms : [],
    summary: report.summary || '',
    lineItems: [],
    totals: {
      currency: report.cost?.currency || 'USD',
      low: report.cost?.low,
      high: report.cost?.high,
      notes: report.cost?.notes || '',
    },
    timeframe: {
      label: report.timeline?.total_weeks ? `~${report.timeline.total_weeks} weeks` : '',
    },
    market: {
      sizeNote: report.market?.size_note,
      audience: report.market?.audience,
      monetization: Array.isArray(report.market?.monetization)
        ? report.market.monetization.join(' · ')
        : report.market?.monetization,
      macroSeries: [],
    },
    recommendations: (report.recommendations || []).map((r) =>
      typeof r === 'string' ? { title: r, detail: '' } : { title: r?.title || '', detail: r?.detail || '' },
    ),
    nextStep: null,
    generatedAt: null,
  };
}

function CostRangeChart({ low, high }) {
  const lo = Number(low);
  const hi = Number(high);
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= 0) return null;

  return (
    <div className="ndx-estimate-range" role="img" aria-label={`Cost range ${formatUsd(lo)} to ${formatUsd(hi)}`}>
      <div className="ndx-estimate-range__track">
        <div className="ndx-estimate-range__fill" />
      </div>
      <div className="ndx-estimate-range__labels">
        <span>{formatUsd(lo)}</span>
        <span>{formatUsd(hi)}</span>
      </div>
    </div>
  );
}

function MacroSeriesChart({ series }) {
  const rows = Array.isArray(series) ? series : [];
  if (!rows.length) return null;
  const max = Math.max(...rows.map((r) => Number(r.value) || 0), 1);

  return (
    <div className="ndx-estimate-macro" role="img" aria-label="Market signal chart">
      {rows.map((row) => {
        const pct = Math.round(((Number(row.value) || 0) / max) * 100);
        return (
          <div key={row.label} className="ndx-estimate-macro__row">
            <span className="ndx-estimate-macro__label">{row.label}</span>
            <div className="ndx-estimate-macro__track">
              <div className="ndx-estimate-macro__bar" style={{ width: `${pct}%` }} />
            </div>
            <span className="ndx-estimate-macro__value">{Number(row.value) || 0}</span>
          </div>
        );
      })}
    </div>
  );
}

function slugifyFilename(title) {
  return String(title || 'Project')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);
}

function formatDocDate(iso) {
  if (!iso) return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  try {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

function PdfAlertModal({ open, message, onClose }) {
  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="ndx-estimate-pdf-alert" role="presentation" onClick={onClose}>
      <div
        className="ndx-estimate-pdf-alert__panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="ndx-estimate-pdf-alert-title"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="ndx-estimate-pdf-alert__eyebrow">PDF export</p>
        <h3 id="ndx-estimate-pdf-alert-title" className="ndx-estimate-pdf-alert__title">
          Could not generate the PDF
        </h3>
        <p className="ndx-estimate-pdf-alert__body">{message}</p>
        <div className="ndx-estimate-pdf-alert__actions">
          <button type="button" className="ndx-btn ndx-btn-primary" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/**
 * Document-style estimate report (invoice / proposal cost-breakdown layout).
 */
const EstimateReport = forwardRef(function EstimateReport({ report, onDownloadStart, onDownloadEnd }, ref) {
  const data = normalizeReport(report);
  const [pdfError, setPdfError] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);

  const timeframeLabel = data
    ? data.timeframe?.label ||
      (data.timeframe?.calendarDaysLow != null
        ? `${data.timeframe.calendarDaysLow}–${data.timeframe.calendarDaysHigh} calendar days`
        : '—')
    : '—';

  const handleDownloadPdf = useCallback(async () => {
    if (!data || pdfBusy) return;
    setPdfError('');
    setPdfBusy(true);
    onDownloadStart?.();
    try {
      const { createEstimatePdf } = await import('../lib/estimatePdf');
      const pdf = createEstimatePdf(data, timeframeLabel);
      pdf.save(`BalochDev-Estimate-${slugifyFilename(data.projectTitle) || 'Project'}.pdf`);
    } catch (err) {
      console.error('[estimate PDF]', err);
      setPdfError(
        err?.message
          ? `${err.message}. Try again, or use your browser’s print dialog (Save as PDF).`
          : 'Try again, or use your browser’s print dialog (Save as PDF).',
      );
    } finally {
      setPdfBusy(false);
      onDownloadEnd?.();
    }
  }, [data, onDownloadEnd, onDownloadStart, pdfBusy, timeframeLabel]);

  if (!data) return null;

  return (
    <>
      <article ref={ref} className="ndx-estimate-report">
        <header className="ndx-estimate-report__doc-head">
          <div className="ndx-estimate-report__brand">
            <img src={botLogo} alt="" width={44} height={44} decoding="async" />
            <p className="ndx-estimate-report__brand-meta">
              <strong>BalochDev</strong>
              <span>Project estimate</span>
            </p>
          </div>
          <p className="ndx-estimate-report__doc-label">
            Document
            <br />
            {formatDocDate(data.generatedAt)}
          </p>
        </header>

        <div className="ndx-estimate-report__body">
          <h2 className="ndx-estimate-report__title">{data.projectTitle}</h2>
          <div>
            {data.projectType ? <span className="ndx-estimate-pill">{data.projectType}</span> : null}
            {data.platforms.map((p) => (
              <span key={p} className="ndx-estimate-pill">
                {p}
              </span>
            ))}
          </div>
          <p className="ndx-lead" style={{ marginTop: '1rem', marginBottom: 0 }}>
            {data.summary}
          </p>

          <section className="ndx-estimate-report__section">
            <h3 className="ndx-estimate-report__section-title">At a glance</h3>
            <div className="ndx-estimate-stat-grid">
              {(data.totals.high > 0 || !data.totals.monthlyHigh) && <div className="ndx-estimate-stat">
                <span className="ndx-estimate-stat__label">One-time low</span>
                <span className="ndx-estimate-stat__value">{formatUsd(data.totals?.low)}</span>
              </div>}
              {(data.totals.high > 0 || !data.totals.monthlyHigh) && <div className="ndx-estimate-stat">
                <span className="ndx-estimate-stat__label">One-time high</span>
                <span className="ndx-estimate-stat__value ndx-estimate-stat__value--accent">{formatUsd(data.totals?.high)}</span>
              </div>}
              {data.totals.monthlyHigh > 0 && (
                <div className="ndx-estimate-stat">
                  <span className="ndx-estimate-stat__label">Monthly support</span>
                  <span className="ndx-estimate-stat__value">{formatUsd(data.totals.monthlyLow)}–{formatUsd(data.totals.monthlyHigh)}</span>
                </div>
              )}
              <div className="ndx-estimate-stat">
                <span className="ndx-estimate-stat__label">Timeframe</span>
                <span className="ndx-estimate-stat__value" style={{ fontSize: '0.95rem' }}>
                  {timeframeLabel}
                </span>
              </div>
            </div>
            {data.totals.high > 0 && <CostRangeChart low={data.totals.low} high={data.totals.high} />}
            {data.totals?.notes ? (
              <p className="ndx-estimate-stat__hint" style={{ marginTop: '0.85rem' }}>
                {data.totals.notes}
              </p>
            ) : null}
            {data.totals?.requiresCall ? (
              <p className="ndx-estimate-stat__hint" style={{ color: 'var(--ndx-accent)' }}>
                Scope likely needs a scoping call before a firm quote.
              </p>
            ) : null}
          </section>

          {data.lineItems.length > 0 ? (
            <section className="ndx-estimate-report__section">
              <h3 className="ndx-estimate-report__section-title">Line items</h3>
              <div className="ndx-estimate-table-wrap">
                <table className="ndx-estimate-table">
                  <thead>
                    <tr>
                      <th>Package</th>
                      <th>Low</th>
                      <th>High</th>
                      <th>Timeline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.lineItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.label}</strong>
                          {item.billing === 'monthly' ? <span className="ndx-estimate-table__hint"> / mo</span> : null}
                        </td>
                        <td>{formatUsd(item.low)}</td>
                        <td>{formatUsd(item.high)}</td>
                        <td>
                          {item.calendarDaysLow != null && item.calendarDaysHigh != null
                            ? `${item.calendarDaysLow}–${item.calendarDaysHigh}d`
                            : item.billing === 'monthly'
                              ? 'Monthly'
                              : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {(data.market?.sizeNote || data.market?.audience || data.market?.monetization) && (
            <section className="ndx-estimate-report__section">
              <h3 className="ndx-estimate-report__section-title">Market</h3>
              <div className="ndx-estimate-market-grid">
                {data.market.sizeNote ? (
                  <div className="ndx-estimate-market-cell">
                    <strong>Size</strong>
                    {data.market.sizeNote}
                  </div>
                ) : null}
                {data.market.audience ? (
                  <div className="ndx-estimate-market-cell">
                    <strong>Audience</strong>
                    {data.market.audience}
                  </div>
                ) : null}
                {data.market.monetization ? (
                  <div className="ndx-estimate-market-cell">
                    <strong>Monetization</strong>
                    {data.market.monetization}
                  </div>
                ) : null}
              </div>
            </section>
          )}

          {Array.isArray(data.market?.macroSeries) && data.market.macroSeries.length > 0 ? (
            <section className="ndx-estimate-report__section">
              <h3 className="ndx-estimate-report__section-title">Signals</h3>
              <MacroSeriesChart series={data.market.macroSeries} />
            </section>
          ) : null}

          {data.recommendations.length > 0 ? (
            <section className="ndx-estimate-report__section">
              <h3 className="ndx-estimate-report__section-title">Recommendations</h3>
              <ul className="ndx-estimate-list ndx-estimate-list--recs">
                {data.recommendations.map((rec) => (
                  <li key={rec.title}>
                    <strong style={{ color: 'var(--ndx-text)' }}>{rec.title}</strong>
                    {rec.detail ? <span> — {rec.detail}</span> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {data.nextStep ? (
            <section className="ndx-estimate-report__section" style={{ borderTop: 'none', paddingTop: 0 }}>
              <div className="ndx-estimate-next">
                <h3 className="ndx-estimate-report__section-title">Next step</h3>
                <p className="ndx-estimate-next__title">{data.nextStep.title}</p>
                {data.nextStep.detail ? <p className="ndx-estimate-next__detail">{data.nextStep.detail}</p> : null}
                <Link to="/contact/" className="ndx-btn ndx-btn-primary">
                  {data.nextStep.ctaLabel || 'Contact BalochDev'}
                </Link>
              </div>
            </section>
          ) : null}

          <div className="ndx-estimate-report__actions">
            <button
              type="button"
              className="ndx-btn ndx-btn-primary"
              onClick={handleDownloadPdf}
              disabled={pdfBusy}
            >
              {pdfBusy ? 'Preparing PDF…' : 'Download report (PDF)'}
            </button>
          </div>
        </div>
      </article>

      <PdfAlertModal open={!!pdfError} message={pdfError} onClose={() => setPdfError('')} />
    </>
  );
});

export default EstimateReport;
