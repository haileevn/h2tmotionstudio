# H2T Classic Signature

Bộ icon nét dành cho điều hướng, bảng dữ liệu và công cụ của các project H2T. Dùng cùng Classic, Fun và Chibi theo vai trò; chọn một bộ nhất quán trong cùng vùng điều khiển.

## Ngôn ngữ hình dáng

- **Lưới 24 × 24:** nét mặc định 1.8 đơn vị, đầu nét bo tròn, hình dáng rõ ở kích thước 20–32 px. Tại 20 px, nét 1.8 trên lưới 24 tương ứng 1.5 px hiển thị.
- **Góc vát 45°:** xuất hiện ở các hình bao phù hợp như thư mục, tài liệu và thiết bị; giữ đường bao của những hình tự nhiên như lá và giọt nước.
- **Hai nét song song:** nằm trong chi tiết có nghĩa như dòng trên phiếu, khe thiết bị hoặc làn hơi. Không thêm một dấu trang trí giống nhau lên mọi icon.
- **Đơn sắc:** mặc định `currentColor`, dùng màu chữ của điều khiển. Màu project có thể dùng cho lựa chọn hoặc nội dung cần nhấn mạnh.
- **Dấu H2T:** `h2t-mark` là glyph nhận diện riêng. Không đóng dấu chữ lên các icon nghiệp vụ hoặc tự thay logo đang dùng của sản phẩm.

Giữ khoảng hở giữa các nét khi thay độ dày. Không tăng stroke để thay cho kích thước; kiểm tra hình trên nền thật tại kích thước sử dụng. Icon 20–24 px vẫn cần vùng bấm/chạm khoảng 44 × 44 px ở điều khiển tương tác.

## Chuyển động

Hình chính giữ ổn định; chi tiết bên trong thể hiện hành động rồi trở về tư thế nghỉ. Nhịp mặc định 640 ms, chạy một lần. Dùng `animation: 'auto'` để giữ chuyển động riêng của từng icon; các lựa chọn khác gồm `trace`, `shift`, `turn`, `signal` và `none`.

- Hover/focus: dùng SVG inline hoặc component; phần tử nút chứa icon sở hữu focus và tên truy cập.
- Sự kiện: chỉ phát chuyển động sau khi người dùng thao tác hoặc ứng dụng có sự kiện phù hợp.
- Loading: chỉ bật vòng lặp khi tác vụ thật đang chạy, dừng khi tác vụ kết thúc.
- Giảm chuyển động: `prefers-reduced-motion` hiển thị icon tĩnh đầy đủ. `animate: false` cũng tắt animation, kể cả khi `trigger` đang là `hover`.

Không suy ra “đã thanh toán”, “đã tưới” hoặc “đơn đã sẵn sàng” từ việc animation kết thúc. Dùng trạng thái thật của ứng dụng, kèm chữ cho kết quả quan trọng.

## Tích hợp

Sao chép `signature.js` từ Motion Kit hoặc gói H2T Classic Signature. Module không cần dependency hay kết nối mạng.

```html
<button type="button" aria-label="Thông báo">
  <span id="h2t-notification"></span>
</button>
<script type="module">
  import { mountSignatureIcon } from './signature.js';

  const icon = mountSignatureIcon(
    document.querySelector('#h2t-notification'),
    'bell',
    { size: 24, color: 'currentColor', animate: true,
      trigger: 'hover', loop: false, decorative: true }
  );

  // icon.setIcon('mail');
  // icon.update({ color: '#5B4FC7' });
  // icon.destroy();
</script>
```

`renderSignatureIcon(id, options)` trả về một SVG hoàn chỉnh. `mountSignatureIcon(element, id, options)` trả về `update`, `setIcon`, `replay`, `destroy`. Danh sách ID và nhịp chuyển động nằm trong `SIGNATURE_ICONS`; đọc danh sách trước khi dùng ID. ID không hợp lệ phát sinh lỗi thay vì âm thầm thay bằng icon khác.

## Chọn định dạng

| Định dạng | Cách dùng |
| --- | --- |
| SVG động | Tự chứa CSS animation; gói tải sẵn chạy một lần, dùng màu graphite cố định. |
| SVG tĩnh | Dùng `currentColor`; phù hợp chèn inline vào nút hoặc điều hướng. |
| JavaScript | Tùy chỉnh icon, màu, kích thước và kích hoạt bằng sự kiện. |
| React JSX | Xuất từ Studio; SVG và CSS có sẵn trong component, không cần H2T runtime. |
| PNG | Ảnh tĩnh, nền trong suốt; không chứa animation. |

`currentColor` trong SVG inline kế thừa màu chữ của trang. SVG tải bằng `<img>` là tài liệu riêng, không nhận màu hoặc selector hover/focus từ trang chứa ảnh; chọn màu cụ thể khi xuất cho cách nhúng đó. SVG tĩnh dùng `currentColor` sẽ thường hiển thị màu đen trong trình xem độc lập.

Phương pháp hoàn thiện giao diện tham khảo unslop của Damir Sokolovsky (@heydamir), CC BY 4.0. Hình vẽ Signature được tạo cho bộ tài nguyên H2T.
