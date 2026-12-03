import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TbPlayerPause, TbPlayerPlay } from 'react-icons/tb';
import { Link } from 'react-router-dom';
import BookCallButton from '../bookCall/BookCallButton';
import HeroGraphBackground from './HeroGraphBackground';

const WORDS = ['clarity.', 'speed.', 'craft.', 'trust.', 'impact.'];

export default function HomeHero() {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => setWord((index) => (index + 1) % WORDS.length), 2200);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <section className="ndx-home-hero ndx-front-hero" aria-labelledby="home-title">
      <HeroGraphBackground reducedMotion={paused || reducedMotion} />
      <div className="ndx-home-hero__veil" aria-hidden />
      <div className="ndx-home-hero__content ndx-container">
        <p className="ndx-home-hero__eyebrow">
          <span className="ndx-home-hero__dot" />
          Web, mobile &amp; AI development
        </p>
        <h1 className="ndx-home-hero__h1" id="home-title">
          Software at the speed of <em>ideas</em>
          <span aria-hidden="true"> — <span className="ndx-home-hero__accent ndx-home-hero__rotate" key={word}>{WORDS[word]}</span></span>
        </h1>
        <p className="ndx-home-hero__lead">BalochDev designs and builds custom websites, mobile apps, and multilingual AI. Work directly with the team building your product, from scope to launch.</p>
        <div className="ndx-home-hero__actions">
          <BookCallButton className="ndx-btn ndx-btn-primary ndx-home-hero__btn" />
          <Link to="/estimate/" className="ndx-btn ndx-home-hero__btn">Get an AI estimate</Link>
          <Link to="/portfolio/" className="ndx-btn ndx-home-hero__btn ndx-home-hero__btn--ghost">View work</Link>
        </div>
      </div>
      {!reducedMotion && (
        <button className="ndx-front-hero__motion" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play animation' : 'Pause animation'}>
          {paused ? <TbPlayerPlay aria-hidden /> : <TbPlayerPause aria-hidden />}
        </button>
      )}
    </section>
  );
}
