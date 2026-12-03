import { useState } from 'react';

const PAGES = [
  'Cover', 'About BalochDev', 'Selected projects', 'FindUs',
  'Bezan AI', 'Suroz AI', 'Darman', 'BalochDev.com',
  'Rimdan DMS', 'Studio services', 'Technology and products', 'Work with us',
];
const PDF = '/portfolio/balochdev-monograph-2026.pdf';

export default function PortfolioMonograph() {
  const [page, setPage] = useState(0);
  const changePage = (step) => setPage((current) => Math.min(PAGES.length - 1, Math.max(0, current + step)));

  return (
    <section className="ndx-front-section ndx-front-monograph" aria-labelledby="portfolio-monograph">
      <div className="ndx-container ndx-front-wide">
        <h2 className="ndx-h2" id="portfolio-monograph">Portfolio Monograph 2026</h2>
        <div className="ndx-monograph">
          <div className="ndx-monograph__controls">
            <button type="button" className="ndx-btn" disabled={page === 0} onClick={() => changePage(-1)}>Previous</button>
            <label>
              <span className="sr-only">Portfolio page</span>
              <select value={page} onChange={(event) => setPage(Number(event.target.value))}>
                {PAGES.map((name, index) => <option key={name} value={index}>{index + 1} / {PAGES.length} · {name}</option>)}
              </select>
            </label>
            <button type="button" className="ndx-btn" disabled={page === PAGES.length - 1} onClick={() => changePage(1)}>Next</button>
          </div>
          <img
            src={`/portfolio/monograph-${String(page + 1).padStart(2, '0')}.webp`}
            width={1440}
            height={1018}
            loading="lazy"
            alt={`Page ${page + 1} of the BalochDev portfolio. ${PAGES[page]}.`}
          />
          <a className="ndx-monograph__pdf" href={PDF} target="_blank" rel="noopener noreferrer">Open full PDF</a>
        </div>
      </div>
    </section>
  );
}
