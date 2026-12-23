import { renderChibi } from '../lib/chibi.js';
import { ORDER_STEPS, createOrderStory, renderOrderStory } from '../lib/stories.js';
import { SCENE_PROJECTS, SCENE_STATES, getSceneDefaults, renderScene, sceneToHTML, sceneToReact } from '../lib/scenes.js';
import { copyText, downloadText, downloadSVG } from '../lib/export.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PROJECT_ACCENTS = { restaurant:'#9A431C', garden:'#246747', code:'#5B4FC7', store:'#315D99' };
const DARK_ACCENTS = { restaurant:'#F3B994', garden:'#92D2AD', code:'#B8AAFA', store:'#A7C4ED' };
const EVENT_LABELS = { 'order.received':'Đã nhận đơn', 'kitchen.started':'Bếp bắt đầu chuẩn bị', 'order.ready':'Đơn sẵn sàng', reset:'Đã đặt lại mô phỏng' };
const STORY_CODE = `import { mountOrderStory } from './h2t-motion/stories.js';

const story = mountOrderStory(document.querySelector('#order-scene'));

// Chỉ gọi sau khi hệ thống xác nhận từng sự kiện thật.
story.dispatch('order.received', { orderId: 'H2T-001', dishCount: 12 });
story.dispatch('kitchen.started');
story.dispatch('order.ready');

// Khi chuyển sang đơn khác:
story.dispatch('reset');`;
const SCENE_CODE = `import { mountScene } from './h2t-motion/scenes.js';

const scene = mountScene(document.querySelector('#empty-state'), {
  project: 'restaurant', state: 'empty',
  onAction: () => openCreateOrderForm()
});

// Cập nhật theo kết quả thực tế của ứng dụng.
scene.update({ state: 'loading' });
// scene.update({ state: 'success' });
// scene.destroy();`;

