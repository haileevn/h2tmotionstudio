import { NAGI_STATES, NAGI_PALETTE, renderNagi, renderNagiMark } from '../lib/nagi.js?v=2.0.1';
import { copyText, downloadSVG, downloadPNG, downloadText, toReact, toHTML } from '../lib/export.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const SIZES = [128, 192, 240, 320];
const TEMPOS = [{value:700,label:'Gọn · 700 ms'}, {value:1000,label:'Chuẩn · 1.000 ms'}, {value:1400,label:'Chậm · 1.400 ms'}];
const FORMATS = [{id:'svg',label:'SVG'}, {id:'react',label:'React JSX'}, {id:'html',label:'HTML demo'}];
const FORMAT_HELP = {
  svg:'SVG tự chứa hình vẽ và CSS chuyển động. Có thể dán trực tiếp vào web hoặc dùng như một ảnh.',
  react:'Component React giữ chuyển động và tạo phạm vi riêng cho từng bản sao. Cần React trong project.',
  html:'Trang demo độc lập có nút phát lại và tạm dừng. Dùng để xem thử trước khi tích hợp vào giao diện.'
};

export function createNagiStudio({root, ui, notify, getTheme, getMotion}) {
  let active = false;
  const draft = {state:'idle', size:320, duration:1000, loop:false, format:'svg', monochrome:false, markSize:48};
  const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const q = selector => root.querySelector(selector);
  const currentState = () => NAGI_STATES.find(item => item.id === draft.state) || NAGI_STATES[0];
  const options = (overrides = {}) => ({size:draft.size, duration:draft.duration, animate:getMotion(), loop:draft.loop, title:`H2T Nagi · ${currentState().label}`, ...overrides});
  const selectedSVG = (overrides = {}) => renderNagi(draft.state, options(overrides));
  const markSVG = (overrides = {}) => renderNagiMark({size:draft.markSize, monochrome:draft.monochrome, color:'currentColor', title:'Dấu nhận diện H2T Nagi', ...overrides});
  const fileStem = () => `h2t-nagi-${draft.state}`;
  const componentName = () => `H2TNagi${draft.state.charAt(0).toUpperCase()}${draft.state.slice(1)}`;

  function formatCode() {
    const svg = selectedSVG();
    if (draft.format === 'react') return toReact(svg, componentName());
    if (draft.format === 'html') return toHTML(svg, `H2T Nagi · ${currentState().label}`);
    return svg;
  }

  function motionNote() {
    if (!getMotion()) return 'Đang xem tĩnh. Bật chuyển động ở thanh trên để xem và xuất bản có animation.';
    if (reducedMotion?.matches) return 'Thiết bị đang yêu cầu giảm chuyển động; Nagi giữ tư thế tĩnh.';
    return draft.loop ? 'Đang xem lặp theo lựa chọn của ní.' : 'Một nhịp rồi dừng. Bấm Phát lại để xem thêm.';
  }

  function refreshCode() {
    const code = q('#nagi-export-code');
    if (!code) return;
    code.value = formatCode();
    code.setAttribute('aria-label', `Mã ${FORMATS.find(item => item.id === draft.format).label} của Nagi ${currentState().label}`);
    q('#nagi-format-help').textContent = FORMAT_HELP[draft.format];
    q('#nagi-export-summary').textContent = `${draft.state} · ${draft.size} px · ${draft.duration} ms · ${getMotion() ? (draft.loop ? 'lặp' : 'một lần') : 'tĩnh'}`;
    q('#nagi-download-label').textContent = `Tải ${draft.format === 'react' ? 'JSX' : draft.format === 'html' ? 'HTML demo' : 'SVG'}`;
    q('#nagi-png-note').textContent = `PNG là ảnh tĩnh ${draft.size} × ${draft.size} px, nền trong suốt.`;
    root.querySelectorAll('[data-nagi="format"]').forEach(button => {
      const selected = button.dataset.format === draft.format;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  function refreshPreview({code = true} = {}) {
    if (!active) return;
    const selected = currentState();
    q('#nagi-art').innerHTML = selectedSVG();
    q('#nagi-preview-size').textContent = `${draft.size} × ${draft.size} px`;
    q('#nagi-state-name').textContent = selected.label;
    q('#nagi-state-description').textContent = selected.description;
    q('#nagi-preview-state').textContent = selected.id;
    q('#nagi-motion-note').textContent = motionNote();
    root.querySelectorAll('[data-nagi="state"]').forEach(button => {
      const selectedState = button.dataset.state === draft.state;
      button.classList.toggle('is-selected', selectedState);
      button.setAttribute('aria-pressed', String(selectedState));
    });
    root.querySelectorAll('[data-nagi="size"]').forEach(button => {
      const selectedSize = Number(button.dataset.size) === draft.size;
      button.classList.toggle('is-selected', selectedSize);
      button.setAttribute('aria-pressed', String(selectedSize));
    });
    if (code) refreshCode();
  }

  function refreshMark() {
    if (!active) return;
    root.querySelectorAll('[data-nagi="mark-size"]').forEach(button => {
      const size = Number(button.dataset.size);
      button.querySelector('.nagi-mark-art').innerHTML = markSVG({size, decorative:true});
      button.classList.toggle('is-selected', size === draft.markSize);
      button.setAttribute('aria-pressed', String(size === draft.markSize));
    });
    root.querySelectorAll('[data-nagi="mark-style"]').forEach(button => {
      const selected = (button.dataset.monochrome === 'true') === draft.monochrome;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    q('#nagi-mark-selection').textContent = `${draft.monochrome ? 'Đơn sắc' : 'Màu gốc'} · ${draft.markSize} px`;
  }

  function render() {
    active = true;
    root.classList.add('nagi-page');
    root.dataset.nagiTheme = getTheme();
    root.innerHTML = `
      <div class="page-heading nagi-heading">
        <div><p class="nagi-eyebrow">Mascot H2T · Tạo hình B</p><h1>H2T Nagi Signature</h1><p>Ánh mắt sắc sảo, hai nét ngà ở thái dương và thân cuộn mềm gợi số 2. Nét riêng của H2T, thể hiện qua từng tư thế.</p></div>
        <div class="heading-actions"><a class="button primary" href="./downloads/h2t-nagi-signature.zip" download>${ui('download')} Tải bộ Nagi</a><a class="button" href="./design-system/nagi.md" download>Hướng dẫn</a></div>
      </div>

      <section class="nagi-workbench" aria-label="Xem trước H2T Nagi">
        <div class="nagi-stage">
          <div class="nagi-stage-caption"><span>SVG Nagi · tạo hình B</span><span id="nagi-preview-size"></span></div>
          <div class="nagi-art" id="nagi-art"></div>
          <div class="nagi-state-copy"><div><h2 id="nagi-state-name"></h2><code id="nagi-preview-state"></code></div><p id="nagi-state-description" aria-live="polite"></p></div>
        </div>
        <aside class="nagi-controls" aria-label="Điều chỉnh bản xem trước">
          <div class="nagi-controls-heading"><h2>Nhịp của Nagi</h2><p>Chọn kích thước và nhịp chuyển động cho vị trí cần dùng.</p></div>
          <fieldset class="nagi-field"><legend>Kích thước · px</legend><div class="nagi-size-options" role="group" aria-label="Kích thước Nagi">${SIZES.map(size => `<button type="button" data-nagi="size" data-size="${size}" aria-pressed="${draft.size === size}" aria-label="${size} pixel">${size}</button>`).join('')}</div></fieldset>
          <div class="nagi-field"><label for="nagi-tempo">Nhịp chuyển động</label><select id="nagi-tempo" data-nagi-input="tempo">${TEMPOS.map(tempo => `<option value="${tempo.value}" ${draft.duration === tempo.value ? 'selected' : ''}>${tempo.label}</option>`).join('')}</select></div>
          <label class="nagi-loop-control" for="nagi-loop"><input id="nagi-loop" data-nagi-input="loop" type="checkbox" ${draft.loop ? 'checked' : ''}><span>Lặp chuyển động<small>Mặc định phát một lần.</small></span></label>
          <button class="button nagi-replay" type="button" data-nagi="replay">${ui('refresh')} Phát lại</button>
          <p class="nagi-motion-note" id="nagi-motion-note" aria-live="polite"></p>
          <div class="nagi-palette" aria-label="Bảng màu nhận diện cố định"><span style="--nagi-swatch:${NAGI_PALETTE.body}" title="Ngọc"></span><span style="--nagi-swatch:${NAGI_PALETTE.belly}" title="Ngà"></span><span style="--nagi-swatch:${NAGI_PALETTE.ink}" title="Ngọc đậm"></span><small>Giữ màu nhận diện H2T</small></div>
        </aside>
      </section>

      <details class="nagi-reference">
        <summary><span>Tạo hình Nagi B</span><span class="nagi-reference-meta">Ảnh PNG tĩnh</span></summary>
        <div class="nagi-reference-body">
          <img src="./assets/nagi-bold-master.png" alt="Nagi B với mắt hạnh nhân, hai nét ngà ở thái dương và dáng cuộn chữ S" width="320" height="320" loading="lazy">
          <div><h2>Ảnh minh họa Nagi B</h2><p>Dùng cho trang giới thiệu, hình đại diện lớn và tài liệu. Bộ SVG phía trên diễn đạt cùng nhận diện bằng các tư thế và chuyển động có thể tích hợp vào web.</p><div class="nagi-reference-actions"><a class="button" href="./assets/nagi-bold-master.png" download>${ui('download')} PNG Nagi B</a><a class="nagi-concept-link" href="./assets/nagi-concept.png" download>Bảng tạo hình A/B</a></div></div>
        </div>
      </details>

      <section class="nagi-states-section" aria-labelledby="nagi-states-heading">
        <div class="nagi-section-heading"><div><h2 id="nagi-states-heading">Một Nagi, ${NAGI_STATES.length} trạng thái</h2><p>Tư thế thân và biểu cảm cùng thể hiện trạng thái. Chọn để xem chuyển động.</p></div><span class="nagi-section-meta">${NAGI_STATES.length} tư thế · một nhận diện</span></div>
        <div class="nagi-state-grid" role="group" aria-label="Chọn trạng thái Nagi">${NAGI_STATES.map(item => `<button type="button" class="nagi-state-option ${draft.state === item.id ? 'is-selected' : ''}" data-nagi="state" data-state="${esc(item.id)}" aria-pressed="${draft.state === item.id}" aria-label="Xem thử: ${esc(item.label)}"><span class="nagi-state-art">${renderNagi(item.id, {size:128, animate:false, decorative:true})}</span><span>${esc(item.label)}</span><small>${esc(item.id)}</small></button>`).join('')}</div>
      </section>

      <section class="nagi-mark-section" aria-labelledby="nagi-mark-heading">
        <div class="nagi-mark-copy"><p class="nagi-eyebrow">Nhận ra H2T khi thu nhỏ</p><h2 id="nagi-mark-heading">Dấu Nagi</h2><p>Dáng số 2, mắt gọn và hai nét ngà được giản lược thành dấu nhận diện riêng. Ba mẫu bên cạnh hiển thị đúng kích thước.</p><p class="nagi-small-copy">Bản đơn sắc kế thừa <code>currentColor</code> khi dán SVG trực tiếp vào giao diện.</p></div>
        <div class="nagi-mark-workbench">
          <div class="nagi-mark-style" role="group" aria-label="Màu của dấu Nagi"><button type="button" data-nagi="mark-style" data-monochrome="false" aria-pressed="${!draft.monochrome}">Màu gốc</button><button type="button" data-nagi="mark-style" data-monochrome="true" aria-pressed="${draft.monochrome}">Đơn sắc</button></div>
          <div class="nagi-mark-samples" role="group" aria-label="Chọn kích thước dấu Nagi">${[32,48,64].map(size => `<button type="button" data-nagi="mark-size" data-size="${size}" aria-pressed="${draft.markSize === size}" aria-label="Dấu Nagi ${size} pixel"><span class="nagi-mark-art"></span><span>${size} px</span></button>`).join('')}</div>
          <div class="nagi-mark-export"><span id="nagi-mark-selection"></span><div><button class="button" type="button" data-nagi="copy-mark">${ui('copy')} Sao chép SVG</button><button class="button" type="button" data-nagi="download-mark">${ui('download')} Tải dấu SVG</button></div></div>
        </div>
      </section>

      <section class="nagi-export-section" aria-labelledby="nagi-export-heading">
        <div class="nagi-section-heading"><div><h2 id="nagi-export-heading">Mang Nagi vào project</h2><p>Xuất trạng thái đang chọn, với kích thước và nhịp vừa chỉnh.</p></div><code id="nagi-export-summary"></code></div>
        <div class="nagi-export-panel">
          <div class="nagi-export-toolbar"><div class="nagi-format-options" role="group" aria-label="Định dạng mã Nagi">${FORMATS.map(format => `<button type="button" data-nagi="format" data-format="${format.id}" aria-pressed="${draft.format === format.id}">${format.label}</button>`).join('')}</div><button class="button" type="button" data-nagi="copy-code">${ui('copy')} Sao chép mã</button></div>
          <p id="nagi-format-help" class="nagi-format-help"></p>
          <textarea id="nagi-export-code" class="nagi-export-code" readonly spellcheck="false" aria-label="Mã Nagi"></textarea>
          <div class="nagi-export-footer"><p id="nagi-png-note"></p><div><button class="button" type="button" data-nagi="download-png">${ui('download')} PNG tĩnh</button><button class="button primary" type="button" data-nagi="download-code">${ui('download')} <span id="nagi-download-label">Tải SVG</span></button></div></div>
        </div>
        <p class="nagi-integration-note">Cần đổi biểu cảm theo ứng dụng? Dùng <code>mountNagi</code> và <code>setState</code> trong <a href="#developer">Developer Hub</a>. Nagi đồng hành ở cấp thương hiệu; Mập, Mầm và các nhân vật riêng vẫn giữ vai trò của từng project.</p>
      </section>`;
    refreshPreview();
    refreshMark();
  }

  async function onClick(event) {
    if (!active) return;
    const button = event.target.closest('[data-nagi]');
    if (!button || !root.contains(button)) return;
    const action = button.dataset.nagi;
    try {
      if (action === 'state' && NAGI_STATES.some(item => item.id === button.dataset.state)) {
        draft.state = button.dataset.state;
        refreshPreview();
      } else if (action === 'size' && SIZES.includes(Number(button.dataset.size))) {
        draft.size = Number(button.dataset.size);
        refreshPreview();
      } else if (action === 'replay') {
        refreshPreview({code:false});
        if (!getMotion() || reducedMotion?.matches) notify('Nagi đang ở chế độ tĩnh theo tùy chọn chuyển động.');
      } else if (action === 'format' && FORMATS.some(item => item.id === button.dataset.format)) {
        draft.format = button.dataset.format;
        refreshCode();
      } else if (action === 'copy-code') {
        const code = q('#nagi-export-code');
        const copied = await copyText(code.value);
        if (!copied) { code.focus(); code.select(); }
        notify(copied ? 'Đã sao chép mã Nagi.' : 'Chọn và sao chép mã trong ô bên dưới.');
      } else if (action === 'download-code') {
        const code = q('#nagi-export-code').value;
        if (draft.format === 'svg') downloadSVG(code, `${fileStem()}.svg`);
        else downloadText(`${fileStem()}.${draft.format === 'react' ? 'jsx' : 'html'}`, code, draft.format === 'react' ? 'text/javascript' : 'text/html');
        notify('Đã tạo tệp Nagi theo cấu hình đang chọn.');
      } else if (action === 'download-png') {
        button.disabled = true;
        try {
          await downloadPNG(selectedSVG({animate:false, loop:false}), `${fileStem()}-${draft.size}px.png`, draft.size);
          notify('Đã tạo PNG tĩnh, nền trong suốt.');
        } finally { button.disabled = false; }
      } else if (action === 'mark-style') {
        draft.monochrome = button.dataset.monochrome === 'true';
        refreshMark();
      } else if (action === 'mark-size' && [32,48,64].includes(Number(button.dataset.size))) {
        draft.markSize = Number(button.dataset.size);
        refreshMark();
      } else if (action === 'copy-mark') {
        const copied = await copyText(markSVG());
        notify(copied ? 'Đã sao chép SVG dấu Nagi.' : 'Chưa sao chép được. Tải dấu SVG để lấy mã nguồn.');
      } else if (action === 'download-mark') {
        downloadSVG(markSVG(), `h2t-nagi-mark-${draft.monochrome ? 'mono' : 'original'}-${draft.markSize}px.svg`);
        notify('Đã tạo SVG dấu Nagi.');
      }
    } catch (error) {
      notify(error.message || 'Chưa hoàn tất được thao tác với Nagi.', 'warning');
    }
  }

  function onChange(event) {
    if (!active) return;
    const field = event.target;
    if (field.dataset.nagiInput === 'tempo' && TEMPOS.some(item => item.value === Number(field.value))) {
      draft.duration = Number(field.value);
      refreshPreview();
    } else if (field.dataset.nagiInput === 'loop') {
      draft.loop = field.checked;
      refreshPreview();
    }
  }

  function refresh() {
    if (!active) return;
    root.dataset.nagiTheme = getTheme();
    refreshPreview();
    refreshMark();
  }

  const onReducedMotion = () => { if (active) refreshPreview(); };
  root.addEventListener('click', onClick);
  root.addEventListener('change', onChange);
  reducedMotion?.addEventListener('change', onReducedMotion);
  return {
    render,
    refresh,
    leave() { active = false; root.classList.remove('nagi-page'); delete root.dataset.nagiTheme; },
    destroy() { active = false; root.classList.remove('nagi-page'); delete root.dataset.nagiTheme; root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); reducedMotion?.removeEventListener('change', onReducedMotion); }
  };
}
