/** Focused validation of deployable files, module links and portable exports. */
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { SIGNATURE_ICONS } from '../dist/lib/signature.js';
import { PREMIUM_ICONS } from '../dist/lib/premium.js';
import { NAGI_STATES, NAGI_PALETTE } from '../dist/lib/nagi.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const requireDownloads = process.argv.includes('--require-downloads');
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.isFile()) files.push(file);
  }
}
await walk(dist);
await walk(resolve(root, 'scripts'));
assert(existsSync(resolve(dist, 'index.html')), 'dist/index.html is required');
const modules = files.filter(file => ['.js', '.mjs'].includes(extname(file)));
for (const file of modules) execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });

// Parse actual module dependencies without executing browser code. Node's native
// module parser distinguishes real imports from examples inside template strings.
const dependencies = JSON.parse(execFileSync(process.execPath, [
  '--experimental-vm-modules', '--no-warnings', '--input-type=module', '-e',
  `import vm from 'node:vm';import fs from 'node:fs';const files=JSON.parse(fs.readFileSync(0,'utf8'));console.log(JSON.stringify(files.map(file=>({file,imports:new vm.SourceTextModule(fs.readFileSync(file,'utf8'),{identifier:file}).dependencySpecifiers}))));`,
], { input: JSON.stringify(modules), encoding: 'utf8', maxBuffer: 5_000_000 }));
let checkedReferences = 0;
for (const { file, imports } of dependencies) {
  for (const target of imports) {
    if (!target.startsWith('.')) continue;
    const localTarget = target.split(/[?#]/)[0];
    assert(localTarget && existsSync(resolve(dirname(file), localTarget)), `Missing module ${target} in ${relative(root, file)}`);
    checkedReferences++;
  }
}

function checkAsset(target, file) {
  if (!target || /^(?:[a-z][a-z\d+.-]*:|#|\/\/)/i.test(target) || target.includes('${')) return;
  const clean = target.split(/[?#]/)[0];
  if (!clean) return;
  const local = resolve(clean.startsWith('/') ? dist : dirname(file), clean.replace(/^\//, ''));
  assert(local === dist || local.startsWith(dist + sep), `Asset points outside dist: ${target}`);
  if (!requireDownloads && local.startsWith(resolve(dist, 'downloads') + sep) && extname(local) === '.zip') return;
  assert(existsSync(local), `Missing asset ${target} in ${relative(root, file)}`);
  checkedReferences++;
}
for (const file of files) {
  const extension = extname(file);
  if (!['.html', '.css'].includes(extension)) continue;
  const source = await readFile(file, 'utf8');
  if (extension === '.html') {
    for (const match of source.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/g)) checkAsset(match[1], file);
  }
  for (const match of source.matchAll(/url\(\s*["']?([^)'"\s]+)["']?\s*\)/g)) checkAsset(match[1], file);
}
// Download links are assembled in application templates, not the HTML shell.
const appFile = resolve(dist, 'app.js');
if (existsSync(appFile)) {
  for (const match of (await readFile(appFile, 'utf8')).matchAll(/href=["'](\.\/downloads\/[^"']+)["']/g)) checkAsset(match[1], appFile);
}
console.log(`Checked ${modules.length} JavaScript modules and ${checkedReferences} local references.`);

const exportCheck = resolve(root, 'scripts/validate-exports.mjs');
if (existsSync(exportCheck)) execFileSync(process.execPath, [exportCheck], { cwd: root, stdio: 'inherit' });
for(const name of ['validate-stories.mjs','validate-scenes.mjs','validate-signature.mjs','validate-premium.mjs','validate-nagi.mjs','validate-series-ii.mjs']) {
  const check=resolve(root,'scripts',name);
  assert(existsSync(check), `Missing functional validation: ${name}`);
  execFileSync(process.execPath,[check],{cwd:root,stdio:'inherit'});
}
if (requireDownloads) {
  const nagiIds=['idle','welcome','thinking','working','loading','success','error','warning','offline','empty','sleep','celebrate'];
  assert.deepEqual(NAGI_STATES.map(state=>state.id),nagiIds,'Nagi must retain its dedicated 12-state registry');
  const archives = ['h2t-motion-kit.zip', 'h2t-motion-studio-source.zip', 'h2t-design-system.zip', 'h2t-classic-signature.zip', 'h2t-premium.zip', 'h2t-nagi-signature.zip'].map(name => resolve(dist, 'downloads', name));
  for (const archive of archives) assert(existsSync(archive), `Missing downloadable archive: ${archive}`);
  execFileSync('python3', ['-c', `
import sys, json, zipfile, pathlib, re, xml.etree.ElementTree as ET
payload = json.load(sys.stdin)
families = {
    'h2t-classic-signature.zip': ('h2t-classic-signature/', 'signature', set(payload['signature_ids']), 1.8, 640),
    'h2t-premium.zip': ('h2t-premium/', 'premium', set(payload['premium_ids']), 1.65, 800),
}
NS = '{http://www.w3.org/2000/svg}'
nagi_assets = {name:pathlib.Path(path).read_bytes() for name,path in payload['nagi_asset_paths'].items()}
for name,data in nagi_assets.items():
    assert data[:8] == bytes([137,80,78,71,13,10,26,10]), ('not a PNG', name)
assert nagi_assets['nagi-bold-master.png'][25] in [4,6], 'Nagi B illustration must carry an alpha channel'

def verify_nagi_svg(svg, source):
    allowed = {NS+tag for tag in ['svg','title','style','g','path','circle','ellipse','rect','line','polyline','polygon','defs','mask','clipPath','linearGradient','radialGradient','stop']}
    elements = list(svg.iter())
    ids = [element.attrib['id'] for element in elements if 'id' in element.attrib]
    assert len(ids) == len(set(ids)), 'Duplicate local SVG IDs'
    for element in elements:
        assert element.tag in allowed, ('Unexpected SVG element', element.tag)
        assert not any(key.startswith('on') or key in ['href','{http://www.w3.org/1999/xlink}href'] for key in element.attrib), 'External or executable SVG attribute'
    for reference in re.findall(r'url\\(([^)]*)\\)', source):
        reference = reference.strip(' "' + chr(39))
        assert reference.startswith('#') and reference[1:] in ids, ('Unresolved SVG paint/mask/clip reference', reference)
    assert '@import' not in source
    return {value.lower() for element in elements for key,value in element.attrib.items() if key in ['fill','stroke','stop-color']}

def visible_paints(element):
    if element.tag == NS+'defs':
        return []
    own = [value for key,value in element.attrib.items() if key in ['fill','stroke']]
    return own + [value for child in element for value in visible_paints(child)]

for file in payload['archives']:
    with zipfile.ZipFile(file) as archive:
        assert archive.testzip() is None, file
        names = archive.namelist()
        assert len(names) == len(set(names))
        assert not any('/.git/' in name or '/.openai/' in name or name.endswith('.zip') or any(part.startswith('__qa_') for part in name.split('/')) for name in names)
        filename = pathlib.Path(file).name
        if filename in families:
            prefix, family, expected_ids, stroke, duration = families[filename]
            manifest = json.loads(archive.read(prefix + 'manifest.json'))
            assert manifest['count'] == len(expected_ids)
            assert {icon['id'] for icon in manifest['icons']} == expected_ids
            assert len(manifest['icons']) == len(expected_ids)
            assert manifest['defaults']['strokeWidth'] == stroke
            assert manifest['defaults']['duration'] == duration
            assert manifest['defaults']['animate'] is False and manifest['defaults']['loop'] is False
            for asset in [family + '.js', family + '.md', 'README.md', 'index.html', 'package.json']:
                assert prefix + asset in names, (filename, 'missing ' + asset)
            for mode in ['animated', 'static']:
                expected = {prefix + mode + '/' + id + '.svg' for id in expected_ids}
                actual = {name for name in names if name.startswith(prefix + mode + '/') and name.endswith('.svg')}
                assert actual == expected, (mode, 'SVG inventory differs from registry')
                for name in actual:
                    source = archive.read(name).decode('utf-8')
                    svg = ET.fromstring(source)
                    assert svg.tag == '{http://www.w3.org/2000/svg}svg'
                    assert svg.attrib['viewBox'] == '0 0 24 24'
                    assert svg.attrib['data-icon'] == pathlib.PurePosixPath(name).stem
                    assert svg.attrib['data-variant'] == family
                    assert svg.attrib.get('aria-label')
                    assert 'prefers-reduced-motion' in source
                    if mode == 'static':
                        assert '@keyframes' not in source
                        assert svg.attrib['color'] == 'currentColor'
                        assert svg.attrib['width'] == '24'
                    else:
                        assert '@keyframes' in source
                        assert svg.attrib['color'] == '#242428'
                        assert svg.attrib['width'] == '64'
            for item in manifest['icons']:
                assert prefix + item['animated'] in names and prefix + item['static'] in names
        elif filename == 'h2t-nagi-signature.zip':
            prefix = 'h2t-nagi-signature/'
            expected_ids = {state['id'] for state in payload['nagi_states']}
            manifest = json.loads(archive.read(prefix + 'manifest.json'))
            assert manifest['schema'] == 'h2t.nagi-signature' and manifest['version'] == '2.0.1'
            assert manifest['kind'] == 'mascot' and manifest['count'] == 12
            assert len(manifest['states']) == 12
            assert {state['id'] for state in manifest['states']} == expected_ids
            assert manifest['palette'] == payload['nagi_palette'] == {'body':'#3F774A','belly':'#F2E6C5','ink':'#193E2B','highlight':'#8EBB7E','shadow':'#1E4B32','bellyShadow':'#C5B582'}
            assert manifest['grid'] == [240, 240]
            assert manifest['defaults'] == {'size':240,'duration':1000,'animate':False,'loop':False}
            assert manifest['exports']['animated'] == {'size':240,'duration':1000,'animate':True,'loop':False}
            assert manifest['exports']['static'] == {'size':240,'animate':False,'loop':False}
            assert manifest['exports']['marks'] == {'size':64,'animate':False}
            for asset in ['nagi.js','nagi.md','README.md','index.html','package.json','concept/nagi-concept.png','concept/nagi-bold-master.png']:
                assert prefix + asset in names, (filename, 'missing ' + asset)
            assert archive.read(prefix + 'nagi.js').decode('utf-8') == payload['nagi_module'], 'Nagi ZIP module differs from source'
            assert json.loads(archive.read(prefix + 'package.json'))['version'] == '2.0.1'
            for asset,data in nagi_assets.items():
                assert archive.read(prefix + 'concept/' + asset) == data, ('Nagi illustration differs from source', asset)
            gallery = archive.read(prefix + 'index.html').decode('utf-8')
            assert './concept/nagi-bold-master.png' in gallery and './concept/nagi-concept.png' in gallery
            for mode in ['animated','static']:
                expected = {prefix + mode + '/' + id + '.svg' for id in expected_ids}
                actual = {name for name in names if name.startswith(prefix + mode + '/') and name.endswith('.svg')}
                assert actual == expected, (filename, mode, 'SVG inventory differs from 12-state registry')
                for name in actual:
                    source = archive.read(name).decode('utf-8')
                    svg = ET.fromstring(source)
                    assert svg.tag == '{http://www.w3.org/2000/svg}svg'
                    assert svg.attrib['viewBox'] == '0 0 240 240'
                    assert svg.attrib['width'] == '240' and svg.attrib['height'] == '240'
                    assert svg.attrib['data-character'] == 'nagi' and svg.attrib['data-variant'] == 'mascot'
                    assert svg.attrib['data-state'] == pathlib.PurePosixPath(name).stem
                    assert svg.attrib.get('aria-label') or svg.find('{http://www.w3.org/2000/svg}title') is not None
                    paints = verify_nagi_svg(svg, source)
                    assert {value.lower() for value in payload['nagi_palette'].values()}.issubset(paints), 'Nagi palette missing from SVG fills or gradient stops'
                    if mode == 'static':
                        assert '@keyframes' not in source
                    else:
                        assert '@keyframes' in source and 'prefers-reduced-motion' in source
                        assert 'infinite' not in source and re.search(r'(?:1000ms|1s)(?:[ ;]|$)', source)
            for expected in payload['nagi_states']:
                item = next(state for state in manifest['states'] if state['id'] == expected['id'])
                assert item['label'] == expected['label'] and item['description'] == expected['description']
                assert item['animated'] == 'animated/' + item['id'] + '.svg'
                assert item['static'] == 'static/' + item['id'] + '.svg'
            assert manifest['marks'] == {'color':'marks/nagi-color.svg','monochrome':'marks/nagi-mono.svg'}
            expected_marks = {prefix + path for path in manifest['marks'].values()}
            assert {name for name in names if name.startswith(prefix + 'marks/') and name.endswith('.svg')} == expected_marks
            assert {name for name in names if name.endswith('.svg')} == expected_marks | {prefix + mode + '/' + id + '.svg' for mode in ['animated','static'] for id in expected_ids}
            for kind, path in manifest['marks'].items():
                source = archive.read(prefix + path).decode('utf-8')
                svg = ET.fromstring(source)
                assert svg.tag == '{http://www.w3.org/2000/svg}svg'
                assert svg.attrib['width'] == '64' and svg.attrib['height'] == '64'
                assert svg.attrib['viewBox'] == '0 0 240 240'
                assert svg.attrib['data-character'] == 'nagi' and svg.attrib['data-variant'] == 'mark'
                assert '@keyframes' not in source
                paints = verify_nagi_svg(svg, source)
                assert not svg.findall('.//' + NS + 'linearGradient') and not svg.findall('.//' + NS + 'radialGradient'), 'Small Nagi mark stays flat'
                if kind == 'monochrome':
                    assert svg.attrib['data-monochrome'] == 'true' and svg.attrib['color'] == 'currentColor'
                    masks = svg.findall('.//{http://www.w3.org/2000/svg}mask')
                    assert masks, 'Monochrome mark requires transparent negative-space mask'
                    visible = visible_paints(svg)
                    assert 'currentColor' in visible and all(paint in ['currentColor','none'] for paint in visible), 'Monochrome mark must inherit color with transparent cutouts'
                    assert any('url(#' + mask.attrib['id'] + ')' in source for mask in masks), 'Cutout mask must be referenced'
                else:
                    assert svg.attrib['data-monochrome'] == 'false'
                    assert payload['nagi_palette']['body'].lower() in paints and payload['nagi_palette']['belly'].lower() in paints
            assert manifest['concept'] == {'file':'concept/nagi-concept.png','type':'direction-comparison','approvedDirection':'B'}
            assert manifest['illustration'] == {'file':'concept/nagi-bold-master.png','type':'static-illustration','transparent':True}
        elif filename == 'h2t-motion-kit.zip':
            for family in ['signature', 'premium', 'nagi']:
                assert 'h2t-motion/' + family + '.js' in names
                assert 'h2t-motion/examples/' + family + '.html' in names
                assert 'h2t-motion/design-system/' + family + '.md' in names
            assert json.loads(archive.read('h2t-motion/package.json'))['version'] == '1.8.0'
            assert archive.read('h2t-motion/nagi.js').decode('utf-8') == payload['nagi_module']
            for asset,data in nagi_assets.items():
                assert archive.read('h2t-motion/assets/' + asset) == data
            gallery = archive.read('h2t-motion/examples/nagi.html').decode('utf-8')
            assert '../assets/nagi-bold-master.png' in gallery and '../assets/nagi-concept.png' in gallery
            assert "from './nagi.js'" in archive.read('h2t-motion/index.js').decode('utf-8')
        elif filename == 'h2t-design-system.zip':
            for family in ['signature', 'premium', 'nagi']:
                assert 'h2t-design-system/' + family + '.md' in names
        elif filename == 'h2t-motion-studio-source.zip':
            assert 'h2t-motion-studio/dist/lib/nagi.js' in names
            for asset,data in nagi_assets.items():
                assert archive.read('h2t-motion-studio/dist/assets/' + asset) == data
            assert 'h2t-motion-studio/scripts/validate-nagi.mjs' in names
            assert json.loads(archive.read('h2t-motion-studio/package.json'))['version'] == payload['studio_version']
print('All downloadable archives are valid and contain no Site identity or nested ZIPs.')
print('Signature and Premium ZIPs match their registries and manifests, with complete animated/static SVG pairs.')
print('Nagi 2.0.1 ZIP matches its 12-state registry: 24 state SVGs, resolved local gradient/mask/clip references, two flat marks and both static PNG references.')
`], { input: JSON.stringify({archives,studio_version:JSON.parse(await readFile(resolve(root,'package.json'),'utf8')).version,signature_ids:SIGNATURE_ICONS.map(icon=>icon.id),premium_ids:PREMIUM_ICONS.map(icon=>icon.id),nagi_states:NAGI_STATES,nagi_palette:NAGI_PALETTE,nagi_asset_paths:Object.fromEntries(['nagi-concept.png','nagi-bold-master.png'].map(name=>[name,resolve(dist,'assets',name)])),nagi_module:await readFile(resolve(dist,'lib/nagi.js'),'utf8')}), encoding: 'utf8', stdio: ['pipe', 'inherit', 'inherit'] });
}
