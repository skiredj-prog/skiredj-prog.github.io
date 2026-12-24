import type { Locale } from './site';

// Switch off the cohort invitation when intake closes. Existing B03 links
// then open a regular Leap Readiness enquiry at the same address.
export const cohortOpen = true;

export function offersFor(locale: Locale) {
  const fr = locale === 'fr';
  const prefix = fr ? '/' : '/en/';
  const leap = {
    slug: fr ? 'offre' : 'offer',
    label: 'Leap Readiness',
    href: fr ? '/offre/' : '/en/offer/',
    question: fr ? 'Peut-on confier davantage de décisions à notre agent IA ?' : 'Can we give our AI agent more authority?',
    description: fr
      ? 'Sur un flux, nous comparons vos attentes aux preuves disponibles. Vous recevez une carte des écarts, un plan d’action, trois scénarios de coût et une note de direction.'
      : 'We compare your expectations with the evidence for one workflow. You receive a gap map, an action plan, three cost scenarios and an executive brief.',
    duration: fr ? '1 semaine' : '1 week',
    price: fr ? '5 000 €' : '€5,000',
    priceNote: cohortOpen
      ? (fr ? 'Par place · Cohorte fondatrice B03 · 3 places au total' : 'Per place · B03 founding cohort · 3 places in total')
      : (fr ? 'Forfait pour une décision ou un flux' : 'Fixed fee for one decision or workflow'),
    hint: fr ? 'Évaluer la maturité d’un flux en une semaine.' : 'Assess one workflow’s maturity in a week.',
    action: fr ? 'Voir Leap Readiness' : 'Explore Leap Readiness',
    topic: cohortOpen ? 'b03' : 'diagnostic',
    enquiry: cohortOpen
      ? (fr ? 'Demander une place' : 'Enquire about a place')
      : (fr ? 'Cadrer Leap Readiness' : 'Scope Leap Readiness'),
  };
  const flash = {
    slug: 'audit-flash',
    label: 'Audit Flash',
    href: prefix + 'audit-flash/',
    question: fr ? 'Qui peut arrêter une action et autoriser sa reprise ?' : 'Who can stop an action and authorize a restart?',
    description: fr
      ? 'Nous testons la validation humaine, l’arrêt et la reprise dans un environnement isolé et autorisé, hors production. Vous recevez les résultats, les preuves disponibles et les corrections prioritaires.'
      : 'We test human approval, interruption and restart in an authorized, isolated environment outside production. You receive the results, supporting evidence and a prioritized list of fixes.',
    duration: fr ? '2 semaines' : '2 weeks',
    price: fr ? '3 000 à 12 000 €' : '€3,000 to €12,000',
    priceNote: fr ? 'Fourchette indicative · Forfait sur devis en EUR ou MAD' : 'Indicative range · Fixed quote in EUR or MAD',
    hint: fr ? 'Deux semaines d’essais dans un environnement isolé et autorisé, hors production.' : 'Two weeks of testing in an authorized, isolated environment outside production.',
    action: fr ? 'Voir l’Audit Flash' : 'Explore Audit Flash',
    topic: 'audit-flash',
    enquiry: fr ? 'Demander un devis' : 'Request a quote',
  };
  return [leap, flash].map(offer => ({
    ...offer,
    contact: prefix + 'contact/?sujet=' + offer.topic,
  }));
}
