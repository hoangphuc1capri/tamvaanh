export interface SeoConfig {
  title: string;
  description: string;
  robots?: string;
  image?: string;
  url?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoMeta(config: SeoConfig) {
  document.title = config.title;

  const robots = config.robots || 'index, follow';
  const image = config.image || '/og-image.jpg';
  const url = config.url || window.location.href;

  setMetaTag('name', 'title', config.title);
  setMetaTag('name', 'description', config.description);
  setMetaTag('name', 'robots', robots);

  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:image', image);
  setMetaTag('property', 'og:url', url);

  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);
  setMetaTag('name', 'twitter:image', image);
}
