import { Link } from 'react-router-dom';
import { TbArrowUpRight, TbBrandInstagram } from 'react-icons/tb';
import { SiGoogleplay } from 'react-icons/si';
import { ANDROID_PUBLISHERS, PRODUCTS } from '../../data/studio';
import GooglePlayLink from '../GooglePlayLink';

const ANDROID_APPS = [PRODUCTS.darman, PRODUCTS.findus, PRODUCTS.codemaster];

function ProductLogo({ product }) {
  return <img className="ndx-front-product-logo" src={product.logo} width={90} height={90} alt="" loading="lazy" />;
}

function ProductActions({ product, websiteLabel }) {
  return (
    <div className="ndx-front-actions">
      {product.website && (
        <a className="ndx-btn" href={product.website} aria-label={websiteLabel ?? `Visit ${product.name} website`}>
          {websiteLabel ?? 'Visit website'} <TbArrowUpRight aria-hidden />
        </a>
      )}
      {product.android && <GooglePlayLink href={product.android} label={`${product.name} on Google Play`} />}
      <Link className="ndx-front-text-link" to={product.project} aria-label={`${product.name} product details`}>Product details <TbArrowUpRight aria-hidden /></Link>
      {product.instagram && (
        <a className="ndx-front-icon-link" href={product.instagram} aria-label={`${product.name} on Instagram`}><TbBrandInstagram aria-hidden /></a>
      )}
    </div>
  );
}

export default function HomeProducts() {
  return (
    <section className="ndx-front-section" aria-labelledby="our-products">
      <div className="ndx-container ndx-front-wide">
        <header className="ndx-front-section__head">
          <div>
            <h2 className="ndx-h2" id="our-products">Products we build for ourselves</h2>
            <p>Multilingual AI, local services, and apps for everyday use.</p>
          </div>
          <Link className="ndx-btn" to="/apps/#studio-apps">Explore all apps <TbArrowUpRight aria-hidden /></Link>
        </header>

        <article className="ndx-front-product-feature" aria-labelledby="bezan-launch">
          <div className="ndx-front-product-feature__copy">
            <ProductLogo product={PRODUCTS.bezan} />
            <p className="ndx-front-kicker">Now live</p>
            <h3 id="bezan-launch">Bezan AI</h3>
            <p>{PRODUCTS.bezan.description}</p>
            <ProductActions product={PRODUCTS.bezan} websiteLabel="Try Bezan AI" />
          </div>
          <img className="ndx-front-product-feature__visual" src="/project-media/bezan-ai/01.webp" alt="Bezan AI workspace on a laptop and phone" width={1366} height={768} loading="lazy" />
        </article>

        <div className="ndx-front-product-list">
          {[PRODUCTS.suroz, ...ANDROID_APPS].map((product) => (
            <article key={product.name} className="ndx-front-product-row">
              <ProductLogo product={product} />
              <div className="ndx-front-product-row__copy">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ProductActions product={product} />
              </div>
              {product.phone && (
                <img className="ndx-front-product-row__phone" src={product.phone} alt={`${product.name} app screen`} width={360} height={708} loading="lazy" />
              )}
            </article>
          ))}
          <article className="ndx-front-product-row">
            <ProductLogo product={PRODUCTS.mart} />
            <div className="ndx-front-product-row__copy">
              <h3>{PRODUCTS.mart.name}</h3>
              <p>{PRODUCTS.mart.description}</p>
              <ProductActions product={PRODUCTS.mart} />
            </div>
          </article>
        </div>

        <nav className="ndx-front-play-publishers" aria-label="Google Play developer accounts">
          {ANDROID_PUBLISHERS.map(({ name, url }) => (
            <a className="ndx-front-text-link" key={url} href={url}><SiGoogleplay aria-hidden /> {name} <TbArrowUpRight aria-hidden /></a>
          ))}
        </nav>
      </div>
    </section>
  );
}
