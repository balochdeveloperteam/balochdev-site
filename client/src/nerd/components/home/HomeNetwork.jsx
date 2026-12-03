import { useState } from 'react';
import { TbMapPin } from 'react-icons/tb';
import { Link } from 'react-router-dom';
import { STUDIO_OFFICES } from '../../data/studio';

const MARKETS = [
  { name: 'Pakistan', place: 'Quetta', lat: 30.18, lon: 66.98 },
  { name: 'United Kingdom', lat: 51.51, lon: -0.13 },
  { name: 'Canada', lat: 49, lon: -110 },
  { name: 'United States', lat: 38, lon: -98 },
  { name: 'Germany', lat: 51.16, lon: 10.45 },
  { name: 'Russia', place: 'Chelyabinsk', lat: 55.16, lon: 61.40 },
  { name: 'Iran', place: 'Chabahar', lat: 25.29, lon: 60.64 },
  { name: 'Dubai, UAE', lat: 25.20, lon: 55.27 },
  { name: 'Bahrain', lat: 26.23, lon: 50.59 },
  { name: 'Qatar', place: 'Doha', lat: 25.29, lon: 51.53 },
  { name: 'Oman', lat: 23.59, lon: 58.41 },
  { name: 'Netherlands', lat: 52.13, lon: 5.29 },
].map((market) => ({
  ...market,
  x: (market.lon + 180) * 1000 / 360,
  y: (90 - market.lat) * 520 / 180,
}));

const [ORIGIN, ...DESTINATIONS] = MARKETS;

function connectionTo({ x, y }) {
  const distance = Math.hypot(x - ORIGIN.x, y - ORIGIN.y);
  return `M ${ORIGIN.x} ${ORIGIN.y} Q ${(ORIGIN.x + x) / 2} ${Math.min(ORIGIN.y, y) - Math.max(12, distance * .25)} ${x} ${y}`;
}

export default function HomeNetwork() {
  const [active, setActive] = useState(ORIGIN.name);
  const activeMarket = MARKETS.find(({ name }) => name === active);

  return (
    <section className="ndx-front-section" aria-labelledby="home-network">
      <div className="ndx-container ndx-front-wide">
        <header className="ndx-front-section__head">
          <div>
            <h2 className="ndx-h2" id="home-network">From Balochistan to the world</h2>
            <p>Where we’ve worked with clients. Select a market to highlight its connection to Quetta.</p>
          </div>
          <Link className="ndx-btn" to="/about/">Meet the team</Link>
        </header>

        <div className="ndx-front-network">
          <div className="ndx-front-network__stage">
            {/* Land geometry from public-domain Natural Earth, 1:110m. */}
            <img src="/world-land.webp" width={1600} height={832} alt="" loading="lazy" />
            <svg viewBox="0 0 1000 520" role="img" aria-label={`BalochDev client map. Selected ${active}.`}>
              {DESTINATIONS.map((market) => (
                <path key={market.name} className={market.name === active ? 'is-active' : undefined} d={connectionTo(market)} />
              ))}
              {MARKETS.map(({ name, x, y }) => (
                <circle key={name} className={name === active ? 'is-active' : undefined} cx={x} cy={y} r={name === ORIGIN.name ? 5 : 3.25} />
              ))}
              <circle className="ndx-front-network__ring" cx={activeMarket.x} cy={activeMarket.y} r={10} />
            </svg>
            <p className="ndx-front-network__selection">
              <TbMapPin aria-hidden /> {activeMarket.place ? `${activeMarket.place}, ${active}` : active}
            </p>
          </div>
          <div className="ndx-front-network__markets" role="group" aria-label="Client markets">
            {MARKETS.map(({ name }) => (
              <button type="button" key={name} aria-pressed={active === name} onClick={() => setActive(name)}>{name}</button>
            ))}
          </div>
        </div>

        <div className="ndx-front-offices">
          <h3>Where to meet us</h3>
          <ul>
            {STUDIO_OFFICES.map(({ id, city, region }) => <li key={id}><strong>{city}</strong><span>{region}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
