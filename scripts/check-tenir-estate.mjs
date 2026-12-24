// Tenir-Estate: the built pages, the published app and its data must tell the same story.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const app = 'dist/tenir-estate/app/';
const read = (file) => readFileSync(file, 'utf8');
const json = (name) => JSON.parse(read(`${app}graph/${name}.json`));
const script = (name) => JSON.parse(read(`${app}graph/${name}.js`).replace(/^[^=]+=/, '').replace(/;\s*$/, ''));

const { artifacts } = json('corpus');
const { nodes, edges } = json('ontology');
const manifest = json('manifest');
const kernel = script('kernel_577');
const index = script('search_index');
const page = read(`${app}index.html`);

// The app reads the embedded copy when it is opened from a folder: both copies must be the same.
for (const [name, data] of Object.entries({ corpus: { artifacts }, ontology: json('ontology'), manifest })) {
  const block = page.match(new RegExp(`<script type="application/json" id="graph/${name}\\.json">(.*?)</script>`, 's'));
  assert(block, `embedded ${name} is missing`);
  assert.deepEqual(JSON.parse(block[1]), data, `embedded ${name} differs from graph/${name}.json`);
}

const pieces = new Set(artifacts.map((a) => a.id));
const concepts = new Set(nodes.map((n) => n.id));
const known = new Set([...pieces, ...concepts]);
assert.equal(known.size, artifacts.length + nodes.length, 'duplicate piece or concept id');
assert.equal(new Set(edges.map((e) => e.id)).size, edges.length, 'missing or duplicate link id');
for (const a of artifacts) assert(existsSync(`${app}documents/${a.path}`), `missing file: ${a.path}`);
for (const e of edges) assert(known.has(e.from) && known.has(e.to), `link ${e.id} points outside this edition`);
for (const id of Object.keys(index)) assert(pieces.has(id), `indexed text of an unpublished piece: ${id}`);

// "Analyze a System" shows recorded results: the table has to be whole, and the page has to name the package it comes from.
const calls = kernel.steps ** 3;
assert.equal(kernel.version, '5.7.7');
assert(kernel.codes.length === calls && kernel.scores.length === calls, 'incomplete kernel table');
const sha = kernel.wheel_sha256;
for (const text of [`5.7.7 on PyPI`, `${sha.slice(0, 8)}…${sha.slice(-6)}`, `${calls.toLocaleString('en-US')} calls`]) {
  assert(page.includes(text), `the kernel view does not state: ${text}`);
}

const fromPieces = edges.filter((e) => pieces.has(e.from));
const between = edges.length - fromPieces.length;
const bare = concepts.size - new Set(fromPieces.map((e) => e.to)).size;
const date = new Date(manifest.modified);
const day = (locale, month) => new Intl.DateTimeFormat(locale, { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(date);
assert(page.includes(`PUBLIC EDITION // ${day('en-GB', 'short').toUpperCase()}`), 'the app does not state its edition date');

for (const [file, expected] of [
  ['dist/tenir-estate/index.html', [`édition publique du ${day('fr-FR', 'long')}`, `${pieces.size} pièces`, `${concepts.size} concepts`, `${edges.length} liens`,
    `${fromPieces.length} disent quelle pièce`, `${between} relient des concepts`, `Pour ${bare} concepts, aucune pièce`]],
  ['dist/en/tenir-estate/index.html', [`public edition of ${day('en-GB', 'long')}`, `${pieces.size} pieces`, `${concepts.size} concepts`, `${edges.length} links`,
    `${fromPieces.length} say which piece`, `${between} connect concepts`, `For ${bare} concepts, no publishable piece`]],
]) {
  const html = read(file);
  for (const text of expected) assert(html.includes(text), `${file} does not state: ${text}`);
}
console.log(`Tenir-Estate: ${pieces.size} pieces, ${concepts.size} concepts, ${edges.length} links and ${calls} kernel results match the FR/EN pages.`);
