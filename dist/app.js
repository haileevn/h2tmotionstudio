import {createGpuStudio} from './features/gpu-studio.js';
import {createComposerStudio} from './features/composer-studio.js';
import {createFluidStudio} from './features/fluid-studio.js';
import {createTimelineStudio} from './features/timeline-studio.js';
import {createForgeStudio} from './features/forge-studio.js';
import { createAuraStudio } from './features/aura-studio.js';
import { SERIES_II_FAMILIES } from './lib/series-ii.js';
import { createWorkbench } from './features/workbench.js';
import { createNagiStudio } from './features/nagi-studio.js?v=1.6.1';
import { NAGI_STATES } from './lib/nagi.js?v=2.0.1';
import { SIGNATURE_ICONS, SIGNATURE_ANIMATIONS, renderSignatureIcon } from './lib/signature.js';
import { PREMIUM_ICONS, PREMIUM_ANIMATIONS, renderPremiumIcon } from './lib/premium.js';
import { ICONS, ICON_CATEGORIES, ANIMATION_PRESETS, renderIcon } from './lib/icons.js';
import { CHARACTERS, CHIBI_STATES, renderChibi } from './lib/chibi.js';
import { copyText, downloadSVG, downloadPNG, downloadText, downloadZip, toReact, toHTML } from './lib/export.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const validColor = value => /^#[\da-f]{6}$/i.test(String(value));
const clamp = (v, min, max) => Math.min(max, Math.max(min, Number(v) || min));
const shortName = char => char.name.replace('H2T ', '');
const iconMap = new Map(ICONS.map(i => [i.id, i]));
const charMap = new Map(CHARACTERS.map(c => [c.id, c]));
const stateMap = new Map(CHIBI_STATES.map(s => [s.id, s]));
const ALL_ASSETS = [
  ...['classic','fun'].flatMap(variant => ICONS.map(i => ({key:`icon:${variant}:${i.id}`,kind:'icon',id:i.id,variant,name:i.name,label:i.label,category:i.category,tags:i.tags}))),
  ...SIGNATURE_ICONS.map(i => ({key:`icon:signature:${i.id}`,kind:'icon',id:i.id,variant:'signature',name:i.name,label:i.label,category:i.category,tags:[...(i.tags||[]),'h2t','signature','classic','nhận diện']})),
  ...PREMIUM_ICONS.map(i => ({key:`icon:premium:${i.id}`,kind:'icon',id:i.id,variant:'premium',name:i.name,label:i.label,category:i.category,tags:[...(i.tags||[]),'h2t','premium','mềm mại','uyển chuyển','nhận diện']})),
  ...Object.entries(SERIES_II_FAMILIES).flatMap(([variant,family]) => family.icons.map(i => ({key:`icon:${variant}:${i.id}`,kind:'icon',id:i.id,variant,name:i.name,label:i.label,category:'series-ii',tags:[family.name,'collection ii','signature','h2t']}))),
  ...CHARACTERS.flatMap(c => CHIBI_STATES.map(s => ({key:`chibi:${c.id}:${s.id}`,kind:'chibi',id:c.id,state:s.id,name:`${shortName(c)} · ${s.label}`,label:s.label,category:c.id,tags:[c.name,c.role,c.description,s.label,s.description,'chibi','mascot']})))
];
const assetMap = new Map(ALL_ASSETS.map(a => [a.key,a]));
const deletedPresets = new Map();
const SERIES_II_ARCHIVE = 'h2t-signature-series-ii.zip';
const OUTLINE_FAMILIES = {
  ...Object.fromEntries(Object.entries(SERIES_II_FAMILIES).map(([id,family])=>[id,{...family,archive:SERIES_II_ARCHIVE}])),
  signature:{icons:SIGNATURE_ICONS,animations:SIGNATURE_ANIMATIONS,render:renderSignatureIcon,name:'H2T Classic Signature',shortName:'Signature',strokeWidth:1.8,duration:640,tempos:[420,640,900],archive:'h2t-classic-signature.zip'},
  premium:{icons:PREMIUM_ICONS,animations:PREMIUM_ANIMATIONS,render:renderPremiumIcon,name:'H2T Premium',shortName:'Premium',strokeWidth:1.65,duration:800,tempos:[600,800,1100],archive:'h2t-premium.zip'}
};
const OUTLINE_PALETTE = ['#202023','#5B4FC7','#9A431C','#246747','#315D99','#eeeeef'];
const PALETTE = ['#8170e8','#e3a15b','#6faf9e','#e29aac','#719bc7','#49445e'];
const CHARACTER_SECONDARY = {buddy:'#B7A6F0',luna:'#DCC3F2',bot:'#DBD4F1',mam:'#CAEBD0',map:'#F9D4A8',miu:'#FFE8BD'};
const STATE_ICONS = {welcome:'smile',happy:'smile',success:'check',loading:'refresh',empty:'box',error:'close',offline:'offline',thinking:'message',sleep:'moon',warning:'warning',working:'code',celebrate:'star'};
const MESSAGES = {welcome:'Xin chào, ní! Cùng tạo điều hay nhé.',happy:'Hôm nay thật tuyệt!',success:'Xong rồi! Mọi thứ đã sẵn sàng.',loading:'Chờ chút nha, mình đang xử lý…',empty:'Chưa có gì ở đây. Bắt đầu thôi!',error:'Có chút trục trặc. Thử lại nhé.',offline:'Mất kết nối rồi. Mình đợi ní nhé.',thinking:'Để mình suy nghĩ một chút…',sleep:'Nghỉ một chút, rồi mình tiếp tục.',warning:'Có một điều cần ní kiểm tra.',working:'Đang tập trung làm việc nè.',celebrate:'Làm được rồi! Cùng ăn mừng thôi.'};
const PROJECTS = [
  {id:'restaurant',name:'H2T Restaurant',subtitle:'Cơm Tấm Ông Mập',description:'Từ nhận đơn đến lên món: một đầu bếp nhỏ đồng hành trong từng bước phục vụ.',character:'map',color:'#e59b70',bg:'#fff1e4',category:'food',icons:['chef','bowl','coffee','rice','utensils','cooking','receipt','cart','calendar','clock','truck','check'],states:['welcome','working','loading','success','warning','celebrate'],tags:['Đơn hàng','Nhà bếp','Lịch đặt'],message:'Bếp đang chuẩn bị món cho ní!'},
  {id:'garden',name:'H2T Smart Garden',subtitle:'Khu vườn thông minh',description:'Mầm theo dõi khu vườn: tưới cây, cảm biến và những lời nhắc chăm sóc dịu dàng.',character:'mam',color:'#71ae93',bg:'#edf7ee',category:'iot',icons:['leaf','plant','water','bluetooth','wifi','plug','thermometer','sun','cloud','power','lightbulb','bell'],states:['welcome','working','success','warning','offline','sleep'],tags:['Tưới cây','ESP32','Cảm biến'],message:'Cây đang lớn lên từng ngày, ní ơi.'},
  {id:'code',name:'H2T Code Manager',subtitle:'Góc làm việc của developer',description:'Luna cùng ní code, build và deploy. Mỗi trạng thái kỹ thuật đều dễ hiểu hơn.',character:'luna',color:'#aa83d8',bg:'#f0eafa',category:'dev',icons:['code','terminal','branch','database','server','bug','folder','file','cloud','rocket','check','shield'],states:['welcome','working','thinking','loading','error','success'],tags:['Code','Git','Deploy'],message:'Cùng biến ý tưởng thành sản phẩm nhé!'},
  {id:'store',name:'H2T Digital Store',subtitle:'Dịch vụ số & tự động hóa',description:'Bot giúp hành trình mua hàng thân thiện hơn: chọn dịch vụ, thanh toán và nhận hàng.',character:'bot',color:'#799dc4',bg:'#edf2fc',category:'commerce',icons:['store','bag','cart','wallet','credit-card','qr-code','gift','package','message','users','check','lock'],states:['welcome','thinking','loading','success','offline','celebrate'],tags:['Telegram','VietQR','Giao hàng'],message:'Đơn hàng đã sẵn sàng để xử lý!'}
];

function readStore(key, fallback) { try { const value = localStorage.getItem(`h2t-motion:${key}`); return value ? JSON.parse(value) : fallback; } catch { return fallback; } }
function writeStore(key,value) { try { localStorage.setItem(`h2t-motion:${key}`,JSON.stringify(value)); return true; } catch { toast('Trình duyệt chưa lưu được thay đổi. Ní có thể xuất bản sao JSON.','warning'); return false; } }
const savedSettings = readStore('settings', {});
const settings = savedSettings && typeof savedSettings === 'object' ? savedSettings : {};
const savedFavorites = readStore('favorites', []);
const savedPresets = readStore('presets', []);
const state = {
  page:'library',pack:'classic',category:'all',query:'',sort:'default',limit:30,density:settings.density==='roomy'?'roomy':'compact',
  outlineColorAuto:true,
  selected:'icon:classic:bell',motion:settings.motion!==false,theme:settings.theme==='dark'?'dark':'light',
  favorites:new Set(Array.isArray(savedFavorites)?savedFavorites.filter(k => assetMap.has(k)):[]),
  presets:Array.isArray(savedPresets)?savedPresets.slice(0,100).map(sanitizePreset).filter(Boolean):[],
  collectionTab:'favorites',favoritePack:'all',dialogSource:'selected',exportTab:'svg',
  controls:{color:'#8170e8',secondary:'#cbb8f2',size:64,strokeWidth:1.8,duration:900,animation:'auto',loop:true,trigger:'auto'},
  studio:{character:'buddy',state:'welcome',color:'#8B78E6',secondary:'#B7A6F0',accessory:'default',duration:1200,size:200,loop:true,bg:'light',message:MESSAGES.welcome}
};

