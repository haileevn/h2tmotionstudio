# H2T Design System

Bộ quy chuẩn dùng chung cho các project web của Hải, phát triển cùng unslop. Mỗi sản phẩm giữ tính cách phù hợp công việc: Restaurant ấm áp và rõ việc; Smart Garden bình tĩnh và chăm chút; Code Manager chính xác; Digital Store gọn gàng và tin cậy.

## Tệp trong bộ

- h2t-tokens.css: biến CSS có tiền tố --h2t-, không có reset hoặc tài nguyên mạng.
- tokens.json: cùng bộ giá trị ở định dạng JSON.
- brand.md: nhân vật, palette, chữ và bố cục.
- motion-copy.md: trạng thái, chuyển động và cách viết nội dung.
- signature.md: hình dáng, chuyển động và cách dùng H2T Classic Signature.
- premium.md: đường cong mềm, chuyển động uyển chuyển và cách dùng H2T Premium.
- nagi.md: tạo hình B của H2T Nagi Signature 2.0, 12 tư thế trạng thái, mark tĩnh và cách tích hợp.

## Dùng token

Nạp h2t-tokens.css vào project, rồi đặt data-h2t-project="restaurant" và data-h2t-theme="light" trên cùng phần tử gốc hoặc scope preview. Các project có core, restaurant, garden, code, store; theme có light và dark. Map biến --h2t-* vào component hiện tại.

Đây là token và hướng dẫn tái sử dụng, không phải một package npm. Không cần đổi framework hoặc thay toàn bộ thương hiệu đang dùng.

## Icon, Chibi và khung trạng thái

Tải Motion Kit để có các module SVG, signature.js, premium.js, stories.js và scenes.js. H2T Classic Signature dành cho công cụ và điều hướng: nét đơn sắc, góc vát 45°, hai nét song song đặt trong chi tiết có nghĩa và chuyển động một lần khi tương tác. H2T Premium có đường cong mềm, góc bo rộng, nét 1.65 và nhịp 800 ms, phù hợp giao diện cần cảm giác điềm tĩnh. Chọn một bộ nhất quán cho cùng vai trò điều khiển.

Signature và Premium đều có gói tải riêng gồm SVG động, SVG tĩnh, module, manifest và trang demo. Đọc danh sách export của module trước khi chọn ID. Không truyền variant:premium cho renderer Classic; dùng renderPremiumIcon hoặc mountPremiumIcon.

H2T Nagi Signature 2.0 là mascot chung của hệ H2T theo tạo hình B: mắt hạnh nhân, cổ chữ S dày, đuôi móc cong và hai nét ngà thuôn ở thái dương. Các trạng thái thay cả tư thế thân: ngủ tựa đầu trên vòng cuộn, làm việc cúi tập trung, ăn mừng vươn người. `nagi.js` cung cấp `NAGI_STATES`, `NAGI_PALETTE`, `renderNagi`, `renderNagiMark` và `mountNagi`; mark luôn tĩnh, nhân vật mặc định tĩnh và có nhịp thử 1000 ms một lần. Giữ palette nhân vật khi đổi theme. Bộ Nagi có 12 trạng thái riêng và một mark, tách khỏi thư viện chính 400 mẫu. Mập, Mầm và các Chibi khác vẫn phục vụ câu chuyện của từng project.

Gói Nagi riêng có 12 SVG động, 12 SVG tĩnh, 2 SVG mark, module, manifest và gallery. Motion Kit có module và `examples/nagi.html`. Hai gói còn có bảng PNG tham khảo A/B và minh họa PNG Nagi B độc lập; đây là ảnh tĩnh, tách biệt với SVG tương tác. Đọc `nagi.md` để chọn trạng thái, dùng mark đơn sắc trên nền sáng/tối và kết nối controller với sự kiện thật.

Trạng thái thực tế được ứng dụng cung cấp. Bản HTML xuất từ khung trạng thái là demo độc lập; component React và mountScene nhận callback onAction để thực thi chức năng tương ứng.

Chữ, nhãn và hành động cần dùng được khi tắt chuyển động. Tôn trọng prefers-reduced-motion và kiểm tra tương phản trên nền thật, kể cả khi người dùng đổi màu.

Phương pháp hoàn thiện giao diện tham khảo unslop của Damir Sokolovsky (@heydamir), CC BY 4.0.
