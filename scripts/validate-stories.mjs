/** Focused behaviour checks for the event-driven H2T restaurant story. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { ORDER_STEPS, createOrderStory, renderOrderStory, mountOrderStory } from '../dist/lib/stories.js';

let checks = 0;
function test(name, fn) {
  try { fn(); checks += 1; console.log(`PASS ${name}`); }
  catch (error) { console.error(`FAIL ${name}`); throw error; }
}
const transitionError = error => error?.code === 'H2T_ORDER_TRANSITION';

test('progress only on the three confirmed business events', () => {
  const story = createOrderStory({ orderId: 'OM-240', dishCount: 18 });
  assert.deepEqual(story.getState(), { status: 'idle', orderId: 'OM-240', dishCount: 18 });
  assert.equal(story.dispatch('order.received').status, 'received');
  assert.equal(story.dispatch('kitchen.started').status, 'preparing');
  assert.deepEqual(story.dispatch('order.ready'), { status: 'ready', orderId: 'OM-240', dishCount: 18 });
});

test('all duplicates and out-of-order events are rejected without mutation', () => {
  const expected = { idle: 'order.received', received: 'kitchen.started', preparing: 'order.ready', ready: null };
  for (const status of Object.keys(expected)) {
    for (const event of ['order.received', 'kitchen.started', 'order.ready']) {
      const story = createOrderStory({ status, orderId: 'OM-240', dishCount: 18 });
      const before = story.getState();
      if (event === expected[status]) story.dispatch(event);
      else {
        assert.throws(() => story.dispatch(event, { dishCount: 99 }), transitionError);
        assert.deepEqual(story.getState(), before);
      }
    }
  }
});

test('unknown events and event-like object keys cannot progress state', () => {
  const story = createOrderStory();
  const before = story.getState();
  for (const event of ['toString', '__proto__', 'success', 'tick', '', null, 1]) {
    assert.throws(() => story.dispatch(event), transitionError);
    assert.deepEqual(story.getState(), before);
  }
});

test('reset is legal from every state and preserves or explicitly replaces data', () => {
  for (const step of ORDER_STEPS) {
    const story = createOrderStory({ status: step.id, orderId: 'OM-240', dishCount: 18 });
    assert.deepEqual(story.dispatch('reset'), { status: 'idle', orderId: 'OM-240', dishCount: 18 });
    assert.deepEqual(story.dispatch('reset', { orderId: 'OM-241', dishCount: 7 }), { status: 'idle', orderId: 'OM-241', dishCount: 7 });
  }
});

test('received payload can introduce a new order; later events cannot cross orders', () => {
  const story = createOrderStory();
  assert.deepEqual(story.dispatch('order.received', { orderId: 'WEB-188', dishCount: 3 }), { status: 'received', orderId: 'WEB-188', dishCount: 3 });
  const before = story.getState();
  assert.throws(() => story.dispatch('kitchen.started', { orderId: 'WEB-189' }), error => error.code === 'H2T_ORDER_CONTEXT');
  assert.deepEqual(story.getState(), before);
  assert.equal(story.dispatch('kitchen.started', { orderId: 'WEB-188' }).status, 'preparing');
});

test('invalid data is rejected atomically and returned snapshots cannot mutate state', () => {
  const story = createOrderStory();
  const before = story.getState();
  for (const dishCount of [0, -1, 1.4, NaN, Infinity, 10000, '12']) {
    assert.throws(() => story.dispatch('order.received', { dishCount }), error => error.code === 'H2T_ORDER_DATA');
    assert.deepEqual(story.getState(), before);
  }
  assert.throws(() => story.dispatch('order.received', { orderId: '' }));
  assert.throws(() => story.dispatch('order.received', { orderId: 'x'.repeat(65) }));
  const snapshot = story.getState();
  assert.throws(() => { snapshot.status = 'ready'; }, TypeError);
  assert.deepEqual(story.getState(), before);
  assert.throws(() => createOrderStory({ status: 'done' }), error => error.code === 'H2T_ORDER_STATUS');
});

const svgCases = ORDER_STEPS.flatMap(step => ['light', 'dark'].map(theme => ({
  name: `${step.id}-${theme}`,
  status: step.id,
  svg: renderOrderStory(step.id, { orderId: 'OM-240', dishCount: 18, theme }),
})));
svgCases.push({ name: 'escaped-text', status: 'received', svg: renderOrderStory('received', { orderId: 'A<&"\'><script>test</script>', dishCount: 1, color: 'red" onload="bad', animate: false }) });
svgCases.push({ name: 'unicode-text', status: 'ready', svg: renderOrderStory('ready', { orderId: 'Cơm Tấm & Hải \u0000\uD800', dishCount: 2, animate: false, size: 340 }) });

test('all four states are valid accessible SVG XML, including escaped user text', () => {
  const python = process.env.CODEX_PRIMARY_RUNTIME_PYTHON || 'python3';
  const checkXML = `import json,sys,xml.etree.ElementTree as E
cases=json.load(sys.stdin)
NS='{http://www.w3.org/2000/svg}'
all_ids=set()
for case in cases:
 root=E.fromstring(case['svg'])
 assert root.tag==NS+'svg',case['name']
 assert root.attrib['viewBox']=='0 0 680 400'
 assert root.attrib['role']=='img'
 assert root.attrib['data-h2t-order-status']==case['status']
 ids={node.attrib['id'] for node in root.iter() if 'id' in node.attrib}
 assert root.attrib['aria-labelledby'] in ids
 assert root.attrib['aria-describedby'] in ids
 assert not (ids & all_ids),'Duplicate IDs across inline SVGs'
 all_ids |= ids
 assert root.find(NS+'title').text
 assert root.find(NS+'desc').text
 assert not list(root.iter(NS+'script'))
 assert not list(root.iter(NS+'foreignObject'))
 for node in root.iter():
  assert not any(k.lower().startswith('on') for k in node.attrib)
  assert all(not str(v).lower().startswith('javascript:') for v in node.attrib.values())
 if case['name']=='escaped-text':
  assert '<script>test</script>' in root.find(NS+'desc').text
 if case['name']=='unicode-text':
  assert root.attrib['width']=='340' and root.attrib['height']=='200'
print('Parsed '+str(len(cases))+' complete SVGs with independent IDs')`;
  const result = spawnSync(python, ['-c', checkXML], { input: JSON.stringify(svgCases), encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || String(result.error || 'XML parsing failed'));
  console.log(result.stdout.trim());
});

test('animate:false removes animated keyframes; reduced-motion has an explicit override', () => {
  for (const step of ORDER_STEPS) {
    const still = renderOrderStory(step.id, { animate: false });
    const moving = renderOrderStory(step.id, { animate: true });
    assert.doesNotMatch(still, /@keyframes\s/);
    assert.match(still, /prefers-reduced-motion:reduce/);
    assert.match(moving, /prefers-reduced-motion:reduce/);
    assert.match(moving, /animation:none!important/);
    assert.match(moving, /@keyframes\s/);
  }
});

test('a static ready illustration is shown only when ready is explicitly rendered', () => {
  const idle = renderOrderStory();
  assert.match(idle, /data-h2t-order-status="idle"/);
  assert.match(idle, /Chưa có đơn nào được xác nhận/);
  assert.doesNotMatch(idle, /data-h2t-object="food-tray"/);
  const preparing = renderOrderStory('preparing');
  assert.match(preparing, /data-h2t-object="cooking-pan"/);
  assert.doesNotMatch(preparing, /data-h2t-object="ready-label"/);
  assert.match(renderOrderStory('ready'), /data-h2t-object="food-tray"/);
});

// A minimal DOM adapter exercises lifecycle/observer behaviour without a browser.
// The XML has already been independently parsed above using the standard library.
function mountTarget() {
  const element = {
    children: [],
    replaceChildren(node) {
      this.children.forEach(child => { child.parentNode = null; });
      this.children = node ? [node] : [];
      if (node) node.parentNode = this;
    },
  };
  element.ownerDocument = {
    defaultView: { DOMParser: class { parseFromString(source) { return { querySelector: () => null, documentElement: { source } }; } } },
    importNode(node) { return { source: node.source, parentNode: null, remove() { if (this.parentNode) this.parentNode.replaceChildren(); } }; },
  };
  return element;
}

test('mount replay and display updates do not progress orders or send change callbacks', () => {
  const target = mountTarget();
  const observed = [];
  const mounted = mountOrderStory(target, { onChange: value => observed.push(value) });
  assert.equal(mounted.getState().status, 'idle');
  assert.equal(observed.length, 0);
  mounted.replay();
  mounted.update({ theme: 'dark', animate: false, color: '#D49370' });
  assert.equal(observed.length, 0);
  assert.equal(mounted.getState().status, 'idle');
  assert.doesNotMatch(target.children[0].source, /@keyframes\s/);
  mounted.update({ orderId: 'OM-248', dishCount: 24 });
  assert.equal(observed.length, 1);
  mounted.dispatch('order.received');
  assert.equal(observed.length, 2);
  assert.equal(observed.at(-1).status, 'received');
  assert.throws(() => mounted.update({ status: 'ready' }), transitionError);
  assert.throws(() => mounted.dispatch('order.ready'), transitionError);
  assert.equal(mounted.getState().status, 'received');
  assert.equal(observed.length, 2);
  mounted.destroy();
  mounted.destroy();
  assert.equal(target.children.length, 0);
  assert.throws(() => mounted.replay(), error => error.code === 'H2T_ORDER_DESTROYED');
  assert.throws(() => mounted.dispatch('reset'), error => error.code === 'H2T_ORDER_DESTROYED');
});

console.log(`H2T Order Story: ${checks} checks passed`);
