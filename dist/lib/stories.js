/**
 * H2T Order Story — original kitchen artwork driven only by application events.
 * No timers, network requests or automatic order progression.
 * The interface follows H2T's quiet workbench; the illustration carries the colour.
 */
import { renderChibi } from './chibi.js';

export const ORDER_STEPS = Object.freeze([
  Object.freeze({ id: 'idle', label: 'Chờ đơn', description: 'Bếp đang chờ một đơn mới', event: 'reset' }),
  Object.freeze({ id: 'received', label: 'Đã nhận đơn', description: 'Mập nhận phiếu và kiểm tra số món', event: 'order.received' }),
  Object.freeze({ id: 'preparing', label: 'Đang chuẩn bị', description: 'Bếp đã bắt đầu chế biến món ăn', event: 'kitchen.started' }),
  Object.freeze({ id: 'ready', label: 'Sẵn sàng', description: 'Khay món đã sẵn sàng để bàn giao', event: 'order.ready' }),
]);

export const ORDER_STORY_VERSION = '1.2.0';

const STATUS = new Map(ORDER_STEPS.map(step => [step.id, step]));
const TRANSITIONS = Object.freeze({
  'order.received': Object.freeze({ from: 'idle', to: 'received' }),
  'kitchen.started': Object.freeze({ from: 'received', to: 'preparing' }),
  'order.ready': Object.freeze({ from: 'preparing', to: 'ready' }),
});
const DEFAULT_DATA = Object.freeze({ orderId: 'H2T-001', dishCount: 12 });
const session = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
let instance = 0;
const OWN = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

function fail(message, code = 'H2T_ORDER_DATA', detail = {}) {
  const error = new Error(message);
  error.name = 'OrderStoryError';
  error.code = code;
  Object.assign(error, detail);
  return error;
}

function record(value, name = 'Tùy chọn') {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw fail(`${name} phải là một object`);
  }
  return value;
}

function cleanText(value) {
  return Array.from(value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ''))
    .map(char => char.length === 1 && /[\uD800-\uDFFF]/.test(char) ? '\uFFFD' : char)
    .join('').replace(/\s+/g, ' ').trim();
}

function normalizeData(source = {}, previous = DEFAULT_DATA) {
  let orderId = previous.orderId;
  let dishCount = previous.dishCount;
  if (OWN(source, 'orderId')) {
    if (typeof source.orderId !== 'string') throw fail('Mã đơn phải là chuỗi ký tự');
    orderId = cleanText(source.orderId);
    if (!orderId || Array.from(orderId).length > 64) throw fail('Mã đơn cần từ 1 đến 64 ký tự');
  }
  if (OWN(source, 'dishCount')) {
    dishCount = source.dishCount;
    if (typeof dishCount !== 'number' || !Number.isInteger(dishCount) || dishCount < 1 || dishCount > 9999) {
      throw fail('Số món phải là số nguyên từ 1 đến 9999');
    }
  }
  return { orderId, dishCount };
}

function statusValue(value) {
  if (!STATUS.has(value)) throw fail(`Trạng thái đơn không hợp lệ: ${String(value)}`, 'H2T_ORDER_STATUS');
  return value;
}

/**
 * A pure, synchronous order state controller.
 * Initial status may hydrate a confirmed backend state. It defaults to idle.
 * Invalid events, duplicates, mismatched orders and out-of-order events throw;
 * they never change state. reset keeps order data unless a payload replaces it.
 */
