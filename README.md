# H2T Motion Studio 1.6.2 · Self-hosted

Thư viện icon SVG chuyển động, nhân vật Chibi và mascot H2T Nagi Signature dùng chung cho các project H2T. Giao diện, tài nguyên SVG, bộ xuất tệp và các module JavaScript đều hoạt động trực tiếp trong trình duyệt, không cần dịch vụ animation bên ngoài.

## Tài nguyên trong bản tự host

- **100 icon gốc**, mỗi icon có **Classic** và **Fun**: 200 biến thể để dùng.
- **64 icon H2T Classic Signature**: hình vẽ riêng trên lưới 24 × 24, ưu tiên điều hướng và công cụ chuyên nghiệp.
- **64 icon H2T Premium**: hình vẽ đường cong mềm, nét 1.65, chuyển động uyển chuyển và có nhận diện H2T.
- **6 nhân vật × 12 trạng thái**: 72 mẫu Chibi.
- **7 chuyển động cho Classic/Fun** và chế độ tĩnh; Signature/Premium có bộ nhịp chuyển động riêng, cùng 9 danh mục theo công việc.
- **24 icon H2T Signature Collection II**: Elite, Neo, Zen và Royal, sáu mẫu mỗi bộ.
- Tổng cộng **424 mẫu** trong thư viện; thay màu/kích thước hoặc xuất bản tĩnh/động không được tính thành mẫu mới.
- **H2T Nagi Signature** có trang riêng: 12 trạng thái của mascot rắn và một mark tĩnh, có bản màu/đơn sắc. Bộ Nagi không tính vào 424 mẫu và danh sách 6 Chibi.

## Bản sửa 1.6.1

- **Nagi 2.0.1:** cổ, bụng và vòng thân dùng các đường bao kín liên tục, sửa lỗi cắt thân thành mảng, khe trắng và mối nối gãy. Các phần thân nối liền được chuyển động cùng nhau.
- Studio yêu cầu lại module Nagi theo phiên bản khi tải trang; các gói SVG và mã nguồn dùng cùng bản sửa. Palette, 12 ID trạng thái và API tích hợp giữ nguyên.

## Đã có từ phiên bản 1.6

- **H2T Nagi Signature 2.0:** dựng lại theo tạo hình B được Hải chọn, với mắt hạnh nhân, mõm gọn, cổ chữ S có khối, đuôi móc cong và hai nét ngà thuôn ở thái dương. Nhân vật tự tin, mềm mại và dễ gần.
- 12 trạng thái thay cả tư thế thân: ngủ tựa đầu lên vòng cuộn, làm việc hạ đầu tập trung, ăn mừng vươn cao và mở đuôi. SVG tạo chiều sâu bằng mảng màu và gradient có phạm vi riêng.
- Trang Nagi riêng với bản xem trước tương tác, tư thế B ban đầu và mark tĩnh được giản lược riêng cho kích thước nhỏ. Giữ palette gốc khi đổi theme.
- Module `nagi.js` độc lập có renderer, mark và controller. Mặc định tĩnh; nhịp khi bật chuyển động là 1000 ms một lần. Ứng dụng điều khiển trạng thái qua `setState` sau sự kiện thật.
- **h2t-nagi-signature.zip:** 12 SVG động, 12 SVG tĩnh, mark màu/đơn sắc, module, manifest, gallery và guide. Các SVG trạng thái dựng sẵn 240 px; mark 64 px. Bảng PNG A/B và minh họa PNG Nagi B độc lập được đóng gói riêng với SVG.
- Motion Kit cập nhật `nagi.js`, `examples/nagi.html`, hai PNG và guide. Design System cập nhật `nagi.md`; có tổng cộng 6 gói ZIP tải trực tiếp. Mập, Mầm và các Chibi khác tiếp tục phục vụ từng project.

## Đã có từ phiên bản 1.4

