import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const page = (locale,id) => readFileSync((locale==='fr'?'dist/portfolio/':'dist/en/portfolio/')+id+'/index.html','utf8');

for (const locale of ['fr','en']) {
  const productHub=page(locale,'products');
  for (const [key,label] of [
    ['explorer','REG Explorer v0.2'],
    ['mediation','REG Mediation'],
    ['conformance','REG Conformance v0.7.1'],
    ['discovery','REG Discovery'],
    ['gov','TENIR-Gov v5.7.7']
  ]) {
    assert(productHub.includes(label),`${locale}: product not in directory: ${label}`);
    assert(productHub.includes(`portfolio/${key}/`),`${locale}: missing product detail route: ${key}`);
  }
  const rel=page(locale,'conformance');
  assert(rel.includes('https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.7.1'),`${locale}: current conformance tag link missing`);
  assert(rel.includes('https://github.com/skiredj-prog/reg-conformance/releases/tag/v0.6.1'),`${locale}: released conformance link missing`);
  // The 46/46 result belongs to v0.6.1 and TENIR-Gov v5.6.1, not to the version on display.
  assert(/v0\.6\.1[^<]*46\/46[^<]*TENIR-Gov v5\.6\.1/.test(rel),`${locale}: 46/46 must name its version and its subject`);
  assert(/C3/.test(rel),`${locale}: C3 limitation missing`);
  assert(/loopback/.test(rel),`${locale}: Raft qualification boundary missing`);
  const exploration=page(locale,'explorer');
  assert(exploration.includes('READY WITH CONDITIONS'),`${locale}: Explorer release gate missing`);
  assert(!exploration.includes('href="/embeds/reg-explorer-v0.2.html"'),`${locale}: invented Explorer URL`);
  const mediation=page(locale,'mediation');
  assert(/PREVENT/.test(mediation)&&/PREPARE/.test(mediation),`${locale}: Mediation proposal roles missing`);
  assert(!mediation.includes('href="/embeds/reg-mediation.html"'),`${locale}: invented Mediation URL`);
  assert(/Discovery/.test(page(locale,'discovery')),`${locale}: Discovery missing`);
  assert(/X-Ray v0.2/.test(page(locale,'xray')),`${locale}: X-Ray version absent`);
  const demoHub=page(locale,'demos');
  assert(demoHub.includes('/embeds/demonstration-bancaire.html'),`${locale}: banking simulation unreferenced`);
  // The hub lists only demos that can be opened today (decision of 15 Nov. 2026).
  assert(!demoHub.includes('Point of No Return')&&!demoHub.includes('Agent That Wouldn'),`${locale}: unavailable demo listed on the hub`);
  const demoHrefs=[...demoHub.matchAll(/<li class="pf-row pf-demo-card">[\s\S]*?<a class="pf-row-action" href="([^"]+)"/g)].map(([,href])=>href);
  assert.equal(demoHrefs.length,8,`${locale}: expected eight demos in the list`);
  assert.equal(new Set(demoHrefs).size,8,`${locale}: expected eight distinct demo routes`);
  assert(demoHub.includes('/embeds/reg-autonomy-control-tower-v1.0.html')||demoHub.includes('portfolio/control-tower/'),`${locale}: Control Tower route missing`);
  assert(page(locale,'gov').includes('releases/tag/v5.7.7'),`${locale}: runtime release link absent`);
  assert(!page(locale,'gov').includes('5.7.0'),`${locale}: runtime page still names 5.7.0`);
}
for (const file of ['dist/embeds/demonstration-bancaire.html','dist/embeds/reg-autonomy-control-tower-v1.0.html']) {
  assert(existsSync(file),`Missing public demo file: ${file}`);
}
const sitemap=readFileSync('dist/sitemap.xml','utf8');
for (const p of ['/portfolio/products/','/en/portfolio/products/','/portfolio/conformance/','/en/portfolio/conformance/','/portfolio/explorer/','/en/portfolio/explorer/','/portfolio/mediation/','/en/portfolio/mediation/']) {
  assert(sitemap.includes('https://tenirlabs.cc'+p),'Missing SEO sitemap route: '+p);
}
assert(sitemap.includes('hreflang="fr"')&&sitemap.includes('hreflang="en"'),'Missing FR/EN sitemap alternate URLs');
assert(readFileSync('dist/robots.txt','utf8').includes('Sitemap: https://tenirlabs.cc/sitemap.xml'),'robots.txt missing sitemap discovery');

console.log('PASS: FR/EN 14-item product references, scoped releases, explicit verified public routes and no invented prototype deployments.');
