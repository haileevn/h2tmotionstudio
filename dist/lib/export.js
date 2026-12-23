/**
 * H2T Motion Studio — browser-native export helpers.
 * No runtime dependencies. Assets are generated locally; nothing is uploaded.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const encoder = new TextEncoder();

function text(value) {
  return value == null ? '' : String(value);
}

function safeFilename(value, fallback = 'h2t-asset') {
  const name = text(value).replace(/[\u0000-\u001f<>:"/\\|?*]/g, '-').trim();
  return name && name !== '.' && name !== '..' ? name : fallback;
}

function withExtension(filename, extension) {
  const name = safeFilename(filename);
  return name.toLowerCase().endsWith(extension) ? name : name + extension;
}

function escapeHTML(value) {
  return text(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

/** Copy text; return false when browser permissions or the fallback prevent it. */
export async function copyText(value) {
  const valueString = text(value);
  try {
    if (globalThis.navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(valueString);
      return true;
    }
  } catch {
    // Embedded previews and browsers with clipboard restrictions use selection.
  }
  if (!globalThis.document?.body) return false;
  const focus = document.activeElement;
  const selection = window.getSelection?.();
  const previousRanges = [];
  if (selection) for (let i = 0; i < selection.rangeCount; i++) previousRanges.push(selection.getRangeAt(i).cloneRange());
  const input = document.createElement('textarea');
  input.value = valueString;
  input.setAttribute('readonly', '');
  input.setAttribute('aria-label', 'Nội dung cần sao chép');
  Object.assign(input.style, { position: 'fixed', top: '0', left: '-9999px', opacity: '0', fontSize: '16px' });
  document.body.append(input);
  let copied = false;
  try {
    input.focus({ preventScroll: true });
    input.select();
    input.setSelectionRange(0, input.value.length);
    copied = Boolean(document.execCommand?.('copy'));
  } catch {
    copied = false;
  } finally {
    input.remove();
    if (selection) {
      selection.removeAllRanges();
      for (const range of previousRanges) selection.addRange(range);
    }
    if (focus && typeof focus.focus === 'function') focus.focus({ preventScroll: true });
  }
  return copied;
}

function downloadBlob(blob, filename) {
  if (!globalThis.document?.body) throw new Error('Tải xuống cần được thực hiện trong trình duyệt.');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeFilename(filename);
  link.style.display = 'none';
  document.body.append(link);
  link.click();
  link.remove();
  // Keep the Blob URL alive while Safari starts reading the download.
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  return blob;
}

/** Download UTF-8 text, returning its Blob for callers that need a size. */
export function downloadText(filename, value, mime = 'text/plain') {
  return downloadBlob(new Blob([text(value)], { type: `${mime};charset=utf-8` }), filename);
}

/** Download a self-contained SVG, preserving its embedded CSS animations. */
export function downloadSVG(svg, filename = 'h2t-asset.svg') {
  return downloadText(withExtension(filename, '.svg'), svg, 'image/svg+xml');
}

function parseSVG(svg) {
  if (typeof DOMParser === 'undefined') throw new Error('Trình xuất SVG cần DOMParser của trình duyệt.');
  const source = text(svg);
  if (!source.trim() || source.length > 5_000_000) throw new Error('SVG trống hoặc vượt giới hạn 5 MB.');
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
  const root = doc.documentElement;
  if (doc.querySelector('parsererror') || root.localName !== 'svg' || root.namespaceURI !== SVG_NS) {
    throw new Error('Không đọc được SVG hợp lệ.');
  }
  // The studio uses trusted generated SVGs. These guards also keep accidentally
  // supplied active or externally loaded content out of downloaded previews.
  if (doc.querySelector('script, foreignObject, iframe, audio, video')) throw new Error('SVG chứa nội dung không được hỗ trợ.');
  for (const element of [root, ...root.querySelectorAll('*')]) {
    for (const attribute of [...element.attributes]) {
      const name = attribute.name.toLowerCase();
      if (name.startsWith('on')) throw new Error('SVG không được chứa trình xử lý sự kiện.');
      if ((name === 'href' || name === 'xlink:href') && !attribute.value.startsWith('#')) {
        throw new Error('SVG cần tự chứa tài nguyên, không dùng liên kết ngoài.');
      }
    }
  }
  return { doc, root };
}