- **H2T Premium:** 64 icon riêng, dùng đường cong liên tục, góc bo rộng và cặp nét cong mang nhận diện H2T. Hình chính giữ rõ nghĩa trong khi chi tiết lướt hoặc nghiêng nhẹ rồi trở về tư thế ổn định.
- Trang Premium riêng trong Studio; hỗ trợ tìm kiếm, danh mục, yêu thích, tùy chỉnh màu/nét/kích thước, chuyển động và xuất SVG/React/HTML/PNG.
- Nhịp mặc định 800 ms, nét 1.65 trên lưới 24 × 24, chạy một lần. Mặc định module tĩnh; Studio cho phép phát thử, và luôn tôn trọng giảm chuyển động.
- **h2t-premium.zip:** 64 SVG động, 64 SVG tĩnh, module độc lập, manifest, gallery demo và quy chuẩn sử dụng. Đây là 64 thiết kế ở hai dạng xuất.
- Motion Kit thêm `premium.js` và demo; bộ quy chuẩn thêm `premium.md`. Các bộ Signature, Classic, Fun và Chibi vẫn có vai trò riêng.

## Đã có từ phiên bản 1.3

- **H2T Classic Signature:** 64 icon đơn sắc, góc vát 45° và hai nét song song trong các chi tiết nghiệp vụ. Các glyph có hình chính ổn định, chuyển động ở phần diễn đạt hành động.
- Có glyph **h2t-mark** cho nhận diện và các icon **workflow**, **sensor**, **order-ready** cho quy trình, cảm biến và bàn giao đơn.
- Tìm kiếm, yêu thích, tùy chỉnh và xuất tài nguyên Signature ngay trong Studio. Các icon mặc định chạy một lần theo nhịp 640 ms.
- **h2t-classic-signature.zip:** 64 SVG động, 64 SVG tĩnh, module độc lập, manifest, gallery demo và quy chuẩn sử dụng.
- Motion Kit thêm `signature.js`; bộ quy chuẩn thêm `signature.md`. Các API Classic/Fun và Chibi giữ nguyên.

## Đã có từ phiên bản 1.2

- **Mập trong bếp:** cảnh SVG cho 4 bước chờ đơn, nhận đơn, chuẩn bị và sẵn sàng; bộ điều khiển chỉ chuyển bước khi nhận sự kiện hợp lệ.
- **Khung trạng thái:** 4 project × 7 trạng thái = 28 mẫu nội dung, có thể sửa tiêu đề, lời nhắn, nhãn nút, màu và xuất HTML/React JSX hoặc cấu hình JSON.
- **Quy chuẩn H2T:** token CSS/JSON, hướng dẫn nhận diện, câu chữ và chuyển động; có gói tải riêng.
- Motion Kit bổ sung stories.js, scenes.js, demo quy trình đơn hàng và 28 cặp HTML/React để tái sử dụng.

Khu thử tình huống trong Studio dùng dữ liệu mô phỏng. Khi tích hợp, ứng dụng cần cung cấp sự kiện thật cho tiến độ đơn và xử lý nút qua callback onAction.

## Có thể làm gì

- Khám phá icon theo bộ Classic, Fun, H2T Classic Signature hoặc H2T Premium, tìm tên/từ khóa và lọc danh mục.
- Xem chuyển động, tùy chỉnh màu, kích thước, độ dày nét và nhịp chuyển động.
- Sử dụng 6 nhân vật Chibi: Buddy, Luna, Bot, Mầm, Mập và Miu, với các trạng thái cho giao diện ứng dụng.
- Dùng Nagi cho nhận diện H2T và phản hồi cấp hệ thống; thử 12 trạng thái riêng hoặc lấy mark tĩnh ở trang Nagi.
- Lưu yêu thích và các phiên bản Chibi đã tùy chỉnh thành preset trên trình duyệt đang dùng.
- Sao lưu bộ sưu tập/preset thành JSON và nhập lại khi chuyển thiết bị.
- Chọn bộ tài nguyên theo bốn ngữ cảnh: Restaurant, Smart Garden, Code Manager và Digital Store.
- Xuất SVG tự chứa chuyển động, ảnh PNG nền trong suốt, component React hoặc bản HTML độc lập; tải nhiều tệp trong gói ZIP.
- Tôn trọng `prefers-reduced-motion`, dùng hình tĩnh khi người dùng bật giảm chuyển động.