export function createOrderStory(initial = {}) {
  record(initial, 'Trạng thái ban đầu');
  let current = Object.freeze({ status: statusValue(initial.status ?? 'idle'), ...normalizeData(initial) });
  const getState = () => Object.freeze({ ...current });
  return Object.freeze({
    getState,
    dispatch(event, payload = {}) {
      record(payload, 'Dữ liệu sự kiện');
      if (typeof event !== 'string' || (event !== 'reset' && !OWN(TRANSITIONS, event))) {
        throw fail(`Sự kiện đơn không được hỗ trợ: ${String(event)}`, 'H2T_ORDER_TRANSITION', { event, status: current.status });
      }
      if (event !== 'reset' && TRANSITIONS[event].from !== current.status) {
        throw fail(`Không thể nhận ${event} khi đơn đang ở ${current.status}`, 'H2T_ORDER_TRANSITION', { event, status: current.status });
      }
      const data = normalizeData(payload, current);
      if (event !== 'reset' && event !== 'order.received' && data.orderId !== current.orderId) {
        throw fail('Sự kiện thuộc mã đơn khác; trạng thái hiện tại được giữ nguyên', 'H2T_ORDER_CONTEXT', { event, status: current.status });
      }
      current = Object.freeze({ status: event === 'reset' ? 'idle' : TRANSITIONS[event].to, ...data });
      return getState();
    },
  });
}

