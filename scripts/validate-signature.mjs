/** Portable exports and mount lifecycle for the original H2T Classic Signature family. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { SIGNATURE_ICONS, SIGNATURE_ANIMATIONS, renderSignatureIcon, mountSignatureIcon } from '../dist/lib/signature.js';
import { renderIcon } from '../dist/lib/icons.js';

assert.equal(SIGNATURE_ICONS.length,64);
assert.equal(new Set(SIGNATURE_ICONS.map(icon=>icon.id)).size,64);
assert.deepEqual(SIGNATURE_ANIMATIONS.map(animation=>animation.id),['auto','trace','shift','turn','signal','none']);
assert(SIGNATURE_ICONS.every(icon=>icon.label&&icon.name&&icon.category&&icon.motionLabel&&icon.tags.length&&SIGNATURE_ANIMATIONS.some(animation=>animation.id===icon.animation)));
assert.throws(()=>{SIGNATURE_ICONS[0].label='mutated';},TypeError);
assert.throws(()=>{SIGNATURE_ICONS[0].tags.push('mutated');},TypeError);
for(const id of ['missing','toString','__proto__',null,undefined,42]) assert.throws(()=>renderSignatureIcon(id),RangeError);

const exports=[];
const scopes=new Set();
for(const icon of SIGNATURE_ICONS) {
  for(const size of [16,24,64]) {
    const markup=renderSignatureIcon(icon.id,{size});
    assert(!markup.includes('@keyframes')&&!markup.includes('infinite'));
    assert(markup.includes('color="currentColor"'));
    exports.push({id:icon.id,size,markup});
  }
  const animated=renderSignatureIcon(icon.id,{animate:true});
  assert(animated.includes('@keyframes'));
  assert(!animated.includes('infinite'),'Loops must be explicit');
  assert(animated.includes('prefers-reduced-motion'));
  assert(animated.includes('stroke-dashoffset:0!important;opacity:1!important'));
  const scope=animated.match(/class="h2t-signature ([^"]+)"/)[1];
  assert(!scopes.has(scope));scopes.add(scope);
  assert(animated.includes(`@keyframes ${scope}-`));
  assert(!animated.includes('.h2t-signature-base{'),'Silhouette must stay static');
  exports.push({id:icon.id,size:48,markup:animated});

  const disabled=renderSignatureIcon(icon.id,{animate:false,trigger:'hover',loop:true});
  assert(!disabled.includes('@keyframes')&&!disabled.includes('infinite'),'Explicit motion-off overrides hover and loop');
  const hover=renderSignatureIcon(icon.id,{animate:true,trigger:'hover'});
  assert(hover.includes(':focus-visible .h2tsig-'),'Focus on any enclosing control needs motion');
  assert(hover.includes(':hover .h2t-signature-detail'));
  exports.push({id:icon.id,size:48,markup:hover});
}

for(const {id} of SIGNATURE_ANIMATIONS) {
  const markup=renderSignatureIcon('folder',{animate:true,animation:id,loop:true,duration:640});
  assert.equal(markup.includes('@keyframes'),id!=='none');
  assert.equal(markup.includes('infinite'),id!=='none');
  exports.push({id:'folder',size:48,markup});
}

const hostile='Hải <script>alert("x")</script> & \' " ` ${oops} 🪴\u0000\uD800';
const hostileMarkup=renderSignatureIcon('h2t-mark',{title:hostile,color:'red" onload="bad',animate:true});
assert(!hostileMarkup.includes('<script>'));
assert(!hostileMarkup.includes('onload='));
assert(hostileMarkup.includes('&lt;script&gt;'));
assert(hostileMarkup.includes('🪴'));
assert(hostileMarkup.includes('color="currentColor"'));
exports.push({id:'h2t-mark',size:48,markup:hostileMarkup});
for(const color of ['url(https://evil.invalid/a)','var(--x);color:red','red\"','rgb(1,2,3);x','</style>']) {
  const markup=renderSignatureIcon('server',{color});
  assert(markup.includes('color="currentColor"'));
}
for(const color of ['#fff','#242428','#12345678','currentColor','rgb(1, 2, 3)','hsl(90 30% 50%)','var(--h2t-ink)']) {
  assert(renderSignatureIcon('server',{color}).includes(`color="${color}"`));
}
const decorative=renderSignatureIcon('bell',{decorative:true,title:'Should not be repeated'});
assert(decorative.includes('aria-hidden="true"')&&!decorative.includes('<title>')&&!decorative.includes('aria-label='));
exports.push({id:'bell',size:48,markup:decorative,decorative:true});
assert(renderSignatureIcon('file',{size:Infinity,strokeWidth:NaN,duration:Symbol('bad'),animate:true}).includes('width="48"'));
assert(renderSignatureIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('width="12"'));
assert(renderSignatureIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('stroke-width="3"'));
assert(renderSignatureIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('2400ms'));

const xmlCheck=`import json,sys,xml.etree.ElementTree as E
NS='{http://www.w3.org/2000/svg}'
samples=json.load(sys.stdin)
for sample in samples:
    root=E.fromstring(sample['markup'])
    assert root.tag==NS+'svg'
    assert root.attrib['viewBox']=='0 0 24 24'
    assert root.attrib['data-icon']==sample['id']
    assert root.attrib['data-variant']=='signature'
    assert float(root.attrib['width'])==sample['size']
    assert root.attrib['width']==root.attrib['height']
    if sample.get('decorative'):
        assert root.attrib.get('aria-hidden')=='true'
    else:
        assert root.attrib.get('role')=='img'
        assert root.attrib.get('aria-label')
        assert root.find(NS+'title').text
    assert root.find('.//*[@class="h2t-signature-base"]') is not None
    assert root.find('.//*[@class="h2t-signature-detail"]') is not None
    for el in root.iter():
        assert el.tag in {NS+tag for tag in ['svg','title','style','g','path','circle','ellipse']}
        assert not any(key.startswith('on') or key in ['href','{http://www.w3.org/1999/xlink}href'] for key in el.attrib)
        if el.tag==NS+'path':
            assert el.attrib.get('d')
            assert el.attrib.get('pathLength')=='100'
print('Parsed',len(samples),'complete Signature SVGs with safe elements, semantic labels and portable geometry.')
`;
execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON||'python3',['-c',xmlCheck],{input:JSON.stringify(exports),encoding:'utf8',stdio:['pipe','inherit','inherit']});

// Original geometry is independent of the old Classic path data, not a badge or tint.
function geometry(markup){return [...markup.matchAll(/<(?:path|circle|ellipse|rect)\b[^>]*>/g)].map(match=>match[0].replace(/\s(?:class|pathLength|fill)="[^"]*"/g,'')).join('');}
for(const icon of SIGNATURE_ICONS.filter(icon=>!['h2t-mark','workflow','sensor','order-ready'].includes(icon.id))) {
  assert.notEqual(geometry(renderSignatureIcon(icon.id)),geometry(renderIcon(icon.id,{animate:false})),`Signature geometry was reused for ${icon.id}`);
}

// A tiny DOM-shaped host verifies commit-after-parse, state preservation and cleanup.
let rejectParse=false;
class Parser {
  parseFromString(source){return {documentElement:{source},querySelector(selector){return selector==='parsererror'&&rejectParse?{}:null;}};}
}
const element={children:[],ownerDocument:{defaultView:{DOMParser:Parser},importNode(node){return {...node};}},replaceChildren(...nodes){this.children=nodes;}};
assert.throws(()=>mountSignatureIcon(null),/DOM element/);
const controller=mountSignatureIcon(element,'bell',{animate:true,color:'#242428'});
const original=element.children[0].source;
assert(original.includes('data-icon="bell"'));
controller.replay();
assert.notEqual(element.children[0].source,original,'Replay needs a fresh style scope so CSS restarts');
controller.update({color:'#315D99'});
assert(element.children[0].source.includes('color="#315D99"'));
const beforeInvalid=element.children[0].source;
assert.throws(()=>controller.setIcon('missing'),RangeError);
assert.equal(element.children[0].source,beforeInvalid);
rejectParse=true;
assert.throws(()=>controller.update({color:'#9A431C'}),/Invalid/);
assert.equal(element.children[0].source,beforeInvalid);
rejectParse=false;
controller.replay();
assert(element.children[0].source.includes('color="#315D99"'),'Rejected update cannot change current settings');
controller.setIcon('folder');
assert(element.children[0].source.includes('data-icon="folder"'));
controller.destroy();controller.destroy();
assert.equal(element.children.length,0);
assert.throws(()=>controller.replay(),/destroyed/);

console.log('Signature checks passed: 64 original glyphs, static/hover/reduced motion, safe options, independent scopes and atomic mount lifecycle.');