const UI_PATHS = {
  nagi:'<path d="M13.5 4c4-3 8 0 6 4.5-1.3 2.6-5.8 3.7-8.9 5.4-2.7 1.4-5.8 3.6-4.6 5.1 1.1 1.4 5.3.7 8.5.5H21M14 8h.01M8 14l2 2M11 12l2 2"/>',
  flow:'<path d="M3 9c3-6 6 6 10 0s6-4 8-2M3 15c3-6 6 6 10 0s6-4 8-2"/>',
  sliders:'<path d="M4 6h16M4 12h16M4 18h16M9 3v6M15 9v6M8 15v6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M8 9h.01M16 9h.01"/>',
  heart:'<path d="M20.6 4.6a5.5 5.5 0 0 0-7.8 0l-.8.8-.8-.8a5.5 5.5 0 0 0-7.8 7.8L12 21l8.6-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  moon:'<path d="M21 12.8A9 9 0 0 1 11.2 3 9 9 0 1 0 21 12.8Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  play:'<path d="m8 4 12 8-12 8Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
  check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4"/>',
  expand:'<path d="M15 3h6v6M21 3l-7 7M9 21H3v-6m0 6 7-7"/>',
  refresh:'<path d="M20 7v5h-5M4 17v-5h5M5.4 7.6a8 8 0 0 1 13.2-2L20 7M4 17l1.4 1.4a8 8 0 0 0 13.2-2"/>',
  cursor:'<path d="m4 3 6 18 3-7 7-3L4 3Z"/>',
  folder:'<path d="M3 7V5a1 1 0 0 1 1-1h6l2 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01"/>',
  box:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm-9 5 9 5 9-5M12 12v10M7 4.8l10 5.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/>',
  upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 17v4h16v-4"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  warning:'<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3h.01"/>',
  offline:'<path d="m3 3 18 18M8.5 8.5A10 10 0 0 1 21 9M3 9a10 10 0 0 1 2-1.5M7 13a7 7 0 0 1 7-1.5M12 18h.01"/>',
  message:'<path d="M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5Z"/><path d="M7 10h10M7 14h6"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>'
};
function ui(name, extra='') { return `<span class="ui-icon ${extra}"><svg viewBox="0 0 24 24" aria-hidden="true">${UI_PATHS[name]||UI_PATHS.grid}</svg></span>`; }
function hydrateIcons(root=document) { $$('.ui-icon[data-icon]',root).forEach(el=>{el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${UI_PATHS[el.dataset.icon]||UI_PATHS.grid}</svg>`;}); }
function toast(message,type='check') { const el=document.createElement('div'); el.className='toast'; el.innerHTML=ui(type)+`<span>${escape(message)}</span>`; $('#toast-region').append(el); setTimeout(()=>el.remove(),4500); }
function saveSettings(){writeStore('settings',{theme:state.theme,motion:state.motion,density:state.density});}
function updateTheme(){document.documentElement.dataset.theme=state.theme;document.body.classList.toggle('motion-off',!state.motion);const b=$('#motion-toggle');b.setAttribute('aria-pressed',String(state.motion));b.setAttribute('aria-label',state.motion?'Tắt chuyển động':'Bật chuyển động');b.innerHTML=ui(state.motion?'play':'pause');}
function renderNav(){
  const items=[['library','grid','Thư viện'],['signature','sliders','H2T Signature'],['premium','flow','H2T Premium'],['elite','layers','Collection II'],['aura','layers','Collection III · Aura'],['forge','code','Shader Forge'],['fluid','flow','Fluid Lab'],['timeline','sliders','Timeline'],['composer','layers','Node Composer'],['gpu','flow','GPU Dynamics'],['nagi','nagi','H2T Nagi'],['fun','smile','Icon vui nhộn'],['studio','layers','Chibi Studio'],['stories','play','Mập trong bếp'],['scenes','box','Khung trạng thái'],['design','settings','Quy chuẩn H2T'],['collections','heart','Bộ sưu tập'],['developer','code','Developer Hub']];
  $('#main-nav').innerHTML=items.map(([page,icon,label])=>`<a class="nav-item ${(state.page===page||(page==='elite'&&Object.hasOwn(SERIES_II_FAMILIES,state.page)))?'active':''}" href="#${page}" ${(state.page===page||(page==='elite'&&Object.hasOwn(SERIES_II_FAMILIES,state.page)))?'aria-current="page"':''}>${ui(icon)}<span>${label}</span>${page==='collections'?`<span class="nav-count">${state.favorites.size}</span>`:page==='studio'?`<span class="nav-count">${CHARACTERS.length}</span>`:''}</a>`).join('');
  $('#project-nav').innerHTML=PROJECTS.map(p=>`<a class="nav-item project-nav-item ${state.page==='projects'&&location.hash.endsWith(p.id)?'active':''}" href="#projects/${p.id}"><span class="project-dot" style="--project-color:${p.color}"></span><span>${p.name.replace('H2T ','')}</span></a>`).join('');
  $('#page-breadcrumb').textContent=({gpu:'GPU Dynamics',composer:'Node Composer',fluid:'Fluid Lab',timeline:'Timeline',forge:'Shader Forge',aura:'H2T Aura',library:'Thư viện',signature:'H2T Signature',premium:'H2T Premium',nagi:'H2T Nagi',fun:'Icon vui nhộn',studio:'Chibi Studio',collections:'Bộ sưu tập',projects:'Project presets',developer:'Developer Hub',stories:'Mập trong bếp',scenes:'Khung trạng thái',design:'Quy chuẩn H2T'})[state.page]||SERIES_II_FAMILIES[state.page]?.name||'Thư viện';
}
function heading(title,desc,action=''){return `<div class="page-heading"><div><h1>${title}</h1><p>${desc}</p></div>${action?`<div class="heading-actions">${action}</div>`:''}</div>`;}
function selectWrap(value,options,attrs=''){return `<div class="select-wrap"><select ${attrs}>${options.map(o=>`<option value="${escape(o.id)}" ${value===o.id?'selected':''}>${escape(o.label)}</option>`).join('')}</select></div>`;}
function iconFamily(asset=assetMap.get(state.selected)){return asset?.kind==='icon'?OUTLINE_FAMILIES[asset.variant]:undefined;}
function outlineInk(){return state.theme==='dark'?'#eeeeef':'#202023';}
function motionOptions(asset=assetMap.get(state.selected)){return [{id:'auto',label:'Theo thiết kế'},...(iconFamily(asset)?.animations||ANIMATION_PRESETS).filter(item=>item.id!=='auto')];}
function tempoOptions(asset=assetMap.get(state.selected)){const family=iconFamily(asset);return family?family.tempos.map((duration,index)=>({id:String(duration),label:`${['Gọn','Chuẩn','Chậm'][index]} · ${duration} ms`})):[{id:'1400',label:'Chậm rãi'},{id:'900',label:'Vừa phải'},{id:'500',label:'Nhanh vui'}];}
function configureSelection(asset,previous){
  const family=iconFamily(asset);const previousFamily=iconFamily(previous);
  if(family&&asset.variant!==previous?.variant){
    Object.assign(state.controls,{color:outlineInk(),size:48,strokeWidth:family.strokeWidth,duration:family.duration,animation:'auto',loop:false,trigger:'auto'});state.outlineColorAuto=true;
  }else if(!family&&previousFamily){
    Object.assign(state.controls,{color:'#8170e8',size:64,strokeWidth:1.8,duration:900,animation:'auto',loop:true,trigger:'auto'});
  }
  if(asset?.kind==='chibi')state.controls.color=charMap.get(asset.id).color;
}
function choosePack(pack){
  if(!['classic','fun','chibi',...Object.keys(OUTLINE_FAMILIES)].includes(pack))return;
  const previous=assetMap.get(state.selected);const changed=state.pack!==pack;
  state.pack=pack;state.category='all';state.query='';state.limit=30;
  if(changed||!previous||(pack==='chibi'?previous.kind!=='chibi':previous.variant!==pack)){
    state.selected=pack==='chibi'?'chibi:buddy:welcome':`icon:${pack}:${SERIES_II_FAMILIES[pack]?.icons[0].id||'bell'}`;
    configureSelection(assetMap.get(state.selected),previous);
    if(!OUTLINE_FAMILIES[pack])state.controls.color=pack==='chibi'?'#8B78E6':'#8170e8';
  }
}
function outlineSizes(){
  const selected=assetMap.get(state.selected);const family=iconFamily(selected)||OUTLINE_FAMILIES.signature;const id=iconFamily(selected)?selected.id:'bell';
  return `<div class="outline-sizes" role="group" aria-label="Thử kích thước icon thực tế">${[16,20,24,32,48].map(size=>`<button type="button" data-action="icon-size-preset" data-size="${size}" class="${state.controls.size===size?'active':''}" aria-pressed="${state.controls.size===size}" aria-label="Xem icon ở ${size} pixel"><span>${family.render(id,{size,color:'currentColor',strokeWidth:family.strokeWidth,animate:false,decorative:true})}</span><small>${size} px</small></button>`).join('')}</div>`;
}
function syncOutlineSizes(){ $$('[data-action="icon-size-preset"]').forEach(button=>{const active=Number(button.dataset.size)===state.controls.size;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}); }
function outlineHero(pack){
  const family=OUTLINE_FAMILIES[pack];const premium=pack==='premium';
  if(Object.hasOwn(SERIES_II_FAMILIES,pack)){
    const [main,...samples]=family.icons;
    return `<section class="outline-identity series-identity" aria-label="Nhận diện ${family.name}"><div class="outline-intro"><p class="outline-kicker">H2T Signature Collection II</p><h2>${family.caption}</h2><p>${family.description}</p><dl class="outline-rules"><div><dt>24 × 24</dt><dd>Lưới thiết kế</dd></div><div><dt>${family.strokeWidth}</dt><dd>Độ dày nét</dd></div><div><dt>${family.duration} ms</dt><dd>Một nhịp mặc định</dd></div></dl></div><div class="outline-proof"><div class="outline-emblem" aria-hidden="true">${family.render(main.id,{size:72,decorative:true})}</div><div class="outline-family" aria-hidden="true">${samples.slice(0,3).map(i=>`<span>${family.render(i.id,{size:32,decorative:true})}</span>`).join('')}</div></div></section>`;
  }
  const title=premium?'Nét mềm, chuyển động điềm tĩnh':'Một nét riêng của H2T';
  const description=premium?'Đường cong liền mạch và cặp nét uốn nhẹ. Chi tiết lướt, nghiêng hoặc nối nét, rồi trở về tư thế ổn định.':'Góc vát 45°, hai nét song song và khoảng mở rõ ràng. Chuyển động hai nhịp: diễn đạt hành động, rồi trở về tư thế tĩnh.';
  const samples=premium?['leaf','wallet','bell']:['folder','bell','workflow'];
  return `<section class="outline-identity ${premium?'premium-identity':''}" aria-label="Nhận diện ${family.name}"><div class="outline-intro"><p class="outline-kicker">${premium?'Premium':'Classic Signature'}</p><h2>${title}</h2><p>${description}</p><dl class="outline-rules"><div><dt>24 × 24</dt><dd>Lưới thiết kế</dd></div><div><dt>${family.strokeWidth}</dt><dd>Độ dày nét</dd></div><div><dt>${family.duration} ms</dt><dd>Một nhịp mặc định</dd></div></dl></div><div class="outline-proof"><div class="outline-emblem" aria-hidden="true">${family.render('h2t-mark',{size:96,color:'currentColor',animate:false,decorative:true})}</div><div class="outline-family" aria-label="Các mẫu cùng hệ nhận diện">${samples.map(id=>`<span>${family.render(id,{size:48,color:'currentColor',animate:false,decorative:true})}</span>`).join('')}</div><p>${premium?'Mềm mại từ đường nét, rõ ràng ở từng thao tác':'Nhận diện từ hình dáng, ngay cả khi dùng một màu'}</p></div></section>`;
}
function visibleAssets(){
  let list=ALL_ASSETS.filter(a=>state.pack==='chibi'?a.kind==='chibi':a.kind==='icon'&&a.variant===state.pack);
  if(state.category!=='all')list=list.filter(a=>a.category===state.category);
  const terms=norm(state.query).trim().split(/\s+/).filter(Boolean);
  if(terms.length)list=list.filter(a=>{const words=norm([a.id,a.name,a.label,...(a.tags||[])].join(' '));return terms.every(t=>words.includes(t));});
  if(state.sort==='az')list.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  if(state.sort==='favorites')list.sort((a,b)=>Number(state.favorites.has(b.key))-Number(state.favorites.has(a.key)));
  return list;
}
function assetSVG(asset,options={}){
  if(asset.kind==='chibi')return renderChibi(asset.id,asset.state,{...state.controls,secondary:CHARACTER_SECONDARY[asset.id],...options});
  const renderer=iconFamily(asset)?.render||renderIcon;
  return renderer(asset.id,{variant:asset.variant,...state.controls,animate:state.motion,...options});
}
function thumbnail(asset,index=0){
  if(asset.kind==='chibi')return renderChibi(asset.id,asset.state,{size:120,animate:false});
  const family=iconFamily(asset);if(family)return family.render(asset.id,{size:36,color:'currentColor',strokeWidth:family.strokeWidth,animate:state.motion,trigger:'hover',loop:false,duration:family.duration,decorative:true});
  return renderIcon(asset.id,{size:36,variant:asset.variant,color:asset.variant==='fun'?PALETTE[index%PALETTE.length]:'currentColor',secondary:asset.variant==='fun'?['#f2e7fa','#fff0cf','#d8eddf','#fbe4ee','#e0ecfa'][index%5]:'#ccc0f4',strokeWidth:1.65,animate:state.motion,trigger:'hover',loop:false,duration:750});
}
function card(asset,index=0){return `<article class="asset-card ${state.selected===asset.key?'selected':''}" data-asset="${asset.key}"><span class="selected-check">${ui('check')}</span><button class="favorite-button ${state.favorites.has(asset.key)?'saved':''}" data-action="favorite" data-key="${asset.key}" aria-label="${state.favorites.has(asset.key)?'Bỏ yêu thích':'Yêu thích'} ${escape(asset.name)}" aria-pressed="${state.favorites.has(asset.key)}">${ui('heart')}</button><button class="asset-select" data-action="select-asset" data-key="${asset.key}" aria-label="Xem ${escape(asset.name)}"><span class="asset-art">${thumbnail(asset,index)}</span><span class="asset-name">${escape(asset.kind==='chibi'?shortName(charMap.get(asset.id)):asset.name)}</span>${asset.kind==='chibi'?`<span class="card-subtitle">${escape(asset.label)}</span>`:''}</button></article>`;}
function emptyState(title,description,button=''){return `<div class="empty-state">${renderChibi('miu','empty',{size:135,animate:false})}<h3>${title}</h3><p>${description}</p>${button}</div>`;}
function packCard(id,name,desc,visual,count){return `<button class="pack-card ${state.pack===id?'active':''}" data-action="pack" data-pack="${id}" aria-pressed="${state.pack===id}"><span class="pack-visual ${id}">${visual}</span><span><span class="pack-name">${name}<span class="pack-count">${count}</span></span><span class="pack-description">${desc}</span></span></button>`;}
function renderLibrary(){
  const funPage=state.page==='fun';const family=OUTLINE_FAMILIES[state.pack];const series=Object.hasOwn(SERIES_II_FAMILIES,state.pack);$('#main-content').classList.toggle('outline-page',Boolean(family));
  const hero=`<section class="hero-banner" aria-label="Bộ nhân vật H2T Chibi"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-tag">H2T Chibi</span></div><h2>${CHARACTERS.length} nhân vật, ${CHIBI_STATES.length} trạng thái</h2><p>Chọn biểu cảm, đổi màu và xuất SVG cho project.</p><button class="button" data-action="navigate" data-page="studio">Mở Chibi Studio ${ui('chevron')}</button></div><div class="hero-art" aria-hidden="true"><div class="hero-mascot left">${renderChibi('mam','happy',{size:100,animate:false})}</div><div class="hero-mascot main">${renderChibi('buddy','welcome',{size:140,animate:false})}</div><div class="hero-mascot right">${renderChibi('miu','happy',{size:100,animate:false})}</div></div></section>`;
  const packs=`<div class="pack-row">${packCard('classic','Classic','Icon nét',ui('grid'),ICONS.length)}${packCard('signature','Signature','Dấu ấn H2T',ui('sliders'),SIGNATURE_ICONS.length)}${packCard('premium','Premium','Nét mềm H2T',ui('flow'),PREMIUM_ICONS.length)}${packCard('fun','Fun','Icon có biểu cảm',ui('smile'),ICONS.length)}${packCard('chibi','Chibi','Nhân vật & trạng thái',ui('layers'),CHARACTERS.length*CHIBI_STATES.length)}</div>`;
  const seriesPacks=`<section class="series-packs" aria-label="Signature Collection II"><p class="series-packs-label">Collection II <span>· 24 icon</span></p><div class="series-pack-buttons" role="group" aria-label="Chọn bộ Collection II">${Object.entries(SERIES_II_FAMILIES).map(([id,f])=>packCard(id,f.shortName,f.caption,f.render(f.icons[0].id,{size:20,decorative:true}),f.icons.length)).join('')}</div></section>`;
  const categories=series?[]:state.pack==='chibi'?CHARACTERS.map(c=>({id:c.id,label:shortName(c)})):ICON_CATEGORIES;
  $('#main-content').innerHTML=heading(family?family.name:funPage?'Icon vui nhộn':'Thư viện chuyển động',series?`${family.icons.length} icon · Thử chuyển động, chỉnh nét và xuất mã.`:family?`${family.icons.length} icon ${state.pack==='premium'?'đường cong mềm mại, chuyển động uyển chuyển':'nét riêng'} cho các giao diện H2T. Chọn mẫu để thử và xuất mã.`:'Chọn mẫu, chỉnh chuyển động và tải về project.',family?`<a class="button primary" href="./downloads/${family.archive}" download>${ui('download')} ${series?'Tải Collection II':'Tải bộ '+family.shortName}</a><button class="text-button" data-action="download-pack">Tải mẫu đang lọc</button>`:`<button class="button" data-action="download-pack">${ui('download')} Tải bộ đang xem</button>`)+(family?outlineHero(state.pack):hero)+packs+seriesPacks+`<section aria-label="Thư viện tài nguyên"><div class="section-heading"><div class="section-title"><h2>${state.pack==='chibi'?'Nhân vật & trạng thái':family?'Icon H2T '+family.shortName:state.pack==='fun'?'Icon Fun':'Icon Classic'}</h2><span class="section-count" id="result-count"></span></div><p class="section-caption">Di chuột để xem chuyển động <span class="mobile-only">· Chạm để thử</span></p></div><div class="toolbar"><label class="search-box">${ui('search')}<input id="asset-search" type="search" value="${escape(state.query)}" placeholder="Tìm icon, nhân vật, cảm xúc…" aria-label="Tìm icon, nhân vật hoặc cảm xúc" autocomplete="off"><span class="shortcut">/</span></label>${selectWrap(state.sort,[{id:'default',label:'Thứ tự mặc định'},{id:'az',label:'Tên A — Z'},{id:'favorites',label:'Yêu thích trước'}],'id="sort-select" aria-label="Sắp xếp tài nguyên"')}<div class="view-toggle" aria-label="Mật độ hiển thị"><button data-action="density" data-density="compact" class="${state.density==='compact'?'active':''}" aria-label="Lưới gọn" aria-pressed="${state.density==='compact'}">${ui('grid')}</button><button data-action="density" data-density="roomy" class="${state.density==='roomy'?'active':''}" aria-label="Lưới lớn" aria-pressed="${state.density==='roomy'}">${ui('list')}</button></div></div>${series?'':`<div class="category-row" role="group" aria-label="Danh mục"><button class="category-pill ${state.category==='all'?'active':''}" data-action="category" data-category="all" aria-pressed="${state.category==='all'}">Tất cả</button>${categories.map(c=>`<button class="category-pill ${state.category===c.id?'active':''}" data-action="category" data-category="${c.id}" aria-pressed="${state.category===c.id}">${escape(c.label)}</button>`).join('')}</div>`}<div class="gallery-layout"><div><div id="asset-grid" class="icon-grid"></div><div class="gallery-bottom" id="gallery-bottom"></div></div><aside class="inspector" id="inspector" aria-label="Tùy chỉnh tài nguyên"></aside></div></section>`;
  refreshGallery();renderInspector();
}
function refreshGallery(){
  const list=visibleAssets();const grid=$('#asset-grid');if(!grid)return;
  grid.className=`icon-grid ${state.pack==='chibi'?'chibi-grid':''} ${state.density==='roomy'?'roomy':''}`;
  grid.innerHTML=list.length?list.slice(0,state.limit).map(card).join(''):emptyState('Chưa tìm thấy mẫu này.','Thử tên khác, hoặc tìm “chuông”, “cây”, “vui vẻ”.',`<button class="button soft" data-action="clear-search">Xóa bộ lọc</button>`);
  $('#result-count').textContent=`${list.length} mẫu`;
  $('#gallery-bottom').innerHTML=`<span class="bottom-hint">${ui('cursor')}<span>${list.length?`Đang xem ${Math.min(state.limit,list.length)} / ${list.length} mẫu`:'Tài nguyên được vẽ riêng cho H2T.'}</span></span>${list.length>state.limit?'<button class="load-more" data-action="load-more">Xem thêm mẫu</button>':'<span>Đã hiển thị tất cả</span>'}`;
}
function colorSwatches(color,action='color'){return (action==='color'&&iconFamily()?OUTLINE_PALETTE:PALETTE).map(c=>`<button class="swatch ${color.toLowerCase()===c.toLowerCase()?'active':''}" style="--swatch:${c}" data-action="${action}" data-color="${c}" aria-label="Chọn màu ${c}" aria-pressed="${color.toLowerCase()===c.toLowerCase()}"></button>`).join('');}
function renderInspector(){
  const el=$('#inspector');if(!el)return;const a=assetMap.get(state.selected)||ALL_ASSETS[0];const c=state.controls;
  el.innerHTML=`<div class="inspector-header"><span>Xem trước & tùy chỉnh</span><button class="icon-button" data-action="open-export" aria-label="Mở bản xem lớn">${ui('expand')}</button></div><div class="preview-stage ${a.kind==='chibi'?'chibi-preview':''}" id="selected-preview"><span class="preview-label">${state.controls.size} × ${state.controls.size} px · SVG</span>${assetSVG(a,{animate:state.motion,loop:c.loop})}<button class="icon-button replay-button" data-action="replay" aria-label="Phát lại chuyển động">${ui('refresh')}</button></div><div class="asset-detail-title"><div><strong>${escape(a.kind==='chibi'?shortName(charMap.get(a.id)):a.name)}</strong><small>${escape(a.kind==='chibi'?a.label:iconFamily(a)?'H2T '+iconFamily(a).shortName+' · '+a.label:a.variant==='fun'?'H2T Fun · '+a.label:'H2T Classic · '+a.label)}</small></div><span class="tag">SVG</span></div>${iconFamily(a)?outlineSizes():''}<div class="inspector-controls"><div class="control-row"><span class="control-label">Màu chủ đạo</span><label class="color-field"><input type="color" id="icon-color" value="${c.color}" aria-label="Màu icon"><span id="icon-hex">${c.color.toUpperCase()}</span></label></div><div class="control-row"><span class="control-label">Bảng màu</span><div class="swatches">${colorSwatches(c.color)}</div></div><div class="range-row"><div class="control-row"><label class="control-label" for="icon-size">Kích thước</label><span class="value" id="icon-size-value">${c.size} px</span></div><input type="range" id="icon-size" min="${iconFamily(a)?16:24}" max="128" step="4" value="${c.size}"></div>${a.kind==='icon'?`<div class="range-row"><div class="control-row"><label class="control-label" for="icon-stroke">Độ dày nét</label><span class="value" id="icon-stroke-value">${c.strokeWidth} px</span></div><input type="range" id="icon-stroke" min="1" max="3" step="0.05" value="${c.strokeWidth}"></div><div class="control-row"><label class="control-label" for="animation-select">Chuyển động</label>${selectWrap(c.animation,motionOptions(a),'id="animation-select"')}</div>`:''}<div class="control-row"><label class="control-label" for="duration-select">Tốc độ</label>${selectWrap(String(c.duration),tempoOptions(a),'id="duration-select"')}</div>${a.kind==='icon'?`<div class="control-row"><label class="control-label" for="trigger-select">Kích hoạt</label>${selectWrap(c.trigger,[{id:'auto',label:'Tự động'},{id:'hover',label:'Di chuột / focus'}],'id="trigger-select"')}</div>`:''}<div class="control-row" style="margin-bottom:0"><span class="control-label">Lặp chuyển động</span><button class="toggle ${c.loop?'on':''}" data-action="loop" role="switch" aria-checked="${c.loop}" aria-label="Lặp chuyển động"></button></div></div><div class="inspector-actions"><button class="button primary" data-action="export" data-format="svg">${ui('download')} Tải SVG chuyển động</button><div class="inspector-secondary"><button class="button" data-action="copy-react">${ui('code')} Copy React</button><button class="button" data-action="export" data-format="png">PNG</button></div><div class="export-caption">Tự chứa · Không cần thư viện ngoài</div></div>`;
}
function updateSelectedPreview(){const el=$('#selected-preview');const a=assetMap.get(state.selected);if(el&&a){el.innerHTML=`<span class="preview-label">${state.controls.size} × ${state.controls.size} px · SVG</span>${assetSVG(a,{animate:state.motion,loop:state.controls.loop})}<button class="icon-button replay-button" data-action="replay" aria-label="Phát lại chuyển động">${ui('refresh')}</button>`;}syncOutlineSizes();refreshDialogPreview();}

function renderStudio(){
  const s=state.studio,c=charMap.get(s.character);
  $('#main-content').innerHTML=heading('Chibi Studio','Chỉnh nhân vật, biểu cảm và phụ kiện cho từng trạng thái.',`<button class="button" data-action="save-preset">${ui('folder')} Lưu preset</button>`)+`<div class="studio-layout"><div class="studio-main"><div class="character-tabs" aria-label="Chọn nhân vật">${CHARACTERS.map(ch=>`<button class="character-tab ${ch.id===s.character?'active':''}" data-action="character" data-character="${ch.id}" aria-pressed="${ch.id===s.character}">${renderChibi(ch.id,'welcome',{size:70,animate:false})}<span>${shortName(ch)}</span></button>`).join('')}</div><section class="studio-stage" id="studio-stage" data-bg="${s.bg}" aria-label="Xem trước nhân vật"><div class="stage-top"><span class="stage-brand">H2T Chibi</span><span id="studio-character-role">${escape(c.role)}</span></div><div class="stage-center"><div class="stage-asset" id="studio-asset"></div><div class="stage-speech" id="studio-speech"></div></div><div class="stage-bottom"><div class="background-swatches" role="group" aria-label="Nền xem trước">${[{id:'light',color:'#fff'},{id:'lavender',color:'#e5ddf7'},{id:'dark',color:'#302c40'}].map(bg=>`<button data-action="stage-bg" data-bg="${bg.id}" class="${s.bg===bg.id?'active':''}" style="background:${bg.color}" aria-label="Nền ${bg.id}" aria-pressed="${s.bg===bg.id}"></button>`).join('')}</div><span class="stage-hint" id="studio-size-meta">${s.size} × ${s.size} px · SVG</span><button class="button small" data-action="studio-replay">${ui('refresh')} Phát lại</button></div></section><section class="state-section" aria-label="Chọn trạng thái"><div class="section-heading"><div class="section-title"><h2>Trạng thái nhân vật</h2></div><span class="tiny-label">${CHIBI_STATES.length} trạng thái</span></div><div class="state-grid">${CHIBI_STATES.map(st=>`<button class="state-button ${st.id===s.state?'active':''}" data-action="chibi-state" data-state="${st.id}" aria-pressed="${st.id===s.state}"><span class="state-symbol" aria-hidden="true">${ui(STATE_ICONS[st.id])}</span><span>${escape(st.label)}</span></button>`).join('')}</div></section><div class="code-note">${ui('info')} Biểu cảm, tư thế và đạo cụ thay đổi cùng trạng thái. Tải SVG để giữ chuyển động.</div></div><aside class="studio-panel"><div class="panel-heading"><h3>Tùy chỉnh nhân vật</h3></div><div class="panel-body"><div class="form-field"><label>Màu trang phục</label><div class="color-options">${colorSwatches(s.color,'studio-color')}<input type="color" id="studio-color" value="${s.color}" aria-label="Màu Chibi tùy chỉnh"></div></div><div class="form-field"><label for="accessory-select">Phụ kiện</label>${selectWrap(s.accessory,[{id:'default',label:'Theo nhân vật'},{id:'none',label:'Không thêm phụ kiện'},{id:'laptop',label:'Laptop'},{id:'plant',label:'Chậu cây'},{id:'chef',label:'Mũ đầu bếp'}],'id="accessory-select"')}</div><div class="form-field"><label for="studio-message">Lời nhắn xem trước</label><textarea id="studio-message" maxlength="140" rows="2">${escape(s.message)}</textarea><small>Lời nhắn được lưu trong preset; SVG chỉ chứa nhân vật.</small></div><div class="form-field"><div class="form-label-row"><label for="studio-duration">Thời gian một nhịp</label><span id="studio-duration-value">${(s.duration/1000).toFixed(1)} s</span></div><input id="studio-duration" type="range" min="600" max="2400" step="100" value="${s.duration}"></div><div class="form-field"><div class="form-label-row"><label for="studio-size">Kích thước xuất</label><span id="studio-size-value">${s.size} px</span></div><input id="studio-size" type="range" min="80" max="400" step="20" value="${s.size}"></div><div class="form-field"><div class="form-label-row"><label>Lặp chuyển động</label><button class="toggle ${s.loop?'on':''}" data-action="studio-loop" role="switch" aria-checked="${s.loop}" aria-label="Lặp chuyển động Chibi"></button></div></div><div class="panel-divider"></div><div class="studio-export-grid"><button class="button primary" data-action="export" data-source="studio" data-format="svg">${ui('download')} Tải SVG</button><button class="button" data-action="export" data-source="studio" data-format="png">PNG</button><button class="button" data-action="open-export" data-source="studio">${ui('code')} Lấy mã</button></div><p class="settings-note">${escape(c.description)}</p></div></aside></div>`;
  updateStudioPreview();
}
function studioSVG(options={}){return renderChibi(state.studio.character,state.studio.state,{...state.studio,animate:state.motion,...options});}
function updateStudioPreview(){const meta=$('#studio-size-meta');if(meta)meta.textContent=`${state.studio.size} × ${state.studio.size} px · SVG`;const el=$('#studio-asset');if(el)el.innerHTML=studioSVG();const speech=$('#studio-speech');if(speech){speech.textContent=state.studio.message;speech.classList.toggle('hidden',!state.studio.message.trim());}}

function renderProjects(){
  const preferred=location.hash.split('/')[1];const projects=[...PROJECTS].sort((a,b)=>Number(b.id===preferred)-Number(a.id===preferred));
  $('#main-content').innerHTML=heading('Bộ theo project','Icon và trạng thái nhân vật đã chọn theo từng sản phẩm H2T.')+`<div class="project-grid">${projects.map(p=>{const ids=[...new Set(p.icons.filter(id=>iconMap.has(id)))];return `<article class="project-card"><div class="project-card-art" style="--project-bg:${p.bg}"><span class="project-float one">${renderIcon(ids[0],{variant:'fun',size:33,color:p.color,secondary:'#fff4e6',animate:false})}</span><div class="project-mascot">${renderChibi(p.character,'welcome',{size:170,animate:state.motion,loop:false})}</div><span class="project-float two">${renderIcon(ids[1],{variant:'fun',size:33,color:p.color,secondary:'#fff4e6',animate:false})}</span></div><div class="project-card-body"><h3>${p.name}</h3><p>${p.description}</p><div class="project-card-tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}<span>${ids.length} icon · ${p.states.length} Chibi</span></div><div class="project-card-actions"><button class="button soft" data-action="use-project" data-project="${p.id}">Tùy chỉnh nhân vật</button><button class="button" data-action="export-project" data-project="${p.id}">${ui('download')} Tải bộ này</button></div></div></article>`;}).join('')}</div><div class="local-note">${ui('info')} Mỗi bộ gồm icon SVG động, nhân vật theo trạng thái và hướng dẫn tích hợp. Ní có thể đổi màu hoặc phụ kiện trước khi xuất từng mẫu.</div>`;
}
function renderCollections(){
  const favorites=[...state.favorites].map(k=>assetMap.get(k)).filter(Boolean);
  const all=state.favoritePack==='all'?favorites:favorites.filter(a=>state.favoritePack==='chibi'?a.kind==='chibi':a.variant===state.favoritePack);
  $('#main-content').innerHTML=heading('Bộ sưu tập','Icon yêu thích và các phiên bản Chibi đã lưu trên thiết bị.',`<button class="button" data-action="backup">${ui('download')} Sao lưu</button><button class="button" data-action="import-backup">${ui('upload')} Nhập lại</button>`)+`<input type="file" id="backup-input" accept="application/json,.json" class="hidden"><div class="favorites-tabs"><button class="${state.collectionTab==='favorites'?'active':''}" data-action="collection-tab" data-tab="favorites">Yêu thích (${favorites.length})</button><button class="${state.collectionTab==='presets'?'active':''}" data-action="collection-tab" data-tab="presets">Chibi của ní (${state.presets.length})</button></div>${state.collectionTab==='favorites'?`<div class="section-heading"><div class="category-row" style="margin:0">${[{id:'all',label:'Tất cả'},{id:'classic',label:'Classic'},{id:'signature',label:'Signature'},{id:'premium',label:'Premium'},...Object.values(SERIES_II_FAMILIES).map(f=>({id:f.id,label:f.shortName})),{id:'fun',label:'Fun'},{id:'chibi',label:'Chibi'}].map(p=>`<button class="category-pill ${state.favoritePack===p.id?'active':''}" data-action="favorite-pack" data-pack="${p.id}">${p.label}</button>`).join('')}</div>${all.length?`<button class="text-button" data-action="download-favorites">${ui('download')} Tải ${all.length} mẫu</button>`:''}</div><div class="icon-grid favorite-grid ${state.favoritePack==='chibi'?'chibi-grid':''}">${all.length?all.map(card).join(''):emptyState('Chưa có mẫu yêu thích','Bấm trái tim trên một icon hoặc Chibi để lưu vào bộ sưu tập.',`<button class="button primary" data-action="navigate" data-page="library">Khám phá thư viện</button>`)}</div>`:`<div class="collection-grid">${state.presets.length?state.presets.map(p=>`<article class="saved-preset"><div class="saved-preset-art">${renderChibi(p.character,p.state,{...p,animate:false,size:145})}<button class="icon-button" data-action="delete-preset" data-id="${escape(p.id)}" aria-label="Xóa preset ${escape(p.name)}">${ui('trash')}</button></div><div class="saved-preset-info"><strong>${escape(p.name)}</strong><p>${shortName(charMap.get(p.character))} · ${stateMap.get(p.state).label}</p><button class="button soft" data-action="load-preset" data-id="${escape(p.id)}">Mở trong Chibi Studio</button></div></article>`).join(''):emptyState('Chưa có preset Chibi','Đổi màu, thêm phụ kiện và lưu một phiên bản riêng trong Chibi Studio.',`<button class="button primary" data-action="navigate" data-page="studio">Tạo Chibi của ní</button>`)}</div>`}<div class="local-note">Bộ sưu tập được lưu trên trình duyệt này. Dùng <strong>Sao lưu</strong> để giữ một bản JSON, rồi <strong>Nhập lại</strong> khi chuyển thiết bị.</div>`;
}

const workbench = createWorkbench({root:$('#main-content'),ui,notify:toast,getTheme:()=>state.theme,getMotion:()=>state.motion});
const fluidStudio=createFluidStudio({root:$('#main-content'),getMotion:()=>state.motion});
const gpuStudio=createGpuStudio({root:$('#main-content'),getMotion:()=>state.motion});
const composerStudio=createComposerStudio({root:$('#main-content')});
const timelineStudio=createTimelineStudio({root:$('#main-content'),getMotion:()=>state.motion});
const forgeStudio = createForgeStudio({root:$('#main-content'),getMotion:()=>state.motion});
const auraStudio = createAuraStudio({root:$('#main-content'),getMotion:()=>state.motion,notify:toast});
const nagiStudio = createNagiStudio({root:$('#main-content'),ui,notify:toast,getTheme:()=>state.theme,getMotion:()=>state.motion});

const CODE_EXAMPLES = {
  nagi:`import { mountNagi, renderNagiMark } from './h2t-motion/index.js';

const nagi = mountNagi(document.querySelector('#mascot'), 'idle', {
  size: 240, duration: 1000, animate: true, loop: false
});

// Chỉ gọi sau khi ứng dụng xác nhận lưu thành công:
function onSaveConfirmed() {
  nagi.setState('success');
}

// Dấu nhỏ kế thừa màu chữ khi dùng SVG inline:
document.querySelector('#brand-mark').innerHTML = renderNagiMark({
  size: 32, monochrome: true, color: 'currentColor'
});

// nagi.update({ duration: 700 });
// nagi.replay();
// nagi.destroy();`,
  premium:`import { mountPremiumIcon } from './h2t-motion/index.js';

const bell = mountPremiumIcon(document.querySelector('#notification'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.65,
  animate: true, trigger: 'hover', duration: 800, loop: false
});

// Sau phản hồi được ứng dụng xác nhận:
// bell.update({ trigger: 'auto' });
// bell.replay();
// bell.destroy();`,
  signature:`import { mountSignatureIcon } from './h2t-motion/index.js';

const bell = mountSignatureIcon(document.querySelector('#notification'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.8,
  animate: true, trigger: 'hover', duration: 640, loop: false
});

// Với phản hồi sau sự kiện thật:
// bell.update({ trigger: 'auto' });
// bell.replay();
// bell.destroy();`,
  vanilla:`import { mountIcon, mountChibi } from './h2t-motion/index.js';

mountIcon(document.querySelector('#notification'), 'bell', {
  variant: 'fun', color: '#8170e8', size: 32,
  animate: true, trigger: 'hover'
});

const buddy = mountChibi(document.querySelector('#mascot'), {
  character: 'buddy', state: 'welcome', size: 160,
  animate: true, loop: false
});

// Gọi sau khi thao tác lưu thực sự thành công:
buddy.setState('success');`,
  react:`// Trong Studio: chọn mẫu → Lấy mã → React → Tải JSX.
// Đặt file H2TBuddy.jsx vào thư mục components.
import H2TBuddy from './components/H2TBuddy.jsx';

export default function Welcome() {
  return (
    <section>
      <H2TBuddy width={160} height={160} />
      <h2>Xin chào, ní!</h2>
    </section>
  );
}`,
  html:`<!-- SVG tải từ Studio tự chứa CSS animation. -->
<img src="/assets/h2t-buddy-welcome.svg"
     width="160" height="160"
     alt="Buddy vẫy tay chào" />

<!-- Dán SVG trực tiếp vào HTML để dùng trigger hover.
     Với Vue: dùng SVG trong template hoặc component
     ảnh ở trên; không cần SDK riêng. -->`
};
function codeBlock(id){return `<div class="code-block"><button class="icon-button copy-code" data-action="copy-example" data-example="${id}" aria-label="Sao chép ví dụ ${id}">${ui('copy')}</button><pre><code>${escape(CODE_EXAMPLES[id])}</code></pre></div>`;}
function nagiDeveloperDocs(){
  return `<section class="doc-card"><h2>H2T Nagi Signature</h2><p>H2T Nagi Signature 2.0.1 dùng tạo hình B: mắt hạnh nhân, hai nét ngà thuôn ở thái dương và thân cuộn chữ S có khối. Bộ ${NAGI_STATES.length} trạng thái có tư thế thân riêng; dấu nhận diện nhỏ được vẽ giản lược. Palette ngọc/ngà cố định trong module. Nagi có Studio riêng và đồng hành ở cấp thương hiệu H2T.</p>${codeBlock('nagi')}<p><code>renderNagi(state, options)</code> trả về SVG tự chứa. Mặc định: <code>size: 240</code>, <code>duration: 1000</code>, <code>animate: false</code>, <code>loop: false</code>. Bật chuyển động một cách chủ động và gọi <code>setState</code> sau sự kiện thật; phát lại không tự chuyển trạng thái.</p><p><code>mountNagi(element, state, options)</code> có <code>update(options)</code>, <code>setState(state)</code>, <code>replay()</code> và <code>destroy()</code>. <code>renderNagiMark(options)</code> tạo dấu tĩnh, mặc định 48 px; bản <code>monochrome: true</code> dùng <code>currentColor</code> khi đặt SVG inline.</p><p>Trạng thái: ${NAGI_STATES.map(item=>`<code>${escape(item.id)}</code>`).join(', ')}. Dùng <code>title</code> để đặt mô tả, hoặc <code>decorative: true</code> nếu hình chỉ trang trí và đã có nhãn chữ đi kèm.</p><div class="doc-actions"><a class="button" href="./downloads/h2t-nagi-signature.zip" download>${ui('download')} Tải bộ Nagi</a><a class="button" href="#nagi">Mở Nagi Studio</a><a class="text-button" href="./design-system/nagi.md" download>Hướng dẫn nhận diện</a></div></section>`;
}
function renderDeveloper(){
  $('#main-content').innerHTML=heading('Tích hợp vào project','SVG độc lập và JavaScript thuần. Một bộ tài nguyên, nhiều cách tích hợp.',`<a class="button primary" href="./downloads/h2t-motion-kit.zip" download>${ui('download')} Tải Motion Kit</a>`)+`<div class="dev-layout"><div><section class="doc-card"><h2>Bắt đầu với Motion Kit</h2><p>Giải nén thư mục <code>h2t-motion</code> vào project. Bộ kit gồm mã nguồn icon, Chibi, API gắn vào phần tử HTML và trang demo dùng ngay. Không cần cài package từ npm.</p><h3>JavaScript thuần</h3>${codeBlock('vanilla')}<h3>React · JSX tự chứa</h3><p>Chọn một mẫu trong thư viện, mở <strong>Lấy mã</strong> và tải component React. Màu sắc, hình vẽ và chuyển động đã nằm trong file JSX. Component sử dụng <code>useId</code> của React để tránh trùng tham chiếu SVG.</p>${codeBlock('react')}<h3>HTML, Vue và các project khác</h3><p>SVG hoạt động như một ảnh độc lập. Để tương tác khi di chuột, dán SVG trực tiếp vào trang hoặc dùng <code>mountIcon</code>.</p>${codeBlock('html')}</section><section class="doc-card"><h2>H2T Classic Signature</h2><p>${SIGNATURE_ICONS.length} icon vẽ trên lưới 24 × 24, với góc vát và nét kép nhất quán. Dùng <code>mountSignatureIcon</code> hoặc <code>renderSignatureIcon</code> từ bộ kit. Icon mặc định dùng <code>currentColor</code>, chỉ phát khi được yêu cầu và không lặp.</p>${codeBlock('signature')}<p>Các chuyển động: <code>auto</code>, <code>trace</code>, <code>shift</code>, <code>turn</code>, <code>signal</code>, <code>none</code>. <code>animate: false</code> tắt cả hover; <code>prefers-reduced-motion</code> luôn được tôn trọng.</p><a class="button" href="./downloads/h2t-classic-signature.zip" download>${ui('download')} Tải bộ Signature</a></section><section class="doc-card"><h2>H2T Premium</h2><p>${PREMIUM_ICONS.length} icon có đường cong liền mạch, góc bo rộng và nhịp nét kép mềm. Nét mặc định 1.65, một nhịp 800 ms. Dùng <code>mountPremiumIcon</code> hoặc <code>renderPremiumIcon</code>; icon kế thừa màu chữ và giữ tư thế rõ nghĩa khi tắt chuyển động.</p>${codeBlock('premium')}<p>Các chuyển động: <code>auto</code>, <code>flow</code>, <code>sway</code>, <code>turn</code>, <code>trace</code>, <code>none</code>. Mặc định không lặp; hover dùng cả focus bàn phím khi SVG nằm trong điều khiển có thể focus.</p><div class="doc-actions"><a class="button" href="./downloads/h2t-premium.zip" download>${ui('download')} Tải bộ Premium</a><a class="text-button" href="./design-system/premium.md" download>Hướng dẫn Premium</a></div></section><section class="doc-card"><h2>H2T Signature Collection II</h2><p>24 icon trong bốn bộ Elite, Neo, Zen và Royal. Mở thư viện để chỉnh và xuất từng icon, hoặc tải cả 48 SVG động/tĩnh.</p><div class="doc-actions"><a class="button" href="./downloads/h2t-signature-series-ii.zip" download>${ui('download')} Tải Collection II</a><a class="text-button" href="#elite">Mở thư viện Collection II</a></div></section>${nagiDeveloperDocs()}<section class="doc-card"><h2>API tùy chỉnh</h2><table class="doc-table"><thead><tr><th>Thuộc tính</th><th>Ví dụ</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td>size</td><td>32 / 160</td><td>Kích thước SVG theo px</td></tr><tr><td>color, secondary</td><td>#8170e8</td><td>Màu chính và màu phụ</td></tr><tr><td>variant</td><td>classic / fun</td><td>Phong cách icon</td></tr><tr><td>animation</td><td>auto / bounce / draw</td><td>Preset chuyển động của icon</td></tr><tr><td>duration</td><td>900</td><td>Thời gian một chu kỳ, mili giây</td></tr><tr><td>animate, loop</td><td>true / false</td><td>Bật chuyển động và lặp</td></tr><tr><td>trigger</td><td>auto / hover</td><td>Kích hoạt icon</td></tr><tr><td>character, state</td><td>buddy / success</td><td>Nhân vật và trạng thái Chibi</td></tr><tr><td>accessory</td><td>laptop / plant / chef</td><td>Phụ kiện cho nhân vật</td></tr></tbody></table><p>Tất cả SVG có mô tả truy cập và tôn trọng <code>prefers-reduced-motion</code>. Với một nút chỉ có icon, hãy thêm nhãn mô tả hành động cho nút.</p></section><section class="doc-card"><h2>Chọn đúng định dạng</h2><table class="doc-table"><thead><tr><th>Định dạng</th><th>Dùng khi nào</th><th>Chuyển động</th></tr></thead><tbody><tr><td>SVG</td><td>Giao diện web, giữ vector sắc nét</td><td>Có, CSS tự chứa</td></tr><tr><td>PNG</td><td>Ảnh minh họa, tài liệu, thumbnail</td><td>Ảnh tĩnh, nền trong suốt</td></tr><tr><td>React JSX</td><td>Component trong project React</td><td>Có</td></tr><tr><td>HTML</td><td>Mẫu chạy độc lập với nút phát lại</td><td>Có</td></tr><tr><td>ZIP</td><td>Bộ SVG theo project hoặc bộ sưu tập</td><td>Có trong từng SVG</td></tr></tbody></table></section></div><aside class="dev-aside"><section class="doc-card"><h3>Tài nguyên trong bộ kit</h3><div class="doc-stat"><span>Icon gốc</span><strong>${ICONS.length}</strong></div><div class="doc-stat"><span>Dòng icon</span><strong>4</strong></div><div class="doc-stat"><span>Icon H2T Signature</span><strong>${SIGNATURE_ICONS.length}</strong></div><div class="doc-stat"><span>Icon H2T Premium</span><strong>${PREMIUM_ICONS.length}</strong></div><div class="doc-stat"><span>Trạng thái Nagi</span><strong>${NAGI_STATES.length}</strong></div><div class="doc-stat"><span>Nhân vật Chibi</span><strong>${CHARACTERS.length}</strong></div><div class="doc-stat"><span>Trạng thái / nhân vật</span><strong>${CHIBI_STATES.length}</strong></div><div class="doc-stat"><span>Preset chuyển động</span><strong>${ANIMATION_PRESETS.length-1} + tĩnh</strong></div><div class="check-list"><div>${ui('check')} SVG gốc cho H2T</div><div>${ui('check')} Không phụ thuộc thư viện</div><div>${ui('check')} Hỗ trợ giảm chuyển động</div><div>${ui('check')} Xuất và chạy tại trình duyệt</div></div><a class="button primary full" href="./downloads/h2t-motion-kit.zip" download>${ui('download')} Tải Motion Kit</a></section><section class="doc-card"><h3>Mã nguồn Studio</h3><p>Có cả giao diện, thư viện SVG và hướng dẫn tự chạy. Có thể mở bằng máy chủ tĩnh hoặc Docker.</p><a class="button full" href="./downloads/h2t-motion-studio-source.zip" download>${ui('code')} Tải mã nguồn</a><p style="font-size:14px">Bản này lưu yêu thích và preset trên thiết bị. AI tạo ảnh, 3D, Lottie và đồng bộ tài khoản chưa nằm trong phiên bản này.</p></section></aside></div>`;
}

function currentExport(source=state.dialogSource,overrides={}){
  if(source==='studio')return {svg:studioSVG(overrides),name:`h2t-${state.studio.character}-${state.studio.state}`,label:`${charMap.get(state.studio.character).name} · ${stateMap.get(state.studio.state).label}`,kind:'chibi'};
  const a=assetMap.get(state.selected)||ALL_ASSETS[0];return {svg:assetSVG(a,{animate:state.motion,loop:state.controls.loop,...overrides}),name:a.kind==='chibi'?`h2t-${a.id}-${a.state}`:`h2t-${a.variant}-${a.id}`,label:a.name,kind:a.kind};
}
function componentName(name){return name.split(/[^a-zA-Z0-9]+/).filter(Boolean).map(s=>s[0].toUpperCase()+s.slice(1)).join('').replace(/^H2t/,'H2T');}
function exportCode(format=state.exportTab){
  const a=currentExport();
  if(format==='react')return toReact(a.svg,componentName(a.name));
  if(format==='html'){
    const inheritInk=state.dialogSource==='selected'&&iconFamily()&&state.outlineColorAuto;
    return toHTML(currentExport(state.dialogSource,{trigger:'auto',...(inheritInk?{color:'currentColor'}:{})}).svg,a.label);
  }
  return a.svg;
}
function refreshDialogPreview(){syncOutlineSizes();if(!$('#asset-dialog').open||state.dialogSource!=='selected')return;$('#dialog-preview').innerHTML=currentExport().svg;$('#export-code').value=exportCode();}
function syncExportTab(){ $$('.export-tab').forEach(b=>{b.classList.toggle('active',b.dataset.format===state.exportTab);b.setAttribute('aria-pressed',String(b.dataset.format===state.exportTab));});$('#export-code').value=exportCode(); }
function dialogControls(kind){const c=state.controls;const a=assetMap.get(state.selected);return `<details class="dialog-customize" open><summary>Tùy chỉnh mẫu</summary>${iconFamily(a)?outlineSizes():''}<div class="dialog-mini-controls"><div class="form-field"><label for="dialog-color">Màu chủ đạo</label><div class="color-field"><input type="color" id="dialog-color" value="${c.color}"><span id="dialog-color-value">${c.color.toUpperCase()}</span></div></div><div class="form-field"><label for="dialog-duration">Tốc độ</label>${selectWrap(String(c.duration),tempoOptions(a),'id="dialog-duration"')}</div><div class="form-field"><div class="form-label-row"><label for="dialog-size">Kích thước</label><span id="dialog-size-value">${c.size} px</span></div><input type="range" id="dialog-size" min="${iconFamily(a)?16:24}" max="128" step="4" value="${c.size}"></div>${kind==='icon'?`<div class="form-field"><div class="form-label-row"><label for="dialog-stroke">Độ dày nét</label><span id="dialog-stroke-value">${c.strokeWidth} px</span></div><input type="range" id="dialog-stroke" min="1" max="3" step="0.05" value="${c.strokeWidth}"></div><div class="form-field"><label for="dialog-animation">Chuyển động</label>${selectWrap(c.animation,motionOptions(a),'id="dialog-animation"')}</div><div class="form-field"><label for="dialog-trigger">Kích hoạt</label>${selectWrap(c.trigger,[{id:'auto',label:'Tự động'},{id:'hover',label:'Di chuột / focus'}],'id="dialog-trigger"')}</div>`:''}<div class="form-field"><div class="form-label-row"><label>Lặp lại</label><button class="toggle ${c.loop?'on':''}" data-action="dialog-loop" role="switch" aria-checked="${c.loop}" aria-label="Lặp lại trong bản xuất"></button></div></div></div></details>`;}
function openExport(source='selected'){
  state.dialogSource=source;state.exportTab='svg';const a=currentExport(source);const dialog=$('#asset-dialog');
  dialog.innerHTML=`<div class="dialog-heading"><div><h2 id="dialog-title">${escape(a.label)}</h2><p>Tải tài nguyên hoặc sao chép mã để tích hợp.</p></div><button class="icon-button" data-action="close-dialog" aria-label="Đóng hộp xuất mã">${ui('close')}</button></div><div class="dialog-content"><div><div class="preview-stage dialog-preview ${a.kind==='chibi'?'chibi-preview':''}" id="dialog-preview">${a.svg}</div><div class="dialog-preview-actions"><button class="button small" data-action="dialog-replay">${ui('refresh')} Phát lại</button>${source==='selected'?`<button class="button small" data-action="favorite" data-key="${state.selected}">${ui('heart')} Yêu thích</button>`:''}</div></div><div><div class="export-tabs" role="group" aria-label="Định dạng mã">${[{id:'svg',label:'SVG'},{id:'react',label:'React JSX'},{id:'html',label:'HTML'}].map(f=>`<button class="export-tab ${f.id==='svg'?'active':''}" data-action="export-tab" data-format="${f.id}" aria-pressed="${f.id==='svg'}">${f.label}</button>`).join('')}</div><textarea class="export-code" id="export-code" spellcheck="false" readonly aria-label="Mã tài nguyên"></textarea><div class="dialog-downloads"><button class="button primary" data-action="copy-export">${ui('copy')} Sao chép</button><button class="button" data-action="download-code">${ui('download')} Tải file</button></div><button class="text-button" data-action="export" data-source="${source}" data-format="png" style="width:100%;margin-top:10px">Tải PNG nền trong suốt · 512 px</button></div></div><div class="dialog-footnote">SVG và JSX giữ chuyển động; PNG là ảnh tĩnh. Với icon kích hoạt khi di chuột, hãy dùng SVG inline hoặc component React. Trình duyệt sẽ tôn trọng cài đặt giảm chuyển động.</div>`;
  if(source==='selected')$('.dialog-preview-actions',dialog).insertAdjacentHTML('afterend',dialogControls(a.kind));
  $('#export-code').value=a.svg;dialog.showModal();
}
function showPresetDialog(){const d=$('#preset-dialog');d.innerHTML=`<form id="preset-form"><h2 id="preset-title">Lưu preset Chibi</h2><p>Giữ lại nhân vật, biểu cảm, phụ kiện và màu sắc này để dùng tiếp.</p><div class="form-field"><label for="preset-name">Tên preset</label><input type="text" id="preset-name" name="name" maxlength="60" required value="${escape(shortName(charMap.get(state.studio.character))+' · '+stateMap.get(state.studio.state).label)}" autocomplete="off"></div><div class="dialog-downloads"><button type="button" class="button" data-action="close-preset">Để sau</button><button type="submit" class="button primary">Lưu preset</button></div></form>`;d.showModal();$('#preset-name').select();}
async function performExport(format,source='selected'){
  const a=currentExport(source);
  if(format==='png'){await downloadPNG(a.svg,a.name+'.png',512);toast('Đã tạo PNG 512 px, nền trong suốt.');}
  else if(format==='svg'){downloadSVG(a.svg,a.name+'.svg');toast('Đã tạo file SVG theo tùy chỉnh.');}
}
function packReadme(title,count){return `# ${title}\n\n${count} SVG gốc từ H2T Motion Studio 1.6.2.\n\nMỗi SVG tự chứa CSS chuyển động, không cần thư viện ngoài.\nDùng <img src="...svg" alt="Mô tả" /> hoặc dán inline vào HTML/React/Vue.\nBộ xuất này sử dụng trigger tự động. Tôn trọng prefers-reduced-motion.\nPNG là định dạng ảnh tĩnh; SVG giữ vector và chuyển động.\n\nTài nguyên do H2T Motion Studio tạo cho các project H2T.\n`;}
function exportAssetList(assets,title,filename){
  if(!assets.length){toast('Chọn hoặc lưu ít nhất một mẫu để xuất.','info');return;}
  const files=assets.map(a=>({name:(a.kind==='chibi'?`chibi/${a.id}-${a.state}`:`${a.variant}/${a.id}`)+'.svg',content:a.kind==='chibi'?renderChibi(a.id,a.state,{size:200,animate:true,loop:true}):iconFamily(a)?iconFamily(a).render(a.id,{size:64,animate:state.motion,loop:false,trigger:'auto',duration:iconFamily(a).duration,color:'#202023'}):renderIcon(a.id,{size:64,variant:a.variant,animate:true,loop:true,trigger:'auto',color:'#8170e8',secondary:'#d2c6f1'})}));
  files.push({name:'README.md',content:packReadme(title,assets.length)});downloadZip(files,filename);toast(`Đã tạo bộ ZIP gồm ${assets.length} mẫu SVG.`);
}
function exportProject(project){const ids=[...new Set(project.icons.filter(id=>iconMap.has(id)))];const assets=[...ids.map(id=>assetMap.get(`icon:fun:${id}`)),...project.states.map(st=>assetMap.get(`chibi:${project.character}:${st}`))].filter(Boolean);exportAssetList(assets,project.name,`h2t-${project.id}-motion.zip`);}
function sanitizePreset(p,index=0){
  if(!p||typeof p!=='object'||!charMap.has(p.character)||!stateMap.has(p.state)||typeof p.name!=='string')return null;
  return {id:typeof p.id==='string'&&/^[a-z0-9-]{1,80}$/i.test(p.id)?p.id:`import-${Date.now()}-${index}`,name:p.name.slice(0,60).trim()||'Chibi của ní',character:p.character,state:p.state,color:validColor(p.color)?p.color:charMap.get(p.character).color,secondary:validColor(p.secondary)?p.secondary:'#cbb8f2',accessory:['default','none','laptop','plant','chef'].includes(p.accessory)?p.accessory:'default',duration:clamp(p.duration||1200,600,2400),size:clamp(p.size||200,80,400),loop:p.loop!==false,bg:['light','lavender','dark'].includes(p.bg)?p.bg:'light',message:typeof p.message==='string'?p.message.slice(0,140):MESSAGES[p.state]};
}
async function importBackup(file){
  if(!file)return;if(file.size>1_000_000)throw new Error('Bản sao lưu cần nhỏ hơn 1 MB.');
  let data;try{data=JSON.parse(await file.text());}catch{throw new Error('File này chưa phải JSON hợp lệ.');}
  if(data.schema!=='h2t.motion.workspace'||data.version!==1||!Array.isArray(data.favorites)||!Array.isArray(data.presets))throw new Error('File chưa đúng định dạng sao lưu H2T Motion Studio.');
  data.favorites.forEach(k=>{if(assetMap.has(k))state.favorites.add(k);});
  const existing=new Set(state.presets.map(p=>p.id));let added=0;
  data.presets.slice(0,100).forEach((p,i)=>{const clean=sanitizePreset(p,i);if(clean&&!existing.has(clean.id)&&state.presets.length<100){state.presets.push(clean);existing.add(clean.id);added++;}});
  writeStore('favorites',[...state.favorites]);writeStore('presets',state.presets);renderNav();renderCollections();toast(`Đã nhập bộ sưu tập và ${added} preset mới.`);
}
function navigate(page){location.hash=page;closeMenu();}
function syncMenuAccessibility(){$('#sidebar').inert=window.matchMedia('(max-width:960px)').matches&&!$('#sidebar').classList.contains('open');}
function closeMenu(){$('#sidebar').classList.remove('open');$('#sidebar-scrim').classList.remove('open');syncMenuAccessibility();}
function renderApp(){
  $('#main-content').classList.remove('outline-page');renderNav();updateTheme();workbench.leave();nagiStudio.leave();auraStudio.leave();forgeStudio.leave();fluidStudio.leave();timelineStudio.leave();composerStudio.leave();gpuStudio.leave();
  if(['stories','scenes','design'].includes(state.page))workbench.render(state.page);
  else if(state.page==='fluid')fluidStudio.render();
  else if(state.page==='gpu')gpuStudio.render();
  else if(state.page==='composer')composerStudio.render();
  else if(state.page==='timeline')timelineStudio.render();
  else if(state.page==='forge')forgeStudio.render();
  else if(state.page==='aura')auraStudio.render();
  else if(state.page==='nagi')nagiStudio.render();
  else if(state.page==='studio')renderStudio();else if(state.page==='collections')renderCollections();else if(state.page==='projects')renderProjects();else if(state.page==='developer')renderDeveloper();else renderLibrary();
}
function route(){
  const requested=location.hash.slice(1).split('/')[0];state.page=['library','aura','forge','fluid','timeline','composer','gpu','nagi','fun','studio','stories','scenes','design','collections','projects','developer',...Object.keys(OUTLINE_FAMILIES)].includes(requested)?requested:'library';
  if(OUTLINE_FAMILIES[state.page])choosePack(state.page);
  else if(state.page==='fun')choosePack('fun');
  else if(state.page==='library'&&state.pack!=='classic'&&state.pack!=='chibi')choosePack('classic');
  renderApp();closeMenu();window.scrollTo({top:0,behavior:'instant'});
}

document.addEventListener('click',async event=>{
  if(event.target.closest('.skip-link')){event.preventDefault();$('#main-content').focus();return;}
  const button=event.target.closest('[data-action]');if(!button)return;const action=button.dataset.action;
  try{
    if(action==='navigate'){navigate(button.dataset.page);return;}
    if(action==='menu'){const open=!$('#sidebar').classList.contains('open');$('#sidebar').classList.toggle('open',open);$('#sidebar-scrim').classList.toggle('open',open);syncMenuAccessibility();return;}
    if(action==='theme'){state.theme=state.theme==='light'?'dark':'light';if(iconFamily()&&state.outlineColorAuto){state.controls.color=outlineInk();renderInspector();refreshDialogPreview();}updateTheme();workbench.refresh();nagiStudio.refresh();saveSettings();return;}
    if(action==='motion'){state.motion=!state.motion;saveSettings();renderApp();toast(state.motion?'Đã bật chuyển động.':'Đã tắt chuyển động.');return;}
    if(action==='pack'){choosePack(button.dataset.pack);state.page=OUTLINE_FAMILIES[state.pack]?state.pack:state.pack==='fun'?'fun':'library';history.replaceState(null,'','#'+state.page);renderApp();if(event.detail===0)$(`[data-action="pack"][data-pack="${state.pack}"]`)?.focus();return;}
    if(action==='icon-size-preset'){const inDialog=Boolean(button.closest('#asset-dialog'));state.controls.size=clamp(button.dataset.size,16,128);renderInspector();if(!inDialog)$(`#inspector [data-action="icon-size-preset"][data-size="${state.controls.size}"]`)?.focus();const dialogSize=$('#dialog-size');if(dialogSize){dialogSize.value=state.controls.size;$('#dialog-size-value').textContent=state.controls.size+' px';}$$('[data-action="icon-size-preset"]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.size)===state.controls.size);b.setAttribute('aria-pressed',String(Number(b.dataset.size)===state.controls.size));});refreshDialogPreview();return;}
    if(action==='category'){state.category=button.dataset.category;state.limit=30;$$('.category-pill[data-category]').forEach(b=>{b.classList.toggle('active',b.dataset.category===state.category);b.setAttribute('aria-pressed',String(b.dataset.category===state.category));});refreshGallery();return;}
    if(action==='density'){state.density=button.dataset.density;saveSettings();$$('[data-action="density"]').forEach(b=>{b.classList.toggle('active',b.dataset.density===state.density);b.setAttribute('aria-pressed',String(b.dataset.density===state.density));});refreshGallery();return;}
    if(action==='clear-search'){state.query='';state.category='all';state.limit=30;renderLibrary();$('#asset-search')?.focus();return;}
    if(action==='load-more'){state.limit+=30;refreshGallery();return;}
    if(action==='select-asset'){
      const previous=assetMap.get(state.selected);state.selected=button.dataset.key;const a=assetMap.get(state.selected);configureSelection(a,previous);
      $$('.asset-card').forEach(el=>el.classList.toggle('selected',el.dataset.asset===state.selected));renderInspector();
      if(window.innerWidth<=600||state.page==='collections')openExport();return;
    }
    if(action==='favorite'){
      const key=button.dataset.key;if(!assetMap.has(key))return;const was=state.favorites.has(key);was?state.favorites.delete(key):state.favorites.add(key);writeStore('favorites',[...state.favorites]);
      $$(`.favorite-button[data-key="${key}"]`).forEach(b=>{b.classList.toggle('saved',!was);b.setAttribute('aria-pressed',String(!was));b.setAttribute('aria-label',`${was?'Yêu thích':'Bỏ yêu thích'} ${assetMap.get(key).name}`);});renderNav();if(state.page==='collections')renderCollections();toast(was?'Đã bỏ khỏi mục yêu thích.':'Đã lưu vào bộ sưu tập của ní.');return;
    }
    if(action==='color'){state.controls.color=button.dataset.color;if(iconFamily())state.outlineColorAuto=false;renderInspector();return;}
    if(action==='loop'){state.controls.loop=!state.controls.loop;renderInspector();return;}
    if(action==='dialog-loop'){state.controls.loop=!state.controls.loop;button.classList.toggle('on',state.controls.loop);button.setAttribute('aria-checked',String(state.controls.loop));renderInspector();refreshDialogPreview();return;}
    if(action==='replay'){const el=$('#selected-preview');if(el){el.innerHTML=`<span class="preview-label">${state.controls.size} × ${state.controls.size} px · SVG</span>${currentExport('selected',{animate:state.motion,trigger:'auto'}).svg}<button class="icon-button replay-button" data-action="replay" aria-label="Phát lại chuyển động">${ui('refresh')}</button>`;}return;}
    if(action==='open-export'){openExport(button.dataset.source||'selected');return;}
    if(action==='export'){button.disabled=true;try{await performExport(button.dataset.format,button.dataset.source||'selected');}finally{button.disabled=false;}return;}
    if(action==='copy-react'){const a=currentExport('selected');const ok=await copyText(toReact(a.svg,componentName(a.name)));if(ok)toast('Đã sao chép component React tự chứa.');else{openExport();state.exportTab='react';syncExportTab();toast('Ní có thể chọn và sao chép mã trong hộp này.','info');}return;}
    if(action==='close-dialog'){$('#asset-dialog').close();return;}
    if(action==='dialog-replay'){$('#dialog-preview').innerHTML=currentExport(state.dialogSource,{animate:state.motion,trigger:'auto'}).svg;return;}
    if(action==='export-tab'){state.exportTab=button.dataset.format;syncExportTab();return;}
    if(action==='copy-export'){const ok=await copyText($('#export-code').value);if(ok)toast('Đã sao chép mã.');else{$('#export-code').focus();$('#export-code').select();toast('Ní giữ trên phần mã để sao chép, hoặc bấm Tải file.','info');}return;}
    if(action==='download-code'){const a=currentExport();const format=state.exportTab;downloadText(`${a.name}.${format==='react'?'jsx':format}`,exportCode(),format==='svg'?'image/svg+xml':format==='html'?'text/html':'text/javascript');toast('Đã tạo file '+(format==='react'?'JSX':format.toUpperCase())+'.');return;}
    if(action==='character'){state.studio.character=button.dataset.character;state.studio.color=charMap.get(state.studio.character).color;state.studio.secondary=CHARACTER_SECONDARY[state.studio.character];renderStudio();return;}
    if(action==='chibi-state'){state.studio.state=button.dataset.state;state.studio.message=MESSAGES[state.studio.state];renderStudio();return;}
    if(action==='studio-color'){state.studio.color=button.dataset.color;renderStudio();return;}
    if(action==='studio-loop'){state.studio.loop=!state.studio.loop;renderStudio();return;}
    if(action==='studio-replay'){updateStudioPreview();return;}
    if(action==='stage-bg'){state.studio.bg=button.dataset.bg;$('#studio-stage').dataset.bg=state.studio.bg;$$('[data-action="stage-bg"]').forEach(b=>{b.classList.toggle('active',b.dataset.bg===state.studio.bg);b.setAttribute('aria-pressed',String(b.dataset.bg===state.studio.bg));});return;}
    if(action==='save-preset'){showPresetDialog();return;}
    if(action==='close-preset'){$('#preset-dialog').close();return;}
    if(action==='collection-tab'){state.collectionTab=button.dataset.tab;renderCollections();return;}
    if(action==='favorite-pack'){state.favoritePack=button.dataset.pack;renderCollections();return;}
    if(action==='load-preset'){const p=state.presets.find(p=>p.id===button.dataset.id);if(p){const clean=sanitizePreset(p);state.studio={...state.studio,...clean};navigate('studio');toast('Đã mở preset '+p.name+'.');}return;}
    if(action==='delete-preset'){const index=state.presets.findIndex(p=>p.id===button.dataset.id);if(index<0)return;const item=state.presets[index];deletedPresets.set(item.id,item);state.presets.splice(index,1);writeStore('presets',state.presets);renderCollections();const toastEl=document.createElement('div');toastEl.className='toast';toastEl.innerHTML=ui('trash')+`<span>Đã xóa ${escape(item.name)}.</span><button class="text-button" data-action="undo-preset" data-id="${escape(item.id)}">Hoàn tác</button>`;$('#toast-region').append(toastEl);toastEl.style.pointerEvents='auto';setTimeout(()=>{toastEl.remove();deletedPresets.delete(item.id);},9000);return;}
    if(action==='undo-preset'){const item=deletedPresets.get(button.dataset.id);if(item){state.presets.push(item);deletedPresets.delete(item.id);writeStore('presets',state.presets);renderCollections();button.closest('.toast')?.remove();toast('Đã khôi phục preset.');}return;}
    if(action==='backup'){downloadText('h2t-motion-workspace.json',JSON.stringify({schema:'h2t.motion.workspace',version:1,exportedAt:new Date().toISOString(),favorites:[...state.favorites],presets:state.presets},null,2),'application/json');toast('Đã tạo bản sao lưu bộ sưu tập.');return;}
    if(action==='import-backup'){$('#backup-input').click();return;}
    if(action==='download-pack'){exportAssetList(visibleAssets(),`H2T ${state.pack}`,`h2t-${state.pack}-icons.zip`);return;}
    if(action==='download-favorites'){const assets=[...state.favorites].map(k=>assetMap.get(k)).filter(a=>state.favoritePack==='all'||(state.favoritePack==='chibi'?a.kind==='chibi':a.variant===state.favoritePack));exportAssetList(assets,'H2T Favorites','h2t-favorites.zip');return;}
    if(action==='use-project'){const p=PROJECTS.find(p=>p.id===button.dataset.project);if(p){state.studio={...state.studio,character:p.character,color:charMap.get(p.character).color,secondary:CHARACTER_SECONDARY[p.character],state:'working',accessory:'default',message:p.message};navigate('studio');}return;}
    if(action==='export-project'){const p=PROJECTS.find(p=>p.id===button.dataset.project);if(p)exportProject(p);return;}
    if(action==='copy-example'){const ok=await copyText(CODE_EXAMPLES[button.dataset.example]);toast(ok?'Đã sao chép ví dụ.':'Ní có thể chọn và sao chép đoạn mã trực tiếp.',ok?'check':'info');return;}
  }catch(error){console.error('H2T action failed',error);toast(error.message||'Chưa hoàn tất được. Ní thử lại nhé.','warning');button.disabled=false;}
});

document.addEventListener('input',event=>{
  const el=event.target;
  if(el.id==='asset-search'){state.query=el.value;state.limit=30;refreshGallery();}
  if(el.id==='icon-color'&&validColor(el.value)){state.controls.color=el.value;if(iconFamily())state.outlineColorAuto=false;$('#icon-hex').textContent=el.value.toUpperCase();updateSelectedPreview();}
  if(el.id==='icon-size'){state.controls.size=clamp(el.value,iconFamily()?16:24,128);$('#icon-size-value').textContent=`${state.controls.size} px`;updateSelectedPreview();}
  if(el.id==='icon-stroke'){state.controls.strokeWidth=clamp(el.value,1,3);$('#icon-stroke-value').textContent=`${state.controls.strokeWidth} px`;updateSelectedPreview();}
  if(el.id==='studio-color'&&validColor(el.value)){state.studio.color=el.value;updateStudioPreview();}
  if(el.id==='studio-message'){state.studio.message=el.value.slice(0,140);const speech=$('#studio-speech');speech.textContent=state.studio.message;speech.classList.toggle('hidden',!state.studio.message.trim());}
  if(el.id==='studio-duration'){state.studio.duration=clamp(el.value,600,2400);$('#studio-duration-value').textContent=(state.studio.duration/1000).toFixed(1)+' s';updateStudioPreview();}
  if(el.id==='studio-size'){state.studio.size=clamp(el.value,80,400);$('#studio-size-value').textContent=state.studio.size+' px';updateStudioPreview();}
  if(el.id==='dialog-color'&&validColor(el.value)){state.controls.color=el.value;if(iconFamily())state.outlineColorAuto=false;$('#dialog-color-value').textContent=el.value.toUpperCase();renderInspector();refreshDialogPreview();}
  if(el.id==='dialog-size'){state.controls.size=clamp(el.value,iconFamily()?16:24,128);$('#dialog-size-value').textContent=state.controls.size+' px';renderInspector();refreshDialogPreview();}
  if(el.id==='dialog-stroke'){state.controls.strokeWidth=clamp(el.value,1,3);$('#dialog-stroke-value').textContent=state.controls.strokeWidth+' px';renderInspector();refreshDialogPreview();}
});
document.addEventListener('change',async event=>{
  const el=event.target;
  if(el.id==='sort-select'){state.sort=el.value;refreshGallery();}
  if(el.id==='animation-select'){state.controls.animation=el.value;updateSelectedPreview();}
  if(el.id==='duration-select'){state.controls.duration=Number(el.value);updateSelectedPreview();}
  if(el.id==='trigger-select'){state.controls.trigger=el.value;updateSelectedPreview();}
  if(el.id==='accessory-select'){state.studio.accessory=el.value;updateStudioPreview();}
  if(el.id==='backup-input'){try{await importBackup(el.files[0]);}catch(error){toast(error.message,'warning');}el.value='';}
  if(el.id==='dialog-duration'){state.controls.duration=Number(el.value);renderInspector();refreshDialogPreview();}
  if(el.id==='dialog-animation'){state.controls.animation=el.value;renderInspector();refreshDialogPreview();}
  if(el.id==='dialog-trigger'){state.controls.trigger=el.value;renderInspector();refreshDialogPreview();}
});
document.addEventListener('submit',event=>{
  if(event.target.id!=='preset-form')return;event.preventDefault();const name=$('#preset-name').value.trim();if(!name)return;
  if(state.presets.length>=100){toast('Đã có 100 preset. Ní sao lưu rồi xóa bớt mẫu chưa dùng nhé.','info');return;}
  const id=globalThis.crypto?.randomUUID?.()||`preset-${Date.now()}`;const preset=sanitizePreset({...state.studio,id,name});state.presets.unshift(preset);const saved=writeStore('presets',state.presets);$('#preset-dialog').close();if(saved)toast('Đã lưu '+name+' vào Chibi của ní.');
});
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&!$('#asset-dialog').open&&!$('#preset-dialog').open){const search=$('#asset-search');if(search){event.preventDefault();search.focus();}}
  if(event.key==='Escape')closeMenu();
});
$('#sidebar-scrim').addEventListener('click',closeMenu);
for(const dialog of [$('#asset-dialog'),$('#preset-dialog')])dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
window.addEventListener('hashchange',route);
window.addEventListener('resize',syncMenuAccessibility);
hydrateIcons();route();
