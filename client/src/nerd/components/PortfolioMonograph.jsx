import { TbArrowLeft, TbArrowRight, TbArrowUpRight, TbLayoutGrid, TbX } from 'react-icons/tb';
import { useRef, useState } from 'react';

const PAGES = [
  'Cover', 'About BalochDev', 'Selected projects', 'FindUs',
  'Bezan AI', 'Suroz AI', 'Darman', 'BalochDev.com',
  'Rimdan DMS', 'Studio services', 'Technology and products', 'Work with us',
];
const PDF = '/portfolio/balochdev-monograph-2026.pdf';

const number = i => String(i + 1).padStart(2, '0');
const imagePath = i => '/portfolio/monograph-' + number(i) + '.webp';

export default function PortfolioMonograph() {
  const [page, setPage] = useState(0);
  const contents = useRef(null);
  const start = useRef(null);
  const [showPreviews, setShowPreviews] = useState(false);
  const changePage = (step) => setPage((current) => Math.min(PAGES.length - 1, Math.max(0, current + step)));

  function onKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || contents.current.open) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      changePage(event.key === 'ArrowRight' ? 1 : -1);
    }
  }
  function swipe(event) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)*1.6) changePage(dx < 0 ? 1 : -1);
  }
  function openContents(){
    setShowPreviews(true);
    contents.current.showModal();
    contents.current.querySelector('[aria-current="page"]').focus();
  }

  return (
    <section className="ndx-front-section ndx-front-monograph" aria-labelledby="portfolio-monograph">
      <div className="ndx-container ndx-front-wide">
        <div className="ndx-monograph" onKeyDown={onKey}>
          <header className="book-head">
            <h2 id="portfolio-monograph">Portfolio <em>Monograph 2026</em></h2>
            <a href={PDF} target="_blank" rel="noopener noreferrer">Open full PDF <TbArrowUpRight aria-hidden/></a>
          </header>
          <div className="book-frame" tabIndex={0} role="group" aria-label="Portfolio slides. Use the left and right arrow keys to change pages."
            onTouchStart={e=>{start.current=e.touches.length===1 ? e.touches[0] : null}}
            onTouchEnd={swipe} onTouchCancel={()=>{start.current=null}}>
            <img
              src={imagePath(page)}
              width={1440}
              height={1018}
              loading="lazy"
              alt={`Page ${page + 1} of the BalochDev portfolio. ${PAGES[page]}.`}
            />
          </div>
          <div className="book-progress" aria-hidden="true"><span style={{width:((page+1)/PAGES.length*100)+'%'}}/></div>
          <nav className="book-tools" aria-label="Portfolio pages">
            <button type="button" className="book-step" aria-label="Previous portfolio page" disabled={page === 0} onClick={() => changePage(-1)}>
              <TbArrowLeft aria-hidden/><span>Previous</span>
            </button>
            <button type="button" className="book-picker" aria-haspopup="dialog" aria-controls="book-contents" onClick={openContents}>
              <TbLayoutGrid aria-hidden/>
              <span><small>Contents · {number(page)} / {PAGES.length}</small><strong aria-live="polite">{PAGES[page]}</strong></span>
            </button>
            <button type="button" className="book-step" aria-label="Next portfolio page" disabled={page === PAGES.length - 1} onClick={() => changePage(1)}>
              <span>Next</span><TbArrowRight aria-hidden/>
            </button>
          </nav>
          <dialog id="book-contents" className="book-contents" aria-labelledby="book-contents-heading" ref={contents}
            data-lenis-prevent="" onClick={e=>{if(e.target===e.currentTarget)contents.current.close()}}>
            <div>
              <header><h3 id="book-contents-heading">Portfolio contents</h3>
                <button type="button" onClick={()=>contents.current.close()} aria-label="Close portfolio contents"><TbX aria-hidden/></button>
              </header>
              <ol>{PAGES.map((name,i)=><li key={name}>
                <button type="button" aria-current={page===i?'page':undefined} onClick={()=>{setPage(i);contents.current.close()}}>
                  <span className="book-thumb">{showPreviews&&<img src={imagePath(i)} alt="" width="1440" height="1018"/>}</span>
                  <span><b>{number(i)}</b> {name}</span>
                </button>
              </li>)}</ol>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