export function createWorkbench({ root, ui, notify, getTheme, getMotion }) {
  let activePage = null;
  const order = createOrderStory();
  const draft = { orderId:'H2T-001', dishCount:12 };
  let history = [];
  let scene = { project:'restaurant', state:'empty', ...getSceneDefaults('restaurant','empty'), color:PROJECT_ACCENTS.restaurant, animate:true };
  let sceneTheme = null;
  let customSceneColor = false;
  let codeFormat = 'html';
  const q = selector => root.querySelector(selector);
  const currentAccent = () => customSceneColor ? scene.color : ((sceneTheme || getTheme())==='dark'?DARK_ACCENTS:PROJECT_ACCENTS)[scene.project];
  const options = () => ({...scene, color:customSceneColor?scene.color:undefined, theme:sceneTheme || getTheme(), animate:scene.animate && getMotion()});
  const orderOptions = () => ({...order.getState(), ...(order.getState().status==='idle'?draft:{}), theme:getTheme(), animate:getMotion(), size:680});
  const optionList = (items, selected) => items.map(item=>`<option value="${esc(item.id)}" ${item.id===selected?'selected':''}>${esc(item.label||item.name)}</option>`).join('');
  const codeBox = (id, text) => `<div class="wb-code"><button class="icon-button" data-wb="copy-example" data-example="${id}" aria-label="Sao chép ví dụ">${ui('copy')}</button><pre><code>${esc(text)}</code></pre></div>`;
  const heading = (title, description, action='') => `<div class="page-heading"><div><h1>${title}</h1><p>${description}</p></div>${action?`<div class="heading-actions">${action}</div>`:''}</div>`;
  const kitLink = `<a class="button" href="./downloads/h2t-motion-kit.zip" download>${ui('download')} Tải bộ tích hợp</a>`;

  function renderStory() {
    activePage='stories';
    const current=order.getState();
    const active=current.status!=='idle';
    root.innerHTML=heading('Mập trong bếp','Thử chuyển động theo từng bước chuẩn bị đơn hàng.',kitLink)+`
      <div class="wb-context"><span>H2T Restaurant</span><span>Cơm Tấm Ông Mập</span></div>
      <div class="wb-story-layout">
        <section class="wb-panel wb-story-panel" aria-label="Câu chuyện chuẩn bị đơn hàng">
          <div class="wb-panel-header"><h2>Từ phiếu đặt đến khay cơm</h2><span class="wb-demo-label">Mô phỏng</span></div>
          <div class="wb-story-art" id="wb-story-art">${renderOrderStory(current.status,orderOptions())}</div>
          <div class="wb-story-toolbar"><p id="wb-story-status" role="status">${esc(ORDER_STEPS.find(item=>item.id===current.status)?.description || 'Sẵn sàng nhận một đơn mới')}</p><button class="button small" data-wb="story-replay">${ui('refresh')} Phát lại cảnh</button></div>
          <ol class="wb-step-list" aria-label="Tiến độ mô phỏng">${['received','preparing','ready'].map((id,index)=>{const position=['idle','received','preparing','ready'].indexOf(current.status)-1;return `<li class="${index===position?'current':index<position?'complete':''}" ${index===position?'aria-current="step"':''}><span class="wb-step-dot" aria-hidden="true">${index<position?ui('check'):''}</span><span>${esc(({received:'Nhận đơn',preparing:'Chuẩn bị',ready:'Sẵn sàng'})[id])}</span></li>`;}).join('')}</ol>
        </section>
        <aside class="wb-panel wb-event-panel" aria-label="Điều khiển tình huống">
          <div class="wb-panel-header"><h2>Thử tình huống</h2></div>
          <div class="wb-panel-body">
            <div class="form-field"><label for="wb-order-id">Mã đơn mẫu</label><input id="wb-order-id" type="text" maxlength="24" value="${esc(active?current.orderId:draft.orderId)}" ${active?'disabled':''}></div>
            <div class="form-field"><label for="wb-dish-count">Số phần cơm</label><input id="wb-dish-count" type="number" min="1" max="500" step="1" value="${active?current.dishCount:draft.dishCount}" ${active?'disabled':''}></div>
            <div class="wb-events">
              <button class="button ${current.status==='idle'?'primary':''}" data-wb="story-event" data-event="order.received" ${current.status!=='idle'?'disabled':''}>${ui('box')} Nhận đơn mới</button>
              <button class="button ${current.status==='received'?'primary':''}" data-wb="story-event" data-event="kitchen.started" ${current.status!=='received'?'disabled':''}>${ui('play')} Bắt đầu chuẩn bị</button>
              <button class="button ${current.status==='preparing'?'primary':''}" data-wb="story-event" data-event="order.ready" ${current.status!=='preparing'?'disabled':''}>${ui('check')} Đánh dấu sẵn sàng</button>
            </div>
            <div class="wb-inline-actions"><button class="text-button" data-wb="story-reset">${ui('refresh')} Đặt lại</button><button class="text-button" data-wb="story-svg">${ui('download')} SVG cảnh này</button></div>
            <p class="wb-help">Mỗi nút mô phỏng một sự kiện. Khi tích hợp, ứng dụng của ní quyết định lúc chuyển bước.</p>
          </div>
        </aside>
      </div>
      <div class="wb-story-bottom"><section class="wb-panel"><div class="wb-panel-header"><h2>Sự kiện vừa thử</h2><span class="tiny-label">${history.length} sự kiện</span></div><ol class="wb-history">${history.length?history.slice().reverse().map((entry,index)=>`<li><span>${esc(entry.label)}</span><span class="wb-history-code">${esc(entry.event)}</span></li>`).join(''):'<li class="wb-help">Bấm “Nhận đơn mới” để bắt đầu</li>'}</ol></section><section class="wb-panel wb-integration"><h2>Dùng trong project</h2><p>Bộ tích hợp có thư viện, cảnh SVG và trang demo. Có thể phát lại một cảnh; tiến độ chỉ đổi khi nhận sự kiện.</p><details><summary>Xem cách gắn sự kiện</summary>${codeBox('story',STORY_CODE)}</details></section></div>`;
  }

  function refreshScenePreview() {
    const preview=q('#wb-scene-preview');if(!preview)return;
    preview.innerHTML=renderScene(options());
    root.querySelectorAll('[data-wb="scene-theme"]').forEach(el=>{const selected=el.dataset.theme===(sceneTheme||getTheme());el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected));});
    const colorInput=q('#wb-scene-color');if(colorInput)colorInput.value=currentAccent();
    const feedback=q('#wb-scene-feedback');if(feedback)feedback.textContent=scene.actionLabel.trim()?'Bấm nút trong khung để thử hành động mẫu':'Khung này không có nút thao tác';
    const code=q('#wb-scene-code');if(code)code.value=codeFormat==='react'?sceneToReact(options(),'H2TStateScene'):sceneToHTML(options());
    const label=q('#wb-scene-caption');if(label)label.textContent=`${SCENE_PROJECTS.find(p=>p.id===scene.project)?.name} · ${SCENE_STATES.find(s=>s.id===scene.state)?.label}`;
  }
  function resetSceneCopy() {
    scene={...scene,...getSceneDefaults(scene.project,scene.state),color:PROJECT_ACCENTS[scene.project]};customSceneColor=false;
  }
  function renderScenes() {
    activePage='scenes';
    root.innerHTML=heading('Khung trạng thái','Chibi, câu chữ và nút thao tác trong một khung dùng lại được.',kitLink)+`
      <div class="wb-scene-layout">
        <section class="wb-panel wb-scene-canvas" aria-label="Xem trước khung trạng thái">
          <div class="wb-panel-header"><span id="wb-scene-caption"></span><div class="wb-theme-switch" role="group" aria-label="Nền xem trước"><button data-wb="scene-theme" data-theme="light" class="icon-button ${(sceneTheme||getTheme())==='light'?'active':''}" aria-label="Xem khung nền sáng" aria-pressed="${(sceneTheme||getTheme())==='light'}">${ui('sun')}</button><button data-wb="scene-theme" data-theme="dark" class="icon-button ${(sceneTheme||getTheme())==='dark'?'active':''}" aria-label="Xem khung nền tối" aria-pressed="${(sceneTheme||getTheme())==='dark'}">${ui('moon')}</button></div></div>
          <div class="wb-scene-preview" id="wb-scene-preview"></div>
          <div class="wb-scene-feedback" role="status" id="wb-scene-feedback">Bấm nút trong khung để thử hành động mẫu</div>
        </section>
        <aside class="wb-panel wb-scene-editor" aria-label="Chỉnh nội dung khung trạng thái">
          <div class="wb-panel-header"><h2>Nội dung & giao diện</h2><span class="tiny-label">${SCENE_PROJECTS.length*SCENE_STATES.length} mẫu</span></div>
          <div class="wb-panel-body">
            <div class="wb-form-pair"><div class="form-field"><label for="wb-scene-project">Project</label><div class="select-wrap"><select id="wb-scene-project">${optionList(SCENE_PROJECTS,scene.project)}</select></div></div><div class="form-field"><label for="wb-scene-state">Trạng thái</label><div class="select-wrap"><select id="wb-scene-state">${optionList(SCENE_STATES,scene.state)}</select></div></div></div>
            <div class="form-field"><label for="wb-scene-title">Tiêu đề</label><input id="wb-scene-title" type="text" maxlength="100" value="${esc(scene.title)}"></div>
            <div class="form-field"><label for="wb-scene-description">Lời nhắn</label><textarea id="wb-scene-description" rows="3" maxlength="320">${esc(scene.description)}</textarea></div>
            <div class="form-field"><label for="wb-scene-action">Nhãn nút</label><input id="wb-scene-action" type="text" maxlength="48" value="${esc(scene.actionLabel)}"><small>Để trống nếu trạng thái không cần nút</small></div>
            <div class="wb-form-pair"><div class="form-field"><label for="wb-scene-color">Màu nhấn</label><input type="color" id="wb-scene-color" value="${currentAccent()}" aria-label="Màu nhấn khung trạng thái"></div><div class="form-field wb-motion-field"><label for="wb-scene-motion">Chuyển động</label><button id="wb-scene-motion" class="toggle ${scene.animate?'on':''}" data-wb="scene-motion" role="switch" aria-checked="${scene.animate}" aria-label="Chuyển động khung trạng thái"></button></div></div>
            <button class="text-button" data-wb="scene-defaults">${ui('refresh')} Khôi phục mẫu</button>
          </div>
        </aside>
      </div>
      <section class="wb-panel wb-export-panel" aria-label="Xuất khung trạng thái"><div><h2>Mang khung này vào project</h2><p>HTML để xem độc lập; React nhận hành động qua <code>onAction</code>.</p></div><div class="wb-export-actions"><button class="button primary" data-wb="scene-download" data-format="html">${ui('download')} Tải HTML</button><button class="button" data-wb="scene-download" data-format="react">${ui('code')} Tải React</button><button class="button" data-wb="scene-json">Cấu hình JSON</button></div><details class="wb-code-details"><summary>Xem và sao chép mã</summary><div class="wb-code-toolbar"><div class="export-tabs" role="group" aria-label="Ngôn ngữ mã khung"><button class="export-tab ${codeFormat==='html'?'active':''}" data-wb="scene-code-format" data-format="html" aria-pressed="${codeFormat==='html'}">HTML</button><button class="export-tab ${codeFormat==='react'?'active':''}" data-wb="scene-code-format" data-format="react" aria-pressed="${codeFormat==='react'}">React JSX</button></div><button class="button small" data-wb="scene-copy">${ui('copy')} Sao chép</button></div><textarea class="export-code" id="wb-scene-code" readonly spellcheck="false" aria-label="Mã khung trạng thái"></textarea></details></section>
      <details class="wb-module-help"><summary>Tích hợp bằng JavaScript thuần</summary>${codeBox('scene',SCENE_CODE)}</details>`;
    refreshScenePreview();
  }

  function renderDesign() {
    activePage='design';
    const brands=[
      {id:'restaurant',name:'H2T Restaurant',character:'map',role:'Mập · Chăm chút từng phần cơm',description:'Ấm áp, rõ việc, gần gũi với bếp. Dùng phiếu đặt, khay cơm và dụng cụ nấu làm chi tiết nhận diện.'},
      {id:'garden',name:'H2T Smart Garden',character:'mam',role:'Mầm · Người chăm khu vườn',description:'Nhẹ nhàng và quan sát kỹ. Cây, giọt nước và cảm biến giúp diễn đạt đúng trạng thái thiết bị.'},
      {id:'code',name:'H2T Code Manager',character:'luna',role:'Luna · Người bạn cùng làm việc',description:'Chính xác, tập trung và bình tĩnh. Laptop, dòng lệnh và nhánh công việc xuất hiện trong nội dung.'},
      {id:'store',name:'H2T Digital Store',character:'bot',role:'Bot · Chu đáo từng đơn hàng',description:'Gọn gàng, tin cậy và nhanh nhẹn. Phiếu nhận, hộp hàng và tiến độ giao thể hiện từng bước xử lý.'}
    ];
    root.innerHTML=heading('Quy chuẩn H2T','Một ngôn ngữ thiết kế chung, có cá tính riêng cho từng sản phẩm.',`<a class="button primary" href="./downloads/h2t-design-system.zip" download>${ui('download')} Tải bộ quy chuẩn</a>`)+`
      <section class="wb-brand-intro"><div><h2>Màu sắc thuộc về nội dung</h2><p>Nền, chữ và điều khiển dùng một hệ trung tính. Icon, nhân vật và dữ liệu thật tạo điểm nhấn của mỗi project.</p></div><div class="wb-neutral-ramp" aria-label="Thang màu trung tính"><span style="--tone:#fafafa"></span><span style="--tone:#e5e5e7"></span><span style="--tone:#96969d"></span><span style="--tone:#535359"></span><span style="--tone:#202023"></span></div></section>
      <div class="wb-brand-grid">${brands.map(b=>`<article class="wb-brand-card"><div class="wb-brand-art">${renderChibi(b.character,'welcome',{size:112,animate:false})}<div><h2>${b.name}</h2><p>${b.role}</p><span class="wb-color-sample"><span style="background:${PROJECT_ACCENTS[b.id]}"></span><code>${PROJECT_ACCENTS[b.id]}</code></span></div></div><p>${b.description}</p><a class="text-button" href="#scenes/${b.id}">Thử khung trạng thái ${ui('layers')}</a></article>`).join('')}</div>
      <section class="wb-foundations"><h2>Nền tảng dùng chung</h2><div class="wb-foundation-grid"><article><h3>Chữ dễ đọc</h3><p>Nội dung 16 px, điều khiển từ 14 px. Tiêu đề ngắn, chữ tiếng Việt đủ dấu và nhãn mô tả đúng hành động.</p><div class="wb-type-example"><strong>Đơn đã sẵn sàng</strong><span>Xem chi tiết để bàn giao</span></div></article><article><h3>Nét và khoảng cách</h3><p>Khoảng cách theo bước 4 px. Icon điều khiển cùng độ dày; vùng chạm từ 44 px. Hình vẽ vẫn rõ khi thu nhỏ.</p><div class="wb-icon-specimen">${ui('box')}${ui('check')}${ui('folder')}${ui('heart')}</div></article><article><h3>Chuyển động đúng lúc</h3><p>Phản hồi khi thao tác hoặc khi dữ liệu đổi. Người dùng có thể giảm chuyển động; kết quả luôn được diễn đạt bằng chữ.</p><div class="wb-motion-specimen"><span>Nhận sự kiện</span>${ui('check')}<span>Đổi trạng thái</span></div></article></div></section>
      <section class="wb-panel h2t-design-guide"><div><h2>Design Edition</h2><p>Quy chuẩn thiết kế dành cho coding agent, kết hợp H2T, Unslop và cấu trúc Awesome DESIGN.md.</p></div><div class="h2t-design-principles"><article><h3>Linear · Chính xác</h3><p>Điều hướng gọn, trạng thái rõ.</p></article><article><h3>Vercel · Trung tính</h3><p>Khung công cụ nhường chỗ cho nội dung.</p></article><article><h3>Storybook · Thư viện</h3><p>Mẫu tương tác là trung tâm.</p></article></div><div class="wb-export-actions"><a class="button primary" href="./design-system/DESIGN.md" download>Tải DESIGN.md</a><a class="button" href="https://github.com/VoltAgent/awesome-design-md" target="_blank" rel="noopener noreferrer">Nguồn tham khảo</a></div></section><section class="wb-panel wb-design-downloads"><div><h2>Trong bộ quy chuẩn</h2><p>Token CSS và JSON, hướng dẫn nhận diện, câu chữ và chuyển động. Có thể dùng cùng Unslop trong các project H2T.</p></div><div class="wb-export-actions"><a class="button" href="./design-system/h2t-tokens.css" download>${ui('download')} Token CSS</a><a class="button" href="./design-system/tokens.json" download>Token JSON</a><a class="button" href="./design-system/README.md" download>Hướng dẫn</a></div></section>`;
  }

  async function onClick(event) {
    if(!activePage)return;
    const sceneButton=event.target.closest('[data-h2t-scene-action]');
    if(sceneButton&&activePage==='scenes'){
      const feedback=q('#wb-scene-feedback');if(feedback)feedback.textContent=`Đã thử “${scene.actionLabel}”. Gắn onAction để mở chức năng tương ứng trong project.`;
      return;
    }
    const button=event.target.closest('[data-wb]');if(!button||!root.contains(button))return;
    const action=button.dataset.wb;
    try {
      if(action==='story-event'){
        const payload=button.dataset.event==='order.received'?{orderId:draft.orderId.trim()||'H2T-001',dishCount:draft.dishCount}:{};
        order.dispatch(button.dataset.event,payload);history.push({event:button.dataset.event,label:EVENT_LABELS[button.dataset.event]});history=history.slice(-8);renderStory();
        const next=q('.wb-events .primary');if(next)next.focus();else q('[data-wb="story-reset"]')?.focus();
      } else if(action==='story-reset'){order.dispatch('reset');history=[];renderStory();q('#wb-order-id')?.focus();}
      else if(action==='story-replay'){q('#wb-story-art').innerHTML=renderOrderStory(order.getState().status,orderOptions());}
      else if(action==='story-svg'){downloadSVG(renderOrderStory(order.getState().status,orderOptions()),`h2t-map-${order.getState().status}.svg`);notify('Đã tạo SVG cảnh hiện tại.');}
      else if(action==='copy-example'){const ok=await copyText(button.dataset.example==='story'?STORY_CODE:SCENE_CODE);notify(ok?'Đã sao chép ví dụ.':'Chọn đoạn mã để sao chép trực tiếp.');}
      else if(action==='scene-theme'){sceneTheme=button.dataset.theme;root.querySelectorAll('[data-wb="scene-theme"]').forEach(el=>{el.classList.toggle('active',el.dataset.theme===sceneTheme);el.setAttribute('aria-pressed',String(el.dataset.theme===sceneTheme));});refreshScenePreview();}
      else if(action==='scene-motion'){scene.animate=!scene.animate;button.classList.toggle('on',scene.animate);button.setAttribute('aria-checked',String(scene.animate));refreshScenePreview();}
      else if(action==='scene-defaults'){resetSceneCopy();renderScenes();q('#wb-scene-title')?.focus();}
      else if(action==='scene-code-format'){codeFormat=button.dataset.format;root.querySelectorAll('[data-wb="scene-code-format"]').forEach(el=>{el.classList.toggle('active',el.dataset.format===codeFormat);el.setAttribute('aria-pressed',String(el.dataset.format===codeFormat));});refreshScenePreview();}
      else if(action==='scene-copy'){const text=codeFormat==='react'?sceneToReact(options(),'H2TStateScene'):sceneToHTML(options());const ok=await copyText(text);if(!ok){q('#wb-scene-code').focus();q('#wb-scene-code').select();}notify(ok?'Đã sao chép mã khung.':'Chọn và sao chép mã trong ô bên dưới.');}
      else if(action==='scene-download'){const react=button.dataset.format==='react';downloadText(`h2t-${scene.project}-${scene.state}.${react?'jsx':'html'}`,react?sceneToReact(options(),'H2TStateScene'):sceneToHTML(options()),react?'text/javascript':'text/html');notify(`Đã tạo khung ${react?'React':'HTML'} theo nội dung vừa chỉnh.`);}
      else if(action==='scene-json'){downloadText(`h2t-${scene.project}-${scene.state}.json`,JSON.stringify({schema:'h2t.scene',version:1,options:options()},null,2),'application/json');notify('Đã tạo cấu hình khung trạng thái.');}
    } catch(error){notify(error.message||'Chưa hoàn tất được thao tác.','warning');}
  }
  function onInput(event) {
    if(!activePage)return;const el=event.target;
    if(el.id==='wb-order-id'){draft.orderId=el.value.slice(0,24);q('#wb-story-art').innerHTML=renderOrderStory('idle',orderOptions());}
    if(el.id==='wb-dish-count'){const n=Number(el.value);draft.dishCount=Number.isFinite(n)?Math.min(500,Math.max(1,Math.round(n))):1;q('#wb-story-art').innerHTML=renderOrderStory('idle',orderOptions());}
    const fields={'wb-scene-title':'title','wb-scene-description':'description','wb-scene-action':'actionLabel','wb-scene-color':'color'};
    if(fields[el.id]){scene[fields[el.id]]=el.value;if(el.id==='wb-scene-color')customSceneColor=true;refreshScenePreview();}
  }
  function onChange(event) {
    const el=event.target;if(activePage!=='scenes')return;
    if(el.id==='wb-scene-project'){scene.project=el.value;window.history.replaceState(null,'','#scenes/'+scene.project);resetSceneCopy();renderScenes();q('#wb-scene-project')?.focus();}
    if(el.id==='wb-scene-state'){scene.state=el.value;resetSceneCopy();renderScenes();q('#wb-scene-state')?.focus();}
  }
  root.addEventListener('click',onClick);root.addEventListener('input',onInput);root.addEventListener('change',onChange);
  return {
    render(page){activePage=page;if(page==='stories')renderStory();else if(page==='scenes'){const requested=location.hash.split('/')[1];if(SCENE_PROJECTS.some(p=>p.id===requested)&&requested!==scene.project){scene.project=requested;resetSceneCopy();}renderScenes();}else if(page==='design')renderDesign();},
    refresh(){if(activePage==='stories'){q('#wb-story-art').innerHTML=renderOrderStory(order.getState().status,orderOptions());}else if(activePage==='scenes'){refreshScenePreview();}},
    leave(){activePage=null;}
  };
}