/** Export a transparent, static PNG. `size` is the longest side in pixels. */
export async function downloadPNG(svg, filename = 'h2t-asset.png', size = 512) {
  const { doc, root } = parseSVG(svg);
  const maxSide = Math.round(Math.min(2048, Math.max(32, Number(size) || 512)));
  const box = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  let ratio = box.length === 4 && box[2] > 0 && box[3] > 0 ? box[2] / box[3] : 1;
  if (!Number.isFinite(ratio) || ratio <= 0) ratio = 1;
  const width = Math.max(1, Math.round(ratio >= 1 ? maxSide : maxSide * ratio));
  const height = Math.max(1, Math.round(ratio >= 1 ? maxSide / ratio : maxSide));
  root.setAttribute('width', String(width));
  root.setAttribute('height', String(height));
  const still = doc.createElementNS(SVG_NS, 'style');
  still.textContent = '* { animation: none !important; transition: none !important; }';
  root.append(still);
  root.querySelectorAll('animate, animateTransform, animateMotion, set').forEach(node => node.remove());
  const source = new XMLSerializer().serializeToString(root);
  const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const bitmap = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Trình duyệt không thể chuyển SVG thành ảnh.'));
      image.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Trình duyệt không hỗ trợ xuất PNG.');
    context.clearRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);
    const blob = await new Promise((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error('Không thể tạo ảnh PNG.')), 'image/png'));
    downloadBlob(blob, withExtension(filename, '.png'));
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

const REACT_ATTRIBUTES = {
  class: 'className', tabindex: 'tabIndex', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace',
  'xml:lang': 'xmlLang', 'xmlns:xlink': 'xmlnsXlink', 'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit', 'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset', 'stroke-opacity': 'strokeOpacity',
  'fill-rule': 'fillRule', 'fill-opacity': 'fillOpacity', 'clip-rule': 'clipRule',
  'clip-path': 'clipPath', 'color-interpolation-filters': 'colorInterpolationFilters',
  'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity', 'flood-color': 'floodColor',
  'flood-opacity': 'floodOpacity', 'font-size': 'fontSize', 'font-family': 'fontFamily',
  'font-weight': 'fontWeight', 'font-style': 'fontStyle', 'letter-spacing': 'letterSpacing',
  'text-anchor': 'textAnchor', 'dominant-baseline': 'dominantBaseline',
  'alignment-baseline': 'alignmentBaseline', 'vector-effect': 'vectorEffect',
  'shape-rendering': 'shapeRendering', 'paint-order': 'paintOrder',
  'transform-origin': 'transformOrigin', 'transform-box': 'transformBox',
};

function jsxAttributeName(name) {
  if (REACT_ATTRIBUTES[name]) return REACT_ATTRIBUTES[name];
  if (/^(aria|data)-/.test(name)) return name;
  return name.replace(/[-:]([a-z])/g, (_, ch) => ch.toUpperCase());
}

function camelCSS(name) {
  if (name.startsWith('--')) return name;
  return name.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
}

