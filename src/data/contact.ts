import { offersFor } from './offers';
import { missionsFor, missionsPage } from './missions';
import { portfolio, portfolioHubs, profilePath } from './portfolio';
import { url, type Locale } from './site';

export interface ContactTopic {
  title: string;
  href: string;
  subject?: string;
  /** Replaces the default question asked for a service. */
  prompt?: string;
}

// Public page context only. Contact text is never put in a URL.
export function portfolioTopics(locale: Locale) {
  const entries = { ...portfolio[locale], ...portfolioHubs[locale] };
  const topics: Record<string, ContactTopic> = Object.fromEntries(Object.entries(entries).map(([id, entry]) => [id, {
    title: entry.title,
    href: url(profilePath(locale, id)),
  }]));
  const [leap, flash] = offersFor(locale);
  const fr = locale === 'fr';
  topics.diagnostic.subject = fr ? 'Leap Readiness · Cadrage' : 'Leap Readiness · Scoping';
  topics.b03 = leap.topic === 'b03' ? {
    title: fr ? 'Leap Readiness · Cohorte B03' : 'Leap Readiness · B03 cohort',
    href: url(leap.href),
    subject: fr ? 'Leap Readiness B03 · Demande de place' : 'Leap Readiness B03 · Place enquiry',
  } : topics.diagnostic;
  topics[flash.topic] = {
    title: flash.label,
    href: url(flash.href),
    subject: fr ? 'Audit Flash · Demande de devis' : 'Audit Flash · Quote request',
  };
  for (const mission of missionsFor(locale)) {
    topics[mission.id] = {
      title: mission.name,
      href: url(missionsPage[locale].href) + '#' + mission.id,
      subject: mission.name + ' · ' + mission.enquiry,
      prompt: mission.prompt,
    };
  }
  return topics;
}

export function portfolioContactHref(locale: Locale, topic: string) {
  const topics = portfolioTopics(locale);
  const contact = url(locale === 'fr' ? '/contact/' : '/en/contact/');
  return contact + (Object.hasOwn(topics, topic) ? '?sujet=' + encodeURIComponent(topic) : '');
}
