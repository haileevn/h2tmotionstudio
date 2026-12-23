/**
 * H2T Classic Signature · original 24-unit outline family, v1.3.0.
 * A clipped corner, paired working lines and an open silhouette form the family.
 * Geometry and CSS are self-contained; nothing is fetched at runtime.
 */

const p = d => `<path d="${d}" pathLength="100"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" pathLength="100"/>`;
const e = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" pathLength="100"/>`;
const cut = (x, y, width, height, corner = 2) => p(`M${x} ${y}H${x + width - corner}L${x + width} ${y + corner}V${y + height}H${x}Z`);
const rails = (x, y, width = 5, gap = 3) => p(`M${x} ${y}h${width}M${x} ${y + gap}h${width}`);

// Every row contains a complete new drawing: [id, English name, Vietnamese label,
// category, default motion, Vietnamese motion description, tags, base, detail,
// optional detail motion direction / rotation origin]. The base never animates.
const drawings = [
  ['home', 'Home', 'Trang chủ', 'general', 'trace', 'Mở lối vào', ['nhà','dashboard','home'],
    p('M3 10 12 3l9 7M5 10v10h14V10'), p('M9 20v-7h6v7M9 16h6')],
  ['search', 'Search', 'Tìm kiếm', 'general', 'shift', 'Dịch vòng tìm kiếm', ['find','lookup','kính lúp'],
    p('m16 16 5 5m-3.4-1.4 2-2'), p('M10 3h3l4 4v3a7 7 0 1 1-7-7Z'), {dx:1,dy:-1}],
  ['bell', 'Bell', 'Thông báo', 'general', 'shift', 'Chạm nhẹ quả chuông', ['notification','alert','nhắc việc'],
    p('M5 17h14l-2-4V9a5 5 0 0 0-10 0v4ZM10 3h4'), p('M9.5 20h5M10 12h4M10 9h4'), {dx:0,dy:1}],
  ['settings', 'Settings', 'Cài đặt', 'general', 'turn', 'Xoay bộ điều chỉnh', ['gear','options','tùy chỉnh'],
    p('m9 3 6 0 1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z'),
    c(12,12,3.5)+p('M12 8.5V10M12 14v1.5'), {angle:90}],
  ['menu', 'Menu', 'Danh mục', 'general', 'shift', 'Mở hàng điều hướng', ['navigation','list','danh sách'],
    p('M3 6h3M3 12h3M3 18h3'), p('M10 6h10M10 12h8M10 18h10'), {dx:1.5,dy:0}],
  ['plus', 'Plus', 'Thêm mới', 'general', 'trace', 'Nối dấu thêm', ['add','new','tạo mới','cộng'],
    p('M7 3H3v4M17 21h4v-4'), p('M12 6v12M6 12h12')],
  ['grid', 'Grid', 'Tổng quan', 'general', 'signal', 'Đọc từng ô', ['layout','dashboard','bố cục','lưới'],
    cut(3,3,7,7,2)+cut(14,14,7,7,2), cut(14,3,7,7,2)+cut(3,14,7,7,2)],
  ['filter', 'Filter', 'Bộ lọc', 'general', 'shift', 'Điều chỉnh tầng lọc', ['funnel','lọc','filter'],
    p('M3 5h18L14 13v6l-4 2v-8Z'), p('M8 8h8M10 11h4'), {dx:0,dy:1}],
  ['sliders', 'Sliders', 'Tùy chỉnh', 'general', 'shift', 'Trượt nút điều chỉnh', ['controls','tùy chọn','thanh trượt'],
    p('M3 6h18M3 12h18M3 18h18'), p('M8 3v6M16 9v6M8 15v6'), {dx:2,dy:0}],
  ['globe', 'Globe', 'Quốc tế', 'general', 'trace', 'Vẽ tuyến kết nối', ['world','language','web','ngôn ngữ'],
    c(12,12,9)+p('M3 12h18'), p('M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18M5 7.5h14M5 16.5h14')],

  ['folder', 'Folder', 'Thư mục', 'workspace', 'shift', 'Mở tab thư mục', ['directory','files','tệp','folder'],
    p('M3 7V4h6l3 3h6l3 3v10H3Z'), p('M3 10h18M7 14h5M7 17h5'), {dx:0,dy:-1}],
  ['file', 'File', 'Tài liệu', 'workspace', 'trace', 'Hiện hai dòng nội dung', ['document','page','văn bản','tệp'],
    p('M5 3h10l4 4v14H5ZM15 3v4h4'), rails(8,12,8,4)],
  ['calendar', 'Calendar', 'Lịch hẹn', 'workspace', 'signal', 'Đánh dấu ngày hẹn', ['date','schedule','ngày đặt','nhắc việc'],
    cut(3,5,18,16,3)+p('M7 3v4M16 3v4M3 10h18'), p('M7 14h3M14 14h3M7 18h3M14 18h3')],
  ['clipboard', 'Clipboard', 'Công việc', 'workspace', 'trace', 'Ghi nhận công việc', ['task','todo','checklist','việc cần làm'],
    p('M8 5H4v16h16V8l-3-3h-1')+cut(8,3,8,4,1.5), p('M8 12h8M8 16h5')],
  ['edit', 'Edit', 'Chỉnh sửa', 'workspace', 'shift', 'Đặt nét bút', ['pencil','write','sửa','viết'],
    p('M3 21h7M14 21h7'), p('m4 14 11-11 5 5L9 19H4Zm8-8 5 5M4 14l5 5'), {dx:1,dy:-1}],
  ['mail', 'Mail', 'Hộp thư', 'workspace', 'shift', 'Mở nắp thư', ['email','inbox','thư','message'],
    cut(3,5,18,14,3)+rails(5.5,14,4,2.5), p('m3 6 9 7 9-7'), {dx:0,dy:-1.5}],
  ['users', 'Users', 'Thành viên', 'workspace', 'signal', 'Kết nối thành viên', ['team','people','account','người dùng','nhóm'],
    p('M3 20v-4l3-3h6l3 3v4ZM17 13h1l3 3v4'), c(9,6.5,3.5)+p('M17 3a3.5 3.5 0 0 1 0 7')],
  ['clock', 'Clock', 'Thời gian', 'workspace', 'turn', 'Tiến một nhịp kim', ['time','giờ','lịch'],
    c(12,12,9)+p('M12 3v2M3 12h2'), p('M12 7v5h5'), {angle:30}],

  ['cart', 'Cart', 'Giỏ hàng', 'commerce', 'shift', 'Đưa hàng vào giỏ', ['shopping','basket','mua sắm','giỏ'],
    p('M3 4h3l2 12h11l2-9H7M8 16l-1 3h12')+c(9,21,0.5)+c(18,21,0.5), rails(10,10,7,3), {dx:1,dy:0}],
  ['bag', 'Bag', 'Túi mua sắm', 'commerce', 'shift', 'Nâng quai túi', ['shopping','purchase','mua hàng','túi'],
    p('M5 7h12l3 3v11H4ZM8 14h8M8 17h8'), p('M8 7a4 4 0 0 1 8 0'), {dx:0,dy:-1}],
  ['package', 'Package', 'Kiện hàng', 'commerce', 'trace', 'Khép đường đóng gói', ['box','delivery','đóng gói','giao hàng'],
    p('m3 7 9-4 9 4v10l-9 4-9-4Zm0 0 9 4 9-4M12 11v10'), p('m8 5 9 4v4m-12-1 4 2m-4 2 4 2')],
  ['truck', 'Truck', 'Giao hàng', 'commerce', 'shift', 'Chuyển hàng tiến tới', ['shipping','delivery','vận chuyển','xe tải'],
    p('M3 5h12v13H3ZM15 9h3l3 4v5h-6M16 13h5')+c(7,18,2.5)+c(18,18,2.5), rails(6,9,6,3), {dx:1.5,dy:0}],
  ['receipt', 'Receipt', 'Đơn hàng', 'commerce', 'trace', 'Ghi hai dòng đơn', ['order','bill','biên lai','phiếu đặt'],
    p('M5 3h11l3 3v15l-3-2-4 2-4-2-3 2Z'), rails(8,9,8,4)+p('M8 17h3')],
  ['store', 'Store', 'Cửa hàng', 'commerce', 'shift', 'Mở cửa bán hàng', ['shop','market','bán hàng','dịch vụ số'],
    p('M3 9 5 3h12l4 6v3H3ZM5 12v9h14v-9M8 3 7 9M14 3l1 6'), p('M10 21v-6h5v6M10 18h5'), {dx:1,dy:0}],

  ['wallet', 'Wallet', 'Ví điện tử', 'finance', 'shift', 'Đóng nắp ví', ['money','balance','số dư','ví'],
    p('M20 7V4H6L3 7v13h17V7H3M7 12h5M7 15h5'), p('M21 10h-6v7h6ZM18 13.5h1'), {dx:1,dy:0}],
  ['credit-card', 'Credit card', 'Thẻ thanh toán', 'finance', 'trace', 'Đọc thông tin thẻ', ['payment','bank card','thẻ','thanh toán'],
    cut(2.5,5,19,14,3)+p('M2.5 9h19'), rails(6,13,5,3)+p('M16 15h2')],
  ['chart', 'Chart', 'Thống kê', 'finance', 'trace', 'Nối đường thống kê', ['analytics','revenue','biểu đồ','doanh thu'],
    p('M3 3v18h18M7 16v2M12 13v5M17 10v8'), p('m6 12 5-5 4 2 6-6M17 3h4v4')],
  ['bank', 'Bank', 'Ngân hàng', 'finance', 'signal', 'Đọc cột giao dịch', ['banking','transfer','chuyển khoản','ngân hàng'],
    p('m3 8 9-5 9 5ZM3 21h18M5 18h14'), p('M7 10v8M11 10v8M17 10v8')],
  ['qr-code', 'QR code', 'Mã QR', 'finance', 'signal', 'Quét khối mã', ['vietqr','scan','quét mã','thanh toán'],
    cut(3,3,6,6,1.5)+cut(15,3,6,6,1.5)+cut(3,15,6,6,1.5),
    p('M14 14h3v3h4v4h-4M12 3v3M3 12h3M12 18v3M14 21v-3M21 12v2')],
  ['invoice', 'Invoice', 'Hóa đơn', 'finance', 'trace', 'Điền dòng hóa đơn', ['billing','bill','kế toán','hóa đơn'],
    p('M5 3h11l3 3v15H5ZM15 3v4h4'), p('M8 11h8M8 15h3M14 15h2M8 18h8')],

  ['chef', 'Chef', 'Đầu bếp', 'food', 'signal', 'Nhận việc trong bếp', ['cook','kitchen','bếp','đầu bếp'],
    p('M6 16v-4C2 12 2 6 6 5c1-3 11-3 12 0 4 1 4 7 0 7v4ZM6 16v5h12v-5'), rails(9,10,6,3)],
  ['rice', 'Rice', 'Cơm tấm', 'food', 'shift', 'Hơi nóng từ phần cơm', ['meal','restaurant','cơm','cơm tấm ông mập'],
    p('M3 12h18a9 8 0 0 1-18 0ZM6 12a3 3 0 0 1 3-4 3.5 3.5 0 0 1 6 0 3 3 0 0 1 3 4M8 21h8'),
    p('M9 3v2M15 3v2'), {dx:0,dy:-1}],
  ['cooking', 'Cooking', 'Chế biến', 'food', 'shift', 'Hơi nóng từ nồi', ['pan','cook','chảo','nấu ăn'],
    p('M3 9h13v6l-3 5H6l-3-5ZM16 11h5M3 12h13'), p('M7 3v3M12 3v3'), {dx:0,dy:-1.5}],
  ['utensils', 'Utensils', 'Dụng cụ ăn', 'food', 'trace', 'Đặt dao và nĩa', ['fork','knife','restaurant','dao nĩa','ăn uống'],
    p('M6 10v11M18 12v9'), p('M3 3v5l3 3 3-3V3M6 3v5M18 3l-4 5v4h4Z')],
  ['coffee', 'Coffee', 'Cà phê', 'food', 'shift', 'Hơi nóng từ ly', ['cafe','cup','cà phê','ly'],
    p('M4 9h12v7l-3 3H7l-3-3ZM16 10h2a3 3 0 0 1 0 6h-2M3 21.5h16'), p('M7 3v3M12 3v3'), {dx:0,dy:-1.5}],
  ['timer', 'Timer', 'Hẹn giờ', 'food', 'turn', 'Chạy nhịp hẹn giờ', ['time','cooking','đếm giờ','hẹn giờ'],
    c(12,14,7)+p('M9 3h6M12 3v4M18 7l2-2'), p('M12 10v4h3M7 14h1'), {origin:'12px 14px',angle:40}],

  ['leaf', 'Leaf', 'Chiếc lá', 'iot', 'trace', 'Nối gân lá', ['green','nature','lá','xanh','cây'],
    p('M21 3h-7C4 3 1 10 5 16s16 2 16-7Z'), p('M3 21 16 8M9 15v-5M9 15h5')],
  ['water', 'Water', 'Giọt nước', 'iot', 'signal', 'Đọc mực nước', ['droplet','humidity','độ ẩm','tưới','nước'],
    p('M12 3 6 10a8 8 0 1 0 12 0Z'), rails(8,14,8,3)],
  ['plant', 'Plant', 'Chậu cây', 'iot', 'trace', 'Nối mầm với chậu', ['garden','grow','chậu','cây','mầm'],
    p('M6 15h12l-2 6H8ZM12 15V8M6 18h12'), p('M12 10C6 10 3 7 3 3h3l6 4ZM12 12c0-5 3-8 9-8v3l-6 5Z')],
  ['wifi', 'Wi-Fi', 'Kết nối Wi-Fi', 'iot', 'signal', 'Truyền hai nhịp sóng', ['wireless','network','mạng','kết nối'],
    p('M12 19v2'), p('M3 7a15 15 0 0 1 18 0M6 11a10 10 0 0 1 12 0M9 15a5 5 0 0 1 6 0')],
  ['power', 'Power', 'Nguồn điện', 'iot', 'trace', 'Khép mạch nguồn', ['on','off','bật','tắt','nguồn'],
    p('M7 5a9 9 0 1 0 10 0'), p('M12 3v8M9 3v4')],
  ['plug', 'Plug', 'Ổ cắm', 'iot', 'shift', 'Khớp chân cắm', ['electric','socket','điện','ổ cắm'],
    p('M6 9h12v5l-3 4H9l-3-4ZM4 9h16M12 18v3'), p('M9 3v6M15 3v6'), {dx:0,dy:1.5}],
  ['thermometer', 'Thermometer', 'Nhiệt độ', 'iot', 'signal', 'Đọc mức nhiệt', ['temperature','heat','cảm biến','nhiệt'],
    p('M8 14V6a3 3 0 0 1 6 0v8a4 4 0 1 1-6 0ZM18 6h3M18 10h3'), p('M11 8v10M9.5 18h3')],
  ['lightbulb', 'Light bulb', 'Đèn thông minh', 'iot', 'signal', 'Sáng dây tóc', ['idea','light','đèn','ý tưởng'],
    p('M8 17v-2a7 7 0 1 1 8 0v2ZM8 17h8M9 21h6'), p('M10 8v4h4V8M12 12v5')],

  ['code', 'Code', 'Mã nguồn', 'dev', 'shift', 'Mở hai dấu ngoặc', ['coding','developer','lập trình','code'],
    p('M13 3 10 21'), p('m7 7-4 5 4 5m10-10 4 5-4 5'), {dx:1,dy:0}],
  ['terminal', 'Terminal', 'Dòng lệnh', 'dev', 'trace', 'Nhập lệnh và con trỏ', ['cli','console','shell','dòng lệnh'],
    cut(3,4,18,16,3)+p('M3 8h18'), p('m7 11 3 3-3 3M13 14h4M13 17h4')],
  ['branch', 'Branch', 'Nhánh Git', 'dev', 'trace', 'Nối nhánh công việc', ['git','version','nhánh','phiên bản'],
    cut(3,3,5,5,1.5)+cut(3,16,5,5,1.5)+cut(16,3,5,5,1.5), p('M5.5 8v8M18.5 8v2l-4 4h-9M9 11h3')],
  ['database', 'Database', 'Cơ sở dữ liệu', 'dev', 'signal', 'Đọc hai tầng dữ liệu', ['data','storage','database','dữ liệu'],
    e(12,5,9,2.5)+p('M3 5v14c0 1.4 4 2.5 9 2.5s9-1.1 9-2.5V5'),
    p('M3 10c0 1.4 4 2.5 9 2.5s9-1.1 9-2.5M3 15c0 1.4 4 2.5 9 2.5s9-1.1 9-2.5')],
  ['server', 'Server', 'Máy chủ', 'dev', 'signal', 'Đọc đèn máy chủ', ['host','rack','máy chủ','hạ tầng'],
    cut(3,3,18,18,3)+p('M3 9h18M3 15h18'), p('M7 6h3M14 6h3M7 12h3M14 12h3M7 18h3M14 18h3')],
  ['cloud', 'Cloud', 'Đám mây', 'dev', 'signal', 'Kết nối dữ liệu đám mây', ['online','sync','lưu trữ','đồng bộ'],
    p('M6 19a4 4 0 0 1-1-8 7 7 0 0 1 13-3 5.5 5.5 0 0 1 0 11Z'), rails(9,12,6,3)],
  ['upload', 'Upload', 'Tải lên', 'dev', 'shift', 'Đưa tệp lên', ['send','file','upload','tải lên'],
    p('M3 15v6h18v-6M7 18h10'), p('M12 16V3m-5 5 5-5 5 5'), {dx:0,dy:-2}],
  ['download', 'Download', 'Tải xuống', 'dev', 'shift', 'Đưa tệp vào khay', ['save','file','download','tải xuống'],
    p('M3 15v6h18v-6M7 18h10'), p('M12 3v12m-5-5 5 5 5-5'), {dx:0,dy:1.5}],

  ['check', 'Check', 'Hoàn tất', 'status', 'trace', 'Vẽ dấu xác nhận', ['done','success','đúng','xong'],
    p('M3 5h4M3 5v4M17 21h4v-4'), p('m5 12 5 5L20 6')],
  ['check-circle', 'Check circle', 'Đã xác nhận', 'status', 'trace', 'Xác nhận trong khung', ['success','approved','thành công','xác nhận'],
    p('M12 3h5l4 4v5a9 9 0 1 1-9-9Z'), p('m7 12 3.5 3.5L17 9')],
  ['alert', 'Alert', 'Cần xử lý', 'status', 'signal', 'Nhấn dấu cần kiểm tra', ['error','warning','lỗi','cảnh báo'],
    p('m12 3 9 18H3Z'), p('M12 9v5M12 17v1')],
  ['loading', 'Loading', 'Đang xử lý', 'status', 'turn', 'Quay khi tác vụ đang chạy', ['loader','pending','đang tải','chờ'],
    p('M3 7V3h4M17 21h4v-4'), p('M12 6a6 6 0 0 1 6 6M12 18a6 6 0 0 1-6-6'), {angle:360,continuous:true}],
  ['refresh', 'Refresh', 'Đồng bộ', 'status', 'turn', 'Nối vòng đồng bộ', ['sync','reload','làm mới','đồng bộ'],
    p('M10 10h4M10 14h4'), p('M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5M4 15a8 8 0 0 0 14 4l3-3m0 5v-5h-5'), {angle:12}],

  ['shield', 'Shield', 'Bảo vệ', 'security', 'trace', 'Khép nét bảo vệ', ['security','protect','bảo mật','lá chắn'],
    p('m12 3 8 3v7c0 4-4 6-8 8-4-2-8-4-8-8V6Z'), p('M9 8v7M15 8v7M9 11.5h6')],
  ['lock', 'Lock', 'Khóa truy cập', 'security', 'shift', 'Khớp càng khóa', ['password','private','khóa','riêng tư'],
    cut(5,10,14,11,2.5)+p('M10 14h4M10 17h4'), p('M8 10V7a4 4 0 0 1 8 0v3'), {dx:0,dy:1}],
  ['key', 'Key', 'Chìa khóa', 'security', 'turn', 'Xoay lõi chìa', ['access','credential','chìa','truy cập'],
    p('M8 3h3l3 3v3l-3 3H8L3 17v4h4v-3h3v-3l3-3'), c(9.5,7.5,1.5)+p('m4.5 18.5 2 2'), {origin:'9.5px 7.5px',angle:30}],

  ['h2t-mark', 'H2T Mark', 'Dấu H2T', 'general', 'trace', 'Nối nét H2T', ['brand','logo','monogram','nhận diện','h2t'],
    p('M2.5 6v12M7.5 6v12M17 6h4.5M19.25 6v12'), p('M2.5 12h5M10 6h3l2 2v2l-5 4v4h5')],
  ['workflow', 'Workflow', 'Luồng công việc', 'dev', 'trace', 'Nối từng bước xử lý', ['automation','pipeline','tự động hóa','quy trình'],
    cut(3,3,6,6,2)+cut(15,15,6,6,2)+cut(3,15,6,6,2), p('M9 6h9v9M6 9v6M9 18h6')],
  ['sensor', 'Sensor', 'Cảm biến', 'iot', 'signal', 'Đọc tín hiệu cảm biến', ['esp32','device','đo','độ ẩm','thiết bị'],
    cut(6,6,12,12,3)+p('M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3'),
    p('M9 10h6M9 14h6')],
  ['order-ready', 'Order ready', 'Đơn sẵn sàng', 'food', 'trace', 'Xác nhận khay bàn giao', ['order','ready','bàn giao','lên món','đơn hàng'],
    p('M3 17h18M5 17v-4a7 7 0 0 1 4-6M3 21h18M12 3v2'), p('m12 10 3 3 6-7')],
];

