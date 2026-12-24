import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
for(const [locale,page,home,route,other] of [
  ['fr','dist/credibilite/index.html','dist/index.html','/credibilite/','/en/credibility/'],
  ['en','dist/en/credibility/index.html','dist/en/index.html','/en/credibility/','/credibilite/']
]){
  assert(existsSync(page),locale+': credibility journey page missing');
  // French thousands use a no-break space in running text.
  const c=readFileSync(page,'utf8').replace(/\u00a0/g,' '),h=readFileSync(home,'utf8');
  for(const claim of [locale==='fr'?'1 286':'1,286','81 / 81',locale==='fr'?'282,08 s':'282.08 s',locale==='fr'?'Durée totale des 81 tests (rapportée)':'Reported duration of the full 81-test run',locale==='fr'?'SHA-256 du journal (communiqué, non revérifié)':'Reported log SHA-256 (not independently rechecked)','47ef67e3efc5f3008896a7d88bebf929fa0a98f0','0e0cbafda8c90735bf277d783d69ce91df36c5abcad26ac81de4a2d82fe7ff03','interactive-architecture-v5.7.0.html','pysyncobj',
    // Current version, its release tests and its REG result.
    'TENIR-Gov v5.7.7','a959dc3d8f9492107bf77dc9343cc2ea0626e198','releases/tag/v5.7.7','actions/runs/49710533380',locale==='fr'?'1 686':'1,686','INCOMPLETE','NOT_CERTIFIABLE','25 / 61',locale==='fr'?'non qualifiée REG':'not REG-qualified',
    // 5.7.0 results stay bound to 5.7.0.
    locale==='fr'?'Ces résultats valent pour la 5.7.0, pas pour la 5.7.7.':'These results apply to 5.7.0, not to 5.7.7.']){
    assert(c.toLowerCase().includes(claim.toLowerCase()),locale+': credibility evidence missing '+claim);
  }
  assert(c.includes('hreflang="fr"')&&c.includes('hreflang="en"'),locale+': bilingual links missing');
  assert(c.includes(other),locale+': link to other language missing');
  assert(c.includes('href="'+(locale==='fr'?'/parcours-ia/?start=1':'/en/ai-readiness/?start=1')+'"'),locale+': free assessment missing from primary interior navigation');
  assert(!c.includes('282.08s ·'),locale+': unlabelled test-run duration must not reappear');
  assert(h.includes('href="'+route+'"'),locale+': credibility not discoverable on homepage');
  assert(c.includes(locale==='fr'?'Pas de production Raft multi-hôtes':'No production multi-host Raft'),locale+': important exclusion absent');
}
const artifact='dist/embeds/interactive-architecture-v5.7.0.html';
assert(existsSync(artifact),'v5.7.0 interactive architecture embed missing');
const s=readFileSync(artifact,'utf8');
for(const marker of ['id="release"','id="consensus"','id="evidence"','id="limits"','id="usecases"','id="finExecute"','id="cloudExecute"','id="procExecute"','81 / 81','282.08 seconds','1,286','FM-20','SQLite WAL','47ef67e3efc5f3008896a7d88bebf929fa0a98f0']){
 assert(s.includes(marker),'updated interactive architecture missing '+marker);
}
for(const stale of ['REG+ · v5.6.0','Version: 5.6.0 · 726 tests','C3 crash-stop</span>','reconcile_commit() I8 violation.']){
  assert(!s.includes(stale),'legacy 5.6 claim wrongly presented as 5.7.0: '+stale);
}
assert(existsSync('dist/embeds/interactive-architecture.html'),'historical 5.6 artifact removed');
// Each drawing can be opened on its own, so it states which version it describes.
for(const [file,version] of [['interactive-architecture-v5.7.0.html','5.7.0'],['interactive-architecture.html','5.6.0']]){
  assert(readFileSync('dist/embeds/'+file,'utf8').includes(`This walkthrough describes version ${version} and has not been redone for later releases.`),file+': version notice missing');
}
console.log('PASS: bilingual v5.7.7 Credibility Journey, 5.7.0 results kept apart, evidence provenance, caveats, interactive simulators, historical 5.6 archive');