const xml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));
const safeColor = (value, fallback) => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value) ? value : fallback;
const bounded = (value, fallback, min, max) => typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
const shortId = value => Array.from(value).length > 18 ? Array.from(value).slice(0, 17).join('') + '…' : value;
const INK = '#514349';
const path = (d, stroke = INK, width = 2.4, attrs = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const text = (x, y, value, fill, size = 14, weight = 400, attrs = '') => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${attrs}>${xml(value)}</text>`;

function palette(dark) {
  return dark
    ? { canvas: '#202124', wall: '#2B2C2F', line: '#414145', text: '#F1EEE9', muted: '#B8B5AF', shelf: '#696260', sky: '#485F5C', windowFrame: '#75716B', glass: '#849991', paper: '#FAF6EE', wood: '#BA957A', woodEdge: '#967660', cabinet: '#927E6D' }
    : { canvas: '#FCFCFD', wall: '#F2F1EE', line: '#DDDBD5', text: '#38373A', muted: '#77716E', shelf: '#ADA39A', sky: '#E1ECE8', windowFrame: '#C5C5BC', glass: '#B5D0C2', paper: '#FFFDF6', wood: '#DFC6AB', woodEdge: '#BC9D81', cabinet: '#E9DAC9' };
}

function kitchenBackground(p) {
  return `<rect x="40" y="64" width="600" height="244" rx="20" fill="${p.wall}"/>
    <path d="M56 224h568M56 248h568M204 224v24m64 0v-24m64 0v24m64 0v-24m64 0v24m64 0v-24" fill="none" stroke="${p.line}" stroke-width="1.2"/>
    <g aria-hidden="true">
      <rect x="80" y="120" width="132" height="8" rx="3" fill="${p.shelf}"/>
      <path d="M94 128v12m104-12v12" stroke="${p.shelf}" stroke-width="4" stroke-linecap="round"/>
      <rect x="92" y="82" width="27" height="38" rx="6" fill="#E5C8A0" stroke="${INK}" stroke-width="2"/>
      <rect x="90" y="81" width="31" height="8" rx="3" fill="#B9987B" stroke="${INK}" stroke-width="2"/>
      <rect x="98" y="96" width="15" height="15" rx="3" fill="#F6E6CD"/>
      <rect x="135" y="90" width="25" height="30" rx="5" fill="#C2D8C0" stroke="${INK}" stroke-width="2"/>
      <rect x="133" y="87" width="29" height="7" rx="3" fill="#839B83" stroke="${INK}" stroke-width="2"/>
      <path d="M176 93h20v23q-10 9-20 0Zm20 3h3q12 6 0 15h-3" fill="#F3D7C5" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="488" y="88" width="112" height="112" rx="12" fill="${p.sky}" stroke="${p.windowFrame}" stroke-width="3"/>
      <path d="M491 171q31-22 56-3t50-9v37H491Z" fill="${p.glass}"/>
      <path d="M544 89v109m-54-54h108" stroke="${p.windowFrame}" stroke-width="3"/>
      <rect x="480" y="197" width="128" height="7" rx="3" fill="${p.windowFrame}"/>
      <path d="M573 195v-21m0 9q-19-2-17-19 16 0 17 19m0-8q2-17 18-20 4 18-18 20" fill="#87AA87" stroke="#607D64" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M561 184h25l-4 18h-17Z" fill="#D4A187" stroke="${INK}" stroke-width="2"/>
      <path d="M228 83h24m-12 0v17" stroke="${p.shelf}" stroke-width="3" stroke-linecap="round"/>
      <path d="M236 100h8l2 25h-12Z" fill="#CABAB0" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    </g>`;
}

function counter(p) {
  return `<g aria-hidden="true"><rect x="48" y="280" width="584" height="72" rx="10" fill="${p.cabinet}" stroke="${INK}" stroke-width="2.4"/>
    <rect x="40" y="268" width="600" height="20" rx="7" fill="${p.wood}" stroke="${INK}" stroke-width="2.4"/>
    <path d="M56 280h568" stroke="${p.woodEdge}" stroke-width="2" stroke-linecap="round"/>
    <path d="M228 289v61m224-61v61" stroke="${p.woodEdge}" stroke-width="2"/>
    <path d="M130 305h30m168 0h30m168 0h30" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect x="64" y="350" width="20" height="8" rx="3" fill="${INK}"/><rect x="596" y="350" width="20" height="8" rx="3" fill="${INK}"/>
  </g>`;
}

function printer(p, active = false) {
  return `<g data-h2t-object="receipt-printer"><rect x="84" y="226" width="96" height="42" rx="10" fill="#D4D6D2" stroke="${INK}" stroke-width="2.3"/>
    <path d="M94 228v-15h65v15" fill="#ECEBE5" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M98 232h63" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="163" cy="250" r="3.5" fill="${active ? '#85B093' : '#AAAFA7'}"/>
    ${text(98, 256, 'H2T', '#686562', 12, 600)}
    ${active ? `<path d="M106 231v-34h45v34" fill="${p.paper}" stroke="${INK}" stroke-width="2"/><path d="M114 208h28m-28 8h20" stroke="#A69B8B" stroke-width="2" stroke-linecap="round"/>` : ''}</g>`;
}

function waitingPlates() {
  return `<g data-h2t-object="waiting-plates"><path d="M486 251h94m-91 6h88m-84 6h80" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M486 250h94m-91 6h88m-84 6h80" stroke="#F6F2E7" stroke-width="5" stroke-linecap="round"/>
    <path d="m458 264-15-20-15 22Z" fill="#B3C9BC" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="m439 250 9 13" stroke="#7B9D89" stroke-width="2" stroke-linecap="round"/></g>`;
}

function ticket(data, p, width = 108, label = 'Phiếu bếp') {
  const id = shortId(data.orderId);
  const idSize = Array.from(id).length > 12 ? 10.5 : 14;
  const estimatedWidth = Array.from(id).reduce((sum, char) => sum + (/[WM@%]/.test(char) ? .95 : /^[\x00-\x7F]$/.test(char) ? .65 : 1), 0) * idSize;
  const fit = estimatedWidth > width - 24 ? `textLength="${width - 24}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<g data-h2t-object="order-ticket"><path d="M0 0h${width}v112l-9-5-9 5-9-5-9 5-9-5-9 5-9-5-9 5-9-5-9 5-9-5L0 112Z" fill="${p.paper}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    ${text(12, 24, label, '#776D64', 12, 500)}
    <path d="M12 36h${width - 24}" stroke="#DDD4C6" stroke-width="1.5"/>
    ${text(12, 58, id, '#4D4442', idSize, 600, fit)}
    ${text(12, 82, `${data.dishCount} món`, '#4D4442', 16, 500)}
    <path d="M12 96h24m5 0h9m5 0h${Math.max(5, width - 67)}" stroke="#B2A591" stroke-width="2" stroke-linecap="round"/></g>`;
}

function pinnedTicket(data, p, ready = false) {
  return `<g transform="translate(92 146)">${ticket(data, p, 108, ready ? 'Đủ món' : 'Đang làm')}<rect x="40" y="-6" width="28" height="10" rx="4" fill="#A1ACA1" stroke="${INK}" stroke-width="2"/></g>`;
}

function chopBoard() {
  return `<g data-h2t-object="ingredients"><path d="M104 257h114q7 0 7 6t-7 6H104q-7 0-7-6t7-6Z" fill="#D9B28D" stroke="${INK}" stroke-width="2.2"/>
    <path d="m124 252 9-7 7 8m9-3 7-9 9 9m10 3 7-8 9 8" fill="#91B885" stroke="#62795E" stroke-width="2" stroke-linejoin="round"/>
    <path d="m143 258 7-6 7 6m42-3 7-5 7 5" fill="#E7AA74" stroke="#B5825D" stroke-width="2"/>
    <path d="M108 256v-31h5l4 31" fill="#E2E5DE" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M110 225v-12" stroke="#86664E" stroke-width="6" stroke-linecap="round"/></g>`;
}

