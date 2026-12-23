# H2T Nagi Signature

Nagi là mascot rắn dùng chung cho hệ sinh thái H2T. **Tạo hình B, phiên bản 2.0.1** có ánh mắt tập trung, mõm gọn, thân chữ S dày và đuôi cong như nét bút. **Hai nét ngà thuôn ở thái dương**, một nét dài và một nét ngắn khoảng 70%, là chi tiết nhận diện. Nagi giữ vẻ tự tin, mềm mại và dễ gần trong 12 trạng thái cùng một dấu nhận diện tĩnh rút gọn.

Tư thế chính và mark gợi số **2** trong H2T. Các trạng thái khác thay cả tư thế cổ, thân và đuôi để diễn đạt rõ việc đang xảy ra; không ép mọi biểu cảm vào một hình số 2 cố định.

## Vai trò trong hệ H2T

Đặt Nagi ở phần giới thiệu H2T, onboarding, trạng thái tài khoản hoặc phản hồi cấp hệ thống. Dùng nhân vật có sẵn khi câu chuyện thuộc một project: Mập trong bếp và nhận đơn; Mầm trong vườn và chăm cây; Luna trong công việc mã nguồn; Bot trong cửa hàng. Buddy và Miu vẫn thuộc thư viện Chibi.

Nagi bổ sung dấu nhận diện chung; logo quán, tên sản phẩm và các nhân vật riêng vẫn giữ vai trò của chúng. Bộ Nagi nằm ở trang riêng, có registry riêng; không thêm vào danh sách 6 Chibi hoặc cộng các dạng xuất tĩnh/động thành thiết kế mới. Thư viện chính hiện có 400 mẫu; Nagi có 12 trạng thái và một mark ở hai cách thể hiện màu.

## Hình dáng và màu sắc

- Giữ mắt hạnh nhân có mí trên thư thái, mõm ngắn, đường má rõ nhưng bo mềm. Nụ cười khép nhẹ, không có má hồng hoặc biểu cảm giận dữ ở tư thế mặc định.
- Giữ cổ chữ S có khối, vòng thân bất đối xứng và đuôi móc cong hướng lên. Đầu, cổ và thân nối liền khi đứng yên lẫn khi chuyển động.
- Giữ hai nét ngà thuôn ở thái dương trong mascot và mark. Đây là mảng màu trên da, không phải sừng, tóc hay phụ kiện.
- Diễn đạt trạng thái bằng cả cơ thể: khi ngủ, đầu tựa lên vòng thân; làm việc thì cổ và đầu chúi xuống; ăn mừng thì thân vươn cao và mở đuôi. Giữ tỉ lệ đầu, cấu trúc mặt và dấu thái dương nhất quán.
- Không thêm nanh, lưỡi thè, mào rắn hổ mang, tay chân hoặc đạo cụ hù dọa. Không dùng huy hiệu check/cross lơ lửng để thay toàn bộ biểu cảm nhân vật.
- Palette chính cố định trong `nagi.js`. Đổi theme của nền và chữ giao diện, giữ màu thân của Nagi.

| Vai trò | Màu | Export |
| --- | --- | --- |
| Thân ngọc xanh | `#3F774A` | `NAGI_PALETTE.body` |
| Bụng và dấu ngà | `#F2E6C5` | `NAGI_PALETTE.belly` |
| Nét ngọc tối | `#193E2B` | `NAGI_PALETTE.ink` |
| Sắc ngọc sáng | `#8EBB7E` | `NAGI_PALETTE.highlight` |
| Bóng thân | `#1E4B32` | `NAGI_PALETTE.shadow` |
| Bóng ngà | `#C5B582` | `NAGI_PALETTE.bellyShadow` |

Từ bản 2.0.1, cổ, bụng và vòng thân dùng đường bao kín liên tục để tránh cắt nét và lộ khe ở mối nối. Gradient của thân dùng tọa độ tường minh; các gradient, mask và clip path có phạm vi riêng trong từng SVG. Các phần thân nối liền chuyển động cùng nhau. Đây là bản vector tương tác được dựng theo tạo hình B, không phải mô hình 3D thời gian thực. Mark dùng mảng phẳng để đọc rõ ở kích thước nhỏ.

Hình đầy đủ mặc định 240 px; thường dùng 128–240 px cho onboarding hoặc khung trạng thái. Với vị trí nhỏ, dùng mark rút gọn thay vì thu nhân vật và đạo cụ xuống thành icon điều khiển.

