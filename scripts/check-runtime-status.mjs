import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cases = [
  { locale: 'FR', page: 'dist/statut/index.html', published: '16 décembre 2026', scope: 'mono-hôte à garanties bornées, non qualifiée REG', guarantee: 'C3 multi-hôte', unsupported: 'La 5.7.0 (24 octobre) n’est plus maintenue', obsolete: ['Le paquet publié est la 5.6.0.', 'La 5.7.0 reste la version'] },
  { locale: 'EN', page: 'dist/en/status/index.html', published: '16 December 2026', scope: 'single-host technical release with bounded guarantees, not REG-qualified', guarantee: 'multi-host C3', unsupported: '5.7.0 (24 October) is no longer supported', obsolete: ['The published package is 5.6.0.', '5.7.0 remains the'] },
];

for (const c of cases) {
  const html = readFileSync(c.page, 'utf8');
  for (const [name, value] of Object.entries({
    'v5.7.7 tag link': 'https://github.com/skiredj-prog/tenir_governance/releases/tag/v5.7.7',
    'tag commit': 'a959dc3d8f9492107bf77dc9343cc2ea0626e198',
    'publication date': c.published,
    'bounded deployment': c.scope,
    'excluded C3 claim': c.guarantee,
    'published package source': 'https://pypi.org/project/tenir-governance/5.7.7/',
    'REG result': 'INCOMPLETE',
    'REG certification status': 'NOT_CERTIFIABLE',
    'measured commit': '21499b3bbc4dd44c9b3df5394de9bf0bc9fe3c11',
    'unsupported version': c.unsupported,
  })) {
    assert(html.includes(value), `${c.locale}: missing ${name}: ${value}`);
  }
  for (const claim of c.obsolete) assert(!html.includes(claim), `${c.locale}: obsolete version claim remains: ${claim}`);
}
console.log('TENIR-Gov v5.7.7 FR/EN release status, bounded scope, REG result and non-claims verified.');
