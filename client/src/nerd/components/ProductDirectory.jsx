import { Link } from 'react-router-dom';
import { ANDROID_PUBLISHERS, PRODUCTS, STUDIO_GITHUB } from '../data/studio';
import './studio.css';

export default function ProductDirectory({ compact = false }) {
  const products = compact
    ? [PRODUCTS.bezan, PRODUCTS.suroz, PRODUCTS.darman, PRODUCTS.mart]
    : Object.values(PRODUCTS);

  return (
    <div>
      <div className="ndx-studio-grid">
        {products.map((product) => (
          <article className="ndx-studio-card" key={product.name}>
            {product.logo && <img className="ndx-product-logo" src={product.logo} alt="" width={48} height={48} loading="lazy" />}
            <h3><Link to={product.project}>{product.name}</Link></h3>
            {product.description && <p>{product.description}</p>}
            {!compact && product.phone && (
              <img className="ndx-product-phone" src={product.phone} alt={`${product.name} app screen in a phone mockup`} width={360} height={708} loading="lazy" />
            )}
            <div className="ndx-studio-links">
              {product.website && <a href={product.website} aria-label={`Visit ${product.name} website`}>Website</a>}
              {product.android && <a href={product.android} aria-label={`${product.name} on Google Play`}>Google Play</a>}
              {product.instagram && <a href={product.instagram} aria-label={`${product.name} on Instagram`}>Instagram</a>}
              {!product.website && !product.android && <a href={STUDIO_GITHUB}>BalochDev on GitHub</a>}
            </div>
          </article>
        ))}
      </div>
      {!compact && (
        <nav className="ndx-studio-links ndx-studio-publishers" aria-label="Google Play developer accounts">
          {ANDROID_PUBLISHERS.map(({ name, url }) => <a key={url} href={url}>{name}</a>)}
        </nav>
      )}
    </div>
  );
}