function panAndStove() {
  return `<g data-h2t-object="cooking-pan"><rect x="412" y="260" width="128" height="13" rx="5" fill="#BEC8C4" stroke="${INK}" stroke-width="2.2"/>
    <path d="M428 260h96" stroke="#71847D" stroke-width="4" stroke-linecap="round"/><circle cx="528" cy="267" r="2.2" fill="#5F7368"/>
    <g class="h2to-pan"><path d="M419 240q5 28 53 28t53-28Z" fill="#899F96" stroke="${INK}" stroke-width="2.6"/><ellipse cx="472" cy="240" rx="53" ry="11" fill="#BACBC1" stroke="${INK}" stroke-width="2.3"/>
      <path d="M421 242 380 230" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="m419 241-37-10" stroke="#A68164" stroke-width="5.4" stroke-linecap="round"/>
      <path d="M435 237q3-13 13-6 3-12 14-6 8-13 17-3 10-7 16 4 12-2 12 11" fill="#F3E8CB" stroke="#B8AF8F" stroke-width="1.8"/>
      <path d="m443 234 5-4m15 7 4-4m14-4 5 4m12-1 4 3" stroke="#93AE79" stroke-width="3.4" stroke-linecap="round"/>
      <path d="m455 232 3-4m20 10 4-2" stroke="#D99362" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="h2to-steam" fill="none" stroke="#B6C3BC" stroke-width="3" stroke-linecap="round"><path d="M454 216q-8-9 0-18t0-17"/><path d="M476 213q8-10 0-19t0-15"/><path d="M496 217q-7-8 0-15"/></g>
    <g class="h2to-stir">${path('M374 235q13-2 24 10', INK, 19)}${path('M374 235q13-2 24 10', '#FFFAF3', 14)}<circle cx="398" cy="245" r="9" fill="#FFDBC4" stroke="${INK}" stroke-width="2.3"/>
      <path d="m404 242 53-13" stroke="#8A654C" stroke-width="5" stroke-linecap="round"/><ellipse cx="460" cy="228" rx="10" ry="5" fill="#CAA579" stroke="${INK}" stroke-width="2" transform="rotate(-14 460 228)"/>
    </g></g>`;
}

