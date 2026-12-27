import './productPhone.css';

// Frame the phone in the original artwork without changing the source files.
export default function ProductPhone({product, className}) {
  const alt = product.name + (product.concept ? ' mobile concept' : ' app screen');
  if (!product.phoneFrame) return <img className={className} src={product.phone} alt={alt} width={360} height={708} loading="lazy"/>;
  return <span className={className+' product-phone'} data-phone={product.phoneFrame}>
    <img src={product.phone} alt={alt} loading="lazy"/>
  </span>;
}
