# Trạng thái, chuyển động và tiếng Việt

## Nội dung

- [Nguồn sự thật](#nguồn-sự-thật)
- [Hợp đồng state scene](#hợp-đồng-state-scene)
- [Tích hợp module scene đã có](#tích-hợp-module-scene-đã-có)
- [Ánh xạ trạng thái](#ánh-xạ-trạng-thái)
- [Luồng theo project](#luồng-theo-project)
- [Chuyển động và khả năng truy cập](#chuyển-động-và-khả-năng-truy-cập)
- [Viết nội dung tiếng Việt](#viết-nội-dung-tiếng-việt)

## Nguồn sự thật

Trạng thái ứng dụng điều khiển hình vẽ. Không để thời gian chạy của SVG, progress giả hay câu thoại quyết định kết quả thao tác. Chỉ hiển thị hoàn tất sau khi nguồn dữ liệu thật xác nhận.

- Gửi request: dùng trạng thái đang xử lý, chặn gửi trùng khi cần.
- Thành công được xác nhận: cập nhật dữ liệu và chạy một phản hồi ngắn.
- Có lỗi: giữ dữ liệu người dùng đã nhập; giải thích việc nào chưa xong và cho bước khôi phục hợp lệ.
- Không chắc trạng thái: nói đang kiểm tra/chờ xác nhận; không đổi thành thất bại hay thành công theo timeout tùy ý.
- Dữ liệu local: chỉ nói đã lưu khi thao tác lưu thành công. Nếu chỉ giữ trong bộ nhớ phiên, nói đúng giới hạn đó.

## Hợp đồng state scene

Dùng component hiện có hoặc xây trong stack của project. Đây là hợp đồng nội dung, không phải lời khẳng định có một package React/npm nào đã được phát hành.

| Trường | Yêu cầu |
| --- | --- |
| `state` | Enum trạng thái ứng dụng có thật, ánh xạ sang hình vẽ |
| `title` | Tên tình huống ngắn, đứng riêng vẫn hiểu |
| `description` | Một câu về kết quả, dữ liệu bị ảnh hưởng hoặc bước tiếp theo |
| `character` | Nhân vật mặc định của project, người dùng có thể ẩn |
| `primaryAction` | Tên hành động và handler/URL thật; bỏ nếu không có thao tác |
| `secondaryAction` | Tối đa một lựa chọn phụ phù hợp |
| `progress` | Chỉ dùng khi có số lượng/tỉ lệ thật; nếu không, dùng loading không xác định |
| `announcement` | Live region phù hợp mức độ; không đọc lại theo từng frame |
| `motion` | Bật/tắt; vẫn tôn trọng giảm chuyển động của hệ điều hành |

Giữ các scene empty, error, loading, success, offline cùng nhịp layout, nhưng nội dung và thao tác phải khác. Không dùng một nút “Thử lại” làm hành động cho mọi tình huống.

## Tích hợp module scene đã có

Khi repo đã có bộ **H2T Motion** với `lib/scenes.js`, kiểm tra exports rồi tái sử dụng module. Bộ scene đi kèm dùng `project` là `restaurant`, `garden`, `code`, `store`; `state` là `welcome`, `empty`, `search`, `loading`, `offline`, `error`, `success`. `search` dùng tư thế Chibi `thinking`. Không coi mọi trạng thái Chibi trong bảng phía dưới là state ID của module scene.

- `SCENE_PROJECTS`, `SCENE_STATES` và `getSceneDefaults(projectId, stateId)` cung cấp lựa chọn và nội dung mặc định.
- `renderScene(options)` tạo chuỗi HTML; `mountScene(element, options)` gắn scene và xử lý hành động thật. Options gồm `project`, `state`, `title`, `description`, `actionLabel`, `theme`, `color`, `animate`; `mountScene` nhận thêm `onAction`. Chuỗi `actionLabel` rỗng ẩn nút.
- Controller của `mountScene` có `update(next)`, `replay()`, `destroy()`. Callback nhận `onAction({ project, state, action: 'primary' }, event)`; ứng dụng chủ chịu trách nhiệm hành động và chuyển trạng thái.
- `sceneToHTML(options)` tạo trang HTML độc lập; `sceneToReact(options, componentName)` tạo mã component có props `onAction`, `className`, `style`. Kiểm tra đầu ra và nối handler khi đưa vào ứng dụng thật; nút trong bản xuất không tự kết nối dịch vụ của project.

Ví dụ: hàm tích hợp nhận container và handler mở form thật từ ứng dụng, không tự giả lập việc thêm thiết bị:

```js
import { mountScene } from './lib/scenes.js';

export function attachDeviceEmptyState(container, openDeviceForm) {
  return mountScene(container, {
    project: 'garden',
    state: 'empty',
    actionLabel: 'Thêm thiết bị',
    onAction: () => openDeviceForm()
  });
}
```

Đổi `state` theo dữ liệu ứng dụng, và gọi `destroy()` khi component bị tháo. Đây là module sao chép trong project, không phải lời yêu cầu cài một package npm. Nếu module chưa có, dùng hợp đồng nội dung ở trên để triển khai trong stack hiện có.

## Ánh xạ trạng thái

Tên Chibi dưới đây khớp bộ H2T Motion gốc. Khi tích hợp phiên bản khác, kiểm tra exports và danh sách trạng thái thực tế trước.

| Trạng thái ứng dụng | Chibi phù hợp | Nhãn mẫu | Điều kiện và hành động |
| --- | --- | --- | --- |
| Lần đầu vào khu vực | `welcome` | Tạo đơn đầu tiên | Chỉ hướng dẫn khi đúng ngữ cảnh; CTA mở form thật |
| Đang lấy/xử lý dữ liệu | `loading` hoặc `working` | Đang tải đơn hàng | `aria-busy`; không báo phần trăm nếu không biết |
| Dữ liệu trả về bằng 0 | `empty` | Chưa có đơn hàng | Chỉ sau khi tải thành công; CTA tạo mới nếu có quyền |
| Lưu/hoàn tất đã xác nhận | `success` | Đã lưu đơn hàng | Phản hồi một lần; giữ kết quả bằng chữ sau animation |
| Cột mốc đáng chú ý | `celebrate` | Đã hoàn tất đơn hàng | Chỉ khi kết quả thật; không tung confetti ở mọi thao tác |
| Request hoặc tác vụ thất bại | `error` | Chưa lưu được đơn hàng | Giữ dữ liệu; Thử lại nếu an toàn, hoặc mở hướng dẫn |
| Kết nối cần thiết không có | `offline` | Chưa kết nối được máy chủ | Nêu phần chưa đồng bộ; thử kết nối lại khi có handler |
| Cần người dùng kiểm tra | `warning` | Cần xác nhận thông tin | Nêu trường/mục cần xử lý; focus đến nơi cần sửa |
| Chưa xác định kết quả | `thinking` | Đang kiểm tra kết quả | Tra trạng thái từ server; không tự gửi trùng |
| Không có tác vụ hoạt động | `sleep` | Chưa có tác vụ mới | Thường không cần mascot luôn chạy |
| Bị từ chối quyền | `warning` | Bạn chưa có quyền truy cập | Theo kết quả phân quyền; không giả nút cấp quyền |
| Không tìm thấy nội dung | `thinking` | Không tìm thấy nội dung | Theo kết quả tải; có liên kết trở lại hợp lệ |

Mất mạng và server lỗi không phải một trạng thái. `navigator.onLine` chỉ là một tín hiệu; dùng kết quả request, trạng thái kết nối và thời điểm dữ liệu gần nhất. Với thiết bị IoT mất liên lạc, hiện “Chưa có dữ liệu mới” cùng thời điểm đo, không tự suy ra van đã đóng hoặc cây đang thiếu nước.

## Luồng theo project

**Restaurant:** đơn đặt → đã xác nhận → bếp chuẩn bị → sẵn sàng → đã bàn giao. Mỗi mốc đến từ dữ liệu đơn và công việc/món đã hoàn tất. Không tính tất cả món đã xong vì animation nấu ăn kết thúc. “Đã nhận đơn” khác “Đã nhận cọc”; dùng hai trạng thái khi mô hình nghiệp vụ có cả hai. Hành trình minh họa phải được ghi rõ là ví dụ/demo.

**Garden:** đo hợp lệ → đánh giá điều kiện → chờ xác nhận hoặc tưới → nhận kết quả thiết bị. Hiển thị timestamp và trạng thái cảm biến/van riêng. Mất Wi-Fi, hết thời gian chờ và giá trị độ ẩm thấp là ba tình huống khác nhau. Nút tưới phải gắn với handler thực, không chỉ đổi hình Mầm.

**Code:** queued → running → passed/failed/cancelled. Dùng job/build thật, mã lỗi và log khi có. Chuyển động của Luna không thay thế log; đừng gọi trạng thái “deploy thành công” khi mới build xong.

**Store:** tạo đơn → chờ thanh toán → đã xác nhận thanh toán → đang giao → đã giao. Dùng kết quả backend/nguồn thanh toán đáng tin cậy; việc hiện QR, nhấn “Tôi đã chuyển khoản” hoặc quay lại từ trang thanh toán chưa tự xác nhận tiền đã vào. Giao tự động và giao thủ công đều cần mốc bàn giao đúng dữ liệu.

## Chuyển động và khả năng truy cập

- Giữ feedback giao diện khoảng 150 ms, panel khoảng 220 ms, một nhịp nhân vật khoảng 900 ms làm điểm bắt đầu. Dùng cùng easing trong chrome; chuyển động nội dung có thể riêng khi cần diễn tả trạng thái.
- Không tự lặp mascot nhàn rỗi; không tự phát âm thanh. Loading có thể lặp khi công việc thật đang chạy. Playground có thể lặp khi người dùng chọn. Dừng đúng lúc.
- Cho hover có đường dùng tương đương bằng focus/tap. Nút chỉ có icon phải có tên truy cập; SVG trang trí không đọc lặp tiêu đề.
- Dùng `aria-busy` trên vùng đang cập nhật và `role="status"`/`aria-live="polite"` cho thông báo kết quả cần thiết. Dùng alert cho lỗi cần biết ngay, không cho mọi thay đổi. Tránh live region lồng nhau.
- Không kéo focus vào mascot. Với lỗi form, đưa focus tới thông báo tổng hoặc trường lỗi theo hành vi form hiện có. Với dialog, giữ trap focus, đóng bằng Escape và trả focus về nơi mở.
- Giữ chữ, tiến độ và CTA hoạt động khi animation tắt. Giảm chuyển động phải dừng các keyframe/SMIL thật và dùng tư thế tĩnh có nghĩa; token duration 0 không tự bảo đảm việc đó.
- Không nhấp nháy, lắc màn hình hoặc báo lỗi chỉ bằng màu. Mascot không được che giá, số tiền, nút xác nhận, nội dung bếp hoặc điều khiển thiết bị.

## Viết nội dung tiếng Việt

Dùng động từ và danh từ người dùng đang làm: **Lưu đơn**, **Xem món còn thiếu**, **Tưới cây**, **Mở log**, **Kiểm tra thanh toán**. Giữ dấu tiếng Việt; không dùng viết hoa giãn chữ làm nhãn thường xuyên. Label ngắn không cần dấu chấm/dấu chấm than.

Nội dung vận hành dùng giọng rõ và tôn trọng. Có thể dùng “ní” trong lời thoại mascot nếu hợp nhóm người dùng; không buộc mọi label, hóa đơn hay lỗi thanh toán phải nói thân mật. Tránh làm người dùng thấy có lỗi đạo đức vì request thất bại; dùng nguyên nhân đã biết, không đoán.

| Tình huống | Nên viết | Tránh |
| --- | --- | --- |
| Chưa tải được | Chưa tải được danh sách đơn. Thử lại | Có lỗi gì đó rồi!!! |
| Lưu xong | Đã lưu thay đổi | Tuyệt vời, mọi thứ hoàn hảo |
| Thiếu dữ liệu | Chưa có món trong đơn. Thêm món để tiếp tục | Không có gì ở đây |
| Chưa chắc thanh toán | Đang chờ xác nhận thanh toán | Thanh toán thành công chỉ vì đã mở QR |
| Thiết bị cũ dữ liệu | Lần đo gần nhất: 10:24 | Cây đang ổn khi cảm biến mất liên lạc |
| Giảm chuyển động | Giữ thông báo và tư thế tĩnh | Ẩn luôn tình trạng lỗi vì animation đã tắt |

Ví dụ timestamp trên chỉ minh họa cách viết; luôn lấy giờ, locale và giá trị từ dữ liệu thật. Không gán ngẫu nhiên tên khách, doanh thu, đánh giá hay số đơn để tạo bằng chứng xã hội.
