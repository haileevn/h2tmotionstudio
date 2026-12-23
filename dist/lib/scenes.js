/**
 * H2T State Scenes 1.2 — reusable application states, composed from real SVGs.
 * Pure render/export functions work without a browser; mountScene needs a DOM.
 * A scene describes the state supplied by its host. It does not perform a task
 * or decide that a payment, save, connection, or device action has succeeded.
 */
import { renderChibi } from './chibi.js';

export const SCENE_PROJECTS = [
  { id: 'restaurant', name: 'H2T Restaurant', character: 'map', color: '#9A431C' },
  { id: 'garden', name: 'H2T Smart Garden', character: 'mam', color: '#246747' },
  { id: 'code', name: 'H2T Code Manager', character: 'luna', color: '#5B4FC7' },
  { id: 'store', name: 'H2T Digital Store', character: 'bot', color: '#315D99' },
];

export const SCENE_STATES = [
  { id: 'welcome', label: 'Chào mừng', chibiState: 'welcome' },
  { id: 'empty', label: 'Chưa có dữ liệu', chibiState: 'empty' },
  { id: 'search', label: 'Không có kết quả', chibiState: 'thinking' },
  { id: 'loading', label: 'Đang tải', chibiState: 'loading' },
  { id: 'offline', label: 'Mất kết nối', chibiState: 'offline' },
  { id: 'error', label: 'Có lỗi', chibiState: 'error' },
  { id: 'success', label: 'Thành công', chibiState: 'success' },
];

const copy = {
  restaurant: {
    welcome: ['Quản lý đơn cho Cơm Tấm Ông Mập', 'Tạo đơn, chọn ngày giao và theo dõi việc chuẩn bị món trong một chỗ.', 'Tạo đơn đầu tiên'],
    empty: ['Chưa có đơn hàng', 'Thêm thông tin khách, các món và thời gian nhận để bếp bắt đầu chuẩn bị.', 'Tạo đơn hàng'],
    search: ['Không tìm thấy đơn hàng', 'Thử tên khách, số điện thoại hoặc một khoảng ngày khác.', 'Xóa bộ lọc'],
    loading: ['Đang tải danh sách đơn', 'Chờ thông tin khách, món và lịch giao được cập nhật.', ''],
    offline: ['Chưa kết nối được nhà bếp', 'Kiểm tra mạng rồi thử tải lại danh sách đơn hàng.', 'Thử kết nối lại'],
    error: ['Chưa thể lưu đơn hàng', 'Kiểm tra thông tin khách, món và ngày giao trước khi thử lại.', 'Thử lưu lại'],
    success: ['Đã lưu đơn hàng', 'Kiểm tra lại món, số lượng và giờ giao trước khi chuyển cho bếp.', 'Xem đơn hàng'],
  },
  garden: {
    welcome: ['Bắt đầu khu vườn thông minh', 'Thêm chậu cây và thiết bị để theo dõi độ ẩm, lịch tưới của từng vị trí.', 'Thêm chậu cây'],
    empty: ['Chưa có chậu cây', 'Gắn một thiết bị với chậu và vị trí để bắt đầu theo dõi khu vườn.', 'Thêm chậu đầu tiên'],
    search: ['Không tìm thấy chậu cây', 'Thử tên cây, tên vị trí hoặc bỏ bớt điều kiện lọc.', 'Xóa bộ lọc'],
    loading: ['Đang đọc dữ liệu khu vườn', 'Chờ dữ liệu độ ẩm và trạng thái thiết bị cập nhật.', ''],
    offline: ['Thiết bị chưa kết nối', 'Kiểm tra nguồn điện và Wi-Fi tại chậu trước khi yêu cầu kết nối lại.', 'Kiểm tra thiết bị'],
    error: ['Chưa thể cập nhật lịch tưới', 'Kiểm tra thời gian và thiết bị được chọn, rồi thử lưu lại.', 'Thử lưu lại'],
    success: ['Đã lưu lịch tưới', 'Xem lại chậu cây và thời gian đã chọn để theo dõi lần tưới tiếp theo.', 'Xem lịch tưới'],
  },
  code: {
    welcome: ['Một chỗ cho các project H2T', 'Thêm repository để sắp xếp mã nguồn, nhánh và ghi chú công việc.', 'Thêm project'],
    empty: ['Chưa có project', 'Thêm repository hoặc liên kết project đang làm để bắt đầu quản lý.', 'Thêm project đầu tiên'],
    search: ['Không tìm thấy project', 'Thử tên project, ngôn ngữ hoặc một từ khóa khác.', 'Xóa bộ lọc'],
    loading: ['Đang tải thông tin project', 'Chờ danh sách repository, nhánh và thay đổi được đọc.', ''],
    offline: ['Chưa kết nối được repository', 'Kiểm tra mạng và quyền truy cập repository trước khi thử đồng bộ lại.', 'Thử đồng bộ lại'],
    error: ['Chưa thể hoàn tất tác vụ', 'Mở chi tiết lỗi để kiểm tra cấu hình và các bước xử lý.', 'Xem chi tiết lỗi'],
    success: ['Đã lưu thay đổi', 'Tiếp tục với các việc còn lại hoặc mở project để kiểm tra nội dung.', 'Mở project'],
  },
  store: {
    welcome: ['Chuẩn bị cửa hàng dịch vụ số', 'Thêm sản phẩm, thiết lập giao hàng và quản lý các đơn tại một nơi.', 'Thêm sản phẩm'],
    empty: ['Chưa có đơn hàng', 'Các đơn mới sẽ xuất hiện tại đây khi khách hoàn tất đặt hàng.', 'Xem sản phẩm'],
    search: ['Không tìm thấy giao dịch', 'Thử mã đơn, tên khách hoặc một khoảng thời gian khác.', 'Xóa bộ lọc'],
    loading: ['Đang tải thông tin đơn hàng', 'Chờ trạng thái thanh toán và giao hàng cập nhật từ hệ thống.', ''],
    offline: ['Chưa kết nối được cửa hàng', 'Kiểm tra mạng rồi tải lại để xem trạng thái đơn mới nhất.', 'Tải lại'],
    error: ['Chưa thể xác nhận đơn hàng', 'Kiểm tra chi tiết giao dịch trước khi thử lại để tránh xử lý trùng.', 'Xem chi tiết đơn'],
    success: ['Đã cập nhật đơn hàng', 'Mở chi tiết để kiểm tra trạng thái thanh toán và giao hàng.', 'Xem đơn hàng'],
  },
};

