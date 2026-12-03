/** Optimize public Cloudinary blog and sponsor images without changing stored URLs. */
export function blogImageUrl(src, width = 1200) {
  if (!src || !URL.canParse(src)) return src;
  const url = new URL(src);
  if (url.origin !== 'https://res.cloudinary.com') return src;

  const original = /^(\/[^/]+\/image\/upload\/)(v\d+\/balochdev\/(?:blog|ads)\/[^?#]+\.(?:png|jpe?g|webp))$/i;
  if (!original.test(url.pathname) || url.search) return src;
  url.pathname = url.pathname.replace(original, `$1c_limit,w_${width}/q_auto:good/f_webp/$2`);
  return url.href;
}

/** Update image src attributes in the sanitized HTML saved by the blog editor. */
export function optimizeBlogImages(html) {
  return String(html || '').replace(/(<img\b(?:[^>"']|"[^"]*"|'[^']*')*?\ssrc\s*=\s*)(["'])([^"']+)\2/gi,
    (_match, prefix, quote, src) => `${prefix}${quote}${blogImageUrl(src)}${quote}`);
}
