/** H2T Motion Kit · a small, framework-independent SVG toolkit. */
import { renderIcon, ICONS, ICON_CATEGORIES, ANIMATION_PRESETS } from './icons.js';
import { renderChibi, CHARACTERS, CHIBI_STATES } from './chibi.js';
export { renderIcon, ICONS, ICON_CATEGORIES, ANIMATION_PRESETS, renderChibi, CHARACTERS, CHIBI_STATES };

function target(element) {
  if (!element || typeof element.replaceChildren !== 'function') throw new TypeError('Pass a DOM element to mountIcon or mountChibi.');
  return element;
}
function applySVG(element, source) {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
  if (doc.querySelector('parsererror')) throw new Error('Invalid SVG output.');
  element.replaceChildren(document.importNode(doc.documentElement, true));
}
/** Mount an icon. Updating or replaying replaces only this container's SVG. */
export function mountIcon(element, name='bell', options={}) {
  const container=target(element);let current={...options};let id=name;
  const render=()=>applySVG(container,renderIcon(id,current));render();
  return { update(next={}){current={...current,...next};render();}, setIcon(next){id=next;render();}, replay(){render();}, destroy(){container.replaceChildren();} };
}
/** Mount a Chibi and bind its visual state to your application's real events. */
export function mountChibi(element, options={}) {
  const container=target(element);let current={character:'buddy',state:'welcome',...options};
  const render=()=>applySVG(container,renderChibi(current.character,current.state,current));render();
  return { update(next={}){current={...current,...next};render();}, setState(next){current.state=next;render();}, replay(){render();}, destroy(){container.replaceChildren();} };
}

export { ORDER_STEPS, renderOrderStory, createOrderStory, mountOrderStory } from './stories.js';
export { SCENE_PROJECTS, SCENE_STATES, getSceneDefaults, renderScene, mountScene, sceneToHTML, sceneToReact } from './scenes.js';
export { SIGNATURE_ICONS, SIGNATURE_ANIMATIONS, renderSignatureIcon, mountSignatureIcon } from './signature.js';
export { PREMIUM_ICONS, PREMIUM_ANIMATIONS, renderPremiumIcon, mountPremiumIcon } from './premium.js';
export { NAGI_STATES, NAGI_PALETTE, renderNagi, renderNagiMark, mountNagi } from './nagi.js';
export { SERIES_II_FAMILIES, renderSeriesIIIcon } from './series-ii.js';

export { AURA_THEMES, AURA_COMPONENTS, createAura } from './aura.js';