## Dấu nhận diện tĩnh

`renderNagiMark()` tạo mark rút gọn riêng từ dáng B: thân gợi số 2, mắt đơn giản, hai nét thái dương và đuôi móc cong. Mark luôn tĩnh. Dùng cạnh tên H2T, footer, màn hình chào hoặc dấu tác giả ở nơi hợp ngữ cảnh. Không đóng dấu lên mọi icon.

```js
import { renderNagiMark } from './h2t-motion/nagi.js';

const colorMark = renderNagiMark({ size: 48, title: 'H2T Nagi' });
const monoMark = renderNagiMark({
  size: 32,
  monochrome: true,
  color: 'currentColor',
  decorative: true, // Tên H2T ở cạnh đã cung cấp nội dung tương đương.
});
```

Mark màu dùng palette gốc. Mark đơn sắc dùng khoảng âm trong suốt và `currentColor`, phù hợp SVG inline trên nền sáng/tối. SVG nhúng qua `<img>` không kế thừa màu chữ của trang: xuất màu cụ thể trước khi dùng cách nhúng đó. Bản đóng gói `marks/nagi-mono.svg` dùng `currentColor`; kiểm tra cách nhúng và tương phản trên nền thật.

## 12 trạng thái

Tra `NAGI_STATES` để lấy ID, nhãn và mô tả hiện tại. Lựa chọn trong gallery chỉ thay bản xem trước, không xác nhận thao tác nghiệp vụ.

| ID | Tư thế | Ngữ cảnh sử dụng |
| --- | --- | --- |
| `idle` | Dáng B cân bằng, cổ chữ S và đuôi móc gọn. | Chờ người dùng thao tác. |
| `welcome` | Đầu nghiêng, đuôi đưa lên chào. | Màn hình đầu hoặc onboarding. |
| `thinking` | Đầu nhìn lệch lên, đuôi gần má. | Ứng dụng đang cân nhắc, tính toán hoặc chờ lựa chọn. |
| `working` | Cổ và đầu hạ về phía công việc. | Tác vụ đã bắt đầu và đang được thực hiện. |
| `loading` | Vòng thân mở rộng, chuyển động chờ có nhịp. | Đang nạp dữ liệu thật; có thể lặp trong thời gian chờ. |
| `success` | Thân vươn tự tin, mắt cười. | Ứng dụng đã nhận kết quả thành công. |
| `error` | Dáng thấp hơn, đầu nghiêng bối rối. | Có lỗi thật; đi cùng mô tả lỗi và cách xử lý. |
| `warning` | Cổ dựng chú ý, mắt tỉnh táo. | Cần chú ý hoặc xác nhận thêm; có lời giải thích rõ. |
| `offline` | Cuộn gọn, nhìn sang bên và kiên nhẫn chờ. | Ứng dụng đã xác định mất kết nối. |
| `empty` | Đầu và đuôi hướng về khoảng trống. | Chưa có dữ liệu phù hợp; nêu bước tiếp theo nếu có. |
| `sleep` | Đầu tựa lên vòng thân khép gọn. | Chế độ nghỉ hoặc tác vụ đã tạm dừng. |
| `celebrate` | Thân vươn cao, đuôi mở rộng. | Một cột mốc thật vừa hoàn tất, phát một lần. |

Giữ nội dung, nút xử lý và thông báo truy cập bên cạnh hình. Nhân vật hỗ trợ diễn đạt; ứng dụng xác định trạng thái bằng dữ liệu và sự kiện của nó.

## API JavaScript

Sao chép `nagi.js` vào project hoặc dùng bản trong Motion Kit. Đây là ES module độc lập, không tải font, ảnh hoặc thư viện ngoài; không có package npm H2T cần cài. `index.js` của Motion Kit cũng export API này.

```js
import {
  NAGI_STATES, NAGI_PALETTE,
  renderNagi, renderNagiMark, mountNagi,
} from './h2t-motion/index.js';

const svg = renderNagi('welcome', {
  size: 240,
  duration: 1000,
  animate: true,
  loop: false,
  title: 'Nagi chào mừng bạn đến H2T',
});

const nagi = mountNagi(document.querySelector('#h2t-mascot'), 'idle', {
  size: 200,
  animate: true,
  loop: false,
  decorative: true, // Khung bên cạnh đã có nội dung trạng thái.
});

// Gọi khi ứng dụng thực sự bắt đầu tác vụ:
nagi.setState('working');
// Chỉ gọi sau khi ứng dụng xác nhận kết quả thành công:
nagi.setState('success');

nagi.update({ size: 160, animate: false });
nagi.replay(); // Vẫn tĩnh nếu animate đang là false.
nagi.destroy();
```

