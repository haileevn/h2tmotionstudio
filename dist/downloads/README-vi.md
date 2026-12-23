# Bộ tài nguyên H2T Motion

Icon chuyển động và nhân vật Chibi cho giao diện các project H2T. Thư viện 1.3 có **100 icon × 2 phong cách** (Classic/Fun), **64 icon H2T Classic Signature** và **6 nhân vật × 12 trạng thái** (72 mẫu Chibi), tổng cộng **336 mẫu**.

## Dùng ngay

**SVG:** đưa tệp vào thư mục tài nguyên của website. SVG giữ chuyển động CSS bên trong tệp và tôn trọng cài đặt giảm chuyển động của thiết bị.

```html
<img src="/assets/h2t-buddy-welcome.svg" width="160" height="160" alt="Buddy chào mừng" />
```

Để dùng hover hoặc selector CSS của trang, chèn SVG trực tiếp vào HTML hoặc dùng component React. CSS bên ngoài không đi xuyên vào nội dung SVG nhúng bằng `<img>`.

**PNG:** ảnh tĩnh nền trong suốt, phù hợp với slide, tài liệu và nơi không chạy animation. PNG không phải ảnh động.

**React:** lưu component xuất từ Studio thành `.jsx`, rồi import vào project. Không cần cài package `@h2t/*`. Component dùng `useId` của React 18 trở lên để tên lớp CSS, keyframe và ID không trùng giữa nhiều bản sao.

**HTML:** mở bản demo độc lập trong trình duyệt; có nút phát lại và tạm dừng.

## Dùng module JavaScript

Giải nén Motion Kit để có thư mục `h2t-motion` chứa `index.js`, `icons.js` và `chibi.js`, rồi dùng ES modules:

```js
import { renderIcon } from './h2t-motion/icons.js';
import { renderChibi } from './h2t-motion/chibi.js';

const icon = renderIcon('bell', {
  size: 32,
  variant: 'fun',
  color: '#7464e9',
  animate: true,
  loop: false,
});

const mascot = renderChibi('mam', 'happy', {
  size: 160,
  animate: true,
  loop: false,
});
```

Chỉ chèn SVG do module tạo; không chèn tùy ý chuỗi SVG không rõ nguồn gốc.

## H2T Classic Signature

Bộ icon nét đơn sắc trên lưới 24 × 24: góc vát 45°, hai nét song song trong chi tiết có nghĩa và chuyển động một lần. Dùng cho điều hướng, CRUD, bảng dữ liệu và công cụ cần sự nhất quán.

```js
import { mountSignatureIcon } from './h2t-motion/signature.js';

// Container nằm trong một nút có aria-label="Thông báo".
const bell = mountSignatureIcon(document.querySelector('#notification-icon'), 'bell', {
  size: 24, color: 'currentColor', strokeWidth: 1.8,
  animate: true, trigger: 'hover', loop: false, duration: 640,
  decorative: true,
});
```

`signature.js` không phụ thuộc các module khác. `SIGNATURE_ICONS` chứa 64 ID hợp lệ, còn `renderSignatureIcon` tạo SVG hoàn chỉnh. Các mặc định là `animate: false`, `loop: false`, màu `currentColor`; `animate: false` tắt cả hover. Đặt trạng thái thành công/sẵn sàng theo dữ liệu thật của ứng dụng.

**h2t-classic-signature.zip** chứa 64 SVG động màu graphite cố định, 64 SVG tĩnh dùng `currentColor`, gallery thử, manifest và hướng dẫn. Hai thư mục là hai định dạng của cùng 64 thiết kế. `currentColor` chỉ kế thừa màu chữ khi chèn SVG inline; khi dùng `<img>` cần chọn màu cụ thể trước khi xuất.

Motion Kit có `examples/signature.html` để thử và `design-system/signature.md` để đọc quy chuẩn. Gói **h2t-design-system.zip** cũng chứa hướng dẫn này.

## Nhân vật

- **Buddy:** chào mừng và hướng dẫn.
- **Luna:** lập trình, học hỏi, xử lý công việc.
- **Bot:** tự động hóa và trạng thái kết nối.
- **Mầm:** cây xanh, chăm sóc và tưới nước.
- **Mập:** món ăn, nhà bếp và đơn hàng.
- **Miu:** vui nhộn, nghỉ ngơi và bất ngờ.

Dùng trạng thái dựa trên dữ liệu thật của ứng dụng. Ví dụ, chỉ chạy `success` sau khi tác vụ thực sự thành công.

## Lưu ý về dữ liệu

Yêu thích, preset Chibi đã lưu và thiết lập giao diện chỉ lưu trong trình duyệt đang dùng, không tự đồng bộ sang thiết bị khác. Trong **Bộ sưu tập**, dùng **Sao lưu** để tải JSON chứa yêu thích và preset, sau đó **Nhập lại** trên thiết bị khác. Import gộp dữ liệu và bỏ qua preset trùng ID. Thiết lập giao diện không nằm trong JSON sao lưu. Tệp đã tải độc lập với Studio; có thể lưu trong repository và tái sử dụng giữa các project.

Gói SVG không bao gồm font, hình ảnh hay thư viện animation tải từ bên ngoài. Một số trình xem ảnh/phần mềm thiết kế chỉ hiển thị hình tĩnh; hãy kiểm tra trên nền tảng đích.

## Bổ sung trong 1.2

Motion Kit có thêm thư viện stories.js, scenes.js, trang thử luồng đơn của Mập và 28 khung trạng thái (HTML + React JSX). Bộ quy chuẩn h2t-design-system.zip gồm token CSS/JSON và hướng dẫn nhận diện.

Cảnh trong trang thử dùng dữ liệu mô phỏng. Khi tích hợp, trạng thái đơn cần đến từ sự kiện thật; hành động của khung trạng thái được nối qua callback onAction.