Số tài nguyên hiển thị trong Studio được tính từ dữ liệu thực tế, không phải chỉ tiêu của lộ trình. Tài nguyên tương tác dùng SVG; PNG Nagi là minh họa tĩnh có tạo khối, không phải mô hình 3D thời gian thực. Studio không có công cụ AI, trình chỉnh sửa vector tự do hay trình xuất Lottie/GIF/WebM.

## Chạy trên máy

Yêu cầu Python 3 để mở một máy chủ tệp tĩnh:

```bash
python3 -m http.server --directory dist 8000
```

Sau đó mở `http://localhost:8000`. Không mở trực tiếp bằng `file://`, vì trình duyệt chặn việc nạp ES modules trong chế độ đó.

Không cần `npm install` để chạy Studio. `package.json` đánh dấu các module JavaScript là ES modules và chứa lệnh kiểm tra của dự án.

## Dùng tài nguyên trong project khác

### SVG

Tải một tệp `.svg` từ Studio rồi đưa vào thư mục tài nguyên của project. CSS animation nằm trong chính SVG, nên tệp không phụ thuộc một stylesheet bên ngoài.

```html
<img src="/assets/h2t-buddy-welcome.svg" width="160" height="160" alt="Buddy chào mừng" />
```

Cách nhúng bằng `<img>` phù hợp với chuyển động chạy tự động. Để kích hoạt bằng hover trên icon hoặc điều khiển chi tiết bằng CSS, dán SVG trực tiếp vào HTML hoặc dùng component React mà Studio xuất. Một SVG nằm trong `<img>` không nhận các selector CSS từ trang chứa ảnh.

Chuyển động chỉ mang tính minh họa: trạng thái thành công, lỗi, đang xử lý phải đến từ dữ liệu thật của ứng dụng; không suy ra kết quả xử lý từ animation.

### JavaScript thuần

Sao chép `dist/lib/icons.js` và `dist/lib/chibi.js` vào project, giữ phần mở rộng `.js`. Motion Kit đã gom các module vào thư mục `h2t-motion` để tái sử dụng:

```js
import { ICONS, renderIcon } from './h2t-motion/icons.js';
import { CHARACTERS, CHIBI_STATES, renderChibi } from './h2t-motion/chibi.js';

const bell = renderIcon('bell', {
  size: 32,
  color: '#7464e9',
  variant: 'classic',
  animate: true,
  loop: false,
  duration: 900,
});

document.querySelector('#notification-icon').innerHTML = bell;

document.querySelector('#welcome-mascot').innerHTML = renderChibi('buddy', 'welcome', {
  size: 180,
  animate: true,
  loop: false,
  duration: 1200,
});
```

Có thể dùng API gắn tài nguyên vào DOM trong `index.js` của Motion Kit:

```js
import { mountIcon, mountChibi } from './h2t-motion/index.js';

const notification = mountIcon(document.querySelector('#notification'), 'bell', {
  variant: 'fun', size: 32, animate: true, trigger: 'hover',
});
const buddy = mountChibi(document.querySelector('#mascot'), {
  character: 'buddy', state: 'welcome', size: 160, animate: true, loop: false,
});

// Chỉ gọi sau khi tác vụ của ứng dụng thật sự thành công.
buddy.setState('success');
// buddy.update({ color: '#8170e8' });
// buddy.replay();
// buddy.destroy();
```