export const SIGNATURE_ANIMATIONS = Object.freeze([
  {id:'auto',label:'Theo thiết kế'},
  {id:'trace',label:'Nối nét'},
  {id:'shift',label:'Dịch chuyển nhẹ'},
  {id:'turn',label:'Xoay chi tiết'},
  {id:'signal',label:'Truyền tín hiệu'},
  {id:'none',label:'Tĩnh'},
].map(Object.freeze));

const definitions = new Map(drawings.map(([id,name,label,category,animation,motionLabel,tags,base,detail,movement={}]) =>
  [id,{id,name,label,category,animation,motionLabel,tags,base,detail,movement}]));

export const SIGNATURE_ICONS = Object.freeze(drawings.map(([id,name,label,category,animation,motionLabel,tags]) =>
  Object.freeze({id,name,label,category,animation,motionLabel,tags:Object.freeze([...tags,'signature','classic','h2t'])})));

const animationIds = new Set(SIGNATURE_ANIMATIONS.map(animation => animation.id));
let count = 0;
const session = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
const cleanText = value => Array.from(String(value), character => {
  const code = character.codePointAt(0);
  return code===9 || code===10 || code===13 || (code>=0x20 && code<=0xD7FF) || (code>=0xE000 && code<=0xFFFD) || code>=0x10000 ? character : '\uFFFD';
}).join('');
const xml = value => cleanText(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[character]));
const number = (value,fallback,min,max) => {
  try { const result = Number(value); return Number.isFinite(result) ? Math.max(min,Math.min(max,result)) : fallback; }
  catch { return fallback; }
};
const colorValue = value => typeof value === 'string' && /^(?:#[\da-f]{3,4}|#[\da-f]{6}|#[\da-f]{8}|[a-z]{1,24}|(?:rgb|hsl)a?\([\d.,%\s/+\-]+\)|var\(--[a-z\d_-]+\))$/i.test(value.trim()) ? value.trim() : 'currentColor';

/**
 * Complete standalone SVG; unknown IDs throw instead of substituting an icon.
 * size:12..512; color:CSS color/currentColor; strokeWidth:.8..3 on a24unitgrid.
 * duration:200..2400ms; animate:false and animation:'none' always stay static.
 * Hover also responds when an enclosing real control receives keyboard focus.
 * loop:true is explicit playground/loading behavior; the default plays once.
 */
export function renderSignatureIcon(id, options = {}) {
  const drawing = definitions.get(id);
  if (!drawing) throw new RangeError(`Unknown H2T Signature icon: ${String(id)}`);
  const o = options && typeof options === 'object' ? options : {};
  const size = number(o.size ?? 48,48,12,512);
  const strokeWidth = number(o.strokeWidth ?? 1.8,1.8,.8,3);
  const duration = number(o.duration ?? 640,640,200,2400);
  const requested = animationIds.has(o.animation) ? o.animation : 'auto';
  const animation = requested === 'auto' ? drawing.animation : requested;
  const animate = o.animate === true && animation !== 'none';
  const loop = o.loop === true;
  const trigger = o.trigger === 'hover' ? 'hover' : 'auto';
  const label = xml(o.title ?? `H2T Signature · ${drawing.label}`);
  const scope = `h2tsig-${session}-${++count}`;
  const root = `.${scope}`;
  const detail = `${root} .h2t-signature-detail`;
  const moving = animation === 'trace' || animation === 'signal' ? `${detail}>*` : detail;
  const animationName = `${scope}-${animation}`;
  const css = [];
  if (animate) {
    const movement = drawing.movement;
    const origin = movement.origin || '12px 12px';
    const dx = movement.dx ?? 0;
    const dy = movement.dy ?? -1.5;
    const angle = movement.angle ?? 20;
    const keyframes = {
      trace:`0%{stroke-dashoffset:100;opacity:.55}60%{opacity:1}100%{stroke-dashoffset:0;opacity:1}`,
      shift:`0%,100%{transform:translate(0,0)}42%{transform:translate(${dx}px,${dy}px)}78%{transform:translate(0,0)}`,
      turn:movement.continuous ? `from{transform:rotate(0deg)}to{transform:rotate(360deg)}` : `0%,100%{transform:rotate(0deg)}48%{transform:rotate(${angle}deg)}84%{transform:rotate(0deg)}`,
      signal:'0%,100%{opacity:1}24%{opacity:.4}64%{opacity:1}',
    };
    css.push(`@keyframes ${animationName}{${keyframes[animation]}}`);
    css.push(`${detail}{transform-box:view-box;transform-origin:${origin}}`);
    if(animation === 'trace') css.push(`${moving}{stroke-dasharray:100;stroke-dashoffset:0}`);
    const target = trigger === 'hover'
      ? [`${root}:hover`,`${root}:focus-visible`,`${root}:focus-within`,`:focus-visible ${root}`,`${root}.h2t-preview-playing`].map(selector => `${selector} .h2t-signature-detail${animation === 'trace' || animation === 'signal' ? '>*' : ''}`).join(',')
      : moving;
    const timing = animation === 'turn' && movement.continuous ? 'linear' : 'cubic-bezier(.22,.61,.36,1)';
    css.push(`${target}{animation:${animationName} ${duration}ms ${timing} ${loop?'infinite':'1'} both}`);
    if (animation === 'signal') {
      const even = trigger === 'hover'
        ? [`${root}:hover`,`${root}:focus-visible`,`${root}:focus-within`,`:focus-visible ${root}`,`${root}.h2t-preview-playing`].map(selector => `${selector} .h2t-signature-detail>:nth-child(even)`).join(',')
        : `${detail}>:nth-child(even)`;
      css.push(`${even}{animation-delay:${Math.round(duration*.12)}ms}`);
    }
  }
  css.push(`@media(prefers-reduced-motion:reduce){${detail},${detail}>*{animation:none!important;transform:none!important;stroke-dasharray:none!important;stroke-dashoffset:0!important;opacity:1!important}}`);
  const accessibility = o.decorative === true ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${label}" focusable="false"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" class="h2t-signature ${scope}" data-icon="${drawing.id}" data-variant="signature" data-motion="${animation}" color="${colorValue(o.color)}" fill="none" ${accessibility} style="overflow:visible;flex-shrink:0">${o.decorative===true?'':`<title>${label}</title>`}<style>${css.join('')}</style><g stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"><g class="h2t-signature-base">${drawing.base}</g><g class="h2t-signature-detail">${drawing.detail}</g></g></svg>`;
}

/** Mount into a real DOM element. Render/parse before replacing existing content. */
export function mountSignatureIcon(element, id = 'h2t-mark', options = {}) {
  if (!element || typeof element.replaceChildren !== 'function' || !element.ownerDocument) throw new TypeError('Pass a DOM element to mountSignatureIcon.');
  let currentId = id;
  let current = options && typeof options === 'object' ? {...options} : {};
  let destroyed = false;
  function apply(nextId,nextOptions) {
    if(destroyed) throw new Error('This H2T Signature icon was destroyed. Mount a new instance.');
    const svg = renderSignatureIcon(nextId,nextOptions);
    const Parser = element.ownerDocument.defaultView?.DOMParser || globalThis.DOMParser;
    if(!Parser) throw new Error('mountSignatureIcon requires a browser DOMParser.');
    const document = new Parser().parseFromString(svg,'image/svg+xml');
    if(document.querySelector('parsererror')) throw new Error('Invalid H2T Signature SVG output.');
    const node = element.ownerDocument.importNode(document.documentElement,true);
    element.replaceChildren(node);
    currentId = nextId;
    current = nextOptions;
  }
  apply(currentId,current);
  return Object.freeze({
    update(next = {}) { apply(currentId,{...current,...(next && typeof next==='object'?next:{})}); },
    setIcon(nextId) { apply(nextId,current); },
    replay() { apply(currentId,current); },
    destroy() { if(!destroyed) { element.replaceChildren(); destroyed = true; } },
  });
}
