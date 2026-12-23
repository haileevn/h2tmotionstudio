/** Focused artifact validation. Run: node scripts/validate-exports.mjs */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { ICONS, ANIMATION_PRESETS, renderIcon } from '../dist/lib/icons.js';
import { CHARACTERS, CHIBI_STATES, renderChibi } from '../dist/lib/chibi.js';
import { createZipBlob } from '../dist/lib/export.js';

assert.equal(new Set(ICONS.map(x => x.id)).size, ICONS.length, 'Icon IDs must be unique');
assert.equal(new Set(CHARACTERS.map(x => x.id)).size, CHARACTERS.length, 'Character IDs must be unique');
assert.equal(new Set(CHIBI_STATES.map(x => x.id)).size, CHIBI_STATES.length, 'State IDs must be unique');
const samples = [];
for (const item of ICONS) {
  for (const variant of ['classic', 'fun']) {
    samples.push({ label: `icon/${variant}/${item.id}`, svg: renderIcon(item.id, { variant, animate: true, loop: true }) });
  }
}
for (const preset of ANIMATION_PRESETS) {
  const svg = renderIcon('bell', { animation: preset.id, trigger: 'hover', loop: false });
  if (preset.id !== 'none') {
    assert(svg.includes(':hover'), 'Hover export must retain its trigger');
    assert(svg.includes('prefers-reduced-motion'), 'Animated SVG must respect reduced motion');
  }
  assert(!svg.includes('infinite'), 'One-shot icon must not repeat');
  samples.push({ label: `preset/${preset.id}`, svg });
}
for (const character of CHARACTERS) {
  for (const state of CHIBI_STATES) {
    const svg = renderChibi(character.id, state.id, { animate: true, loop: false });
    assert(!svg.includes('infinite'), 'One-shot Chibi must not repeat');
    assert(svg.includes('prefers-reduced-motion'), 'Animated Chibi must respect reduced motion');
    samples.push({ label: `chibi/${character.id}/${state.id}`, svg });
  }
}
for (const accessory of ['none', 'laptop', 'plant', 'chef']) {
  const svg = renderChibi('buddy', 'welcome', { accessory, animate: false });
  assert(!svg.includes('@keyframes'), 'Static Chibi must not include motion');
  samples.push({ label: `accessory/${accessory}`, svg });
}
const staticIcon = renderIcon('bell', { animate: false, title: '<test> "safe" & sound', color: '#fff" onload="bad' });
assert(!staticIcon.includes('@keyframes'), 'Static icon must not include motion');
assert(!staticIcon.includes('onload='), 'Invalid option must not produce active markup');
assert(staticIcon.includes('&lt;test&gt;'), 'Accessible label must be XML-escaped');
samples.push({ label: 'escaped-label', svg: staticIcon });
samples.push({ label: 'unknown-icon', svg: renderIcon('not-an-icon') });
samples.push({ label: 'unknown-chibi', svg: renderChibi('not-a-character', 'not-a-state') });
const scopes = samples.map(({ svg }) => svg.match(/<svg[^>]*class="([^"]+)"/)[1]);
assert.equal(new Set(scopes).size, scopes.length, 'Each rendered SVG must have its own style scope');
assert.throws(() => createZipBlob([{ name: '../outside', content: '' }]));
assert.throws(() => createZipBlob([{ name: 'same', content: '' }, { name: 'same', content: '' }]));
const zip = createZipBlob([
  { name: 'icons/chuông.svg', content: renderIcon('bell', { animate: true }) },
  { name: 'bytes.bin', content: new Uint8Array([0, 1, 128, 255]) },
  { name: 'empty.txt', content: '' },
]);
const payload = { samples, zip: Buffer.from(await zip.arrayBuffer()).toString('base64') };
const result = spawnSync('python3', ['-c', `
import sys, json, base64, io, zipfile, xml.etree.ElementTree as ET
payload = json.load(sys.stdin)
for item in payload['samples']:
    root = ET.fromstring(item['svg'])
    assert root.tag == '{http://www.w3.org/2000/svg}svg', item['label']
    assert root.get('viewBox') and float(root.get('width')) > 0, item['label']
    assert not any(e.tag.split('}')[-1] in ('script', 'foreignObject') for e in root.iter()), item['label']
    assert any(e.tag.split('}')[-1] in ('path','rect','circle','ellipse') for e in root.iter()), item['label']
    ids = [e.get('id') for e in root.iter() if e.get('id')]
    assert len(ids) == len(set(ids)), item['label']
with zipfile.ZipFile(io.BytesIO(base64.b64decode(payload['zip']))) as z:
    assert z.testzip() is None
    assert z.read('bytes.bin') == bytes([0,1,128,255])
    assert z.read('empty.txt') == b''
    ET.fromstring(z.read('icons/chuông.svg'))
print('Validated', len(payload['samples']), 'standalone SVG exports and interoperable UTF-8 ZIP.')
`], { input: JSON.stringify(payload), encoding: 'utf8', maxBuffer: 5_000_000 });
if (result.error) throw result.error;
process.stdout.write(result.stdout);
if (result.status !== 0) {
  process.stderr.write(result.stderr);
  process.exitCode = result.status || 1;
}
