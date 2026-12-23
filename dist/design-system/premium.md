# H2T Premium

Bộ icon đường cong dành cho giao diện H2T cần cảm giác mềm, điềm tĩnh và chỉn chu. Premium có hình vẽ riêng, cùng ID nghiệp vụ với H2T Classic Signature để chọn bộ phù hợp mà giữ tên hành động. Chọn một bộ nhất quán trong cùng thanh công cụ, điều hướng hoặc bảng dữ liệu.

## Ngôn ngữ hình dáng

- **Lưới 24 × 24, nét 1.65:** nét thanh, đầu nét và mối nối tròn, khoảng mở đủ rõ ở kích thước 20–24 px. Tại 24 px, nét hiển thị là 1.65 px; tăng kích thước khi nội dung cần rõ hơn.
- **Đường cong liền mạch:** góc bo rộng và đường chuyển tiếp cong giúp hình có cảm giác mềm; giữ hình bóng và chi tiết giúp người dùng nhận ra chức năng.
- **Cặp nét cong H2T:** nằm ở những chi tiết có nghĩa như làn hơi, dòng nội dung hoặc luồng kết nối. Hướng này nối với nhịp hai nét của Signature, được vẽ lại cho Premium.
- **Một màu:** dùng `currentColor` để kế thừa màu chữ. Màu project chỉ nhấn lựa chọn hoặc thông tin phù hợp; không cần gradient, bóng sáng hay hiệu ứng vật liệu để nhận ra bộ nét.
- **Dấu H2T:** glyph `h2t-mark` là tài nguyên nhận diện riêng của bộ. Dùng tại vị trí thương hiệu phù hợp, giữ logo quán hoặc công ty đang dùng.

Tại 16 px, kiểm tra icon trên nền thật trước khi dùng cho thao tác quan trọng. Nét nhỏ vẫn cần một vùng bấm/chạm khoảng 44 × 44 px. Không kéo giãn riêng một chiều hoặc tăng stroke quá nhiều làm khép các khoảng mở.

## Chọn giữa Signature và Premium

| Bộ | Tính cách hình dáng | Nhịp mặc định | Ngữ cảnh phù hợp |
| --- | --- | --- | --- |
| H2T Classic Signature | Góc vát có chủ đích, nhịp hai nét, rõ cấu trúc | 640 ms, nét 1.8 | Bảng quản trị, công cụ kỹ thuật, thao tác cần cảm giác chính xác |
| H2T Premium | Đường cong liên tục, góc bo rộng, cặp nét cong | 800 ms, nét 1.65 | Sản phẩm dịch vụ, không gian sáng tạo, giao diện cần cảm giác nhẹ và mềm |

Đây là điểm bắt đầu theo brief, không phải một khuôn giao diện cố định. Classic, Fun và Chibi vẫn dùng theo vai trò; không trộn nhiều bộ icon cho cùng một loại thao tác trong cùng màn hình.

## Chuyển động

Hình chính giữ rõ nghĩa. Chi tiết chuyển động một lượt rồi về tư thế ổn định. Nhịp mặc định 800 ms; không tự lặp icon nhàn rỗi. Dùng `animation: 'auto'` để giữ chuyển động thiết kế cho từng icon.

| ID | Cách thể hiện |
| --- | --- |
| `auto` | Theo chuyển động riêng của icon |
| `flow` | Lướt nhẹ theo một nhịp cong rồi trở lại |
| `sway` | Nghiêng nhẹ ở chi tiết phù hợp |
| `turn` | Xoay chi tiết có chức năng quay |
| `trace` | Dẫn mắt theo nét vẽ |
| `none` | Giữ hình tĩnh |

`animate: false` tắt chuyển động kể cả `trigger: 'hover'`. Khi thiết bị bật `prefers-reduced-motion`, icon giữ tư thế tĩnh đầy đủ. Hover có đường dùng bằng focus của nút bao quanh; SVG không tự tạo một điểm Tab. Trên cảm ứng, dùng nút phát lại hoặc sự kiện thật của ứng dụng.

Vòng lặp chỉ phù hợp khi loading đang chạy hoặc người dùng chủ động thử trong playground. Không lấy thời gian animation làm xác nhận đã thanh toán, đã tưới hoặc đơn hàng đã sẵn sàng; kết quả đến từ ứng dụng và có nhãn chữ đi kèm.

## Tích hợp

Sao chép `premium.js` từ Motion Kit hoặc gói H2T Premium. Module JavaScript tự chứa, không cần Signature, thư viện animation, package npm hay kết nối mạng.

```html
<button type="button" aria-label="Thông báo">
  <span id="h2t-notification"></span>
</button>
<script type="module">
  import { mountPremiumIcon } from './premium.js';

  const icon = mountPremiumIcon(
    document.querySelector('#h2t-notification'),
    'bell',
    { size: 24, color: 'currentColor', strokeWidth: 1.65,
      animate: true, trigger: 'hover', loop: false,
      duration: 800, decorative: true }
  );

  // icon.setIcon('mail');
  // icon.update({ color: '#246747' });
  // icon.replay();
  // icon.destroy();
</script>
```

`renderPremiumIcon(id, options)` trả về SVG hoàn chỉnh. `mountPremiumIcon(element, id, options)` trả về `update`, `setIcon`, `replay`, `destroy`. Tra ID trong `PREMIUM_ICONS`; tra motion trong `PREMIUM_ANIMATIONS`. ID không hợp lệ phát sinh lỗi rõ ràng.

Các options chính là `size`, `color`, `strokeWidth`, `duration`, `animate`, `loop`, `trigger`, `animation`, `title`, `decorative`. Mặc định `currentColor`, nét 1.65, nhịp 800 ms, `animate: false` và `loop: false`. Với icon trang trí trong nút đã có nhãn, dùng `decorative: true`; với SVG mang thông tin độc lập, giữ tên truy cập hoặc truyền `title` phù hợp.

## Xuất và dùng lại

Gói tải riêng có 64 thiết kế, mỗi thiết kế gồm SVG động và SVG tĩnh. Đây là hai dạng xuất của cùng hình vẽ. Manifest ghi tên, ID, danh mục, chuyển động và đường dẫn của từng tệp.

| Định dạng | Cách dùng |
| --- | --- |
| SVG động dựng sẵn | Tự chạy một lần, màu graphite cố định, kích thước 64 px; có CSS giảm chuyển động |
| SVG tĩnh dựng sẵn | Kích thước 24 px, `currentColor`; phù hợp chèn inline vào nút hoặc điều hướng |
| JavaScript | Tùy chỉnh màu, kích thước, nét và phản hồi sự kiện thật |
| React JSX | Xuất từ Studio; SVG/CSS trong component, ID theo instance qua `useId`, không cần H2T runtime |
| HTML | Bản xem thử độc lập xuất từ Studio |
| PNG | Ảnh tĩnh, nền trong suốt |

SVG inline kế thừa màu chữ của trang và nhận hover/focus. SVG trong `<img>` là tài liệu riêng, không kế thừa màu hoặc selector từ trang: chọn màu cụ thể trước khi xuất, nhất là khi đặt trên nền tối. SVG tĩnh `currentColor` thường hiện màu đen trong trình xem độc lập. Một số phần mềm đọc SVG chỉ hiển thị hình tĩnh.

Phương pháp hoàn thiện giao diện tham khảo unslop của Damir Sokolovsky (@heydamir), CC BY 4.0. Hình vẽ Premium được tạo cho bộ tài nguyên H2T.
