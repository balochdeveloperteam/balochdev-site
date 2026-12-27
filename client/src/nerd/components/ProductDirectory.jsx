import ProductPhone from './ProductPhone';
import { Link } from 'react-router-dom';
import { SiGoogleplay } from 'react-icons/si';
import { TbArrowUpRight, TbBrandInstagram } from 'react-icons/tb';
import { ANDROID_PUBLISHERS, PRODUCTS, STUDIO_GITHUB } from '../data/studio';
import GooglePlayLink from './GooglePlayLink';
import './studio.css';

export default function ProductDirectory() {
  return (
    <div className="ndx-app-directory">
      <div className="ndx-app-directory__grid">
        {Object.values(PRODUCTS).map((product) => (
          <article className="ndx-app-card" key={product.name}>
            <Link to={product.project} className="ndx-app-card__visual" aria-label={`${product.name} project`}>
              {product.phone ? (
                <ProductPhone product={product} className="ndx-app-card__phone" />
              ) : product.concept ? (
                <>
                  <img className="ndx-app-card__concept" src={product.concept} alt="" width={1440} height={810} loading="lazy" />
                  <span className="ndx-concept-badge">Concept art</span>
                </>
              ) : (
                <img className="ndx-app-card__visual-logo" src={product.logo} alt="" width={108} height={108} loading="lazy" />
              )}
              {product.phone && product.concept && <span className="ndx-concept-badge">Concept</span>}
              <span className="ndx-app-card__visit"><TbArrowUpRight aria-hidden /></span>
            </Link>
            <div className="ndx-app-card__content">
              <header>
                {product.logo && <img src={product.logo} alt="" width={56} height={56} loading="lazy" />}
                <h3><Link to={product.project}>{product.name}</Link></h3>
              </header>
              {product.description && <p>{product.description}</p>}
              <div className="ndx-app-card__links">
                {product.android && <GooglePlayLink href={product.android} label={`${product.name} on Google Play`} />}
                {product.website && <a className="ndx-btn" href={product.website} aria-label={`Visit ${product.name} website`}>Website <TbArrowUpRight aria-hidden /></a>}
                {product.instagram && <a className="ndx-btn ndx-app-card__social" href={product.instagram} aria-label={`${product.name} on Instagram`}><TbBrandInstagram aria-hidden /></a>}
                {!product.website && !product.android && <a className="ndx-btn" href={STUDIO_GITHUB}>Studio GitHub</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <nav className="ndx-app-directory__publishers" aria-label="Google Play developer accounts">
        {ANDROID_PUBLISHERS.map(({ name, url }) => <a className="ndx-btn" key={url} href={url}><SiGoogleplay aria-hidden /> {name}</a>)}
      </nav>
    </div>
  );
}
