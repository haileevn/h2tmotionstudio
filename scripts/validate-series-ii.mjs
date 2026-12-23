import assert from 'node:assert/strict';
import { SERIES_II_FAMILIES, renderSeriesIIIcon } from '../dist/lib/index.js';

assert.deepEqual(Object.keys(SERIES_II_FAMILIES),['elite','neo','zen','royal']);
for(const f of Object.values(SERIES_II_FAMILIES)){
  assert.equal(new Set(f.icons.map(i=>i.id)).size,6);
  for(const i of f.icons){
    const still=renderSeriesIIIcon(f.id,i.id);
    const moving=f.render(i.id,{animate:true,duration:875,size:48,strokeWidth:2.25,color:'#246747',trigger:'hover'});
    const again=f.render(i.id,{animate:true,loop:true});
    assert.doesNotMatch(still,/@keyframes|<style/);
    assert.match(still,/aria-label=/);
    assert.match(moving,/width="48"[^>]+stroke-width="2.25"[^>]+color="#246747"/);
    assert.match(moving,/875ms ease-in-out 1/);
    assert.match(moving,/focus-visible/);
    assert.match(moving,/prefers-reduced-motion:reduce/);
    assert.match(again,/infinite/);
    assert.notEqual(moving.match(/@keyframes ([\w-]+)/)[1],again.match(/@keyframes ([\w-]+)/)[1]);
    assert.deepEqual([...still.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]),[...moving.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]));
    assert.doesNotMatch(f.render(i.id,{animate:true,animation:'none'}),/@keyframes/);
  }
}
assert.throws(()=>renderSeriesIIIcon('elite','missing'),RangeError);
assert.throws(()=>renderSeriesIIIcon('toString','wallet'),RangeError);
console.log('Collection II: 24 designs; static and animated paths match, motion scopes and accessibility intact.');