function mealPlate(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cx="0" cy="0" rx="43" ry="13" fill="#C1CEC0" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="0" cy="-2" rx="37" ry="10" fill="#F5F0E2"/>
    <path d="M-23-6q0-23 19-23T15-6q-19 12-38 0Z" fill="#FFF8E7" stroke="#CFC4AD" stroke-width="1.7"/>
    <path d="m-15-16 2-2m7 7 2-2m4-10 2 2m5 5 2 1" stroke="#DDD0B5" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M9-7q2-14 17-12 15 4 6 15-15 5-23-3Z" fill="#D6A078" stroke="#9B7054" stroke-width="1.8"/>
    <path d="m17-13 8 4m-11 1 8 4" stroke="#9D745A" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M-30-4q-12-11 0-15 10 0 8 13m-9-10q-4 8 2 12" fill="#91B482" stroke="#668260" stroke-width="1.7" stroke-linejoin="round"/>
    <ellipse cx="25" cy="2" rx="8" ry="4.8" fill="#E8A38B" stroke="#BE7D68" stroke-width="1.5"/></g>`;
}

function servingTray(data) {
  const single = data.dishCount === 1;
  return `<g class="h2to-serve" data-h2t-object="food-tray">
    ${path('M306 232q-21 8-33 26M374 232q21 8 45 26', INK, 19)}
    ${path('M306 232q-21 8-33 26M374 232q21 8 45 26', '#FFFAF3', 14)}
    <circle cx="273" cy="258" r="9" fill="#FFDBC4" stroke="${INK}" stroke-width="2.3"/><circle cx="419" cy="258" r="9" fill="#FFDBC4" stroke="${INK}" stroke-width="2.3"/>
    <path d="M248 251h200l-9 24H257Z" fill="#B29A82" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="348" cy="251" rx="100" ry="14" fill="#D4BEA2" stroke="${INK}" stroke-width="2.3"/>
    ${single ? mealPlate(348, 250, 1.05) : mealPlate(302, 250, .92) + mealPlate(390, 250, .92)}
    <path d="M259 275h178" stroke="#997C63" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}

function chef(status, color) {
  const positions = { idle: [240, 76], received: [240, 76], preparing: [226, 76], ready: [228, 76] };
  const emotions = { idle: 'thinking', received: 'welcome', preparing: 'working', ready: 'success' };
  const [x, y] = positions[status];
  const source = renderChibi('map', emotions[status], { size: 224, color, secondary: '#F9D4A8', accessory: 'none', animate: false, loop: false })
    .replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"');
  return `<g class="h2to-chef" transform="translate(${x} ${y})">${source}</g>`;
}

function sceneStyle(scope, status, animate, duration) {
  const base = `.${scope}{font-family:system-ui,-apple-system,"Segoe UI",sans-serif}.${scope} text{font-variant-numeric:tabular-nums}.${scope} .h2to-ticket-enter{transform-origin:54px 56px}.${scope} .h2to-pan{transform-origin:472px 240px}.${scope} .h2to-stir{transform-origin:374px 235px}.${scope} .h2to-serve{transform-origin:348px 270px}`;
  const pose = status === 'received' || status === 'preparing'
    ? `.${scope} .h2tc-arm-right{visibility:hidden}`
    : status === 'ready' ? `.${scope} .h2tc-arm-left,.${scope} .h2tc-arm-right{visibility:hidden}` : '';
  const reduce = `@media(prefers-reduced-motion:reduce){.${scope} *{animation:none!important;transition:none!important}}`;
  if (!animate) return `${base}${pose}${reduce}`;
  let active = '';
  if (status === 'received') active = `.${scope} .h2to-ticket-enter{animation:${scope}-ticket ${Math.round(duration * .55)}ms cubic-bezier(.22,1,.36,1) 1 both}@keyframes ${scope}-ticket{from{opacity:.35;transform:translateY(-12px) rotate(3deg)}to{opacity:1;transform:translateY(0) rotate(0)}}`;
  if (status === 'preparing') active = `.${scope} .h2to-stir{animation:${scope}-stir ${duration}ms ease-in-out infinite}.${scope} .h2to-pan{animation:${scope}-pan ${duration}ms ease-in-out infinite}.${scope} .h2to-steam{animation:${scope}-steam ${Math.round(duration * 1.5)}ms ease-in-out infinite}@keyframes ${scope}-stir{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(6deg)}}@keyframes ${scope}-pan{0%,100%{transform:rotate(0)}50%{transform:rotate(-1.5deg)}}@keyframes ${scope}-steam{0%,100%{opacity:.45;transform:translateY(0)}50%{opacity:.9;transform:translateY(-6px)}}`;
  if (status === 'ready') active = `.${scope} .h2to-serve{animation:${scope}-serve ${Math.round(duration * .7)}ms cubic-bezier(.22,1,.36,1) 1 both}@keyframes ${scope}-serve{from{transform:translate(10px,-14px)}to{transform:translate(0,0)}}`;
  if (status === 'idle') active = `.${scope} .h2tc-eyes{animation:${scope}-blink 4800ms ease-in-out infinite}@keyframes ${scope}-blink{0%,43%,48%,100%{transform:scaleY(1)}45%,46%{transform:scaleY(.1)}}`;
  return `${base}${pose}${active}${reduce}`;
}

