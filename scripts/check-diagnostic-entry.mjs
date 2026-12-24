import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// The two direct service pages share a comparison. Old diagnostic URLs stay with Leap.
const cases=[
  {locale:'fr',home:'dist/index.html',offer:'dist/offre/index.html',route:'/offre/',other:'/en/offer/',
   price:'5 000 €',week:'1 semaine',action:'Voir Leap Readiness',
   flash:'/audit-flash/',range:'3 000 à 12 000 €',duration:'2 semaines',quote:'Demander un devis',
   tiers:['Défini','Observable','Contrôlé','Prouvé','Tenu','Coordonné'],
   limits:'Ni une certification, ni un avis juridique, ni un avis de conformité',
   old:['dist/diagnostic-execution/index.html','dist/portfolio/diagnostic/index.html']},
  {locale:'en',home:'dist/en/index.html',offer:'dist/en/offer/index.html',route:'/en/offer/',other:'/offre/',
   price:'€5,000',week:'1 week',action:'Explore Leap Readiness',
   flash:'/en/audit-flash/',range:'€3,000 to €12,000',duration:'2 weeks',quote:'Request a quote',
   tiers:['Defined','Observable','Controlled','Proven','Held','Coordinated'],
   limits:'Not a certification, not a legal opinion, not a compliance opinion',
   old:['dist/en/diagnostic-execution/index.html','dist/en/portfolio/diagnostic/index.html']}
];
const sitemap=readFileSync('dist/sitemap.xml','utf8');
const text=(html)=>html.replace(/&#39;|&#x27;|&rsquo;/g,'’').replace(/&amp;/g,'&');
for(const c of cases){
  assert(existsSync(c.offer),c.locale+': offer route is not built');
  const home=text(readFileSync(c.home,'utf8')), offer=text(readFileSync(c.offer,'utf8'));

  const prefix = c.locale === 'fr' ? '/' : '/en/';
  const flash = text(readFileSync('dist' + c.flash + 'index.html', 'utf8'));
  const comparisonStart = home.indexOf('id="ml-offerings-title"');
  const comparisonEnd = home.indexOf('class="ml-short-journey');
  assert(comparisonStart >= 0 && comparisonEnd > comparisonStart, c.locale + ': missing comparison section boundaries');
  const comparison = home.slice(comparisonStart, comparisonEnd);
  const cards = comparison.match(/<a class="service-card"[^>]+>[\s\S]*?<\/a>/g) || [];
  assert.equal(cards.length, 2, c.locale + ': expected two service cards after the example');
  for (const [index, route, amount, duration] of [[0,c.route,c.price,c.week], [1,c.flash,c.range,c.duration]]) {
    assert(cards[index].includes('href="'+route+'"'), c.locale + ': service card opens ' + route);
    assert(cards[index].includes(amount) && cards[index].includes(duration), c.locale + ': price and duration missing for ' + route);
    for (const tag of ['header','footer']) {
      const area = home.slice(home.indexOf('<'+tag), home.indexOf('</'+tag+'>'));
      assert(area.includes('href="'+route+'"'), tag + ' must link to ' + route);
    }
  }
  for (const page of [offer,flash]) {
    assert(page.includes('id="content"'));
    assert(!page.includes('Production-ready'));
  }
  const flashBody = flash.slice(flash.indexOf('<main'), flash.indexOf('</main>'));
  for (const term of [c.duration,c.range,c.quote,'MAD','Audit Flash','kill switch','?sujet=audit-flash']) {
    assert(flashBody.includes(term), c.locale + ': missing Audit Flash detail ' + term);
  }
  const otherFlash = c.locale === 'fr' ? '/en/audit-flash/' : '/audit-flash/';
  assert(flash.includes('rel="canonical" href="https://tenirlabs.cc'+c.flash+'"'));
  assert(flash.includes('rel="alternate" hreflang="'+(c.locale==='fr'?'en':'fr')+'" href="https://tenirlabs.cc'+otherFlash+'"'));
  assert(sitemap.includes('https://tenirlabs.cc' + c.flash));
  assert(flashBody.includes('href="'+prefix+'contact/?sujet=audit-flash"'));
  assert(flashBody.includes('href="'+c.route+'"'));
  const leapBody = offer.slice(offer.indexOf('<main'), offer.indexOf('</main>'));
  assert(leapBody.includes('href="'+c.flash+'"'));
  const cohort = leapBody.includes('B03');
  assert.equal(comparison.includes('B03'),cohort,c.locale + ': inconsistent intake status');
  assert(leapBody.includes('href="'+prefix+'contact/?sujet='+(cohort?'b03':'diagnostic')+'"'));
  if (cohort) {
    assert(leapBody.includes('3 places'));
    assert(leapBody.includes(c.locale === 'fr' ? 'accord écrit' : 'written permission'));
  }
  assert(home.includes('Leap Readiness'),c.locale+': offer name missing on the homepage');
  assert(home.includes(c.action),c.locale+': offer call to action missing on the homepage');
  assert(!home.includes('diagnostic-execution/'),c.locale+': homepage still links to the retired diagnostic page');
  assert(home.includes('<details class="reading-note"'),c.locale+': legacy long-form homepage explanation must remain in disclosure');

  // Offer page: name, price, duration, the six tiers, the limits and the next steps.
  assert(offer.includes('Leap Readiness'),c.locale+': offer name missing');
  assert(offer.includes(c.price),c.locale+': price must be shown');
  assert(offer.includes(c.week),c.locale+': duration must be shown');
  for(const t of c.tiers) assert(offer.includes(t),c.locale+': maturity tier missing: '+t);
  assert(offer.includes(c.limits),c.locale+': limits of the offer missing');
  assert(offer.includes('Enterprise Leap'),c.locale+': programme missing from the next steps');
  assert(!/dédui|déduction|deduct|forfeit|rembours|refund|paiement conditionnel|conditional payment|payé à la réception|paid on delivery/i.test(offer),c.locale+': commercial conditions belong in the contract, not on the page');
  assert(!offer.includes('Production-ready'),c.locale+': unjustified production claim');
  assert(offer.includes(c.other),c.locale+': opposite-language alternate missing');
  assert(offer.includes('<link rel="canonical"'),c.locale+': canonical tag missing');
  assert(offer.includes('https://tenirlabs.cc'+c.route),c.locale+': canonical URL incorrect');
  assert(sitemap.includes('https://tenirlabs.cc'+c.route),c.locale+': absent from generated sitemap');

  // The retired pages redirect to the offer.
  for(const old of c.old){
    assert(existsSync(old),c.locale+': retired page must keep a redirect: '+old);
    assert(readFileSync(old,'utf8').includes('url='+c.route),c.locale+': '+old+' must redirect to '+c.route);
  }
}
for(const part of ['src/content/fr/offre.md','src/content/en/offer.md','src/content/fr/audit-flash.md','src/content/en/audit-flash.md']){
  const body=readFileSync(part,'utf8');
  assert(!body.includes('skiredj-prog/tenir-reg-demo'),part+': do not refer to private demo repository');
  assert(!body.includes('G4-A'),part+': nonqualified laboratory maturity must not become customer offer');
}
console.log('PASS: FR/EN Leap Readiness and Audit Flash: homepage comparison, price, duration, six tiers, limits, canonical/hreflang and redirects from the retired diagnostic pages.');
