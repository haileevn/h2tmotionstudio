/** Verify portable Nagi assets and the explicit application-state contract. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { NAGI_PALETTE, NAGI_STATES, renderNagi, renderNagiMark, mountNagi } from '../dist/lib/nagi.js';

const expectedStates=['idle','welcome','thinking','working','loading','success','error','warning','offline','empty','sleep','celebrate'];
assert.deepEqual(NAGI_STATES.map(state=>state.id),expectedStates);
assert(NAGI_STATES.every(state=>state.label&&state.description&&Object.isFrozen(state)));
assert(Object.isFrozen(NAGI_STATES));
assert(Object.isFrozen(NAGI_PALETTE));
assert.deepEqual(NAGI_PALETTE,{body:'#3F774A',belly:'#F2E6C5',ink:'#193E2B',highlight:'#8EBB7E',shadow:'#1E4B32',bellyShadow:'#C5B582'});
assert.throws(()=>{NAGI_STATES[0].label='changed';},TypeError);
assert.throws(()=>{NAGI_PALETTE.body='#fff';},TypeError);
for(const state of ['missing','toString','__proto__',null,42,Symbol('state')])assert.throws(()=>renderNagi(state),RangeError);
assert(renderNagi().includes('data-state="idle"'));
assert(renderNagi(undefined).includes('data-state="idle"'));

const samples=[];
const allScopes=new Set();
function record(markup,{state,variant='mascot',size=240,decorative=false,monochrome=false}={}) {
  const scope=markup.match(/class="h2t-nagi(?:-mark)? ([^"]+)"/)[1];
  assert(!allScopes.has(scope),'Each render must have an independent style/ID scope');
  allScopes.add(scope);
  for(const [,name] of markup.matchAll(/@keyframes\s+([^\s{]+)/g))assert(name.startsWith(scope+'-'));
  for(const [,id] of markup.matchAll(/\bid="([^"]+)"/g))assert(id.startsWith(scope+'-'));
  samples.push({markup,state,variant,size,decorative,monochrome});
  return scope;
}
const silhouettes=new Set();
const necks=new Set();
const staticFaces=new Set();
for(const {id} of NAGI_STATES) {
  for(const size of [64,128,240]) {
    const markup=renderNagi(id,{size});
    assert(!markup.includes('@keyframes')&&!markup.includes('infinite'));
    assert(markup.includes('prefers-reduced-motion:reduce'));
    for(const color of Object.values(NAGI_PALETTE))assert(markup.includes(color));
    record(markup,{state:id,size});
    if(size===240) {
      const scope=markup.match(/class="h2t-nagi ([^"]+)"/)[1];
      silhouettes.add(markup.match(/<g class="nagi-base"><path d="([^"]+)"/)[1]);
      necks.add(markup.match(/<g class="nagi-neck"[^>]*><path d="([^"]+)"/)[1]);
      staticFaces.add(markup.slice(markup.indexOf('<g class="nagi-head-motion">')).replaceAll(scope,'instance'));
      assert(markup.includes('data-design="bold-2"')&&markup.includes('<g class="nagi-temple"'));
      assert(!markup.includes('nagi-state-detail'),'Body and face convey emotion, not floating status badges');
    }
  }
  const animated=renderNagi(id,{animate:true});
  assert(animated.includes('@keyframes')&&animated.includes('1000ms'));
  assert(!animated.includes('infinite'),'A single pass is the default');
  assert(animated.includes(' 1 both}'));
  assert(animated.includes('animation:none!important;transform:none!important;stroke-dasharray:none!important;stroke-dashoffset:0!important;opacity:1!important'));
  assert(animated.includes('.nagi-upper{'),'Head and neck animate as a connected form');
  record(animated,{state:id});
  const looping=renderNagi(id,{animate:true,loop:true});
  assert(looping.includes('infinite both}'));
  record(looping,{state:id});
  const disabled=renderNagi(id,{animate:false,loop:true});
  assert(!disabled.includes('@keyframes')&&!disabled.includes('infinite'));
  record(disabled,{state:id});
}
assert.equal(silhouettes.size,12,'Every state has its own connected body silhouette');
assert.equal(necks.size,12,'Every state has a distinct continuous underside');
assert.equal(staticFaces.size,12,'Every state needs an expression/pose without animation');
const loading=renderNagi('loading',{animate:true});
assert(loading.includes('stroke-dashoffset:-100')&&loading.includes('1000ms linear 1 both'));
assert(!renderNagi('loading').includes('stroke-dashoffset:-100'));

for(const size of [16,32,48,64,256]) {
  for(const monochrome of [false,true]) {
    const markup=renderNagiMark({size,monochrome});
    assert(!markup.includes('@keyframes')&&!markup.includes('<style>'));
    assert(markup.includes('color="currentColor"'));
    assert.equal(markup.includes('<mask '),monochrome);
    if(monochrome) {
      assert(markup.includes('fill="currentColor" mask="url(#'));
      const visible=markup.replace(/<defs>[\s\S]*?<\/defs>/,'');
      assert(!/fill="(?:white|black|#fff|#000)"/.test(visible),'Mask cutouts must remain transparent on either background');
    }
    record(markup,{variant:'mark',size,monochrome});
  }
}
const hostile='Hải <script>alert("x")</script> & \' " ` ${oops} 🐍\u0000\uD800';
for(const variant of ['mascot','mark']) {
  const markup=variant==='mascot'?renderNagi('welcome',{title:hostile,animate:true}):renderNagiMark({title:hostile,color:'red" onload="bad',monochrome:true});
  assert(!markup.includes('<script>')&&!markup.includes('onload='));
  assert(markup.includes('&lt;script&gt;')&&markup.includes('🐍'));
  record(markup,{variant,state:variant==='mascot'?'welcome':undefined,size:variant==='mascot'?240:48,monochrome:variant==='mark'});
  const decorative=variant==='mascot'?renderNagi('idle',{decorative:true,title:'Do not repeat'}):renderNagiMark({decorative:true,title:'Do not repeat'});
  assert(decorative.includes('aria-hidden="true"')&&!decorative.includes('<title>')&&!decorative.includes('aria-label='));
  record(decorative,{variant,state:variant==='mascot'?'idle':undefined,size:variant==='mascot'?240:48,decorative:true});
}
for(const color of ['url(https://evil.invalid/a)','var(--x);color:red','red"','rgb(1,2,3);x','</style>'])assert(renderNagiMark({color}).includes('color="currentColor"'));
for(const color of ['#fff','#202023','#12345678','currentColor','rgb(1, 2, 3)','hsl(90 30% 50%)','var(--h2t-ink)'])assert(renderNagiMark({color}).includes(`color="${color}"`));
assert(renderNagi('idle',{color:'red',palette:{body:'red'}}).includes('stop-color="#3F774A"'),'Mascot palette is canonical');
assert(renderNagi('idle',{size:1,duration:1,animate:true}).includes('width="64"'));
assert(renderNagi('idle',{duration:1,animate:true}).includes('400ms'));
assert(renderNagi('idle',{size:9000,duration:9000,animate:true}).includes('width="720"'));
assert(renderNagi('idle',{duration:9000,animate:true}).includes('3000ms'));
assert(renderNagi('idle',{size:Infinity,duration:Symbol('bad'),animate:true}).includes('width="240"'));
assert(renderNagi('idle',{duration:Symbol('bad'),animate:true}).includes('1000ms'));
assert(renderNagiMark({size:1}).includes('width="16"'));
assert(renderNagiMark({size:999}).includes('width="256"'));
assert(renderNagiMark({size:Symbol('bad')}).includes('width="48"'));
assert(renderNagi('idle',null).includes('width="240"'));
assert(renderNagiMark(null).includes('width="48"'));

const xmlCheck=`import json,sys,re,math,xml.etree.ElementTree as E
NS='{http://www.w3.org/2000/svg}'
samples=json.load(sys.stdin)
ids=set()
for sample in samples:
    root=E.fromstring(sample['markup'])
    assert root.tag==NS+'svg'
    assert root.attrib['viewBox']=='0 0 240 240'
    assert root.attrib['data-character']=='nagi'
    assert root.attrib['data-variant']==sample['variant']
    assert float(root.attrib['width'])==sample['size']
    assert root.attrib['width']==root.attrib['height']
    if sample['variant']=='mascot':
        assert root.attrib['data-state']==sample['state']
        assert root.find('.//*[@class="nagi-base"]') is not None
        assert root.find('.//*[@class="nagi-head-motion"]') is not None
        # Regression: the former wide gradient strokes and clipped seam patches
        # produced rectangular cuts and white wedges. Anatomy must be filled,
        # closed, unclipped geometry in the same moving group as the head.
        assert root.find('.//'+NS+'mask') is None, 'Mascot anatomy must not depend on stroke masks'
        moving=root.find('.//*[@class="nagi-upper"]')
        assert moving is not None
        connected=set(moving.iter())
        parents={child:parent for parent in root.iter() for child in parent}
        for role in ['silhouette','underside','recess']:
            shape=root.find('.//*[@data-anatomy="'+role+'"]')
            assert shape is not None and shape in connected, ('Disconnected anatomy', role)
            assert shape.tag==NS+'path' and shape.attrib.get('fill','none')!='none'
            contour=shape.attrib['d'].strip()
            assert contour[-1].upper()=='Z' and len(re.findall('[Mm]',contour))==1, ('Open or compound anatomy',role)
            ancestor=shape
            while ancestor is not None:
                assert not any(key in ancestor.attrib for key in ['mask','clip-path']), ('Clipped anatomy',role)
                ancestor=parents.get(ancestor)
        assert root.find('.//*[@class="nagi-head-motion"]') in connected, 'Head must move with the connected body'
    else:
        assert root.attrib['data-monochrome']==str(sample['monochrome']).lower()
        assert root.find(NS+'style') is None
    if sample['decorative']:
        assert root.attrib.get('aria-hidden')=='true'
        assert root.find(NS+'title') is None
    else:
        assert root.attrib.get('role')=='img'
        assert root.attrib.get('aria-label')
        assert root.find(NS+'title').text==root.attrib['aria-label']
    local_ids={el.attrib['id'] for el in root.iter() if 'id' in el.attrib}
    assert not local_ids.intersection(ids)
    ids.update(local_ids)
    for el in root.iter():
        assert el.tag in {NS+tag for tag in ['svg','title','style','g','path','circle','ellipse','defs','mask','linearGradient','radialGradient','stop','clipPath']}
        assert not any(key.startswith('on') or key in ['href','{http://www.w3.org/1999/xlink}href'] for key in el.attrib)
        for value in el.attrib.values():
            for ref in re.findall(r'url[(]([^)]+)[)]', value):
                assert ref.startswith('#') and ref[1:] in local_ids, ('Unresolved local paint/clip/mask', ref)
            assert 'NaN' not in value and 'Infinity' not in value
        if el.tag==NS+'path':
            assert el.attrib.get('d')
            for coordinate in re.findall(r'[-+]?(?:[0-9]*[.])?[0-9]+(?:[eE][-+]?[0-9]+)?',el.attrib['d']):
                assert math.isfinite(float(coordinate))
        if el.tag in {NS+'linearGradient',NS+'radialGradient'}:
            assert el.attrib.get('gradientUnits')=='userSpaceOnUse', 'Paint coordinates must not depend on stroke/object bounds'
            assert not any('%' in value for key,value in el.attrib.items() if key in ['x1','x2','y1','y2','cx','cy','r','fx','fy'])
            assert len(el.findall(NS+'stop')) >= 2
            for stop in el.findall(NS+'stop'):
                assert 0 <= float(stop.attrib['offset']) <= 1
        if el.tag==NS+'clipPath':
            assert el.find(NS+'path') is not None
print('Parsed',len(samples),'complete Nagi SVGs: semantic labels, isolated references, closed anatomy and explicit paint coordinates.')
`;
execFileSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON||'python3',['-c',xmlCheck],{input:JSON.stringify(samples),encoding:'utf8',stdio:['pipe','inherit','inherit']});

// DOM-shaped host verifies atomic commits and state invariants without a browser.
let rejectParse=false, rejectImport=false, rejectReplace=false;
class Parser {
  parseFromString(source,type){assert.equal(type,'image/svg+xml');return {documentElement:{source},querySelector(selector){return selector==='parsererror'&&rejectParse?{}:null;}};}
}
const host=()=>({children:[],ownerDocument:{defaultView:{DOMParser:Parser},importNode(node){if(rejectImport)throw new Error('Import rejected');return {...node};}},replaceChildren(...nodes){if(rejectReplace)throw new Error('Replace rejected');this.children=nodes;}});
assert.throws(()=>mountNagi(null),/DOM element/);
assert.throws(()=>mountNagi({replaceChildren(){},ownerDocument:{}}),/DOMParser/);
const element=host();
const options={animate:false,size:160,title:'Current state'};
const controller=mountNagi(element,'working',options);
assert(Object.isFrozen(controller));
assert(element.children[0].source.includes('data-state="working"'));
options.size=600;
const beforeReplay=element.children[0].source;
controller.replay();
assert.notEqual(element.children[0].source,beforeReplay,'Replay receives a fresh scope');
assert(element.children[0].source.includes('width="160"'),'External option changes cannot mutate mounted settings');
assert(!element.children[0].source.includes('@keyframes'),'Replay respects animate:false');
controller.update({state:'success',size:192,animate:true,loop:false});
assert(element.children[0].source.includes('data-state="working"'),'Only setState can change the application state');
assert(element.children[0].source.includes('width="192"')&&element.children[0].source.includes('@keyframes'));
for(const invalid of ['missing',null,undefined,42]) {
  const before=element.children[0].source;
  assert.throws(()=>controller.setState(invalid),RangeError);
  assert.equal(element.children[0].source,before);
}
const beforeFailure=element.children[0].source;
rejectParse=true;
assert.throws(()=>controller.setState('success'),/Invalid/);
assert.throws(()=>controller.update({size:300,animate:false}),/Invalid/);
assert.equal(element.children[0].source,beforeFailure);
rejectParse=false;
rejectImport=true;
assert.throws(()=>controller.update({size:360}),/Import rejected/);
assert.equal(element.children[0].source,beforeFailure);
rejectImport=false;
rejectReplace=true;
assert.throws(()=>controller.update({size:400}),/Replace rejected/);
assert.equal(element.children[0].source,beforeFailure);
rejectReplace=false;
controller.replay();
assert(element.children[0].source.includes('data-state="working"')&&element.children[0].source.includes('width="192"')&&element.children[0].source.includes('@keyframes'),'Rejected updates cannot change committed state or options');
controller.setState('success');
assert(element.children[0].source.includes('data-state="success"'));
controller.update({animate:false,loop:true});
controller.replay();
assert(element.children[0].source.includes('data-state="success"')&&!element.children[0].source.includes('@keyframes'));
controller.destroy();controller.destroy();
assert.equal(element.children.length,0);
assert.throws(()=>controller.replay(),/destroyed/);
assert.throws(()=>controller.update({}),/destroyed/);
assert.throws(()=>controller.setState('idle'),/destroyed/);

console.log('Nagi Bold checks passed: 12 distinct body poses and static expressions, one-pass/loop motion, reduced motion, two mark variants, safe options, unique scopes and atomic event-driven mount lifecycle.');