function escapeTemplate(value) {
  return text(value).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

/**
 * Produce an actual React component, with JSX attributes and per-instance IDs.
 * Requires React 18+ for useId; no H2T package needs to have been published.
 */
export function toReact(svg, componentName = 'H2TAsset') {
  const { root } = parseSVG(svg);
  let name = text(componentName).replace(/[^A-Za-z0-9_$]/g, '');
  if (!name || !/^[A-Z_$]/.test(name)) name = 'H2T' + (name || 'Asset');
  const idMap = new Map();
  const classMap = new Map();
  const motionMap = new Map();
  const elements = [root, ...root.querySelectorAll('*')];
  for (const element of elements) {
    const id = element.getAttribute('id');
    if (id && !idMap.has(id)) idMap.set(id, `id-${idMap.size}`);
    for (const item of (element.getAttribute('class') || '').split(/\s+/).filter(Boolean)) {
      if (!classMap.has(item)) classMap.set(item, `class-${classMap.size}`);
    }
    if (element.localName === 'style') {
      for (const match of element.textContent.matchAll(/@(?:-webkit-)?keyframes\s+([a-zA-Z_][\w-]*)/g)) {
        if (!motionMap.has(match[1])) motionMap.set(match[1], `motion-${motionMap.size}`);
      }
    }
  }
  // The marker is converted into an expression after string escaping.
  const markerPrefix = '__H2T_REACT_UID__';
  const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function rewrite(value, kind = 'reference') {
    let result = text(value);
    if (kind === 'id' && idMap.has(result)) return markerPrefix + idMap.get(result);
    if (kind === 'idlist' || kind === 'class') {
      const map = kind === 'class' ? classMap : idMap;
      return result.split(/(\s+)/).map(part => map.has(part) ? markerPrefix + map.get(part) : part).join('');
    }
    for (const [id, next] of idMap) {
      result = result.replace(new RegExp('#' + escapeRegex(id) + '(?=[\\s)"\'<>:.,{\\[]|$)', 'g'), '#' + markerPrefix + next);
    }
    if (kind === 'css') {
      for (const [item, next] of classMap) {
        result = result.replace(new RegExp('\\.' + escapeRegex(item) + '(?![\\w-])', 'g'), '.' + markerPrefix + next);
      }
    }
    if (kind === 'css' || kind === 'inline-style') {
      for (const [item, next] of motionMap) {
        result = result.replace(new RegExp('(?<![\\w-])' + escapeRegex(item) + '(?![\\w-])', 'g'), markerPrefix + next);
      }
    }
    return result;
  }
  function expression(value) {
    const parts = value.split(markerPrefix);
    if (parts.length === 1) return JSON.stringify(value);
    return parts.map((part, index) => (index ? 'uid + ' : '') + JSON.stringify(part)).join(' + ');
  }
  function styleEntries(value) {
    const entries = [];
    // Generated assets use plain declarations, not arbitrary style fragments.
    for (const declaration of value.split(';')) {
      const colon = declaration.indexOf(':');
      if (colon < 1) continue;
      const key = declaration.slice(0, colon).trim();
      const val = declaration.slice(colon + 1).trim();
      if (key && val) entries.push(`${JSON.stringify(camelCSS(key))}: ${expression(rewrite(val, 'inline-style'))}`);
    }
    return entries;
  }
  function render(node, depth = 2) {
    const indent = '  '.repeat(depth);
    if (node.nodeType === 3 || node.nodeType === 4) {
      if (!node.textContent.trim()) return '';
      return `${indent}{${JSON.stringify(node.textContent)}}`;
    }
    if (node.nodeType !== 1) return '';
    const tag = node.tagName;
    if (node.localName === 'style') {
      const safe = escapeTemplate(rewrite(node.textContent, 'css')).split(markerPrefix).join('${uid}');
      return `${indent}<style>{\`${safe}\`}</style>`;
    }
    const attributes = [];
    for (const attribute of [...node.attributes]) {
      const name = attribute.name;
      if (name === 'style') {
        const entries = styleEntries(attribute.value);
        if (node === root) entries.push('...style');
        attributes.push(`style={{ ${entries.join(', ')} }}`);
      } else if (name === 'class') {
        const value = expression(rewrite(attribute.value, 'class'));
        attributes.push(`className={${value}${node === root ? ' + (className ? " " + className : "")' : ''}}`);
      } else {
        const kind = name === 'id' ? 'id' : ['aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'aria-activedescendant'].includes(name) ? 'idlist' : 'reference';
        attributes.push(`${jsxAttributeName(name)}={${expression(rewrite(attribute.value, kind))}}`);
      }
    }
    if (node === root) {
      if (!node.hasAttribute('class')) attributes.push('className={className}');
      if (!node.hasAttribute('style')) attributes.push('style={style}');
      attributes.push('{...props}');
    }
    const start = `<${tag}${attributes.length ? ' ' + attributes.join(' ') : ''}`;
    const children = [...node.childNodes].map(child => render(child, depth + 1)).filter(Boolean);
    return children.length ? `${indent}${start}>\n${children.join('\n')}\n${indent}</${tag}>` : `${indent}${start} />`;
  }
  const usesNamespace = idMap.size + classMap.size + motionMap.size > 0;
  return `/* Generated by H2T Motion Studio. Self-contained animated SVG. */\n${usesNamespace ? 'import React, { useId } from "react";\n\n' : 'import React from "react";\n\n'}export default function ${name}({ className = "", style, ...props }) {\n${usesNamespace ? '  const uid = "h2t-" + useId().replace(/[^a-zA-Z0-9_-]/g, "") + "-";\n' : ''}  return (\n${render(root)}\n  );\n}\n`;
}

/** Produce a standalone HTML demo with playback and motion preferences. */
export function toHTML(svg, title = 'H2T Motion') {
  const { root } = parseSVG(svg);
  // Preserve natural hover while letting the replay button trigger it as well.
  for (const style of root.querySelectorAll('style')) {
    style.textContent = style.textContent.replace(/:hover\b/g, ':is(:hover,.h2t-preview-playing)');
  }
  const markup = new XMLSerializer().serializeToString(root);
  const safeTitle = escapeHTML(title);
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeTitle} · H2T Motion</title>
<style>
:root{color-scheme:light dark;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f5f5fb;color:#25243b}*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px}main{width:min(100%,520px);padding:36px;text-align:center;background:#fff;border:1px solid #e6e4f0;border-radius:28px;box-shadow:0 18px 70px #3530540a}.stage{min-height:260px;display:grid;place-items:center;border-radius:20px;background:radial-gradient(circle at 50% 45%,#eeebff,transparent 70%)}.stage>svg{width:min(240px,100%);height:auto;max-height:260px;overflow:visible}h1{font-size:24px;letter-spacing:-.6px;margin:24px 0 8px}p{font-size:16px;color:#717083;line-height:1.6}.controls{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}button{font:inherit;font-weight:600;font-size:14px;border:1px solid #d9d5ed;border-radius:12px;padding:12px 18px;background:#7464e9;color:white;cursor:pointer}button.secondary{background:transparent;color:#53488d}button:focus-visible{outline:3px solid #b5aaff;outline-offset:4px}.paused *{animation-play-state:paused!important}.hint{font-size:13px;margin-bottom:0}@media(prefers-color-scheme:dark){:root{background:#171622;color:#eeedf8}main{background:#232131;border-color:#383446}.stage{background:radial-gradient(circle at 50% 45%,#373052,transparent 70%)}p{color:#b5b1c5}.secondary{color:#d7ceff!important}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<main>
<div class="stage" id="stage">${markup}</div>
<h1>${safeTitle}</h1>
<p>Được tạo bằng H2T Motion Studio.</p>
<div class="controls"><button type="button" id="replay">Phát lại</button><button type="button" class="secondary" id="pause" aria-pressed="false">Tạm dừng</button></div>
<p class="hint">Tôn trọng cài đặt giảm chuyển động trên thiết bị.</p>
</main>
<script>
const stage=document.getElementById('stage');
const original=stage.innerHTML;
const pause=document.getElementById('pause');
document.getElementById('replay').addEventListener('click',()=>{stage.innerHTML=original;stage.querySelector('svg')?.classList.add('h2t-preview-playing');stage.classList.remove('paused');pause.textContent='Tạm dừng';pause.setAttribute('aria-pressed','false');});
pause.addEventListener('click',()=>{const paused=stage.classList.toggle('paused');pause.textContent=paused?'Tiếp tục':'Tạm dừng';pause.setAttribute('aria-pressed',String(paused));});
</script>
</body>
</html>`;
}

// CRC-32 is the ZIP file-format checksum, not a cryptographic operation.
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let value = n;
  for (let k = 0; k < 8; k++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  CRC_TABLE[n] = value >>> 0;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function zipPath(path) {
  const result = text(path).replace(/\\/g, '/');
  if (!result || result.startsWith('/') || /^[a-z]:/i.test(result) || /[\u0000-\u001f]/.test(result) || result.split('/').some(part => part === '..' || part === '.' || part === '')) {
    throw new Error('Tên tệp ZIP không hợp lệ. Dùng đường dẫn tương đối, không chứa dấu ..');
  }
  return result;
}

function binaryHeader(length) {
  const bytes = new Uint8Array(length);
  return { bytes, view: new DataView(bytes.buffer) };
}

/** Build an uncompressed ZIP using the standard STORE format. */
export function createZipBlob(files) {
  if (!Array.isArray(files) || files.length === 0) throw new Error('Chưa có tài nguyên để xuất.');
  if (files.length > 65535) throw new Error('Gói ZIP có quá nhiều tệp.');
  const chunks = [];
  const directory = [];
  const names = new Set();
  let offset = 0;
  let directorySize = 0;
  const now = new Date();
  const year = Math.min(2107, Math.max(1980, now.getFullYear()));
  const date = (year - 1980) << 9 | (now.getMonth() + 1) << 5 | now.getDate();
  const time = now.getHours() << 11 | now.getMinutes() << 5 | Math.floor(now.getSeconds() / 2);
  for (const file of files) {
    const name = zipPath(file.name);
    if (names.has(name)) throw new Error(`Tên tệp bị trùng trong ZIP: ${name}`);
    names.add(name);
    const nameBytes = encoder.encode(name);
    const content = file.content instanceof Uint8Array ? file.content : encoder.encode(text(file.content));
    if (nameBytes.length > 65535 || content.byteLength > 0xffffffff) throw new Error('Tệp vượt giới hạn ZIP chuẩn.');
    const checksum = crc32(content);
    const local = binaryHeader(30);
    local.view.setUint32(0, 0x04034b50, true);
    local.view.setUint16(4, 20, true);
    local.view.setUint16(6, 0x0800, true);
    local.view.setUint16(8, 0, true);
    local.view.setUint16(10, time, true);
    local.view.setUint16(12, date, true);
    local.view.setUint32(14, checksum, true);
    local.view.setUint32(18, content.byteLength, true);
    local.view.setUint32(22, content.byteLength, true);
    local.view.setUint16(26, nameBytes.length, true);
    local.view.setUint16(28, 0, true);
    chunks.push(local.bytes, nameBytes, content);
    const central = binaryHeader(46);
    central.view.setUint32(0, 0x02014b50, true);
    central.view.setUint16(4, 20, true);
    central.view.setUint16(6, 20, true);
    central.view.setUint16(8, 0x0800, true);
    central.view.setUint16(10, 0, true);
    central.view.setUint16(12, time, true);
    central.view.setUint16(14, date, true);
    central.view.setUint32(16, checksum, true);
    central.view.setUint32(20, content.byteLength, true);
    central.view.setUint32(24, content.byteLength, true);
    central.view.setUint16(28, nameBytes.length, true);
    central.view.setUint16(30, 0, true);
    central.view.setUint16(32, 0, true);
    central.view.setUint16(34, 0, true);
    central.view.setUint16(36, 0, true);
    central.view.setUint32(38, 0, true);
    central.view.setUint32(42, offset, true);
    directory.push(central.bytes, nameBytes);
    offset += 30 + nameBytes.length + content.byteLength;
    directorySize += 46 + nameBytes.length;
    if (offset + directorySize > 0xffffffff) throw new Error('Gói ZIP vượt giới hạn 4 GB.');
  }
  const end = binaryHeader(22);
  end.view.setUint32(0, 0x06054b50, true);
  end.view.setUint16(4, 0, true);
  end.view.setUint16(6, 0, true);
  end.view.setUint16(8, files.length, true);
  end.view.setUint16(10, files.length, true);
  end.view.setUint32(12, directorySize, true);
  end.view.setUint32(16, offset, true);
  end.view.setUint16(20, 0, true);
  return new Blob([...chunks, ...directory, end.bytes], { type: 'application/zip' });
}

/** Download a ZIP of [{ name, content: string | Uint8Array }]. */
export function downloadZip(files, filename = 'h2t-motion-assets.zip') {
  return downloadBlob(createZipBlob(files), withExtension(filename, '.zip'));
}