`ICONS`, `CHARACTERS` và `CHIBI_STATES` là danh sách nguồn để ứng dụng kiểm tra tên hợp lệ. Chỉ chèn chuỗi SVG do module tạo; không dùng `innerHTML` để chèn SVG không rõ nguồn gốc do người ngoài cung cấp.

### H2T Classic Signature

`signature.js` là module tự chứa. Có thể sao chép riêng file này hoặc lấy từ Motion Kit; không cần cài thư viện ngoài. Đọc `SIGNATURE_ICONS` để lấy ID, nhãn tiếng Việt, danh mục và chuyển động riêng của từng icon.

```js
import { SIGNATURE_ICONS, mountSignatureIcon, renderSignatureIcon } from './h2t-motion/index.js';

// Đặt container này trong nút đã có aria-label="Thông báo".
const notification = mountSignatureIcon(document.querySelector('#notification'), 'bell', {
  size: 24,
  color: 'currentColor',
  strokeWidth: 1.8,
  animate: true,
  trigger: 'hover',
  loop: false,
  duration: 640,
  decorative: true,
});

// Khi ứng dụng xác nhận đơn đã sẵn sàng, minh họa trạng thái đó.
const readySVG = renderSignatureIcon('order-ready', {
  size: 32, color: '#9A431C', animate: true, loop: false,
});
```

Mặc định của module là `color: 'currentColor'`, `strokeWidth: 1.8`, `duration: 640`, `animate: false`, `loop: false`. Chọn `animation: 'auto'` để dùng chuyển động thiết kế cho icon; các lựa chọn khác là `trace`, `shift`, `turn`, `signal`, `none`. `animate: false` tắt cả chuyển động hover. ID không hợp lệ phát sinh lỗi rõ ràng.

`mountSignatureIcon` trả về `update`, `setIcon`, `replay`, `destroy`. Đặt tên truy cập lên nút chứa icon khi dùng `decorative: true`. Tôn trọng cài đặt giảm chuyển động; icon vẫn đầy đủ khi animation bị tắt.

Gói Signature riêng có SVG động màu graphite cố định và SVG tĩnh `currentColor`. SVG inline kế thừa màu chữ, còn SVG nhúng bằng `<img>` không nhận màu hoặc selector hover/focus từ trang. Đổi màu trước khi xuất nếu dùng `<img>` trên nền tối. Hướng dẫn chi tiết ở `dist/design-system/signature.md`.

### H2T Premium

Dùng `premium.js` cho bộ nét mềm. Bộ này dùng cùng ID nghiệp vụ với Signature để chuyển giữa các gia đình thuận tiện, nhưng có hình vẽ và API riêng. Không truyền `variant: 'premium'` cho `renderIcon`; dùng `renderPremiumIcon` hoặc `mountPremiumIcon`.

```js
import { PREMIUM_ICONS, mountPremiumIcon, renderPremiumIcon } from './h2t-motion/index.js';

// Container nằm trong một nút đã có tên truy cập.
const notification = mountPremiumIcon(document.querySelector('#notification'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.65,
  animate: true, trigger: 'hover', loop: false,
  duration: 800, decorative: true,
});

const leafSVG = renderPremiumIcon('leaf', {
  size: 32, color: '#246747', animate: true, loop: false,
});
```

Mặc định của module là `color: 'currentColor'`, `strokeWidth: 1.65`, `duration: 800`, `animate: false`, `loop: false`. `animation` có `auto`, `flow`, `sway`, `turn`, `trace`, `none`; tra `PREMIUM_ANIMATIONS` để lấy nhãn. `animate: false` tắt cả hover, và `prefers-reduced-motion` giữ hình tĩnh đầy đủ. `mountPremiumIcon` trả về `update`, `setIcon`, `replay`, `destroy`.

Gói riêng có SVG động một lần màu graphite, SVG tĩnh `currentColor`, module, manifest, demo và guide. Màu/hover/focus kế thừa từ trang cần SVG inline; dùng màu cụ thể khi xuất cho `img`. Xem `dist/design-system/premium.md` để chọn kích thước, cách chuyển động và vai trò phù hợp.

