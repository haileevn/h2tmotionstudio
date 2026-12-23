/** Behavioral/export checks for H2T scenes; no browser or third-party packages. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { CHARACTERS, CHIBI_STATES } from '../dist/lib/chibi.js';
import { SCENE_PROJECTS, SCENE_STATES, getSceneDefaults, renderScene, sceneToHTML, sceneToReact, mountScene } from '../dist/lib/scenes.js';

assert.equal(SCENE_PROJECTS.length, 4);
assert.equal(SCENE_STATES.length, 7);
assert.equal(new Set(SCENE_PROJECTS.map(project => project.id)).size, 4);
assert.equal(new Set(SCENE_STATES.map(state => state.id)).size, 7);
assert(SCENE_PROJECTS.every(project => CHARACTERS.some(character => character.id === project.character)));
assert(SCENE_STATES.every(state => CHIBI_STATES.some(chibi => chibi.id === state.chibiState)));
assert.throws(() => mountScene(null), /DOM element/);

const samples = [];
const scopes = new Set();
const getScope = markup => markup.match(/class="h2t-state-scene ([^"]+)"/)[1];
for (const project of SCENE_PROJECTS) {
  for (const state of SCENE_STATES) {
    const defaults = getSceneDefaults(project.id, state.id);
    assert(defaults.title.trim() && defaults.description.trim());
    assert.equal(typeof defaults.actionLabel, 'string');
    if (state.id === 'loading') assert.equal(defaults.actionLabel, '');
    for (const theme of ['light', 'dark']) {
      const markup = renderScene({ project: project.id, state: state.id, theme });
      const scope = getScope(markup);
      assert(!scopes.has(scope), 'Each scene needs a distinct style/ARIA scope');
      scopes.add(scope);
      assert(markup.includes(`data-h2t-scene-project="${project.id}"`));
      assert(markup.includes(`data-h2t-scene-state="${state.id}"`));
      assert(markup.includes(`data-h2t-scene-theme="${theme}"`));
      assert(markup.includes('prefers-reduced-motion'));
      assert(!markup.includes('data-action='), 'Scene actions must not collide with app controls');
      assert.equal(markup.includes('data-h2t-scene-action="primary"'), Boolean(defaults.actionLabel));
      assert.equal(markup.includes('infinite'), state.id === 'loading', 'Only loading scenes should loop');
      samples.push({ label: `${project.id}/${state.id}/${theme}`, markup });
    }
  }
}

const firstDefaults = getSceneDefaults('restaurant', 'empty');
firstDefaults.title = 'Mutated';
assert.notEqual(getSceneDefaults('restaurant', 'empty').title, 'Mutated', 'Defaults must be fresh copies');
assert.deepEqual(getSceneDefaults('missing', 'missing'), getSceneDefaults('restaurant', 'empty'));
assert.equal(renderScene({ actionLabel: '' }).includes('<button'), false);
assert.equal(renderScene({ actionLabel: '   ' }).includes('<button'), false);
const noCopy = renderScene({ title: '', description: '', actionLabel: '' });
assert(noCopy.includes('aria-label='), 'A scene without a heading still needs a name');
assert(!noCopy.includes('<h2') && !noCopy.includes('<button'));
samples.push({ label: 'no-copy', markup: noCopy });

const staticScene = renderScene({ project: 'garden', state: 'loading', animate: false });
assert(!staticScene.includes('@keyframes'), 'Static mode must omit animation keyframes');
assert(!staticScene.includes('infinite'));
assert(staticScene.includes('prefers-reduced-motion'));
samples.push({ label: 'static', markup: staticScene });

const hostile = '</style><script>globalThis.hacked=true</script><img src=x onerror="bad()"> & " \' ` ${evil} __H2T_SCENE_INSTANCE__';
const escaped = renderScene({ title: hostile, description: hostile, actionLabel: hostile, color: '#fff;position:fixed', project: '<script>', theme: '<script>' });
assert(!escaped.includes('<script>') && !escaped.includes('<img '));
assert(!escaped.includes('#fff;position:fixed'));
assert(escaped.includes('&lt;script&gt;'));
assert(escaped.includes('data-h2t-scene-project="restaurant"'));
assert(escaped.includes('data-h2t-scene-theme="light"'));
samples.push({ label: 'escaped-copy', markup: escaped, expectedText: hostile });

// Check observable button foreground contrast, including user-picked pastels.
function relativeLight(hex) {
  const rgb = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255);
  return rgb.reduce((sum, value, index) => sum + [0.2126, 0.7152, 0.0722][index] * (value < 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)), 0);
}
for (const color of ['#ffffff', '#000000', '#808080', '#c4b5fd', '#00ff00', '#fc9', '#9a431c']) {
  for (const theme of ['light', 'dark']) {
    const markup = renderScene({ color, theme });
    const background = markup.match(/--h2ts-action-bg:(#[A-F\d]{6})/i)[1];
    const foreground = markup.match(/--h2ts-action-ink:(#[A-F\d]{6})/i)[1];
    const lights = [relativeLight(background), relativeLight(foreground)].sort((a, b) => b - a);
    assert((lights[0] + .05) / (lights[1] + .05) >= 4.5, `Unreadable action for ${color}/${theme}`);
  }
}

const html = sceneToHTML({ project: 'store', state: 'error', title: hostile });
const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(inlineScripts.length, 1, 'Custom copy must not create extra scripts');
new vm.Script(inlineScripts[0][1]);
assert(html.includes('phản hồi của bản minh họa'));
assert(!/\b(?:fetch|XMLHttpRequest|setTimeout)\s*\(/.test(inlineScripts[0][1]), 'Demo action must not simulate backend success');

const react = sceneToReact({ project: 'code', state: 'success', title: hostile }, 'H2TCodeScene');
execFileSync(process.execPath, ['--check', '--input-type=module'], { input: react, stdio: ['pipe', 'pipe', 'pipe'] });
assert(react.includes('useId'));
assert(!react.includes('from "@h2t/'));
assert(!react.includes('</script>'), 'Generated JavaScript literals must preserve markup boundaries');
assert(!react.includes('dangerouslySetInnerHTML: { __html: scene.'), 'Customized text is not HTML');

// A small React API harness checks IDs and callbacks without browser execution.
// createElement receives the real exported component tree; strings remain text.
let nextId = 0;
const callbacks = [];
const context = {
  React: { createElement: (type, props, ...children) => ({ type, props: props || {}, children }) },
  useId: () => [':r1:', ':r:1:'][nextId++],
};
vm.createContext(context);
vm.runInContext(react.replace(/^import React, \{ useId \} from "react";$/m, '').replace('export default function H2TCodeScene', 'function H2TCodeScene') + '\nthis.Scene = H2TCodeScene;', context);
const one = context.Scene({ onAction: (...args) => callbacks.push(args) });
const two = context.Scene();
assert.notEqual(one.props.className, two.props.className, 'React instances must have distinct scopes');
assert.notEqual(one.props['aria-labelledby'], two.props['aria-labelledby']);
assert.notEqual(one.children[1].props.dangerouslySetInnerHTML.__html, two.children[1].props.dangerouslySetInnerHTML.__html);
assert.equal(one.children[2].children[0].children[0], hostile, 'React titles must remain exact text');
const primary = one.children[2].children.find(child => child?.type === 'button');
const event = { type: 'click' };
primary.props.onClick(event);
assert.equal(callbacks.length, 1);
assert.deepEqual(JSON.parse(JSON.stringify(callbacks[0][0])), { project: 'code', state: 'success', action: 'primary' });
assert.equal(callbacks[0][1], event);
assert.equal(one.props['data-h2t-scene-state'], 'success');

execFileSync('python3', ['-c', `
import json, sys, xml.etree.ElementTree as ET
items = json.load(sys.stdin)
for item in items:
    root = ET.fromstring(item['markup'])
    assert root.tag == 'section', item['label']
    assert root.get('aria-labelledby') or root.get('aria-label'), item['label']
    ids = [node.get('id') for node in root.iter() if node.get('id')]
    assert len(ids) == len(set(ids)), item['label']
    for attr in ['aria-labelledby', 'aria-describedby']:
        if root.get(attr): assert root.get(attr) in ids, item['label']
    assert not any(node.tag.split('}')[-1] in ('script','iframe','img','foreignObject') for node in root.iter()), item['label']
    assert not any(key.startswith('on') for node in root.iter() for key in node.attrib), item['label']
    assert any(node.tag == '{http://www.w3.org/2000/svg}svg' for node in root.iter()), item['label']
    if 'expectedText' in item:
        assert root.find('.//h2').text == item['expectedText']
        assert root.find('.//p').text == item['expectedText']
        assert root.find('.//button').text == item['expectedText']
print('Validated', len(items), 'scene fragments, 28 project/state defaults, escaped text, static/motion modes and ARIA references.')
`], { input: JSON.stringify(samples), encoding: 'utf8', stdio: ['pipe', 'inherit', 'inherit'] });
console.log('HTML/React artifact syntax, React instance scopes/callbacks, and custom button contrast passed.');
