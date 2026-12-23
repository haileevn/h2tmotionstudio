/** Build the downloadable, dependency-free H2T kit and self-hostable source. */
import { readFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { ICONS } from '../dist/lib/icons.js';
import { CHARACTERS, CHIBI_STATES } from '../dist/lib/chibi.js';
import { SCENE_PROJECTS, SCENE_STATES, sceneToHTML, sceneToReact } from '../dist/lib/scenes.js';
import { SIGNATURE_ICONS, SIGNATURE_ANIMATIONS, renderSignatureIcon } from '../dist/lib/signature.js';
import { PREMIUM_ICONS, PREMIUM_ANIMATIONS, renderPremiumIcon } from '../dist/lib/premium.js';
import { SERIES_II_FAMILIES } from '../dist/lib/series-ii.js';
import { NAGI_STATES, NAGI_PALETTE, renderNagi, renderNagiMark } from '../dist/lib/nagi.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const downloads = resolve(root, 'dist/downloads');
await mkdir(downloads, { recursive: true });

const kitReadme = `# H2T Motion Kit

Bộ SVG chuyển động cho các project H2T: **${ICONS.length} icon gốc** theo hai phong cách Classic/Fun, **${SIGNATURE_ICONS.length} icon H2T Classic Signature**, **${PREMIUM_ICONS.length} icon H2T Premium**, **${CHARACTERS.length} nhân vật Chibi**, mỗi nhân vật có **${CHIBI_STATES.length} trạng thái**.

Phiên bản 1.6.1 cập nhật **H2T Nagi Signature 2.0.1** theo tạo hình B: mascot rắn ngọc xanh với **${NAGI_STATES.length} tư thế trạng thái riêng**, mắt hạnh nhân và hai nét ngà ở thái dương; mark có bản màu/đơn sắc. Nagi có registry và demo riêng. Bản self-host 1.6.2 bổ sung 24 icon Signature Collection II (Elite, Neo, Zen, Royal).

Các module JavaScript chạy độc lập, không cần npm install và không tải tài nguyên từ bên ngoài. Gói này là mã nguồn để sao chép vào project; chưa phải package được phát hành trên npm.

## Mở bản demo

Giải nén, mở terminal trong thư mục h2t-motion rồi chạy:

\`\`\`bash
python3 -m http.server 8000
\`\`\`

Mở http://localhost:8000. Hãy dùng máy chủ HTTP, vì trình duyệt thường chặn ES modules khi mở trực tiếp bằng file://.

## Đưa vào project

Sao chép nguyên thư mục h2t-motion vào mã nguồn hoặc thư mục tài nguyên web. Giữ các module JavaScript cạnh nhau.

\`\`\`html
<button type="button" aria-label="Thông báo">
  <span id="notification-icon"></span>
</button>
<div id="welcome-mascot"></div>
<script type="module">
  import { mountIcon, mountChibi } from './h2t-motion/index.js';

  const bell = mountIcon(document.querySelector('#notification-icon'), 'bell', {
    size: 28,
    color: '#7270f4',
    variant: 'fun',
    animate: true,
    trigger: 'hover',
    loop: false,
  });

  const buddy = mountChibi(document.querySelector('#welcome-mascot'), {
    character: 'buddy',
    state: 'welcome',
    size: 160,
    animate: true,
    loop: false,
  });

  // Gọi sau khi ứng dụng đã lưu dữ liệu thành công:
  // buddy.setState('success');
  // bell.update({ color: '#239b73' });
  // buddy.replay();
  // buddy.destroy();
</script>
\`\`\`

mountIcon và mountChibi trả về các hàm update, replay, destroy. mountIcon có thêm setIcon(id); mountChibi có thêm setState(id).

## Tạo chuỗi SVG trực tiếp

\`\`\`js
import { renderIcon, renderChibi, ICONS, CHARACTERS, CHIBI_STATES } from './h2t-motion/index.js';

const svg = renderIcon('rocket', {
  size: 48, color: '#7270f4', secondary: '#c4b5fd',
  variant: 'fun', animation: 'float', duration: 1200,
  animate: true, loop: false, trigger: 'auto',
});
const mascot = renderChibi('mam', 'happy', { size: 180, animate: true, loop: false });
\`\`\`

Mỗi chuỗi là SVG hoàn chỉnh, có CSS animation bên trong. Chỉ chèn SVG do module tạo; không chèn tùy ý SVG không rõ nguồn gốc.

| Tùy chọn | Icon | Chibi |
| --- | --- | --- |
| size | Kích thước px | Kích thước px |
| color, secondary | Màu nét và màu phụ | Màu trang phục/chủ đạo và màu phụ |
| animate, loop | Bật chuyển động, cho phép lặp | Bật chuyển động, cho phép lặp |
| duration | Mili giây cho một chu kỳ | Mili giây cho một chu kỳ |
| variant | classic hoặc fun | Không áp dụng |
| animation | auto, pulse, bounce, wiggle, spin, draw, float, pop, none | Theo trạng thái nhân vật |
| trigger | auto hoặc hover | Không áp dụng |
| accessory | Không áp dụng | none, laptop, plant hoặc chef |

Danh sách tên hợp lệ có trong ICONS, CHARACTERS và CHIBI_STATES. Các nhân vật: buddy, luna, bot, mam, map, miu.

## H2T Classic Signature

Mở examples/signature.html để thử bộ icon đơn sắc có góc vát 45° và hai nét song song trong chi tiết nghiệp vụ. Module signature.js độc lập, không cần nạp icons.js. SIGNATURE_ICONS chứa danh sách ${SIGNATURE_ICONS.length} ID hợp lệ.

\`\`\`js
import { mountSignatureIcon, renderSignatureIcon } from './h2t-motion/index.js';

const bell = mountSignatureIcon(document.querySelector('#notification-icon'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.8,
  animate: true, trigger: 'hover', loop: false, duration: 640,
  decorative: true, // Nút bao quanh đã có aria-label.
});
const ready = renderSignatureIcon('order-ready', {
  size: 32, color: '#9A431C', animate: false,
});
\`\`\`

Signature dùng animation auto, trace, shift, turn, signal hoặc none. Mặc định animate:false, loop:false và color:currentColor. animate:false tắt cả hover. Đọc design-system/signature.md để chọn kích thước, tương tác và màu phù hợp. Khi nhúng SVG bằng img, màu chữ và hover của trang không đi vào SVG; dùng SVG inline để kế thừa currentColor.

## H2T Premium

Mở examples/premium.html để thử ${PREMIUM_ICONS.length} icon có đường cong mềm, góc bo rộng và cặp nét cong mang nhận diện H2T. Bộ Premium dùng cùng ID với Signature, nhưng có hình vẽ và chuyển động riêng. Chọn một bộ nhất quán cho cùng vùng điều khiển.

\`\`\`js
import { mountPremiumIcon } from './h2t-motion/index.js';

const bell = mountPremiumIcon(document.querySelector('#notification-icon'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.65,
  animate: true, trigger: 'hover', loop: false, duration: 800,
  decorative: true, // Nút bao quanh đã có aria-label.
});
\`\`\`

premium.js là module độc lập, không cần signature.js. PREMIUM_ICONS và PREMIUM_ANIMATIONS chứa các ID có thật; dùng renderPremiumIcon để tạo chuỗi SVG hoặc mountPremiumIcon để gắn vào DOM. Controller trả về update, setIcon, replay và destroy. Các chuyển động gồm auto, flow, sway, turn, trace, none. Mặc định là currentColor, nét 1.65, nhịp 800 ms, animate:false và loop:false. Cài đặt giảm chuyển động giữ hình tĩnh đầy đủ. Đọc design-system/premium.md để tích hợp.

## H2T Nagi Signature

Mở examples/nagi.html để thử mascot chung của H2T theo tạo hình B. Mắt hạnh nhân có mí thư thái, mõm gọn, cổ chữ S dày, đuôi móc cong và hai nét ngà thuôn ở thái dương là các dấu nhận diện. Tư thế ngủ, làm việc và ăn mừng thay cả dáng thân; tư thế chính và mark gợi số 2. Nagi giữ palette gốc khi đổi theme; Mập, Mầm và các nhân vật khác tiếp tục phục vụ câu chuyện của từng project.

\`\`\`js
import { mountNagi, renderNagiMark, NAGI_STATES } from './h2t-motion/index.js';

const nagi = mountNagi(document.querySelector('#h2t-mascot'), 'idle', {
  size: 240, duration: 1000, animate: true, loop: false,
  decorative: true, // Khung bên cạnh đã có nội dung trạng thái.
});

// Gọi khi tác vụ thật bắt đầu:
nagi.setState('working');
// Chỉ gọi sau khi ứng dụng đã xác nhận thành công:
nagi.setState('success');

const mark = renderNagiMark({ size: 32, monochrome: true, color: 'currentColor' });
\`\`\`

nagi.js là ES module độc lập với NAGI_STATES, NAGI_PALETTE, renderNagi, renderNagiMark và mountNagi. Controller có update, setState, replay, destroy. Mặc định size 240, nhịp 1000 ms, animate:false, loop:false. Mark luôn tĩnh; bản đơn sắc kế thừa màu chữ khi SVG được nhúng inline. Không chuyển trạng thái bằng timer hoặc từ kết thúc animation. Giảm chuyển động giữ tư thế tĩnh đầy đủ. Xem design-system/nagi.md để tích hợp.

assets/nagi-concept.png là bảng so sánh A/B, trong đó B là hướng đã chọn; assets/nagi-bold-master.png là minh họa Nagi B độc lập, nền trong suốt. Đây là ảnh tĩnh. Các trạng thái vận hành và mark được dựng bằng vector theo nhận diện B, độc lập với hai ảnh PNG. Gói h2t-nagi-signature.zip riêng có 12 SVG động, 12 SVG tĩnh và 2 bản mark dựng sẵn. Demo trong Motion Kit có nút xuất SVG theo bản xem trước.

## Câu chuyện đơn hàng và khung trạng thái

Mở examples/order-story.html để thử luồng nhận đơn → chuẩn bị → sẵn sàng. stories.js có renderer SVG, bộ điều khiển sự kiện và mountOrderStory. Trạng thái không tự chuyển theo thời gian; chỉ gửi sự kiện sau khi ứng dụng xác nhận dữ liệu thật.

scenes.js cung cấp 28 mẫu nội dung theo 4 project × 7 trạng thái, cùng renderScene, mountScene, sceneToHTML và sceneToReact. Thư mục scenes chứa sẵn các bản HTML và React JSX, còn design-system chứa token và quy chuẩn nhận diện.

Truyền onAction khi dùng mountScene hoặc component React để nối nút với chức năng của project. HTML là bản demo độc lập, nút chỉ phản hồi cục bộ.

## Xuất thêm định dạng

export.js chứa downloadSVG, downloadPNG, downloadText, downloadZip, createZipBlob, toReact và toHTML. Các hàm xử lý DOM, clipboard hoặc canvas cần chạy trong trình duyệt. PNG là ảnh tĩnh; SVG giữ chuyển động. Component React xuất từ toReact dùng useId của React 18 trở lên và không yêu cầu H2T runtime.

## Chuyển động và khả năng truy cập

- Tất cả chuyển động tôn trọng prefers-reduced-motion của thiết bị.
- Hover của icon cũng phản hồi khi nút bao quanh nhận focus từ bàn phím; SVG không tự thêm điểm dừng Tab.
- Với nút chỉ có icon, đặt aria-label mô tả hành động lên nút.
- SVG nhúng bằng img có thể chạy chuyển động tự động nhưng không nhận hover/focus CSS từ trang. Dùng SVG inline hoặc mountIcon để tương tác.
- Trạng thái thành công, lỗi hay mất kết nối cần đến từ dữ liệu thật của ứng dụng; nhân vật chỉ minh họa trạng thái đó.

## Nội dung

- index.js: API mountIcon/mountChibi và các export chính.
- icons.js: dữ liệu và renderer icon.
- signature.js: ${SIGNATURE_ICONS.length} icon Classic Signature và API render/mount riêng.
- premium.js: ${PREMIUM_ICONS.length} icon Premium đường cong mềm và API render/mount riêng.
- nagi.js: ${NAGI_STATES.length} trạng thái Nagi, palette chuẩn, renderer, controller và mark tĩnh.
- chibi.js: nhân vật và renderer Chibi.
- export.js: công cụ xuất tệp chạy trong trình duyệt.
- stories.js: renderer bếp và điều khiển tiến độ đơn theo sự kiện.
- scenes.js: khung trạng thái, mẫu nội dung và bộ xuất HTML/React.
- scenes/: 28 khung có sẵn, mỗi khung có HTML và React JSX.
- examples/order-story.html: bản thử luồng đơn hàng.
- examples/signature.html: bộ mẫu H2T Classic Signature, hỗ trợ hover/focus và chạm để phát lại.
- examples/premium.html: bộ mẫu H2T Premium, hỗ trợ tìm kiếm, đổi màu/kích thước, theme và chuyển động.
- examples/nagi.html: gallery Nagi, chọn trạng thái, kích thước, theme, phát một lần/lặp chủ động và xuất SVG.
- assets/nagi-concept.png: bảng tạo hình A/B, B là hướng đã chọn.
- assets/nagi-bold-master.png: minh họa Nagi B tĩnh, nền trong suốt.
- design-system/: token và quy chuẩn nhận diện H2T.
- index.html: demo tương tác.
- package.json: khai báo ES modules, không có dependency.
`;

const demo = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>H2T Motion Kit · Demo</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f7f7f8;color:#242428;font:16px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
main{max-width:1056px;margin:auto;padding:40px 24px 64px}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:40px}
.brand{display:flex;align-items:center;gap:12px;font-size:18px;font-weight:500}
.mark{display:grid;place-items:center;background:#29292e;color:#fff;border-radius:8px;width:48px;height:48px;font-size:14px;font-weight:600}
.pill{font-size:14px;color:#626269}
h1{font-size:clamp(28px,4vw,40px);font-weight:500;line-height:1.2;letter-spacing:-.025em;margin:0 0 12px}
h2{margin:0;font-size:20px;font-weight:500;line-height:1.4}
p{margin:0 0 16px;color:#626269}.intro{max-width:650px}
.layout{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:32px}
.card{background:#fff;border:1px solid #e1e1e5;border-radius:16px;padding:24px;min-width:0}
.card-top{display:flex;justify-content:space-between;align-items:center;gap:16px}
.card-top span{font-size:14px;color:#626269}
.stage{width:100%;min-height:240px;display:flex;align-items:center;justify-content:center;background:#fafafa;border:1px solid #efeff1;border-radius:4px;margin:20px 0;cursor:pointer;transition:background-color 160ms ease}
.stage:hover{background:#f5f5f7}
.stage:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #5743a4;outline-offset:3px}
.stage svg{display:block}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}
label{display:grid;gap:8px;font-size:14px;font-weight:500}
select,input,button{font:inherit}
select,input[type=color]{width:100%;height:44px;border:1px solid #d6d6dc;border-radius:8px;background:#fff;padding:8px;color:#35353b;font-size:14px}
input[type=color]{padding:4px;cursor:pointer}
.actions{display:flex;gap:8px;margin-top:20px;flex-wrap:wrap}
.button{border:1px solid #d6d6dc;border-radius:8px;padding:10px 16px;color:#45454d;background:#fff;cursor:pointer;font-size:14px;font-weight:500;transition:background-color 160ms ease,border-color 160ms ease}
.button:hover{background:#f2f2f4}.button.primary{background:#29292e;color:#fff;border-color:#29292e}.button.primary:hover{background:#3b3b43;border-color:#3b3b43}
.gallery{margin-top:24px}.gallery p{margin:8px 0 20px;font-size:14px}
.icon-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:8px}
.icon-tile{border:1px solid #e4e4e8;background:#fafafa;border-radius:8px;display:grid;place-items:center;min-height:64px;padding:12px;cursor:pointer;transition:background-color 160ms ease,border-color 160ms ease}
.icon-tile:hover{background:#f0f0f3}.icon-tile[aria-pressed=true]{border-color:#6d5cb1;background:#f0f0f3}
footer{margin-top:24px;font-size:14px;color:#626269}
code{background:#ededf0;border-radius:4px;padding:2px 4px;font-size:14px}a{color:#514095}
#status{font-size:14px;color:#626269;margin-top:16px;min-height:24px}
@media(max-width:700px){main{padding:24px 16px 36px}header{margin-bottom:32px}.layout{grid-template-columns:1fr;gap:16px}.card{padding:20px}.icon-grid{grid-template-columns:repeat(6,1fr)}.pill{display:none}.stage{min-height:208px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main>
<header><div class="brand"><span class="mark">H2T</span><span>Motion Kit</span></div><span class="pill">SVG · JavaScript thuần</span></header>
<h1>Icon và Chibi dùng chung cho H2T</h1><p class="intro">Thử màu sắc, biểu cảm và chuyển động. Tải SVG hoặc dùng module JavaScript trong project tiếp theo của ní.</p>
<div class="layout"><section class="card"><div class="card-top"><h2 id="icon-title">Chuông thông báo</h2><span>Chạm để phát lại</span></div><button class="stage" id="icon-stage" type="button" aria-label="Phát lại chuyển động icon"><span id="icon-art"></span></button><div class="fields"><label>Phong cách<select id="variant"><option value="classic">Classic · nét tối giản</option><option value="fun" selected>Fun · vui nhộn</option></select></label><label>Màu chủ đạo<input id="color" type="color" value="#7870e9"></label></div><div class="actions"><button class="button primary" id="replay-icon" type="button">Phát lại</button><button class="button" id="download-icon" type="button">Tải SVG</button></div></section>
<section class="card"><div class="card-top"><h2 id="chibi-title">H2T Buddy</h2><span>Nhân vật SVG gốc</span></div><button class="stage" id="chibi-stage" type="button" aria-label="Phát lại chuyển động nhân vật"><span id="chibi-art"></span></button><div class="fields"><label>Người bạn<select id="character"></select></label><label>Trạng thái<select id="chibi-state"></select></label></div><div class="actions"><button class="button primary" id="replay-chibi" type="button">Phát lại</button><button class="button" id="download-chibi" type="button">Tải SVG</button></div></section></div>
<section class="card gallery"><h2>Thử thêm tình huống</h2><p><a href="./examples/signature.html">H2T Classic Signature</a> · <a href="./examples/premium.html">H2T Premium</a> · <a href="./examples/nagi.html">H2T Nagi Signature</a> · <a href="./examples/order-story.html">Mập trong bếp</a> · <a href="./scenes/restaurant-empty.html">Khung đơn hàng trống</a> · <a href="./design-system/README.md">Quy chuẩn H2T</a></p></section>
<section class="card gallery"><h2>Icon mẫu</h2><p id="inventory">Các mẫu trong bộ SVG dùng chung cho project H2T</p><div class="icon-grid" id="icon-grid"></div><p id="status" role="status" aria-live="polite"></p></section>
<footer>Đọc <a href="./README.md">README.md</a> để tích hợp. Demo dùng ES modules: chạy <code>python3 -m http.server 8000</code> trong thư mục này rồi mở <code>http://localhost:8000</code>. Cài đặt giảm chuyển động của thiết bị luôn được tôn trọng.</footer>
<noscript>Hãy bật JavaScript để thử icon và nhân vật tương tác.</noscript>
</main><script type="module">
import { ICONS, CHARACTERS, CHIBI_STATES, renderIcon, renderChibi, mountIcon, mountChibi } from './index.js';
import { downloadSVG } from './export.js';
const $ = id => document.getElementById(id);
let iconId = 'bell';
const iconOptions = () => ({ size: 100, variant: $('variant').value, color: $('color').value, secondary: '#c4b5fd', animate: true, loop: false, trigger: 'auto', duration: 900 });
const icon = mountIcon($('icon-art'), iconId, iconOptions());
const mascot = mountChibi($('chibi-art'), { character: 'buddy', state: 'welcome', size: 200, animate: true, loop: false, duration: 1200 });
for (const item of CHARACTERS) $('character').add(new Option(item.name, item.id));
for (const item of CHIBI_STATES) $('chibi-state').add(new Option(item.label, item.id));
$('inventory').textContent = ICONS.length + ' icon × 2 phong cách · ' + CHARACTERS.length + ' nhân vật × ' + CHIBI_STATES.length + ' trạng thái.';
const samples = ['bell', 'heart', 'rocket', 'cloud', 'coffee', 'bag', 'plant', 'robot', 'folder', 'wallet', 'check-circle', 'rice'];
function showIcons() {
  $('icon-grid').replaceChildren();
  for (const id of samples) {
    const item = ICONS.find(value => value.id === id);
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'icon-tile';
    button.setAttribute('aria-label', item.label); button.title = item.label;
    button.setAttribute('aria-pressed', String(id === iconId));
    button.innerHTML = renderIcon(id, { size: 30, variant: $('variant').value, color: $('color').value, trigger: 'hover', loop: false, decorative: true });
    button.addEventListener('click', () => { iconId = id; icon.setIcon(id); icon.update(iconOptions()); $('icon-title').textContent = item.label; showIcons(); $('status').textContent = 'Đã chọn ' + item.label.toLowerCase() + '.'; });
    $('icon-grid').append(button);
  }
}
function updateIcon() { icon.update(iconOptions()); showIcons(); }
function chibiOptions() { return { character: $('character').value, state: $('chibi-state').value, size: 200, animate: true, loop: false, duration: 1200 }; }
function updateChibi() { mascot.update(chibiOptions()); $('chibi-title').textContent = CHARACTERS.find(item => item.id === $('character').value).name; }
$('variant').addEventListener('change', updateIcon); $('color').addEventListener('input', updateIcon);
$('character').addEventListener('change', updateChibi); $('chibi-state').addEventListener('change', updateChibi);
$('replay-icon').addEventListener('click', () => icon.replay()); $('icon-stage').addEventListener('click', () => icon.replay());
$('replay-chibi').addEventListener('click', () => mascot.replay()); $('chibi-stage').addEventListener('click', () => mascot.replay());
$('download-icon').addEventListener('click', () => { downloadSVG(renderIcon(iconId, iconOptions()), 'h2t-' + iconId + '.svg'); $('status').textContent = 'Đã chuẩn bị SVG icon để tải xuống.'; });
$('download-chibi').addEventListener('click', () => { const options = chibiOptions(); downloadSVG(renderChibi(options.character, options.state, options), 'h2t-' + options.character + '-' + options.state + '.svg'); $('status').textContent = 'Đã chuẩn bị SVG nhân vật để tải xuống.'; });
showIcons();
</script></body></html>`;

const selfHostReadme = `# Tự chạy H2T Motion Studio

## Máy chủ tĩnh bằng Python

Mở terminal trong thư mục h2t-motion-studio đã giải nén:

\`\`\`bash
node scripts/package-downloads.mjs
python3 -m http.server --directory dist 8000
\`\`\`

Mở http://localhost:8000. Node.js và Python 3 chỉ cần cho bước tạo lại gói tải; máy chủ tĩnh của Studio không cần Node hoặc npm dependency. Có thể bỏ bước đóng gói nếu chỉ xem giao diện, nhưng các nút tải Motion Kit/mã nguồn cần ZIP đã được tạo.

## Docker

\`\`\`bash
docker build -t h2t-motion-studio .
docker run --rm -p 8080:80 h2t-motion-studio
\`\`\`

Mở http://localhost:8080. Docker build dùng Node và Python để tạo gói tải và chạy kiểm tra; image chạy cuối cùng chỉ phục vụ dist bằng Nginx tại cổng 80. Không có cơ sở dữ liệu hoặc dịch vụ API cần cấu hình.

## Coolify (Hải tự triển khai)

1. Giải nén, đưa nội dung thư mục h2t-motion-studio vào thư mục gốc của Git repo riêng. Không cần đưa các ZIP cũ vào repo.
2. Trong Coolify, tạo ứng dụng từ Git repo. Chọn build pack **Dockerfile**, Base Directory **/** và Dockerfile Location **/Dockerfile**.
3. Ports Exposes **80**. Nếu đặt Healthcheck trong giao diện, dùng HTTP, port **80**, path **/healthz**.
4. Đặt tên miền nếu cần, rồi Deploy. Sau khi chạy, mở **/#elite** và thử tải ZIP Collection II. Coolify sẽ tự build các ZIP từ mã nguồn. Không cần biến môi trường, tài khoản ChatGPT, cơ sở dữ liệu hoặc API.
5. Nếu chọn Docker Compose làm build pack thay vì Dockerfile, dùng docker-compose.yml và gắn domain cho service studio, cổng 80.

Tài liệu chính thức: https://coolify.io/docs/applications/builds/dockerfile

Gói này dựa trên Studio 1.6.1, giữ Nagi Signature B 2.0.1; bản tự host được gắn nhãn 1.6.2. Không thuộc nhánh 1.8.0 của website Sites.

## Kiểm tra và đóng gói lại

\`\`\`bash
node scripts/validate.mjs
node scripts/package-downloads.mjs
node scripts/validate.mjs --require-downloads
\`\`\`

Mã nguồn không kèm .git, nhận diện Sites, thông tin đăng nhập, ảnh QA hay bản ZIP lồng chính nó. Chạy lệnh đóng gói sẽ khôi phục các tệp ZIP được liên kết trong giao diện.

Các thiết lập yêu thích/preset được lưu trong trình duyệt của từng thiết bị. Muốn dùng tài nguyên trong project khác, tải SVG/React hoặc sao chép module từ dist/lib.
`;

const signatureReadme = `# H2T Classic Signature

${SIGNATURE_ICONS.length} icon nét được vẽ cho các project H2T. Lưới 24 × 24, nét mặc định 1.8, góc vát 45° trên hình bao phù hợp và hai nét song song nằm trong chi tiết có nghĩa. Mỗi icon giữ hình chính ổn định, chỉ chuyển động ở phần phục vụ hành động.

## Tệp trong bộ

- animated/: ${SIGNATURE_ICONS.length} SVG chuyển động tự chạy một lần, size 64 px, màu graphite #242428. Từng SVG chứa sẵn CSS và hỗ trợ prefers-reduced-motion.
- static/: ${SIGNATURE_ICONS.length} SVG tĩnh dùng currentColor, size 24 px, dành cho SVG inline trong giao diện.
- signature.js: module ES độc lập; không cần npm install hoặc tài nguyên mạng.
- manifest.json: danh sách ID, nhãn tiếng Việt, danh mục, chuyển động và đường dẫn SVG.
- signature.md: hướng dẫn nhận diện, kích thước và chuyển động.
- index.html: gallery thử hover, bàn phím và chạm để phát lại.

Hai thư mục SVG là hai cách xuất của cùng ${SIGNATURE_ICONS.length} icon, không phải ${SIGNATURE_ICONS.length * 2} thiết kế khác nhau.

## Mở gallery

Giải nén rồi chạy máy chủ tĩnh trong thư mục h2t-classic-signature:

\`\`\`bash
python3 -m http.server 8000
\`\`\`

Mở http://localhost:8000. Không mở index.html qua file:// vì gallery dùng ES modules. Các SVG riêng lẻ có thể mở trực tiếp bằng trình duyệt hoặc phần mềm đọc SVG.

## Tạo SVG

\`\`\`js
import { SIGNATURE_ICONS, renderSignatureIcon } from './signature.js';

const svg = renderSignatureIcon('folder', {
  size: 24, color: 'currentColor', strokeWidth: 1.8,
  animate: true, animation: 'auto', duration: 640,
  trigger: 'hover', loop: false,
});
\`\`\`

Chỉ chèn SVG do module này tạo. Dùng SIGNATURE_ICONS để tra ID hợp lệ; ID không có trong bộ sẽ phát sinh lỗi rõ ràng.

## Gắn vào giao diện

\`\`\`html
<button type="button" aria-label="Thông báo">
  <span id="notification-icon"></span>
</button>
<script type="module">
  import { mountSignatureIcon } from './signature.js';
  const bell = mountSignatureIcon(document.querySelector('#notification-icon'), 'bell', {
    size: 24, color: 'currentColor', animate: true,
    trigger: 'hover', loop: false, decorative: true,
  });
  // bell.update({ color: '#5B4FC7' });
  // bell.setIcon('mail');
  // bell.destroy();
</script>
\`\`\`

mountSignatureIcon trả về update, setIcon, replay và destroy. Mặc định color:currentColor, size theo module, strokeWidth:1.8, duration:640, animate:false và loop:false. animate:false tắt chuyển động kể cả trigger:hover. animation nhận auto, trace, shift, turn, signal hoặc none.

## Nhúng ảnh và xuất định dạng khác

SVG trong animated có màu cụ thể, phù hợp với img trên nền sáng. Khi dùng nền tối, đổi màu bằng renderer hoặc trong Studio trước khi xuất. currentColor trong SVG inline kế thừa màu chữ của trang; SVG tải bằng img là tài liệu riêng và không nhận màu, hover hay focus từ trang chứa ảnh. SVG tĩnh mở riêng thường hiển thị màu đen.

Studio có thể xuất component React JSX tự chứa hoặc PNG nền trong suốt. Component React dùng useId của React18+; không cần cài package H2T. PNG là ảnh tĩnh.

Chuyển động diễn đạt tương tác; không quyết định trạng thái nghiệp vụ. Chỉ dùng order-ready hoặc check-circle để minh họa kết quả đã được ứng dụng xác nhận. Vòng lặp chỉ nên bật cho loading đang chạy hoặc playground do người dùng chọn. Cài đặt giảm chuyển động của thiết bị luôn được tôn trọng.

Tài nguyên gốc được tạo cho các project H2T. Dấu h2t-mark là glyph nhận diện riêng, không phải dấu đóng lên các icon còn lại. Xem signature.md để giữ hình dáng nhất quán.
`;

const premiumReadme = `# H2T Premium

${PREMIUM_ICONS.length} icon H2T với đường cong mềm, góc bo rộng và nhịp chuyển động uyển chuyển. Hình chính luôn rõ nghĩa; cặp nét cong trong chi tiết giữ liên hệ với gia đình H2T. Lưới 24 × 24, nét mặc định 1.65, một lượt chuyển động 800 ms.

## Tệp trong bộ

- animated/: ${PREMIUM_ICONS.length} SVG động, tự chạy một lần, kích thước 64 px, màu graphite #242428.
- static/: ${PREMIUM_ICONS.length} SVG tĩnh, kích thước 24 px, dùng currentColor cho SVG inline.
- premium.js: module JavaScript tự chứa, không có dependency hoặc tài nguyên mạng.
- manifest.json: ID, tên, nhãn tiếng Việt, danh mục, chuyển động và đường dẫn xuất.
- premium.md: quy chuẩn hình dáng, chuyển động và tích hợp.
- index.html: gallery có tìm kiếm, kích thước, màu, sáng/tối, tắt chuyển động và phát lại.

Đây là ${PREMIUM_ICONS.length} thiết kế ở hai dạng xuất, không phải ${PREMIUM_ICONS.length * 2} thiết kế khác nhau. Premium dùng cùng ID nghiệp vụ với Signature để đổi bộ thuận tiện, nhưng dùng hình vẽ và API riêng.

## Mở gallery

Giải nén, mở terminal trong thư mục h2t-premium và chạy:

\`\`\`bash
python3 -m http.server 8000
\`\`\`

Mở http://localhost:8000. Gallery dùng ES modules nên cần HTTP; các SVG riêng lẻ có thể mở trực tiếp. Màu và kích thước trong gallery chỉ thay bản xem thử; liên kết tải lấy tệp dựng sẵn trong animated/ hoặc static/. Dùng renderer hoặc Studio để xuất tùy chỉnh.

## Dùng trong project

\`\`\`js
import { PREMIUM_ICONS, renderPremiumIcon, mountPremiumIcon } from './premium.js';

const svg = renderPremiumIcon('leaf', {
  size: 24, color: 'currentColor', strokeWidth: 1.65,
  animate: true, animation: 'auto', duration: 800,
  trigger: 'hover', loop: false,
});

// Container nằm trong nút đã có nhãn truy cập.
const icon = mountPremiumIcon(document.querySelector('#notification-icon'), 'bell', {
  size: 24, animate: true, trigger: 'hover', loop: false, decorative: true,
});
// icon.update({ color: '#246747' });
// icon.setIcon('mail');
// icon.replay();
// icon.destroy();
\`\`\`

Các options chính: size, color, strokeWidth, duration, animate, loop, trigger, animation, title, decorative. Mặc định color:currentColor, strokeWidth:1.65, duration:800, animate:false, loop:false. Các animation ID là auto, flow, sway, turn, trace, none. Đọc PREMIUM_ICONS và PREMIUM_ANIMATIONS trước khi chọn ID. ID không hợp lệ phát sinh lỗi rõ ràng.

Chỉ chèn SVG do module tạo. animate:false tắt cả hover; prefers-reduced-motion giữ hình tĩnh đầy đủ. Nút bao quanh sở hữu focus và tên truy cập; decorative:true dành cho icon đã có nhãn ở nút. Dùng cùng một bộ trong cùng vùng điều khiển.

## Định dạng và màu

SVG inline kế thừa currentColor và nhận hover/focus từ trang. SVG trong img là tài liệu riêng: chọn màu cụ thể trước khi xuất, đặc biệt trên nền tối. Các tệp animated dựng sẵn có màu graphite cho nền sáng; các tệp static dùng currentColor thường hiện đen khi mở riêng.

Studio xuất thêm React JSX tự chứa, HTML và PNG nền trong suốt. React dùng useId của React 18 trở lên; không cần package H2T. PNG là ảnh tĩnh. Đây là mã nguồn tái sử dụng, chưa phải package phát hành trên npm.

Chuyển động chỉ phản hồi tương tác hoặc dữ liệu thật; không tự xác nhận đã thanh toán, đã tưới hoặc đơn sẵn sàng. Chỉ lặp loading khi tác vụ đang chạy hoặc khi người dùng chủ động thử. Glyph h2t-mark dành cho vị trí nhận diện, không đóng dấu lên từng icon và không tự thay logo kinh doanh.
`;

function outlineDemo(modulePath, hasSvgFiles, family = 'signature') {
  const premium = family === 'premium';
  const familyName = premium ? 'H2T Premium' : 'H2T Classic Signature';
  const shortName = premium ? 'Premium' : 'Signature';
  const registryName = premium ? 'PREMIUM_ICONS' : 'SIGNATURE_ICONS';
  const rendererName = premium ? 'renderPremiumIcon' : 'renderSignatureIcon';
  const stroke = premium ? 1.65 : 1.8;
  const duration = premium ? 800 : 640;
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>${familyName} · Gallery</title>
<style>
:root{color-scheme:light;--page:#f8f8f9;--surface:#fff;--ink:#242428;--muted:#626269;--line:#d9d9df;--focus:#5B4FC7}
:root[data-theme=dark]{color-scheme:dark;--page:#141415;--surface:#1c1c1f;--ink:#ededf0;--muted:#b4b4bb;--line:#45454b;--focus:#b8aafa}
*{box-sizing:border-box}body{margin:0;background:var(--page);color:var(--ink);font:400 16px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{max-width:1152px;margin:auto;padding:40px 24px 64px}header{display:flex;align-items:center;gap:24px;margin-bottom:24px}#brand{display:grid;place-items:center;width:80px;height:80px;flex:none;border:1px solid var(--line);border-radius:12px;background:var(--surface)}h1{font-size:clamp(28px,4vw,40px);font-weight:500;line-height:1.2;margin:0 0 12px;letter-spacing:-.02em}p{margin:0;color:var(--muted)}.controls{display:flex;align-items:end;flex-wrap:wrap;gap:16px;padding:24px 0;border-block:1px solid var(--line)}label{display:grid;gap:8px;font-size:14px}.search{flex:1;min-width:200px}input,select,button,a{font:inherit}input,select,button,.download{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:8px;min-height:44px;padding:8px 12px}select{appearance:none;padding-right:32px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='m3 4.5 3 3 3-3' fill='none' stroke='%23777780' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:12px}input[type=color]{width:60px;padding:4px}button,.download{cursor:pointer;font-size:14px}button:hover,.download:hover{border-color:var(--muted)}:focus-visible{outline:3px solid var(--focus);outline-offset:4px}#count{margin:20px 0 16px;font-size:14px}.grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:12px}.tile{min-width:0}.tile[hidden]{display:none}.sample{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;width:100%;min-height:144px;padding:20px 8px}.sample[aria-pressed=true]{border-color:var(--focus);box-shadow:inset 0 0 0 1px var(--focus)}.art{display:flex;align-items:center;justify-content:center;width:56px;height:56px;line-height:0}.art svg{display:block}.name{max-width:100%;overflow-wrap:anywhere;font-size:14px;line-height:1.4}.download-row{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:24px 0}.download-row[hidden]{display:none}.download{text-decoration:none}.hint{font-size:14px;margin-top:24px}footer{margin-top:32px;font-size:14px;color:var(--muted)}footer a{color:var(--ink)}@media(max-width:900px){.grid{grid-template-columns:repeat(6,minmax(0,1fr))}}@media(max-width:640px){main{padding:24px 16px 40px}header{gap:16px;align-items:start}#brand{width:56px;height:56px}#brand svg{width:40px;height:40px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.controls{gap:12px}.search{flex-basis:100%}.sample{min-height:136px}}@media(max-width:360px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style></head><body><main>
<header><div id="brand" aria-hidden="true"></div><div><h1>${familyName}</h1><p>${premium ? 'Đường cong mềm cho công cụ H2T.' : 'Icon nét cho công cụ H2T.'} Di chuột trên biểu tượng, dùng Tab hoặc chạm thẻ để thử chuyển động.</p></div></header>
<div class="controls"><label class="search">Tìm icon<input id="search" type="search" placeholder="Tên hoặc từ khóa tiếng Việt" autocomplete="off"></label><label>Kích thước<select id="size"><option>20</option><option>24</option><option selected>32</option><option>48</option></select></label><label>Màu icon<input id="color" type="color" value="#242428"></label><button type="button" id="reset-color">Theo màu chữ</button><label>Giao diện<select id="theme"><option value="light">Sáng</option><option value="dark">Tối</option></select></label><button type="button" id="motion" aria-pressed="true">Tắt chuyển động</button></div>
<p id="count" role="status" aria-live="polite"></p><div class="grid" id="gallery" aria-label="Bộ icon ${familyName}"></div>
<div class="download-row" id="downloads" ${hasSvgFiles ? '' : 'hidden'}><span id="selected-name">Chọn một icon để tải</span><a class="download" id="animated-file" download>Tải SVG động</a><a class="download" id="static-file" download>Tải SVG tĩnh</a></div>
<p class="hint">Chuyển động chạy một lần. Khi thiết bị bật giảm chuyển động, icon giữ hình tĩnh. SVG xuất trong thư mục animated dùng màu graphite cố định; màu tùy chỉnh ở gallery chỉ áp dụng cho bản xem thử.</p>
<footer>Đọc <a href="${hasSvgFiles ? './' + family + '.md' : '../design-system/' + family + '.md'}">quy chuẩn ${shortName}</a> để tích hợp. Lưới 24 × 24 · Nét ${stroke} · Nhịp mặc định ${duration} ms</footer>
<noscript>Hãy bật JavaScript để xem gallery; các tệp SVG đã có sẵn trong gói tải riêng.</noscript>
</main><script type="module">
import { ${registryName} as FAMILY_ICONS, ${rendererName} as renderFamilyIcon } from '${modulePath}';
const byId=id=>document.getElementById(id);
const normalize=value=>String(value).normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
let motion=true, size=32, customColor=null, selected=FAMILY_ICONS[0].id;
const nodes=new Map();
function iconOptions(trigger='hover'){return {size,color:customColor||'currentColor',strokeWidth:${stroke},animate:motion,loop:false,duration:${duration},trigger,decorative:true};}
function paint(id,trigger='hover'){nodes.get(id).art.innerHTML=renderFamilyIcon(id,iconOptions(trigger));}
function refresh(){for(const icon of FAMILY_ICONS)paint(icon.id);byId('brand').innerHTML=renderFamilyIcon('h2t-mark',{size:56,color:'currentColor',animate:false,decorative:true});}
function select(id){selected=id;for(const [key,node]of nodes)node.button.setAttribute('aria-pressed',String(key===id));const item=FAMILY_ICONS.find(icon=>icon.id===id);byId('selected-name').textContent=item.label;byId('animated-file').href='./animated/'+id+'.svg';byId('static-file').href='./static/'+id+'.svg';}
for(const icon of FAMILY_ICONS){
  const tile=document.createElement('div');tile.className='tile';
  const button=document.createElement('button');button.type='button';button.className='sample';button.setAttribute('aria-label','Phát lại '+icon.label);button.setAttribute('aria-pressed','false');
  const art=document.createElement('span');art.className='art';art.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.className='name';label.textContent=icon.label;
  button.append(art,label);tile.append(button);byId('gallery').append(tile);nodes.set(icon.id,{tile,button,art});
  button.addEventListener('click',()=>{select(icon.id);paint(icon.id,'auto');});
  button.addEventListener('pointerleave',()=>paint(icon.id));
  button.addEventListener('blur',()=>paint(icon.id));
}
function filter(){const terms=normalize(byId('search').value).trim().split(/\\s+/).filter(Boolean);let count=0;for(const icon of FAMILY_ICONS){const haystack=normalize([icon.id,icon.name,icon.label,...icon.tags].join(' '));const visible=terms.every(term=>haystack.includes(term));nodes.get(icon.id).tile.hidden=!visible;if(visible)count++;}byId('count').textContent=count+' / '+FAMILY_ICONS.length+' icon';}
byId('search').addEventListener('input',filter);
byId('size').addEventListener('change',()=>{size=Number(byId('size').value);refresh();});
byId('color').addEventListener('input',()=>{customColor=byId('color').value;refresh();});
byId('reset-color').addEventListener('click',()=>{customColor=null;byId('color').value=byId('theme').value==='dark'?'#ededf0':'#242428';refresh();});
byId('theme').addEventListener('change',()=>{document.documentElement.dataset.theme=byId('theme').value;if(!customColor)byId('color').value=byId('theme').value==='dark'?'#ededf0':'#242428';});
byId('motion').addEventListener('click',()=>{motion=!motion;byId('motion').setAttribute('aria-pressed',String(motion));byId('motion').textContent=motion?'Tắt chuyển động':'Bật chuyển động';refresh();});
refresh();select(selected);filter();
</script></body></html>`;
}

const nagiReadme = `# H2T Nagi Signature

Mascot rắn ngọc xanh của hệ sinh thái H2T, tạo hình B phiên bản 2.0.1. Mắt hạnh nhân có mí thư thái, mõm gọn, cổ chữ S có khối, đuôi móc cong và hai nét ngà thuôn ở thái dương tạo dấu nhận diện. Tư thế chính gợi số 2; các trạng thái khác thay cả dáng thân để diễn đạt rõ. Nagi tự tin, mềm mại và dễ gần; Mập, Mầm và các Chibi theo project vẫn giữ vai trò của mình.

## Trong gói

- animated/: ${NAGI_STATES.length} SVG trạng thái ở 240 px, nhịp 1000 ms, chạy một lần.
- static/: cùng ${NAGI_STATES.length} trạng thái ở 240 px, không có animation.
- marks/nagi-color.svg: mark màu tĩnh, 64 px.
- marks/nagi-mono.svg: mark đơn sắc tĩnh dùng currentColor và khoảng âm trong suốt, 64 px.
- nagi.js: ES module độc lập, không có dependency hoặc tài nguyên mạng.
- manifest.json: registry trạng thái, palette và đường dẫn của từng bản xuất.
- nagi.md: quy chuẩn nhận diện, chuyển động, khả năng truy cập và tích hợp.
- index.html: gallery với các điều khiển thật và nút xuất SVG.
- concept/nagi-concept.png: bảng so sánh A/B; B là hướng được Hải chọn.
- concept/nagi-bold-master.png: minh họa Nagi B độc lập, nền trong suốt, dùng cho bìa và nội dung giới thiệu.
- package.json: khai báo ES module; đây là gói mã nguồn, chưa phát hành lên npm.

Đây là ${NAGI_STATES.length} thiết kế trạng thái ở hai dạng xuất và một mark ở hai cách thể hiện màu. Bộ Nagi có trang và registry riêng, không thay thế các nhân vật Chibi.

## Mở gallery

Giải nén, mở terminal trong thư mục h2t-nagi-signature và chạy:

\`\`\`bash
python3 -m http.server 8000
\`\`\`

Mở http://localhost:8000. ES modules cần máy chủ HTTP; file:// thường bị trình duyệt chặn.

Gallery mở ở tư thế idle 320 px để xem tạo hình B. Chọn trạng thái để xem tư thế thực tế. Các điều khiển đổi kích thước, theme, bật/tắt chuyển động, lặp chủ động và phát lại. Gallery mặc định phát một lần và tôn trọng giảm chuyển động của thiết bị. Các liên kết dựng sẵn luôn giữ 240 px/1000 ms; nút “Xuất SVG đang xem” dùng thông số hiện tại. Thay lựa chọn trong gallery chỉ đổi hình xem trước, không xác nhận kết quả xử lý của ứng dụng.

## Tích hợp

\`\`\`js
import { NAGI_STATES, renderNagi, renderNagiMark, mountNagi } from './nagi.js';

const svg = renderNagi('welcome', { size: 240, animate: true, loop: false });
const mark = renderNagiMark({ size: 32, monochrome: true, color: 'currentColor' });
const nagi = mountNagi(document.querySelector('#mascot'), 'idle', {
  size: 200, animate: true, loop: false,
});

// Gọi theo sự kiện thật của project:
nagi.setState('working');
// Chỉ gọi sau khi ứng dụng xác nhận thành công:
nagi.setState('success');
nagi.update({ animate: false });
nagi.replay(); // Giữ tĩnh khi animate:false.
nagi.destroy();
\`\`\`

Mặc định renderNagi: size 240, duration 1000 ms, animate:false, loop:false. Palette cố định trong NAGI_PALETTE. renderNagiMark luôn tĩnh; mặc định size 48 và monochrome:false. Đổi trạng thái bằng setState, tùy chọn bằng update; không có timer tự chuyển trạng thái.

Cổ, bụng và vòng thân dùng đường bao kín liên tục để sửa lỗi cắt thân và khe trắng ở mối nối. Các phần thân nối liền chuyển động cùng nhau. SVG dùng mảng màu và gradient có tọa độ tường minh, phạm vi riêng trong mỗi hình để tạo chiều sâu. Đây là bản vector tương tác được dựng theo tạo hình B, không phải mô hình 3D thời gian thực. Hai PNG là ảnh tĩnh; PNG xuất từ bản xem trước là ảnh của chính SVG đang chọn.

Tất cả bản động có prefers-reduced-motion. Nội dung và hành động cần dùng được khi tắt chuyển động. Đặt title khi hình có ý nghĩa độc lập hoặc decorative:true khi phần chữ bên cạnh đã diễn đạt đầy đủ. Mark currentColor nên nhúng inline; xuất màu cụ thể nếu nhúng bằng img trên nền tối. Đọc nagi.md để biết đầy đủ quy chuẩn.
`;

function nagiDemo(modulePath, hasSvgFiles) {
  const guidePath=hasSvgFiles?'./nagi.md':'../design-system/nagi.md';
  const conceptPath=hasSvgFiles?'./concept/nagi-concept.png':'../assets/nagi-concept.png';
  const masterPath=hasSvgFiles?'./concept/nagi-bold-master.png':'../assets/nagi-bold-master.png';
  return `<!doctype html>
<html lang="vi" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>H2T Nagi Signature · Gallery</title>
<style>
:root{color-scheme:light;--bg:#fafaf9;--surface:#fff;--text:#202023;--muted:#62626a;--line:#dedee2;--control:#909098;--selected:#eeeeef;--focus:#454552}
:root[data-theme="dark"]{color-scheme:dark;--bg:#17171a;--surface:#202023;--text:#f1f1f3;--muted:#b7b7c0;--line:#3e3e46;--control:#777780;--selected:#34343c;--focus:#dedee5}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{max-width:1160px;margin:auto;padding:40px 28px 56px}h1{font-size:clamp(30px,4vw,42px);line-height:1.14;letter-spacing:-.035em;margin:6px 0 16px}h2{font-size:22px;line-height:1.25;margin:0 0 12px}p{margin:0 0 16px}.eyebrow{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}.intro{max-width:740px;color:var(--muted)}a{color:inherit;text-underline-offset:4px}button,select{font:inherit;color:inherit;background:var(--surface);border:1px solid var(--control);border-radius:6px;min-height:44px}button{cursor:pointer;padding:9px 14px}button:hover{background:var(--selected)}button:disabled{opacity:.6;cursor:default}button:focus-visible,select:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--focus);outline-offset:4px}select{padding:9px 38px 9px 12px;appearance:none;width:100%;font-size:14px}.select-wrap{position:relative;display:block}.select-wrap:after{content:"";position:absolute;right:15px;top:17px;width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg);pointer-events:none}.controls{display:flex;align-items:end;flex-wrap:wrap;gap:14px 22px;margin:24px 0;padding:20px 0;border-block:1px solid var(--line)}label{font-size:14px}.field{min-width:128px;display:grid;gap:6px}.check{display:flex;align-items:center;gap:8px;min-height:44px}.check input{width:18px;height:18px;accent-color:var(--text);margin:0}.motion-note{font-size:14px;color:var(--muted);min-height:22px}.workspace{display:grid;grid-template-columns:minmax(300px,.9fr) minmax(0,1.1fr);gap:36px;margin-top:24px}.preview-panel{min-width:0}.preview{min-height:360px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);padding:12px}.preview svg{max-width:100%;height:auto;display:block}.state-meta{margin-top:18px;min-height:100px}.state-meta h2{margin-bottom:8px}.state-meta p{color:var(--muted);max-width:40ch}.state-id{font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--muted)}.actions{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}.downloads{display:flex;flex-wrap:wrap;gap:10px 18px;margin:16px 0;font-size:14px}.hint{font-size:14px;color:var(--muted)}.state-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border-top:1px solid var(--line);border-left:1px solid var(--line)}.state-tile{min-width:0;border:0;border-right:1px solid var(--line);border-bottom:1px solid var(--line);border-radius:0;background:transparent;padding:12px 8px;display:flex;align-items:center;flex-direction:column;gap:5px}.state-tile[aria-pressed="true"]{background:var(--selected);box-shadow:inset 0 0 0 2px var(--text)}.state-tile svg{width:104px;max-width:100%;height:auto}.state-label{font-size:14px}.marks{margin-top:36px;border-top:1px solid var(--line);padding-top:24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}.mark-examples{display:flex;gap:28px;align-items:flex-start}.mark-sample{display:grid;justify-items:center;gap:12px;min-width:90px}.mark-sample svg{width:64px;height:64px}.mark-label{font-size:13px;color:var(--muted)}.illustration-reference{display:grid;grid-template-columns:168px minmax(0,1fr);align-items:center;gap:28px;border-top:1px solid var(--line);margin-top:32px;padding-top:28px}.illustration-reference img{display:block;width:168px;height:168px;object-fit:contain}.illustration-reference h2{font-size:20px}.illustration-reference p{max-width:64ch}footer{border-top:1px solid var(--line);padding-top:20px;margin-top:32px;font-size:14px;color:var(--muted)}[hidden]{display:none!important}@media(max-width:780px){main{padding:28px 18px 40px}.workspace{grid-template-columns:1fr;gap:28px}.preview{min-height:300px}.state-meta{min-height:0}.state-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.marks{grid-template-columns:1fr}}@media(max-width:480px){.controls{gap:12px 16px}.field{flex:1;min-width:120px}select{font-size:16px}.state-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.state-tile svg{width:88px}.mark-examples{flex-wrap:wrap}.illustration-reference{grid-template-columns:1fr;gap:18px}.illustration-reference img{width:144px;height:144px}}
</style></head><body><main>
<header><div class="eyebrow">H2T · Mascot signature</div><h1>Nagi, dấu nhận diện của H2T</h1><p class="intro">Tạo hình B với mắt hạnh nhân, cổ chữ S có khối và hai nét ngà ở thái dương. 12 tư thế trạng thái cùng một mark tĩnh rút gọn.</p></header>
<section class="controls" aria-label="Tùy chỉnh bản xem trước">
<label class="field">Kích thước<span class="select-wrap"><select id="size"><option value="128">128 px</option><option value="160">160 px</option><option value="240">240 px</option><option value="320" selected>320 px</option></select></span></label>
<label class="field">Giao diện<span class="select-wrap"><select id="theme"><option value="light">Sáng</option><option value="dark">Tối</option></select></span></label>
<label class="check"><input id="motion" type="checkbox" checked> Chuyển động</label><label class="check"><input id="loop" type="checkbox"> Lặp khi xem thử</label>
</section>
<p class="motion-note" id="motion-note" role="status"></p>
<div class="workspace"><section class="preview-panel" aria-labelledby="state-title"><div id="preview" class="preview"></div><div class="state-meta"><h2 id="state-title"></h2><p id="state-description"></p><span id="state-id" class="state-id"></span></div><div class="actions"><button type="button" id="replay">Phát lại</button><button type="button" id="export-state">Xuất SVG đang xem</button></div>
${hasSvgFiles?'<div class="downloads"><a id="animated-link" download>SVG động dựng sẵn</a><a id="static-link" download>SVG tĩnh dựng sẵn</a></div><p class="hint">Bản dựng sẵn: 240 px, nhịp 1000 ms một lần. Nút xuất dùng kích thước và lựa chọn chuyển động đang xem.</p>':'<p class="hint">Xuất SVG đang xem để lấy đúng kích thước và lựa chọn chuyển động hiện tại. Các SVG dựng sẵn có trong gói H2T Nagi Signature riêng.</p>'}
<p class="hint">Đây là bộ xem hình. Trong project, chỉ đổi trạng thái sau sự kiện thật của ứng dụng.</p></section>
<section aria-labelledby="states-heading"><h2 id="states-heading">12 trạng thái</h2><p class="hint">Chọn một trạng thái để xem và phát lại. Các hình trong lưới luôn tĩnh.</p><div id="state-grid" class="state-grid"></div></section></div>
<section class="marks" aria-labelledby="marks-heading"><div><h2 id="marks-heading">Một mark, hai cách thể hiện</h2><p class="hint">Dấu rút gọn luôn tĩnh. Bản đơn sắc dùng currentColor và khoảng âm trong suốt; nhúng SVG inline để kế thừa màu chữ trên nền sáng/tối.</p><div class="actions"><button type="button" id="export-color-mark">Xuất mark màu</button><button type="button" id="export-mono-mark">Xuất mark đơn sắc</button></div>${hasSvgFiles?'<div class="downloads"><a href="./marks/nagi-color.svg" download>Mark màu dựng sẵn</a><a href="./marks/nagi-mono.svg" download>Mark đơn sắc dựng sẵn</a></div>':''}</div><div class="mark-examples"><div class="mark-sample"><div id="color-mark"></div><span class="mark-label">Màu nguyên bản · 64 px</span></div><div class="mark-sample"><div id="mono-mark"></div><span class="mark-label">Đơn sắc · 64 px</span></div></div></section>
<section class="illustration-reference" aria-labelledby="illustration-heading"><img src="${masterPath}" width="168" height="168" loading="lazy" alt="Minh họa tĩnh Nagi B với mắt hạnh nhân và hai nét ngà ở thái dương"><div><h2 id="illustration-heading">Minh họa Nagi B</h2><p class="hint">PNG nền trong suốt dành cho bìa và nội dung giới thiệu. Các hình phía trên là SVG tương tác được dựng theo cùng nhận diện.</p><div class="downloads"><a href="${masterPath}" download>PNG Nagi B</a><a href="${conceptPath}" download>Bảng tạo hình A/B</a></div></div></section>
<footer><p>Nagi giữ palette ngọc xanh/ngà khi đổi theme. Mập, Mầm và các Chibi vẫn giữ vai trò riêng cho từng project.</p><p><a href="${guidePath}">Quy chuẩn Nagi và cách tích hợp</a></p><p>SVG và PNG là hai loại tài nguyên riêng; bản minh họa tĩnh không phải mô hình 3D.</p></footer>
</main><script type="module">
import { NAGI_STATES, renderNagi, renderNagiMark, mountNagi } from '${modulePath}';
const get=id=>document.getElementById(id);
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let selected=NAGI_STATES[0].id;
const currentOptions=()=>({size:Number(get('size').value),duration:1000,animate:get('motion').checked&&!reduce.matches,loop:get('motion').checked&&!reduce.matches&&get('loop').checked});
const controller=mountNagi(get('preview'),selected,currentOptions());
function showState(id){
  const state=NAGI_STATES.find(item=>item.id===id);
  selected=state.id;controller.setState(selected);
  get('state-title').textContent=state.label;
  get('state-description').textContent=state.description;
  get('state-id').textContent='nagi / '+state.id;
  for(const button of get('state-grid').querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.state===selected));
  if(get('animated-link'))get('animated-link').href='./animated/'+selected+'.svg';
  if(get('static-link'))get('static-link').href='./static/'+selected+'.svg';
}
function updateControls(){
  const active=get('motion').checked&&!reduce.matches;
  get('loop').disabled=!active;get('replay').disabled=!active;
  get('motion-note').textContent=reduce.matches?'Thiết bị đang bật giảm chuyển động. Nagi hiển thị tĩnh.':!get('motion').checked?'Chuyển động đã tắt. Nagi giữ hình tĩnh đầy đủ.':get('loop').checked?'Đang lặp để xem thử · 1000 ms mỗi chu kỳ.':'Phát một lần · 1000 ms. Chọn trạng thái hoặc bấm Phát lại để xem.';
  controller.update(currentOptions());
}
for(const state of NAGI_STATES){
  const button=document.createElement('button');button.type='button';button.className='state-tile';button.dataset.state=state.id;button.setAttribute('aria-pressed','false');
  const art=document.createElement('span');art.innerHTML=renderNagi(state.id,{size:104,animate:false,decorative:true});
  const label=document.createElement('span');label.className='state-label';label.textContent=state.label;
  button.append(art,label);button.addEventListener('click',()=>showState(state.id));get('state-grid').append(button);
}
get('color-mark').innerHTML=renderNagiMark({size:64,title:'Mark Nagi nguyên bản'});
get('mono-mark').innerHTML=renderNagiMark({size:64,monochrome:true,color:'currentColor',title:'Mark Nagi đơn sắc'});
get('size').addEventListener('change',updateControls);
get('motion').addEventListener('change',()=>{if(!get('motion').checked)get('loop').checked=false;updateControls();});
get('loop').addEventListener('change',updateControls);
get('theme').addEventListener('change',()=>document.documentElement.dataset.theme=get('theme').value);
get('replay').addEventListener('click',()=>controller.replay());
if(reduce.addEventListener)reduce.addEventListener('change',updateControls);else reduce.addListener(updateControls);
function downloadSVG(source,name){const url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
get('export-state').addEventListener('click',()=>downloadSVG(renderNagi(selected,currentOptions()),'h2t-nagi-'+selected+'-'+(currentOptions().animate?'animated':'static')+'.svg'));
get('export-color-mark').addEventListener('click',()=>downloadSVG(renderNagiMark({size:64}),'h2t-nagi-mark-color.svg'));
get('export-mono-mark').addEventListener('click',()=>downloadSVG(renderNagiMark({size:64,monochrome:true,color:'currentColor'}),'h2t-nagi-mark-mono.svg'));
showState(selected);updateControls();
</script></body></html>`;
}

const seriesReadme = `# H2T Signature Collection II

24 icon, sáu mẫu mỗi bộ Elite, Neo, Zen và Royal. Mỗi mẫu có SVG động và tĩnh, cùng bản module trong Motion Kit.

- animated/: SVG 64 px, tự chạy một lần, không lặp, hỗ trợ tùy chọn giảm chuyển động của hệ điều hành.
- static/: SVG 24 px, dùng currentColor khi nhúng inline.
- series-ii.js và series-ii-data.js: hai ES module cần đặt cạnh nhau.

Ví dụ: import { renderSeriesIIIcon } from './series-ii.js';
renderSeriesIIIcon('zen', 'leaf', { size: 32, animate: true, loop: false });

Để thử màu, tốc độ và xuất SVG/PNG/React JSX/HTML, mở Collection II trong H2T Motion Studio.
`;
const seriesEntries=[
  {name:'h2t-signature-series-ii/README.md',content:seriesReadme},
  {name:'h2t-signature-series-ii/series-ii.js',source:resolve(root,'dist/lib/series-ii.js')},
  {name:'h2t-signature-series-ii/series-ii-data.js',source:resolve(root,'dist/lib/series-ii-data.js')},
];
const seriesManifest=Object.entries(SERIES_II_FAMILIES).map(([id,f])=>({
  id,name:f.name,strokeWidth:f.strokeWidth,duration:f.duration,icons:f.icons.map(icon=>({
    ...icon,animated:`${id}/animated/${icon.id}.svg`,static:`${id}/static/${icon.id}.svg`,
  })),
}));
seriesEntries.push({name:'h2t-signature-series-ii/manifest.json',content:JSON.stringify({count:24,families:seriesManifest},null,2)+'\n'});
for (const f of seriesManifest) for (const i of f.icons) {
  const render=SERIES_II_FAMILIES[f.id].render;
  seriesEntries.push(
    {name:'h2t-signature-series-ii/'+i.animated,content:render(i.id,{size:64,animate:true,color:'#202023'})},
    {name:'h2t-signature-series-ii/'+i.static,content:render(i.id,{size:24,animate:false})},
  );
}
const kitEntries = seriesEntries.map(entry=>({...entry,name:entry.name.replace('h2t-signature-series-ii/','h2t-motion/collection-ii/')}));
for (const name of ['index.js', 'icons.js', 'signature.js', 'premium.js', 'series-ii.js', 'series-ii-data.js', 'nagi.js', 'chibi.js', 'export.js', 'stories.js', 'scenes.js', 'aura.js']) {
  const source = resolve(root, 'dist/lib', name);
  if (!existsSync(source)) throw new Error(`Missing kit module: ${name}`);
  kitEntries.push({ name: `h2t-motion/${name}`, source });
}
kitEntries.push(
  { name: 'h2t-motion/README.md', content: kitReadme },
  { name: 'h2t-motion/index.html', content: demo },
  { name: 'h2t-motion/package.json', content: JSON.stringify({ name: 'h2t-motion-kit-local', version: '1.8.0', private: true, type: 'module' }, null, 2) + '\n' },
  { name: 'h2t-motion/assets/nagi-concept.png', source: resolve(root, 'dist/assets/nagi-concept.png') },
  { name: 'h2t-motion/assets/nagi-bold-master.png', source: resolve(root, 'dist/assets/nagi-bold-master.png') },
);

const storyDemo = (await readFile(resolve(root,'dist/examples/order-story.html'),'utf8')).replaceAll('../lib/stories.js','../stories.js');
kitEntries.push({name:'h2t-motion/examples/order-story.html',content:storyDemo});
kitEntries.push({name:'h2t-motion/examples/signature.html',content:outlineDemo('../signature.js',false)});
kitEntries.push({name:'h2t-motion/examples/premium.html',content:outlineDemo('../premium.js',false,'premium')});
kitEntries.push({name:'h2t-motion/examples/nagi.html',content:nagiDemo('../nagi.js',false)});
for (const project of SCENE_PROJECTS) {
  for (const scene of SCENE_STATES) {
    const options={project:project.id,state:scene.id,theme:'light',animate:true};
    kitEntries.push({name:`h2t-motion/scenes/${project.id}-${scene.id}.html`,content:sceneToHTML(options)});
    kitEntries.push({name:`h2t-motion/scenes/${project.id}-${scene.id}.jsx`,content:sceneToReact(options,'H2TStateScene')});
  }
}
const designEntries=[];
for (const name of ['README.md','DESIGN.md','h2t-tokens.css','tokens.json','brand.md','motion-copy.md','signature.md','premium.md','nagi.md']) {
  const source=resolve(root,'dist/design-system',name);
  if(!existsSync(source))throw new Error(`Missing design-system asset: ${name}`);
  designEntries.push({name:`h2t-design-system/${name}`,source});
  kitEntries.push({name:`h2t-motion/design-system/${name}`,source});
}

const signatureManifest = {
  schema:'h2t.classic-signature',version:'1.3.0',name:'H2T Classic Signature',
  count:SIGNATURE_ICONS.length,grid:[24,24],
  defaults:{color:'currentColor',strokeWidth:1.8,duration:640,animate:false,loop:false,trigger:'auto',animation:'auto'},
  animations:SIGNATURE_ANIMATIONS,
  icons:SIGNATURE_ICONS.map(icon=>({...icon,animated:`animated/${icon.id}.svg`,static:`static/${icon.id}.svg`})),
};
const signatureEntries = [
  {name:'h2t-classic-signature/README.md',content:signatureReadme},
  {name:'h2t-classic-signature/index.html',content:outlineDemo('./signature.js',true)},
  {name:'h2t-classic-signature/manifest.json',content:JSON.stringify(signatureManifest,null,2)+'\n'},
  {name:'h2t-classic-signature/signature.js',source:resolve(root,'dist/lib/signature.js')},
  {name:'h2t-classic-signature/signature.md',source:resolve(root,'dist/design-system/signature.md')},
  {name:'h2t-classic-signature/package.json',content:JSON.stringify({name:'h2t-classic-signature-local',version:'1.3.0',private:true,type:'module'},null,2)+'\n'},
];
// Parse generated gallery modules before including them in downloads.
// This catches template-escaping mistakes that checking the packager cannot see.
for(const html of [outlineDemo('./signature.js',true),outlineDemo('../signature.js',false),outlineDemo('./premium.js',true,'premium'),outlineDemo('../premium.js',false,'premium'),nagiDemo('./nagi.js',true),nagiDemo('../nagi.js',false)]){
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  if(!script)throw new Error('Gallery module is missing');
  execFileSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8',stdio:['pipe','pipe','pipe']});
}
for(const icon of SIGNATURE_ICONS){
  signatureEntries.push({name:`h2t-classic-signature/animated/${icon.id}.svg`,content:renderSignatureIcon(icon.id,{size:64,color:'#242428',strokeWidth:1.8,duration:640,animate:true,loop:false,trigger:'auto'})});
  signatureEntries.push({name:`h2t-classic-signature/static/${icon.id}.svg`,content:renderSignatureIcon(icon.id,{size:24,color:'currentColor',strokeWidth:1.8,animate:false,loop:false,trigger:'auto'})});
}

const premiumManifest = {
  schema:'h2t.premium',version:'1.4.0',name:'H2T Premium',
  count:PREMIUM_ICONS.length,grid:[24,24],
  defaults:{color:'currentColor',strokeWidth:1.65,duration:800,animate:false,loop:false,trigger:'auto',animation:'auto'},
  animations:PREMIUM_ANIMATIONS,
  icons:PREMIUM_ICONS.map(icon=>({...icon,animated:`animated/${icon.id}.svg`,static:`static/${icon.id}.svg`})),
};
const premiumEntries = [
  {name:'h2t-premium/README.md',content:premiumReadme},
  {name:'h2t-premium/index.html',content:outlineDemo('./premium.js',true,'premium')},
  {name:'h2t-premium/manifest.json',content:JSON.stringify(premiumManifest,null,2)+'\n'},
  {name:'h2t-premium/premium.js',source:resolve(root,'dist/lib/premium.js')},
  {name:'h2t-premium/premium.md',source:resolve(root,'dist/design-system/premium.md')},
  {name:'h2t-premium/package.json',content:JSON.stringify({name:'h2t-premium-local',version:'1.4.0',private:true,type:'module'},null,2)+'\n'},
];
for(const icon of PREMIUM_ICONS){
  premiumEntries.push({name:`h2t-premium/animated/${icon.id}.svg`,content:renderPremiumIcon(icon.id,{size:64,color:'#242428',strokeWidth:1.65,duration:800,animate:true,loop:false,trigger:'auto'})});
  premiumEntries.push({name:`h2t-premium/static/${icon.id}.svg`,content:renderPremiumIcon(icon.id,{size:24,color:'currentColor',strokeWidth:1.65,animate:false,loop:false,trigger:'auto'})});
}

const nagiManifest = {
  schema:'h2t.nagi-signature',version:'2.0.1',name:'H2T Nagi Signature',
  kind:'mascot',count:NAGI_STATES.length,grid:[240,240],
  palette:NAGI_PALETTE,
  defaults:{size:240,duration:1000,animate:false,loop:false},
  exports:{animated:{size:240,duration:1000,animate:true,loop:false},static:{size:240,animate:false,loop:false},marks:{size:64,animate:false}},
  states:NAGI_STATES.map(state=>({...state,animated:`animated/${state.id}.svg`,static:`static/${state.id}.svg`})),
  marks:{color:'marks/nagi-color.svg',monochrome:'marks/nagi-mono.svg'},
  concept:{file:'concept/nagi-concept.png',type:'direction-comparison',approvedDirection:'B'},
  illustration:{file:'concept/nagi-bold-master.png',type:'static-illustration',transparent:true},
};
const nagiEntries = [
  {name:'h2t-nagi-signature/README.md',content:nagiReadme},
  {name:'h2t-nagi-signature/index.html',content:nagiDemo('./nagi.js',true)},
  {name:'h2t-nagi-signature/manifest.json',content:JSON.stringify(nagiManifest,null,2)+'\n'},
  {name:'h2t-nagi-signature/nagi.js',source:resolve(root,'dist/lib/nagi.js')},
  {name:'h2t-nagi-signature/nagi.md',source:resolve(root,'dist/design-system/nagi.md')},
  {name:'h2t-nagi-signature/package.json',content:JSON.stringify({name:'h2t-nagi-signature-local',version:'2.0.1',private:true,type:'module'},null,2)+'\n'},
  {name:'h2t-nagi-signature/marks/nagi-color.svg',content:renderNagiMark({size:64})},
  {name:'h2t-nagi-signature/marks/nagi-mono.svg',content:renderNagiMark({size:64,monochrome:true,color:'currentColor'})},
  {name:'h2t-nagi-signature/concept/nagi-concept.png',source:resolve(root,'dist/assets/nagi-concept.png')},
  {name:'h2t-nagi-signature/concept/nagi-bold-master.png',source:resolve(root,'dist/assets/nagi-bold-master.png')},
];
for(const state of NAGI_STATES){
  nagiEntries.push({name:`h2t-nagi-signature/animated/${state.id}.svg`,content:renderNagi(state.id,{size:240,duration:1000,animate:true,loop:false})});
  nagiEntries.push({name:`h2t-nagi-signature/static/${state.id}.svg`,content:renderNagi(state.id,{size:240,duration:1000,animate:false,loop:false})});
}

const sourceEntries = [];
const allowedExtensions = new Set(['.html', '.css', '.js', '.mjs', '.svg', '.png', '.json', '.md']);
async function addTree(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.startsWith('__qa_') || ['node_modules', 'screenshots', 'qa', 'test-results'].includes(entry.name)) continue;
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) await addTree(file);
    else if (entry.isFile() && allowedExtensions.has(extname(entry.name))) {
      sourceEntries.push({ name: `h2t-motion-studio/${relative(root, file).split(sep).join('/')}`, source: file });
    }
  }
}
for (const directory of ['dist', 'scripts']) await addTree(resolve(root, directory));
for (const name of ['README.md', 'AGENTS.md', 'DESIGN.md', 'package.json', 'Dockerfile', '.dockerignore', 'nginx.conf', 'docker-compose.yml']) {
  const source = resolve(root, name);
  if (!existsSync(source)) throw new Error(`Missing source file: ${name}`);
  sourceEntries.push({ name: `h2t-motion-studio/${name}`, source });
}
sourceEntries.push({ name: 'h2t-motion-studio/SELF-HOST.md', content: selfHostReadme });

// Python's standard ZIP implementation gives portable, compressed archives.
// No archive is inserted into the source archive, preventing recursive growth.
const result = execFileSync('python3', ['-c', `
import json, sys, zipfile, pathlib
payload = json.load(sys.stdin)
results = []
for bundle in payload:
    output = pathlib.Path(bundle['output'])
    temporary = output.with_suffix(output.suffix + '.tmp')
    names = set()
    with zipfile.ZipFile(temporary, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for entry in sorted(bundle['entries'], key=lambda item: item['name']):
            name = entry['name']
            assert name not in names and not name.startswith('/') and '..' not in pathlib.PurePosixPath(name).parts
            names.add(name)
            data = pathlib.Path(entry['source']).read_bytes() if 'source' in entry else entry['content'].encode('utf-8')
            info = zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(temporary) as archive:
        assert archive.testzip() is None
    temporary.replace(output)
    results.append({'file': output.name, 'files': len(names), 'bytes': output.stat().st_size})
print(json.dumps(results, ensure_ascii=False))
`], {
  input: JSON.stringify([
    { output: resolve(downloads, 'h2t-motion-kit.zip'), entries: kitEntries },
    { output: resolve(downloads, 'h2t-motion-studio-source.zip'), entries: sourceEntries },
    { output: resolve(downloads, 'h2t-design-system.zip'), entries: designEntries },
    { output: resolve(downloads, 'h2t-classic-signature.zip'), entries: signatureEntries },
    { output: resolve(downloads, 'h2t-premium.zip'), entries: premiumEntries },
    { output: resolve(downloads, 'h2t-nagi-signature.zip'), entries: nagiEntries },
    { output: resolve(downloads, 'h2t-signature-series-ii.zip'), entries: seriesEntries },
  ]),
  encoding: 'utf8',
  maxBuffer: 5_000_000,
});
for (const bundle of JSON.parse(result)) console.log(`${bundle.file}: ${bundle.files} files, ${(bundle.bytes / 1024).toFixed(1)} KiB`);