### H2T Nagi Signature

`nagi.js` là module mascot riêng theo tạo hình B 2.0.1, palette cố định: thân `#3F774A`, ngà `#F2E6C5`, nét `#193E2B`, sắc sáng `#8EBB7E`, bóng thân `#1E4B32`, bóng ngà `#C5B582`. Tra `NAGI_STATES` để lấy ID, nhãn và mô tả; trạng thái gồm `idle`, `welcome`, `thinking`, `working`, `loading`, `success`, `error`, `warning`, `offline`, `empty`, `sleep`, `celebrate`.

```js
import { mountNagi, renderNagiMark } from './h2t-motion/index.js';

const nagi = mountNagi(document.querySelector('#h2t-mascot'), 'idle', {
  size: 240,
  duration: 1000,
  animate: true,
  loop: false,
  decorative: true, // Nội dung trạng thái đã có ở khung bên cạnh.
});

// Gọi khi tác vụ thật bắt đầu:
nagi.setState('working');
// Chỉ gọi sau khi ứng dụng xác nhận thành công:
nagi.setState('success');

const mark = renderNagiMark({ size: 32, monochrome: true, color: 'currentColor' });
```

`renderNagi(state, options)` tạo SVG tự chứa; mặc định size 240, duration 1000 ms, `animate: false`, `loop: false`. `mountNagi` trả về `update`, `setState`, `replay`, `destroy`; không có timer tự chuyển trạng thái. `replay` tôn trọng `animate: false` và `prefers-reduced-motion`.

`renderNagiMark` luôn tĩnh, có bản màu và đơn sắc. Mark `currentColor` nên nhúng inline để kế thừa màu chữ trên nền sáng/tối; nếu dùng `<img>`, xuất màu cụ thể. Xem `dist/design-system/nagi.md` để dùng đúng vai trò. Ảnh `dist/assets/nagi-concept.png` là concept tĩnh; các trạng thái vận hành được vẽ từ module SVG.

### React

Chọn định dạng React trong Studio và sao chép component `.jsx` xuất ra vào project. Component là SVG JSX đầy đủ, không yêu cầu cài package `@h2t/*`. Bộ xuất dùng `useId` của React 18 trở lên để tên lớp CSS, keyframe và ID của mỗi bản sao độc lập, tránh trùng chuyển động khi ghép nhiều tài nguyên.

```jsx
import H2TBuddy from './components/H2TBuddy.jsx';

export function Welcome() {
  return <H2TBuddy width={160} height={160} aria-label="Buddy chào mừng" />;
}
```

Có thể truyền các thuộc tính SVG thông thường như `width`, `height`, `className`, `aria-label` vào component. Các màu và chuyển động đang chọn được giữ trong mã xuất. Muốn thay đổi chi tiết khác, tạo lại mã trong Studio hoặc chỉnh JSX.

Chưa có package nào được phát hành lên npm từ dự án này; tên `@h2t/*` trong ý tưởng kiến trúc không phải địa chỉ cài đặt đang hoạt động.

## Các định dạng xuất

| Định dạng | Đặc điểm |
| --- | --- |
| SVG | Vector, nền trong suốt, giữ CSS animation và chế độ giảm chuyển động. |
| PNG | Ảnh tĩnh nền trong suốt; không chứa chuyển động. Kích thước tối đa 2048 px. |
| React JSX | Component SVG đầy đủ; không cần H2T runtime. |
| HTML | Bản xem thử độc lập, có nút phát lại và tạm dừng. |
| ZIP | Gói nhiều tài nguyên, tên tệp UTF-8; ZIP tạo tại trình duyệt dùng STORE, gói tải dựng sẵn dùng DEFLATE. |

