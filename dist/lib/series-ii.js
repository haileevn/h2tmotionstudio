// H2T Signature Collection II: dependency-free renderer in the Studio family API.
import drawings from './series-ii-data.js';

const definitions = {
  elite: { caption:'Nét thanh', description:'Nét mảnh, bố cục rõ. Chi tiết nhấn nhẹ rồi trở về ổn định.', motion:'highlight', motionLabel:'Nhấn nhẹ', frames:'0%,100%{opacity:1}40%{opacity:.25}' },
  neo: { caption:'Luồng tín hiệu', description:'Hình học góc cạnh; nét tín hiệu chuyển động bên trong khung cố định.', motion:'signal', motionLabel:'Chạy tín hiệu', frames:'0%,100%{stroke-dashoffset:0}40%{stroke-dashoffset:4}' },
  zen: { caption:'Nhịp thở', description:'Đường cong lấy cảm hứng từ thiên nhiên, chuyển động lên xuống nhẹ.', motion:'breathe', motionLabel:'Nhịp thở', frames:'0%,100%{transform:translateY(0)}50%{transform:translateY(-.65px)}' },
  royal: { caption:'Điểm sáng', description:'Hình dáng trang sức và huy hiệu, với một nhịp nhấn trên chi tiết.', motion:'glint', motionLabel:'Điểm sáng', frames:'0%,100%{opacity:1}50%{opacity:.35}' }
};
const xml = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const numeric = (n, fallback, min, max) => Number.isFinite(Number(n)) && n != null ? Math.min(max, Math.max(min, Number(n))) : fallback;
const session = Math.random().toString(36).slice(2,9);
let next = 0;

export const SERIES_II_FAMILIES = Object.freeze(Object.fromEntries(Object.entries(definitions).map(([id, def]) => {
  const family = drawings.filter(item => item.family.toLowerCase() === id);
  const [{family:shortName, stroke:strokeWidth, duration}] = family;
  const icons = Object.freeze(family.map(({name:id,label}) => Object.freeze({id,name:label,label})));
  return [id, Object.freeze({
    id, icons, name:'H2T '+shortName, shortName, strokeWidth, duration, caption:def.caption,
    description:def.description, tempos:[Math.round(duration*.75/50)*50, duration, Math.round(duration*1.35/50)*50],
    animations:[{id:def.motion,label:def.motionLabel},{id:'none',label:'Tĩnh'}],
    render:(name,options) => renderSeriesIIIcon(id,name,options),
  })];
})));

export function renderSeriesIIIcon(family, id, options={}) {
  if (!Object.hasOwn(SERIES_II_FAMILIES, family)) throw new RangeError('Unknown Series II family: '+family);
  const spec = SERIES_II_FAMILIES[family];
  const def = definitions[family];
  const item = drawings.find(d => d.family.toLowerCase() === family && d.name === id);
  if (!item) throw new RangeError('Unknown Series II icon: '+family+'/'+id);
  const size=numeric(options.size,24,12,512), stroke=numeric(options.strokeWidth,spec.strokeWidth,1,3);
  const duration=numeric(options.duration,spec.duration,150,3500);
  const color=/^#[0-9a-f]{6}$/i.test(options.color) ? options.color : 'currentColor';
  const animated=options.animate===true && options.animation!=='none';
  const scope=animated?'h2tsii-'+session+'-'+(++next):'';
  const root='.'+scope, detail='.'+scope+'-detail', key=scope+'-motion';
  const selector=options.trigger==='hover' ?
    `${root}:hover ${detail},:is(button,a,[tabindex]):focus-visible ${root} ${detail}` : `${root} ${detail}`;
  const css=animated ? `<style>@keyframes ${key}{${def.frames}}${selector}{animation:${key} ${duration}ms ease-in-out ${options.loop===true?'infinite':'1'};${family==='neo'?'stroke-dasharray:5 1;':''}}@media (prefers-reduced-motion:reduce){${selector}{animation:none!important;stroke-dasharray:none!important;}}</style>`:'';
  const title=xml(options.title ?? `${spec.name} · ${item.label}`);
  const a11y=options.decorative===true?'aria-hidden="true"':'role="img" aria-label="'+title+'"';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" color="${color}" data-icon="${id}" data-variant="${family}"${animated?` class="${scope}"`:''} ${a11y}>${options.decorative===true?'':`<title>${title}</title>`}${css}<path d="${item.paths[0]}"/><path${animated?` class="${scope}-detail"`:''} d="${item.paths[1]}"/></svg>`;
}