// The surrounding UI uses the same accessible accent pairs as H2T Brand Tokens.
// Character clothing keeps its original palette instead of taking the CTA ink.
const darkAccents = {
  restaurant: ['#F3B994', '#2C1A10'],
  garden: ['#92D2AD', '#12291E'],
  code: ['#B8AAFA', '#211D32'],
  store: ['#A7C4ED', '#16243A'],
};
const palette = {
  light: { surface: '#FFFFFF', page: '#FAFAFA', ink: '#171717', secondary: '#525252', line: '#E4E4E7' },
  dark: { surface: '#19191B', page: '#141415', ink: '#EDEDED', secondary: '#B4B4BB', line: '#343438' },
};

const session = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
let counter = 0;
const nextScope = () => `h2ts-${session}-${(++counter).toString(36)}`;
const projectFor = id => SCENE_PROJECTS.find(project => project.id === id) || SCENE_PROJECTS[0];
const stateFor = id => SCENE_STATES.find(state => state.id === id) || SCENE_STATES[1];
const record = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const cleanText = (value, fallback) => typeof value === 'string'
  ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
  : fallback;
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

function hexColor(value) {
  if (typeof value !== 'string' || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value.trim())) return null;
  const hex = value.trim().toUpperCase();
  return hex.length === 4 ? '#' + [...hex.slice(1)].map(character => character + character).join('') : hex;
}

function luminance(hex) {
  const channels = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
    .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
}