Animation SVG được trình duyệt xử lý. Một số phần mềm thiết kế, trình xem ảnh hoặc hệ thống gửi email chỉ hiển thị khung tĩnh. Với các vị trí đó, dùng PNG hoặc SVG tĩnh.

## Lưu trữ và phạm vi

Yêu thích, preset Chibi đã lưu và các thiết lập giao diện (sáng/tối, bật chuyển động, mật độ lưới) được lưu trên trình duyệt đang dùng. Chúng không tự đồng bộ giữa điện thoại, máy tính hay các trình duyệt khác; xóa dữ liệu trang có thể xóa các thiết lập này. Các tùy chỉnh Chibi chỉ trở thành preset bền vững sau khi bấm **Lưu preset**.

Trong **Bộ sưu tập**, chọn **Sao lưu** để tải JSON chứa yêu thích và preset, rồi chọn **Nhập lại** trên thiết bị khác. Import gộp dữ liệu hợp lệ vào bộ sưu tập hiện tại và bỏ qua preset trùng ID, không ghi đè toàn bộ. Mỗi trình duyệt lưu tối đa 100 preset; tệp nhập phải nhỏ hơn hoặc bằng 1 MB. Bản sao này không mang theo thiết lập sáng/tối hay mật độ lưới. Tải SVG/PNG/JSX hoặc gói ZIP để dùng tài nguyên độc lập với Studio.

Bản triển khai tĩnh không có cơ sở dữ liệu người dùng, API quản trị, ví/thanh toán hay hệ thống SaaS nhiều tài khoản. Quyền truy cập website được nền tảng hosting quản lý. Module tài nguyên có thể được nhúng vào những ứng dụng đã có các hệ thống đó.

## Cấu trúc

```text
dist/
  index.html           Giao diện Studio
  lib/
    index.js           mountIcon / mountChibi và các exports SDK
    icons.js           Dữ liệu và renderer icon
    signature.js       H2T Classic Signature, render/mount và danh sách ID
    premium.js         H2T Premium, render/mount và danh sách ID
    nagi.js            H2T Nagi Signature, 12 trạng thái và mark tĩnh
    chibi.js           Nhân vật và renderer Chibi
    export.js          Clipboard, SVG/PNG/JSX/HTML/ZIP
    stories.js         Câu chuyện đơn hàng theo sự kiện
    scenes.js          Khung trạng thái theo project
  design-system/
    signature.md       Quy chuẩn hình dáng và chuyển động Signature
    premium.md         Quy chuẩn đường cong và chuyển động Premium
    nagi.md            Nhận diện, trạng thái và cách tích hợp Nagi
  assets/
    nagi-concept.png    Bảng so sánh A/B; B là tạo hình đã chọn
    nagi-bold-master.png  Minh họa Nagi B tĩnh, nền trong suốt
  downloads/
    README-vi.md       Hướng dẫn tích hợp ngắn
.openai/
  hosting.json         Cấu hình triển khai Sites
```

Tất cả đường dẫn nạp mã/tài nguyên trong Studio là đường dẫn nội bộ. Các module vector có thể dùng trên hosting tĩnh thông thường, không phụ thuộc Sites.

## Quy ước giao diện

Dự án sử dụng **unslop** và **H2T Design System** theo yêu cầu của Hải: phần công cụ dùng nền trung tính, phân cấp chữ rõ, icon điều khiển đồng bộ và khoảng cách nhất quán. Màu sắc và chuyển động tập trung ở tài nguyên SVG và Chibi. Signature và Premium bổ sung hai ngôn ngữ icon H2T: cấu trúc rõ với góc vát, hoặc đường cong mềm với nhịp chuyển động nhẹ. Chọn một bộ nhất quán cho cùng vai trò điều khiển.