/**
 * Render a complete, standalone, accessible SVG at any confirmed order status.
 * Text is escaped. Colour/size are constrained. Motion never changes status.
 * size is the SVG width in pixels; its 680:400 aspect ratio is preserved.
 */
export function renderOrderStory(status = 'idle', options = {}) {
  record(options);
  statusValue(status);
  const data = normalizeData(options);
  const p = palette(options.theme === 'dark');
  const width = bounded(options.size, 680, 160, 4096);
  const height = Math.round(width * 400 / 680 * 100) / 100;
  const duration = bounded(options.duration, 1600, 600, 6000);
  const color = safeColor(options.color, '#EFA276');
  const scope = `h2to-${session}-${(++instance).toString(36)}`;
  const step = STATUS.get(status);
  const title = `H2T Mập — ${step.label}`;
  const description = status === 'idle'
    ? `Bếp đang chờ nhận đơn. Mã đơn đang chọn ${data.orderId}, ${data.dishCount} món. Chưa có đơn nào được xác nhận trong câu chuyện này.`
    : `${step.description}. Đơn ${data.orderId}, ${data.dishCount} món. Trạng thái chỉ thay đổi khi ứng dụng gửi sự kiện.`;
  let backProps = '', frontProps = '';
  if (status === 'idle') {
    backProps = printer(p, false);
    frontProps = waitingPlates();
  } else if (status === 'received') {
    backProps = printer(p, true);
    frontProps = `${waitingPlates()}${path('M388 220q18 8 28-3', INK, 19)}${path('M388 220q18 8 28-3', '#FFFAF3', 14)}<g transform="translate(408 154)"><g class="h2to-ticket-enter">${ticket(data, p)}</g></g><ellipse cx="410" cy="220" rx="7" ry="9" fill="#FFDBC4" stroke="${INK}" stroke-width="2.3"/>`;
  } else if (status === 'preparing') {
    backProps = pinnedTicket(data, p, false);
    frontProps = chopBoard() + panAndStove();
  } else {
    backProps = pinnedTicket(data, p, true);
    frontProps = servingTray(data) + `<g transform="translate(514 230)" data-h2t-object="ready-label"><path d="M0 9q0-9 9-9h66q9 0 9 9v29H0Z" fill="#E0EDDE" stroke="${INK}" stroke-width="2.2"/><path d="m11 15 4 4 7-8" fill="none" stroke="#5D8267" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${text(28, 20, `${data.dishCount} món`, '#42644D', 11, 600)}${text(42, 34, 'Sẵn sàng', '#42644D', 11, 400, 'text-anchor="middle"')}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 400" width="${width}" height="${height}" fill="none" role="img" aria-labelledby="${scope}-title" aria-describedby="${scope}-desc" class="${scope}" data-h2t-order-status="${status}"><title id="${scope}-title">${xml(title)}</title><desc id="${scope}-desc">${xml(description)}</desc><style>${sceneStyle(scope, status, options.animate !== false, duration)}</style>
    <rect width="680" height="400" rx="16" fill="${p.canvas}"/>
    ${text(40, 36, 'Cơm Tấm Ông Mập', p.text, 16, 600)}
    ${text(640, 36, step.label, p.muted, 14, 400, 'text-anchor="end"')}
    ${kitchenBackground(p)}${backProps}${chef(status, color)}${counter(p)}${frontProps}
    ${text(40, 384, status === 'idle' ? 'Chờ sự kiện nhận đơn' : `Đơn ${shortId(data.orderId)}`, p.muted, 13, 400)}
    ${text(640, 384, status === 'idle' ? 'Bếp chưa bắt đầu' : `${data.dishCount} món · ${step.label}`, p.muted, 13, 400, 'text-anchor="end"')}
  </svg>`;
}

function callback(options) {
  if (options.onChange != null && typeof options.onChange !== 'function') throw fail('onChange cần là một hàm');
  return typeof options.onChange === 'function' ? options.onChange : null;
}

/**
 * Mount into a DOM element. dispatch is the only way to progress the order.
 * update changes metadata/display options, never status. replay only redraws.
 * onChange runs after an event or metadata update, not on initial mount/replay.
 * destroy is idempotent; subsequent mutating methods throw.
 */
export function mountOrderStory(element, options = {}) {
  record(options);
  if (!element || typeof element.replaceChildren !== 'function') throw fail('mountOrderStory cần một phần tử DOM', 'H2T_ORDER_TARGET');
  const doc = element.ownerDocument || globalThis.document;
  const Parser = doc?.defaultView?.DOMParser || globalThis.DOMParser;
  if (!doc || typeof doc.importNode !== 'function' || typeof Parser !== 'function') throw fail('Trình duyệt chưa hỗ trợ DOMParser cho SVG', 'H2T_ORDER_TARGET');
  let settings = { ...options };
  let controller = createOrderStory(options);
  let notify = callback(settings);
  let destroyed = false;
  let renderedNode = null;
  const check = () => { if (destroyed) throw fail('Câu chuyện đã được tháo khỏi trang', 'H2T_ORDER_DESTROYED'); };
  const paint = (nextController = controller, nextSettings = settings) => {
    const current = nextController.getState();
    const source = renderOrderStory(current.status, { ...nextSettings, ...current });
    const parsed = new Parser().parseFromString(source, 'image/svg+xml');
    if (parsed.querySelector('parsererror')) throw fail('Không thể đọc SVG của câu chuyện', 'H2T_ORDER_SVG');
    renderedNode = doc.importNode(parsed.documentElement, true);
    element.replaceChildren(renderedNode);
  };
  paint();
  return Object.freeze({
    getState: () => controller.getState(),
    dispatch(event, payload = {}) {
      check();
      const current = controller.dispatch(event, payload);
      paint();
      if (notify) notify(current);
      return current;
    },
    replay() { check(); paint(); return controller.getState(); },
    update(next = {}) {
      check(); record(next);
      if (OWN(next, 'status')) throw fail('Dùng dispatch để chuyển trạng thái; update chỉ đổi dữ liệu và cách hiển thị', 'H2T_ORDER_TRANSITION');
      const previous = controller.getState();
      const nextController = createOrderStory({ ...previous, ...normalizeData(next, previous) });
      const nextSettings = { ...settings, ...next };
      const nextNotify = callback(nextSettings);
      paint(nextController, nextSettings);
      controller = nextController;
      settings = nextSettings;
      notify = nextNotify;
      const current = controller.getState();
      if (notify && (previous.orderId !== current.orderId || previous.dishCount !== current.dishCount)) notify(current);
      return current;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (renderedNode?.parentNode === element) renderedNode.remove();
      renderedNode = null;
      notify = null;
    },
  });
}
