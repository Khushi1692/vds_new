export const SITE_URL = 'https://vdsupplies.com.au';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/interactive-clinic-room.jpg`;

export function upsertMetaTag(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function upsertCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function upsertJsonLd(id, data) {
  const existing = document.querySelector(`script[type="application/ld+json"][data-seo-id="${id}"]`);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-id', id);
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function removeJsonLd(id) {
  const existing = document.querySelector(`script[type="application/ld+json"][data-seo-id="${id}"]`);
  if (existing) existing.remove();
}

export function buildAbsoluteUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}