Nagi B bổ sung mascot chung với màu ngọc xanh, dáng chính gợi số 2 và hai nét ngà ở thái dương. Các tư thế thay cả thân để diễn đạt trạng thái, giữ khuôn mặt và chi tiết nhận diện nhất quán. Giữ các nhân vật theo project và logo kinh doanh đã chọn; dùng Nagi ở nơi cần thể hiện mối liên hệ với H2T.

Xem `AGENTS.md` trước khi thay đổi giao diện. Nguồn phương pháp: [unslop của Hải](https://github.com/haileevn/unslop), tác giả gốc Damir Sokolovsky, CC BY 4.0.


## Signature Collection II và Coolify

Đây là nhánh tự host dựa trên Studio 1.6.1. Nagi B 2.0.1 và các bộ cũ được giữ nguyên. Bấm **Collection II** trong menu hoặc mở `/#elite`; bốn bộ có tổng cộng 24 thiết kế và 48 SVG động/tĩnh. Tải toàn bộ trong thư viện hoặc Developer Hub.

Xem **SELF-HOST.md** để triển khai từ Git trên Coolify với Dockerfile, Nginx cổng 80 và health check `/healthz`.

## 1.8.0 — Aura GPU Edition (preview)
Open `/#aura`. The standalone `dist/lib/aura.js` now includes original GLSL ES 3.00 procedural effects for five themes, component-specific envelopes, adjustable halo and particles, a capped GPU resolution, and automatic Canvas 2D fallback. Select Canvas 2D explicitly in the inspector to compare. The halo is analytic, not a multipass bloom pipeline. Use `createAura(canvas, options)`, `play()`, `update(options)`, and `destroy()`; the canvas must be attached to the DOM. `renderer` is `auto` or `canvas`; `onRenderer` reports the actual backend. Sound is opt-in. Reduced motion and hidden tabs stop effects. This is not a port of Aura Clash UI. Existing validation passes; browser navigation was blocked by the test environment, so shader compilation, visual QA and Docker deployment are not verified.

## 1.9.0 Shader Forge Preview
Open /#forge. Live GLSL compile, manual timeline, 5 presets, separable RGBA8 blur and composite, GLSL export. GPU particles are procedural shader sparks, not persistent simulation. Fluid simulation and keyframe editor are not included.

## 2.0.0 Dynamics Preview
- `/#fluid`: CPU grid fluid solver (64/96/128), semi-Lagrangian advection and Jacobi pressure projection; Canvas 2D display. Pointer injection, color, force, radius, decay, pause and single step. Not a GPU fluid solver.
- `/#timeline`: separate Shader Forge preview with three tracks, 3-second duration, add/update/delete keyframes, linear/smooth/hold interpolation, scrub/play and JSON export. No JSON import or arbitrary duration yet.
- Existing collections remain unchanged. Unslop method: Damir Sokolovsky (@heydamir), CC BY 4.0.

## 2.1.0 Design Edition
Original H2T DESIGN.md based on the Awesome DESIGN.md document structure; available in Quy chuẩn H2T. Refined shell navigation and Forge controls. Existing engines unchanged.

## 2.2.0 Workflow Edition
Timeline supports 1–60 second duration, validated JSON import and export, and refuses shortening past existing keys. Existing H2T design and shader modules remain intact. Browser/GPU validation pending.

## 2.3.0 Composer preview
Node Composer (#composer): draggable shader parameter nodes, scalar multiplication links, cycle checks, JSON import/export. GPU Dynamics (#gpu): experimental WebGL2 ping-pong dye advection with procedural velocity; no pressure solver or independent GPU particles. CPU Fluid Lab remains available separately. Browser/GPU verification pending.

### 2.3.1 Composer RC
GPU Dynamics now includes float-texture advection, divergence, 18 Jacobi pressure iterations and projection, plus an independent 8192-particle transform-feedback mode. Composer draws SVG connections for selected inputs. Connections are selected through the existing accessible dropdown, not dragged between ports. GPU execution and Docker remain unverified; use CPU Fluid Lab if float framebuffers are unavailable.
