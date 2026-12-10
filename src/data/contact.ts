import { portfolio, portfolioHubs } from './portfolio';
import { url, type Locale } from './site';

// Public page context only. Contact text is never put in a URL.
export function portfolioTopics(locale: Locale) {
  const entries = { ...portfolio[locale], ...portfolioHubs[locale] };
  const topics: Record<string, {title: string; href: string}> = Object.fromEntries(Object.entries(entries).map(([id, entry]) => [id, {
    title: entry.title,
    href: url((locale === 'fr' ? '/portfolio/' : '/en/portfolio/') + id + '/'),
  }]));
  // Public topic name for the Leap Readiness offer; the internal id 'diagnostic' stays accepted for old links.
  if (topics.diagnostic) topics['leap-readiness'] = {...topics.diagnostic, href: url(locale === 'fr' ? '/offre/' : '/en/offer/')};
  return topics;
}

export function portfolioContactHref(locale: Locale, topic: string) {
  const topics = portfolioTopics(locale);
  const contact = url(locale === 'fr' ? '/contact/' : '/en/contact/');
  return contact + (Object.hasOwn(topics, topic) ? '?sujet=' + encodeURIComponent(topic) : '');
}
