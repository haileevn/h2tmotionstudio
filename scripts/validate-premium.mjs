/** Portable exports and mount lifecycle for the original H2T Premium family. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { PREMIUM_ICONS, PREMIUM_ANIMATIONS, renderPremiumIcon, mountPremiumIcon } from '../dist/lib/premium.js';
import { renderIcon } from '../dist/lib/icons.js';
import { SIGNATURE_ICONS, renderSignatureIcon } from '../dist/lib/signature.js';

assert.equal(PREMIUM_ICONS.length,64);
assert.deepEqual(PREMIUM_ICONS.map(({id,category})=>({id,category})),SIGNATURE_ICONS.map(({id,category})=>({id,category})), 'Families need interchangeable IDs and categories');
assert.equal(new Set(PREMIUM_ICONS.map(icon=>icon.id)).size,64);
assert.deepEqual(PREMIUM_ANIMATIONS.map(animation=>animation.id),['auto','flow','sway','turn','trace','none']);
assert(PREMIUM_ICONS.every(icon=>icon.label&&icon.name&&icon.category&&icon.motionLabel&&icon.tags.length&&PREMIUM_ANIMATIONS.some(animation=>animation.id===icon.animation)));
assert.throws(()=>{PREMIUM_ICONS[0].label='mutated';},TypeError);
assert.throws(()=>{PREMIUM_ICONS[0].tags.push('mutated');},TypeError);
for(const id of ['missing','toString','__proto__',null,undefined,42]) assert.throws(()=>renderPremiumIcon(id),RangeError);

const exports=[];
const scopes=new Set();
for(const icon of PREMIUM_ICONS) {
  for(const size of [16,20,24,64]) {
    const markup=renderPremiumIcon(icon.id,{size});
    assert(!markup.includes('@keyframes')&&!markup.includes('infinite'));
    assert(markup.includes('color="currentColor"'));
    exports.push({id:icon.id,size,markup});
  }
  const animated=renderPremiumIcon(icon.id,{animate:true});
  assert(animated.includes('@keyframes'));
  assert(animated.includes('stroke-width="1.65"'));
  assert(animated.includes('800ms'));
  assert(!/h2tsig-|h2t-signature/.test(animated),'Premium must be self-contained');
  assert(!animated.includes('infinite'),'Loops must be explicit');
  assert(animated.includes('prefers-reduced-motion'));
  assert(animated.includes('stroke-dashoffset:0!important;opacity:1!important'));
  const scope=animated.match(/class="h2t-premium ([^"]+)"/)[1];
  assert(!scopes.has(scope));scopes.add(scope);
  assert(animated.includes(`@keyframes ${scope}-`));
  assert(!animated.includes('.h2t-premium-base{'),'Silhouette must stay static');
  exports.push({id:icon.id,size:48,markup:animated});

  const disabled=renderPremiumIcon(icon.id,{animate:false,trigger:'hover',loop:true});
  assert(!disabled.includes('@keyframes')&&!disabled.includes('infinite'),'Explicit motion-off overrides hover and loop');
  const hover=renderPremiumIcon(icon.id,{animate:true,trigger:'hover'});
  assert(hover.includes(':focus-visible .h2tprem-'),'Focus on any enclosing control needs motion');
  assert(hover.includes(':hover .h2t-premium-detail'));
  exports.push({id:icon.id,size:48,markup:hover});
}

for(const {id} of PREMIUM_ANIMATIONS) {
  const markup=renderPremiumIcon('folder',{animate:true,animation:id,loop:true,duration:800});
  assert.equal(markup.includes('@keyframes'),id!=='none');
  assert.equal(markup.includes('infinite'),id!=='none');
  exports.push({id:'folder',size:48,markup});
}

const hostile='Hải <script>alert("x")</script> & \' " ` ${oops} 🪴\u0000\uD800';
const hostileMarkup=renderPremiumIcon('h2t-mark',{title:hostile,color:'red" onload="bad',animate:true});
assert(!hostileMarkup.includes('<script>'));
assert(!hostileMarkup.includes('onload='));
assert(hostileMarkup.includes('&lt;script&gt;'));
assert(hostileMarkup.includes('🪴'));
assert(hostileMarkup.includes('color="currentColor"'));
exports.push({id:'h2t-mark',size:48,markup:hostileMarkup});
for(const color of ['url(https://evil.invalid/a)','var(--x);color:red','red\"','rgb(1,2,3);x','</style>']) {
  const markup=renderPremiumIcon('server',{color});
  assert(markup.includes('color="currentColor"'));
}
for(const color of ['#fff','#242428','#12345678','currentColor','rgb(1, 2, 3)','hsl(90 30% 50%)','var(--h2t-ink)']) {
  assert(renderPremiumIcon('server',{color}).includes(`color="${color}"`));
}
const decorative=renderPremiumIcon('bell',{decorative:true,title:'Should not be repeated'});
assert(decorative.includes('aria-hidden="true"')&&!decorative.includes('<title>')&&!decorative.includes('aria-label='));
exports.push({id:'bell',size:48,markup:decorative,decorative:true});
assert(renderPremiumIcon('file',{size:Infinity,strokeWidth:NaN,duration:Symbol('bad'),animate:true}).includes('width="48"'));
assert(renderPremiumIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('width="12"'));
assert(renderPremiumIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('stroke-width="3"'));
assert(renderPremiumIcon('file',{size:1,strokeWidth:9,duration:9000,animate:true}).includes('2400ms'));

const xmlCheck=`import json,sys,xml.etree.ElementTree as E
NS='{http://www.w3.org/2000/svg}'
samples=json.load(sys.stdin)
for sample in samples:
    root=E.fromstring(sample['markup'])
    assert root.tag==NS+'svg'
    assert root.attrib['viewBox']=='0 0 24 24'
    assert root.attrib['data-icon']==sample['id']
    assert root.attrib['data-variant']=='premium'
    assert float(root.attrib['width'])==sample['size']
    assert root.attrib['width']==root.attrib['height']
    if sample.get('decorative'):
        assert root.attrib.get('aria-hidden')=='true'
    else:
        assert root.attrib.get('role')=='img'
        assert root.attrib.get('aria-label')
        assert root.find(NS+'title').text
    assert root.find('.//*[@class="h2t-premium-base"]') is not None
    assert root.find('.//*[@class="h2t-premium-detail"]') is not None
    for el in root.iter():
        assert el.tag in {NS+tag for tag in ['svg','title','style','g','path','circle','ellipse']}
        assert not any(key.startswith('on') or key in ['href','{http://www.w3.org/1999/xlink}href'] for key in el.attrib)
        if el.tag==NS+'path':
            assert el.attrib.get('d')
            assert el.attrib.get('pathLength')=='100'
print('Parsed',len(samples),'complete Premium SVGs with safe elements, semantic labels and portable geometry.')
`;
execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON||'python3',['-c',xmlCheck],{input:JSON.stringify(exports),encoding:'utf8',stdio:['pipe','inherit','inherit']});

// Original geometry is independent of the old Classic path data, not a badge or tint.
function geometry(markup){return [...markup.matchAll(/<(?:path|circle|ellipse|rect)\b[^>]*>/g)].map(match=>match[0].replace(/\s(?:class|pathLength|fill)="[^"]*"/g,'')).join('');}
for(const icon of PREMIUM_ICONS) {
  assert.notEqual(geometry(renderPremiumIcon(icon.id)),geometry(renderSignatureIcon(icon.id)),`Premium reused Signature geometry for ${icon.id}`);
  if(!['h2t-mark','workflow','sensor','order-ready'].includes(icon.id))
    assert.notEqual(geometry(renderPremiumIcon(icon.id)),geometry(renderIcon(icon.id,{animate:false})),`Premium reused Classic geometry for ${icon.id}`);
}
const noMotion=renderPremiumIcon('leaf',{animate:true,animation:'none',trigger:'hover',loop:true});
assert(!noMotion.includes('@keyframes')&&!noMotion.includes('infinite'));
const loading=renderPremiumIcon('loading',{animate:true,loop:true});
assert(loading.includes('360deg')&&loading.includes('linear infinite'));
const unlooped=renderPremiumIcon('loading',{animate:true});
assert(unlooped.includes('linear 1 both')&&!unlooped.includes('infinite'));
for(const {id} of PREMIUM_ICONS) {
  const source=renderPremiumIcon(id,{animate:true,animation:'flow'});
  for(const match of source.matchAll(/translate\(([-.\d]+)(?:px)?,([-.\d]+)(?:px)?\)/g))
    assert(Math.hypot(Number(match[1]),Number(match[2]))<=1.5,`Flow exceeds a restrained excursion on ${id}`);
}

// A tiny DOM-shaped host verifies commit-after-parse, state preservation and cleanup.
let rejectParse=false;
class Parser {
  parseFromString(source){return {documentElement:{source},querySelector(selector){return selector==='parsererror'&&rejectParse?{}:null;}};}
}
const element={children:[],ownerDocument:{defaultView:{DOMParser:Parser},importNode(node){return {...node};}},replaceChildren(...nodes){this.children=nodes;}};
assert.throws(()=>mountPremiumIcon(null),/DOM element/);
const controller=mountPremiumIcon(element,'bell',{animate:true,color:'#242428'});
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

console.log('Premium checks passed: 64 original glyphs, static/hover/reduced motion, safe options, independent scopes and atomic mount lifecycle.');