function contrast(first, second) {
  const a = luminance(first), b = luminance(second);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

/** Return a fresh copy. Unknown/omitted IDs fall back to restaurant + empty. */
export function getSceneDefaults(projectId, stateId) {
  const project = projectFor(projectId), state = stateFor(stateId);
  const [title, description, actionLabel] = copy[project.id][state.id];
  return { title, description, actionLabel };
}

function normalize(options) {
  const input = record(options);
  const project = projectFor(input.project), state = stateFor(input.state);
  const defaults = getSceneDefaults(project.id, state.id);
  const theme = input.theme === 'dark' ? 'dark' : 'light';
  const customColor = hexColor(input.color);
  const accent = customColor || (theme === 'dark' ? darkAccents[project.id][0] : project.color);
  const onAccent = customColor
    ? contrast(accent, '#FFFFFF') >= contrast(accent, '#000000') ? '#FFFFFF' : '#000000'
    : theme === 'dark' ? darkAccents[project.id][1] : '#FFFFFF';
  const buttonBorder = contrast(accent, palette[theme].surface) < 3 ? onAccent : accent;
  return {
    project, state, theme, accent, onAccent, buttonBorder,
    title: cleanText(input.title, defaults.title),
    description: cleanText(input.description, defaults.description),
    actionLabel: cleanText(input.actionLabel, defaults.actionLabel).trim(),
    animate: input.animate !== false,
  };
}

function sceneCSS(scope, value) {
  const theme = palette[value.theme];
  return `.${scope}{--h2ts-action-bg:${value.accent};--h2ts-action-ink:${value.onAccent};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;width:100%;min-width:0;min-height:400px;padding:32px 24px;border:1px solid ${theme.line};border-radius:16px;background:${theme.surface};color:${theme.ink};color-scheme:${value.theme};font:400 16px/1.6 ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center}
.${scope} *{box-sizing:border-box}
.${scope} .h2ts-art{width:144px;max-width:60%;flex:none;line-height:0}
.${scope} .h2ts-art>svg{display:block;width:100%;height:auto;overflow:visible}
.${scope} .h2ts-copy{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;min-width:0;max-width:440px}
.${scope} .h2ts-title{margin:0;color:${theme.ink};font-family:inherit;font-size:24px;font-weight:500;line-height:1.35;letter-spacing:0;text-wrap:balance;overflow-wrap:anywhere}
.${scope} .h2ts-description{max-width:40ch;margin:0;color:${theme.secondary};font-family:inherit;font-size:16px;font-weight:400;line-height:1.6;white-space:pre-line;overflow-wrap:anywhere}
.${scope} .h2ts-action{display:inline-flex;align-items:center;justify-content:center;max-width:100%;min-height:44px;margin-top:8px;padding:10px 20px;border:1px solid ${value.buttonBorder};border-radius:8px;background:var(--h2ts-action-bg);color:var(--h2ts-action-ink);font:500 14px/1.5 inherit;font-family:inherit;font-size:14px;font-weight:500;line-height:1.5;text-align:center;text-decoration:none;white-space:normal;overflow-wrap:anywhere;cursor:pointer}
.${scope} .h2ts-action:hover{text-decoration:underline;text-underline-offset:3px}
.${scope}:focus-visible,.${scope} .h2ts-action:focus-visible{outline:3px solid ${theme.ink};outline-offset:4px}
@media(max-width:480px){.${scope}{min-height:360px;padding:24px 16px;gap:16px}.${scope} .h2ts-art{width:128px}.${scope} .h2ts-title{font-size:22px}}
@media(prefers-reduced-motion:reduce){.${scope} *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
}

function parts(options, scope = nextScope()) {
  const value = normalize(options);
  // Loop only while the host explicitly describes a loading state.
  const svg = renderChibi(value.project.character, value.state.chibiState, {
    size: 160, duration: 1200, animate: value.animate, loop: value.state.id === 'loading',
  });
  return { ...value, scope, css: sceneCSS(scope, value), svg };
}

/**
 * Self-contained HTML fragment with scoped CSS and an original Chibi SVG.
 * options: project, state, title, description, actionLabel, theme, color, animate.
 * Undefined text uses project defaults; an empty actionLabel omits the button.
 * color accepts #RGB/#RRGGBB and sets the action accent, not mascot clothing.
 * Handle [data-h2t-scene-action="primary"] in your app, or use mountScene.
 */
export function renderScene(options = {}) {
  const value = parts(options);
  const { scope, title, description, actionLabel } = value;
  const hasTitle = Boolean(title.trim()), hasDescription = Boolean(description.trim());
  const name = hasTitle ? `aria-labelledby="${scope}-title"` : `aria-label="${escapeHTML(value.project.name + ' · ' + value.state.label)}"`;
  const described = hasDescription ? ` aria-describedby="${scope}-description"` : '';
  return `<section class="h2t-state-scene ${scope}" lang="vi" tabindex="-1" data-h2t-scene-root="" data-h2t-scene-project="${value.project.id}" data-h2t-scene-state="${value.state.id}" data-h2t-scene-theme="${value.theme}" ${name}${described}><style>${value.css}</style><div class="h2ts-art" aria-hidden="true">${value.svg}</div><div class="h2ts-copy">${hasTitle ? `<h2 class="h2ts-title" id="${scope}-title">${escapeHTML(title)}</h2>` : ''}${hasDescription ? `<p class="h2ts-description" id="${scope}-description">${escapeHTML(description)}</p>` : ''}${actionLabel ? `<button class="h2ts-action" type="button" data-h2t-scene-action="primary">${escapeHTML(actionLabel)}</button>` : ''}</div></section>`;
}

/**
 * Mount a scene in a DOM element. Re-rendering restarts its chosen animation.
 * onAction receives ({ project, state, action: 'primary' }, event).
 * The callback belongs to the host app; no network request or state change is
 * performed automatically. Set state:'success' only after actual completion.
 */
export function mountScene(element, options = {}) {
  if (!element || typeof element.replaceChildren !== 'function' || typeof element.addEventListener !== 'function' || !element.ownerDocument) {
    throw new TypeError('Pass a DOM element to mountScene.');
  }
  let current = { ...record(options) };
  let destroyed = false;
  const render = () => {
    if (destroyed) return;
    const doc = element.ownerDocument;
    const focused = doc.activeElement;
    const restoreFocus = element.contains(focused) && focused?.getAttribute?.('data-h2t-scene-action') === 'primary';
    const template = doc.createElement('template');
    template.innerHTML = renderScene(current);
    element.replaceChildren(template.content.cloneNode(true));
    if (restoreFocus) {
      const destination = element.querySelector('[data-h2t-scene-action="primary"]') || element.querySelector('[data-h2t-scene-root]');
      destination?.focus({ preventScroll: true });
    }
  };
  const onClick = event => {
    const button = event.target?.closest?.('[data-h2t-scene-action="primary"]');
    if (!button || !element.contains(button) || button.closest('[data-h2t-scene-root]') !== element.querySelector('[data-h2t-scene-root]')) return;
    if (typeof current.onAction === 'function') {
      const value = normalize(current);
      current.onAction({ project: value.project.id, state: value.state.id, action: 'primary' }, event);
    }
  };
  element.addEventListener('click', onClick);
  render();
  return {
    update(next = {}) { if (!destroyed) { current = { ...current, ...record(next) }; render(); } },
    replay() { render(); },
    destroy() { if (!destroyed) { destroyed = true; element.removeEventListener('click', onClick); element.replaceChildren(); } },
  };
}

/** A complete HTML demo. Its button reports a local demonstration action. */
export function sceneToHTML(options = {}) {
  const value = normalize(options), theme = palette[value.theme];
  const title = `${value.project.name} · ${value.title.trim() || value.state.label}`;
  const hint = value.actionLabel
    ? 'Chọn nút trong mẫu để xem phản hồi minh họa.'
    : 'Mẫu trạng thái này không có nút hành động.';
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="${value.theme}">
<title>${escapeHTML(title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px;background:${theme.page};color:${theme.ink};font:400 16px/1.6 ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{width:min(100%,640px)}.h2t-demo-label{margin:0 0 16px;color:${theme.secondary};font-size:14px}.h2t-demo-feedback{min-height:44px;margin:16px 0 0;color:${theme.secondary};font-size:14px;line-height:1.6}@media(max-width:480px){body{padding:16px}}
</style>
</head>
<body>
<main>
<p class="h2t-demo-label">Bản minh họa trạng thái · ${escapeHTML(value.project.name)}</p>
${renderScene(options)}
<p class="h2t-demo-feedback" id="h2t-scene-demo-feedback" role="status" aria-live="polite">${hint}</p>
</main>
<!-- Integration: replace the demo handler with your app's real action.
     Render the success state only after that action actually succeeds.
     No H2T runtime or external asset is required by this exported page. -->
<script>
const scene = document.querySelector('[data-h2t-scene-root]');
const feedback = document.getElementById('h2t-scene-demo-feedback');
scene.addEventListener('click', event => {
  const button = event.target.closest('[data-h2t-scene-action="primary"]');
  if (!button || !scene.contains(button)) return;
  feedback.textContent = 'Đã chọn “' + button.textContent.trim() + '”. Đây là phản hồi của bản minh họa.';
});
</script>
</body>
</html>`;
}

// Encode markup delimiters as well as JS quotes so even a copied inline script
// cannot be terminated by a customized title or description.
const jsLiteral = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

/**
 * Standalone React 18+ component source; save as .jsx or .js.
 * Uses React.createElement, so no JSX transform is needed for the source itself.
 * Only the fixed SVG generated by renderChibi is inserted as HTML; all customized
 * copy is passed to React as text. No arbitrary HTML prop is accepted.
 */
export function sceneToReact(options = {}, componentName = 'H2TStateScene') {
  let name = typeof componentName === 'string' ? componentName.replace(/[^A-Za-z0-9_$]/g, '').slice(0, 80) : '';
  if (!name || !/^[A-Z_$]/.test(name)) name = 'H2T' + (name || 'StateScene');
  const marker = '__H2T_SCENE_INSTANCE__';
  const value = parts(options, marker);
  const svgScope = value.svg.match(/^<svg\b[^>]*\bclass="([^"]+)"/)[1];
  const artwork = value.svg.replaceAll(svgScope, marker + '-art');
  const settings = {
    project: value.project.id, projectName: value.project.name, state: value.state.id,
    stateLabel: value.state.label, theme: value.theme, title: value.title,
    description: value.description, actionLabel: value.actionLabel,
  };
  return `/* H2T State Scene · React 18+ · no H2T package installation required.
 * Wire onAction to the host application's real operation:
 * onAction({ project, state, action }, event).
 * This exported component keeps the selected scene, text, colors and artwork.
 * React.createElement makes this source valid in both .js and .jsx files.
 */
import React, { useId } from "react";

const scene = ${jsLiteral(settings)};
const cssTemplate = ${jsLiteral(value.css)};
const svgTemplate = ${jsLiteral(artwork)};

export default function ${name}({ onAction, className = "", style } = {}) {
  const reactId = useId();
  const uid = "h2ts-r-" + Array.from(reactId).map(character => character.codePointAt(0).toString(16)).join("-");
  const css = cssTemplate.split("${marker}").join(uid);
  const artwork = svgTemplate.split("${marker}").join(uid);
  const titleId = uid + "-title";
  const descriptionId = uid + "-description";
  const hasTitle = Boolean(scene.title.trim());
  const hasDescription = Boolean(scene.description.trim());
  const action = event => {
    if (typeof onAction === "function") onAction({ project: scene.project, state: scene.state, action: "primary" }, event);
  };
  return React.createElement("section", {
    className: "h2t-state-scene " + uid + (typeof className === "string" && className ? " " + className : ""),
    style, lang: "vi", tabIndex: -1,
    "data-h2t-scene-root": "", "data-h2t-scene-project": scene.project,
    "data-h2t-scene-state": scene.state, "data-h2t-scene-theme": scene.theme,
    "aria-labelledby": hasTitle ? titleId : undefined,
    "aria-label": hasTitle ? undefined : scene.projectName + " · " + scene.stateLabel,
    "aria-describedby": hasDescription ? descriptionId : undefined,
  },
    React.createElement("style", null, css),
    React.createElement("div", { className: "h2ts-art", "aria-hidden": true, dangerouslySetInnerHTML: { __html: artwork } }),
    React.createElement("div", { className: "h2ts-copy" },
      hasTitle ? React.createElement("h2", { className: "h2ts-title", id: titleId }, scene.title) : null,
      hasDescription ? React.createElement("p", { className: "h2ts-description", id: descriptionId }, scene.description) : null,
      scene.actionLabel ? React.createElement("button", { className: "h2ts-action", type: "button", "data-h2t-scene-action": "primary", onClick: action }, scene.actionLabel) : null,
    ),
  );
}
`;
}
