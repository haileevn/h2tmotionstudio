# Tự chạy H2T Motion Studio

## Máy chủ tĩnh bằng Python

Mở terminal trong thư mục h2t-motion-studio đã giải nén:

```bash
node scripts/package-downloads.mjs
python3 -m http.server --directory dist 8000
```

Mở http://localhost:8000. Node.js và Python 3 chỉ cần cho bước tạo lại gói tải; máy chủ tĩnh của Studio không cần Node hoặc npm dependency. Có thể bỏ bước đóng gói nếu chỉ xem giao diện, nhưng các nút tải Motion Kit/mã nguồn cần ZIP đã được tạo.

## Docker

```bash
docker build -t h2t-motion-studio .
docker run --rm -p 8080:80 h2t-motion-studio
```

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

```bash
node scripts/validate.mjs
node scripts/package-downloads.mjs
node scripts/validate.mjs --require-downloads
```

Mã nguồn không kèm .git, nhận diện Sites, thông tin đăng nhập, ảnh QA hay bản ZIP lồng chính nó. Chạy lệnh đóng gói sẽ khôi phục các tệp ZIP được liên kết trong giao diện.

Các thiết lập yêu thích/preset được lưu trong trình duyệt của từng thiết bị. Muốn dùng tài nguyên trong project khác, tải SVG/React hoặc sao chép module từ dist/lib.