`renderNagi(state = 'idle', options)` trả về chuỗi SVG tự chứa. Options gồm `size`, `duration`, `animate`, `loop`, `title`, `decorative`. Mặc định: size 240, duration 1000 ms, `animate: false`, `loop: false`; palette nhân vật cố định. ID không có trong registry phát sinh lỗi.

`mountNagi(element, state, options)` trả về `update(nextOptions)`, `setState(nextState)`, `replay()` và `destroy()`. Đổi trạng thái bằng `setState`; `update` chỉ chỉnh tùy chọn hiển thị. `replay` phát lại trạng thái hiện tại và tôn trọng lựa chọn tắt chuyển động. Controller không có timer tự chuyển từ loading sang success hoặc suy ra tiến độ từ animation.

`renderNagiMark(options)` nhận `size`, `monochrome`, `color`, `title`, `decorative`. Mặc định size 48, `monochrome: false`; `color` dùng cho bản đơn sắc và mặc định `currentColor`.

## Chuyển động và khả năng truy cập

Nhịp mặc định là 1000 ms, một lần, biên độ nhỏ và kết thúc ở tư thế ổn định. Mắt, đầu/cổ và đuôi phối hợp theo hành động; các vùng cơ thể vẫn nối liền. Bật lặp chỉ khi người dùng chủ động thử hoặc tác vụ đang chạy thật; tắt khi tác vụ kết thúc. Mark luôn tĩnh. Giữ mỗi vùng giao diện một điểm chuyển động chính.

`animate: false` tạo hình tĩnh đầy đủ. CSS trong SVG tôn trọng `prefers-reduced-motion`; mọi trạng thái vẫn có hình và chữ có nghĩa khi chuyển động bị tắt. Nút phát lại không vượt qua lựa chọn giảm chuyển động của thiết bị.

Dùng `title` mô tả ý nghĩa khi SVG đứng độc lập. Khi khung đã có nội dung tương đương, dùng `decorative: true`; đặt thông báo sống trên phần chữ của ứng dụng khi cần, tránh để mỗi lần vẽ lại SVG đọc lặp một thông báo. Nagi không tự tạo vùng Tab hoặc hành vi nghiệp vụ.

## Gói tải và gallery

`h2t-nagi-signature.zip` chứa 12 SVG động một lần ở nhịp 1000 ms, 12 SVG tĩnh, 2 SVG mark (màu/đơn sắc), `nagi.js`, manifest, hướng dẫn và gallery. Các SVG trạng thái dựng sẵn có kích thước 240 px; mark dựng sẵn 64 px. Đây là 12 thiết kế trạng thái ở hai dạng xuất, cộng một mark ở hai cách thể hiện màu.

Gallery có chọn trạng thái, kích thước, theme, bật/tắt chuyển động, lặp chủ động và phát lại. Các liên kết SVG dựng sẵn giữ thông số trong manifest; nút xuất bản xem trước tạo SVG theo điều khiển đang chọn. Mở qua HTTP để dùng ES modules:

```bash
python3 -m http.server 8000
```

Motion Kit có `examples/nagi.html` dùng cùng module và xuất SVG từ bản xem trước; guide nằm ở `design-system/nagi.md`. PNG nếu xuất từ Studio là ảnh tĩnh. Không dùng ảnh chụp gallery thay cho tài nguyên vector gốc.

Hai ảnh PNG được đóng gói riêng với các tài nguyên vector:

- `nagi-concept.png`: bảng so sánh tạo hình A/B; **B là hướng được Hải chọn**. Bảng có nền và chữ chú thích, dùng để tham khảo nhận diện.
- `nagi-bold-master.png`: minh họa Nagi B độc lập, nền trong suốt, phù hợp bìa và nội dung giới thiệu. Đây là ảnh tĩnh có phần tạo khối riêng.

Gói Nagi đặt hai ảnh trong `concept/`, Motion Kit đặt trong `assets/`; source Studio đặt trong `dist/assets/`. SVG và animation là bản vector được dựng theo nhận diện B, không nhúng hoặc biến ảnh PNG thành mô hình 3D. `nagi.js` chạy độc lập với cả hai ảnh. PNG xuất từ bản xem trước trong Studio là ảnh tĩnh của chính SVG đang chọn, có hình thức tương ứng với bản vector đó.
