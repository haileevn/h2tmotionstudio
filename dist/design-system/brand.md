# Nhận diện H2T và cách chọn hướng

## Nội dung

- [Gia đình sản phẩm](#gia-đình-sản-phẩm)
- [Biến thể theo project](#biến-thể-theo-project)
- [Token và tích hợp](#token-và-tích-hợp)
- [Chữ, bố cục và tương tác](#chữ-bố-cục-và-tương-tác)
- [Icon và Chibi](#icon-và-chibi)
- [H2T Classic Signature](#h2t-classic-signature)
- [H2T Premium](#h2t-premium)
- [H2T Nagi Signature](#h2t-nagi-signature)

## Gia đình sản phẩm

Giữ tên project bắt đầu bằng H2T, cách gọi trạng thái rõ ràng và trải nghiệm có thể dùng bằng bàn phím/điện thoại. Lấy nét nhất quán từ chất lượng chữ, nhịp khoảng cách, thành phần có ngữ nghĩa và phản hồi đúng lúc; không lấy từ việc tô mọi màn hình một màu.

Giữ thương hiệu đã được Hải chọn. Ví dụ, phần mềm có thể mang tên **H2T Restaurant**, trong khi màn hình kinh doanh vẫn dùng **Cơm Tấm Ông Mập**. Không tự sửa logo, tên quán, giọng điệu của thương hiệu hoặc thay ảnh thật bằng minh họa.

Để điều hướng và khung công cụ yên tĩnh. Chọn một hoặc hai vùng nội dung mang màu sắc: món ăn thật, Chibi trong state scene, bản đồ khu vườn hoặc diff cần đọc. Một thư viện icon cần lưới đều để so sánh; một trang giới thiệu quán ăn cần kể câu chuyện và món ăn. Không ép cả hai thành dashboard.

## Biến thể theo project

| ID token | Tính cách và ngữ cảnh | Màu nhấn sáng / chữ trên nút | Nhân vật | Chi tiết có ích |
| --- | --- | --- | --- | --- |
| `core` | Chính xác, thân thiện; công cụ sáng tạo | `#5B4FC7` / `#FFFFFF` | Buddy | Khung specimen, kích thước px, phát lại |
| `restaurant` | Ấm áp, rõ việc; bàn nhận đơn và gian bếp | `#9A431C` / `#FFFFFF` | Mập | Dòng món, mốc chuẩn bị, thời điểm bàn giao |
| `garden` | Bình tĩnh, chăm chút; chậu cây và cảm biến | `#246747` / `#FFFFFF` | Mầm | Vị trí cây, độ ẩm và thời điểm đo gần nhất |
| `code` | Tập trung, chính xác; mã nguồn và phiên bản | `#5B4FC7` / `#FFFFFF` | Luna | Đường dẫn, diff, trạng thái build thực tế |
| `store` | Rõ ràng, đáng tin; dịch vụ và bàn giao | `#315D99` / `#FFFFFF` | Bot | Giá, mã đơn, trạng thái thanh toán/giao hàng |

Các màu này là điểm bắt đầu, không thay brief riêng. Không dùng màu nhấn project như màu thành công/cảnh báo cho mọi trạng thái. Mascot vẫn giữ màu trang phục/lông gốc phù hợp; token giao diện không tự đổi palette của nhân vật.

| Project | Nhấn tối | Chữ trên nhấn tối |
| --- | --- | --- |
| Core / Code | `#B8AAFA` | `#211D32` |
| Restaurant | `#F3B994` | `#2C1A10` |
| Garden | `#92D2AD` | `#12291E` |
| Store | `#A7C4ED` | `#16243A` |

Trong theme tối, nút chính có thể dùng nền off-white `#E9E9EB` và chữ `#202023`; giữ nhấn màu cho lựa chọn, focus hoặc nội dung cần ưu tiên.

## Token và tích hợp

Hai asset đồng bộ:

- `assets/tokens.json`: bản đồ JSON thuần, có `foundation.light/dark`, `projects.<id>.light/dark`, typography, spacing, layout và motion.
- `assets/h2t-tokens.css`: chỉ khai báo biến `--h2t-*`, không có reset, layout bắt buộc hay tài nguyên mạng.

Đặt project và theme trên cùng một scope. Root là trường hợp đơn giản nhất:

```html
<html lang="vi" data-h2t-project="restaurant" data-h2t-theme="light">
<link rel="stylesheet" href="/styles/h2t-tokens.css">
```

Map vào component của stack đang dùng; ví dụ:

```css
body {
  font-family: var(--h2t-font-sans);
  font-size: var(--h2t-font-size-body);
  line-height: var(--h2t-line-height-body);
  background: var(--h2t-background);
  color: var(--h2t-text);
}
.action {
  min-height: var(--h2t-touch-target);
  padding: var(--h2t-space-2) var(--h2t-space-4);
  border-radius: var(--h2t-radius-control);
  background: var(--h2t-accent);
  color: var(--h2t-on-accent);
}
.action:focus-visible {
  outline: var(--h2t-focus-width) solid var(--h2t-accent);
  outline-offset: var(--h2t-focus-offset);
}
```

Nếu project đã dùng `data-theme`, provider React hoặc Tailwind tokens, map biến thay vì thay API theme. Dùng cùng cặp project/theme khi tạo scope preview lồng nhau. CSS không tự đổi `color-scheme`; ứng dụng quản lý theme và màu control native theo lựa chọn người dùng.

Không nhận nền màu nhạt là bảo đảm tương phản. Kiểm tra chữ với nền đúng, focus, biên control và trạng thái disabled. Hairline token dùng để chia nhóm; `border-control` dành cho biên điều khiển cần nhận ra. Giữ focus ngoài vùng bị `overflow: hidden` hoặc đưa outline vào bên trong.

## Chữ, bố cục và tương tác

- Mặc định body 16 px, control/nhãn 14 px, metadata 12 px; chữ nhỏ chỉ dành cho thông tin phụ. Input điện thoại ở 16 px. Giữ dấu tiếng Việt, line-height 1.5 và đủ chiều cao cho hàng chữ.
- Dùng system sans khi không có font brand đã cung cấp. Dùng mono cho code, px và cột số; không biến mọi đoạn nội dung thành chữ kỹ thuật.
- Dùng spacing theo 4 px, page gutter 24–32 px trên desktop và 16–20 px trên điện thoại. Giữ phần liên quan gần nhau hơn khoảng cách giữa các nhóm.
- Cho control chính vùng bấm 44 × 44 px, dù glyph nhỏ hơn. Không thay nhãn bằng tooltip cho tác vụ quan trọng. Giữ nút có tên truy cập và focus rõ.
- Dùng card khi các phần thật sự là đơn vị độc lập. Với danh sách/dữ liệu, dùng hàng, cột hoặc separator; với icon, dùng lưới specimen để so sánh.
- Màn hình công cụ có sidebar khoảng 240 px, topbar khoảng 60 px và nội dung co giãn. Đây là mặc định app, không phải khuôn landing page.
- Trên điện thoại, giảm số cột và đưa inspector vào panel/dialog có nhãn. Không cắt điều khiển quan trọng hoặc dùng font nhỏ để giữ bố cục desktop.

## Icon và Chibi

| Vai trò | Tài nguyên ưu tiên | Cách dùng |
| --- | --- | --- |
| Điều hướng, CRUD, bảng dữ liệu | Classic outline | Một lưới, cùng stroke; kế thừa màu chữ |
| Nội dung vui nhộn, onboarding nhẹ | Fun | Màu nằm trong hình; không làm mọi nút nhấp nháy |
| Empty/loading/error/success nổi bật | Chibi | Một nhân vật hợp ngữ cảnh, có chữ và hành động thật |
| Giới thiệu project | Nhân vật + nội dung thật | Minh họa một hành trình; không tạo dữ liệu vận hành giả |

Đọc danh sách export/manifest của bộ H2T Motion đang có; không đóng đinh số icon trong skill vì tài nguyên có thể tăng. Kiểm tra tên asset trước khi dùng; tránh fallback Help/unknown hiển thị như icon đúng.

Dùng `currentColor` cho icon điều khiển để hỗ trợ theme. Trong SVG xuất, giữ scope riêng cho class, ID và keyframe; JSX nhiều bản cần ID ổn định theo instance. Để mô tả truy cập ở phần tử điều khiển; SVG trang trí trong nút đã có nhãn có thể `aria-hidden="true"`.

## H2T Classic Signature

Đây là dòng icon nét dành cho giao diện H2T chuyên nghiệp. Giữ hình vẽ từ module dùng chung thay vì tạo một bộ gần giống ở mỗi project. Dùng một lưới 24 × 24, góc vát 45° có chủ đích trên khung phù hợp, hai nét song song đóng vai trò chi tiết của vật thể và khoảng hở rõ ở kích thước 20–24 px. Hai nét có thể là dòng trên phiếu, khe máy chủ hoặc làn hơi; không thêm họa tiết khiến hình khó nhận ra.

File `signature.js` trong Motion Kit hoặc gói H2T Classic Signature là module JavaScript độc lập. Khi project chưa có bản tương ứng, sao chép vào vị trí tài nguyên phù hợp rồi import theo đường dẫn thật. Module có `SIGNATURE_ICONS`, `SIGNATURE_ANIMATIONS`, `renderSignatureIcon` và `mountSignatureIcon`. Đọc danh sách hiện tại để chọn ID; không cố định số lượng trong giao diện và không bịa package npm.

`renderSignatureIcon(id, options)` tạo SVG tự chứa. Options chính: `size`, `color`, `strokeWidth`, `duration`, `animate`, `loop`, `trigger`, `animation`, `title`, `decorative`. Mặc định dùng `currentColor`, nét 1.8 trên lưới 24, nhịp 640 ms, tĩnh và không lặp. Để có chuyển động khi hover/focus, đặt `animate: true`, `trigger: 'hover'`, `loop: false`. `animate: false` phải tắt cả hover; luôn tôn trọng `prefers-reduced-motion`.

`mountSignatureIcon(element, id, options)` trả về `update`, `setIcon`, `replay`, `destroy`. Giữ đường bao có nghĩa khi chuyển động; chỉ phần liên quan đến hành động di chuyển hoặc xuất hiện. Chỉ lặp icon loading trong thời gian tác vụ thực sự chạy, hoặc khi người dùng chủ động thử trong playground. Đổi sang icon thành công sau kết quả thật, không sau khi animation kết thúc.

Dùng glyph `h2t-mark` ở vị trí thương hiệu cần dấu H2T; không dán lên từng icon hoặc thay logo quán/công ty đã có. Dùng SVG inline cho kế thừa màu và hover/focus. Khi dùng SVG qua `img`, chọn màu cụ thể và nhịp tự động nếu cần; PNG chỉ là ảnh tĩnh. Classic cũ, Fun và Chibi vẫn phục vụ vai trò riêng theo brief.

## H2T Premium

Dùng Premium khi brief cần đường nét mềm, điềm tĩnh và chỉn chu. Cùng lưới 24 × 24 với Signature, nhưng hình được vẽ bằng góc bo rộng, đường cong liên tục, nét 1.65 và cặp nét cong có chức năng. Giữ hình chính rõ nghĩa tại kích thước sử dụng; chỉ chi tiết phản hồi bằng chuyển động nhẹ. Dấu `h2t-mark` là tài nguyên nhận diện riêng, không thay logo kinh doanh đã có.

Dùng `premium.js` trong Motion Kit hoặc gói H2T Premium. Module có `PREMIUM_ICONS`, `PREMIUM_ANIMATIONS`, `renderPremiumIcon` và `mountPremiumIcon`; sao chép vào project rồi import theo đường dẫn thật. API riêng này không phải biến thể `premium` của `renderIcon`. Tra ID từ module trước khi dùng.

Options chính giống Signature: `size`, `color`, `strokeWidth`, `duration`, `animate`, `loop`, `trigger`, `animation`, `title`, `decorative`. Mặc định `currentColor`, nét 1.65, nhịp 800 ms, `animate: false`, `loop: false`; `animation: 'auto'` giữ chuyển động được thiết kế cho icon. Các lựa chọn khác là `flow`, `sway`, `turn`, `trace`, `none`. Hover/focus cần `animate: true`, `trigger: 'hover'`; explicit motion-off và giảm chuyển động luôn giữ tư thế tĩnh có nghĩa.

`mountPremiumIcon` trả về `update`, `setIcon`, `replay`, `destroy`. Kết nối trạng thái và vòng lặp loading với dữ liệu thật. Dùng inline SVG cho màu chữ và hover/focus, chọn màu cụ thể trước khi xuất SVG dùng qua `img`, dùng PNG khi cần ảnh tĩnh.

Signature thiên về cấu trúc và góc vát; Premium thiên về đường cong và nhịp lướt nhẹ. Chọn theo tính cách sản phẩm, giữ một bộ nhất quán trong cùng vùng điều khiển. Xem `premium.md` để biết hướng dẫn đầy đủ.

## H2T Nagi Signature

Nagi là mascot chung cho hệ sinh thái H2T. Tạo hình B, phiên bản 2.0.1, dùng mắt hạnh nhân có mí thư thái, mõm gọn, cổ chữ S dày, vòng thân bất đối xứng và đuôi móc cong. Hai nét ngà thuôn ở thái dương, một nét dài và một nét ngắn khoảng 70%, là dấu nhận diện. Tư thế chính và mark gợi số 2; các trạng thái khác thay cả dáng thân để diễn đạt rõ cảm xúc.

Palette gốc gồm thân ngọc `#3F774A`, ngà `#F2E6C5`, nét ngọc tối `#193E2B`, ngọc sáng `#8EBB7E`, bóng thân `#1E4B32` và bóng ngà `#C5B582`. Giữ các màu này khi đổi project hoặc theme; phối nền và chữ xung quanh cho rõ hình. SVG tạo khối bằng mảng màu và gradient có phạm vi riêng; mark dùng mảng phẳng. Cổ, bụng và vòng thân dùng đường bao kín liên tục, giữ mối nối liền khi chuyển động.

Dùng Nagi ở nhận diện H2T, onboarding và trạng thái cấp hệ thống. Giữ Mập cho câu chuyện nhà hàng, Mầm cho khu vườn và các Chibi đã có cho ngữ cảnh riêng. Nagi có registry 12 trạng thái và trang riêng, không đổi danh sách 6 Chibi hoặc số 400 mẫu của thư viện chính. Logo kinh doanh vẫn dùng nhận diện đã được Hải chọn.

Module `nagi.js` có `NAGI_STATES`, `NAGI_PALETTE`, `renderNagi`, `renderNagiMark`, `mountNagi`. Mascot mặc định size 240, tĩnh, không lặp; khi bật chuyển động dùng nhịp 1000 ms một lần. Dùng `setState` theo dữ liệu thật; không chuyển thành công bằng timer hoặc khi animation kết thúc. Lựa chọn giảm chuyển động luôn được tôn trọng.

Mark rút gọn luôn tĩnh, phù hợp vị trí nhỏ cạnh tên H2T. Bản màu giữ palette; bản đơn sắc dùng `currentColor` và khoảng âm trong suốt, thuận tiện trên nền sáng/tối khi nhúng inline. Không thu nhân vật đầy đủ thành một icon CRUD hoặc đóng dấu lên mọi nút. Xem `nagi.md` để biết toàn bộ quy chuẩn và API.

Hai PNG đi kèm gồm bảng so sánh A/B và minh họa Nagi B độc lập. Chúng là ảnh tĩnh cho tham khảo/bìa; bản SVG tương tác được dựng theo cùng nhận diện, không phải mô hình 3D hoặc ảnh PNG chuyển động.

Phương pháp craft: unslop — Damir Sokolovsky (@heydamir), CC BY 4.0. H2T xác định nội dung, palette theo sản phẩm và hệ nhân vật; unslop hỗ trợ audit và hoàn thiện.
