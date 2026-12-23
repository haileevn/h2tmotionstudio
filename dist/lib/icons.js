/**
 * H2T Motion Studio — original vector icon library, v1.0.0.
 * Plain JavaScript, no runtime dependency, no network requests.
 * Every render is a complete SVG, including the selected animation.
 */

export const ICON_CATEGORIES = [
  { id: 'general', label: 'Cơ bản' },
  { id: 'workspace', label: 'Công việc' },
  { id: 'commerce', label: 'Cửa hàng' },
  { id: 'finance', label: 'Thanh toán' },
  { id: 'food', label: 'Nhà hàng' },
  { id: 'iot', label: 'Vườn & IoT' },
  { id: 'dev', label: 'Lập trình' },
  { id: 'status', label: 'Trạng thái' },
  { id: 'security', label: 'Bảo mật' },
];

export const ANIMATION_PRESETS = [
  { id: 'pulse', label: 'Nhịp đập' },
  { id: 'bounce', label: 'Nảy nhẹ' },
  { id: 'wiggle', label: 'Lắc vui' },
  { id: 'spin', label: 'Xoay tròn' },
  { id: 'draw', label: 'Vẽ nét' },
  { id: 'float', label: 'Lơ lửng' },
  { id: 'pop', label: 'Bật lên' },
  { id: 'none', label: 'Tĩnh' },
];

const path = (d, filled = false, extra = '') => `<path d="${d}"${filled ? ' class="h2t-fill"' : ''}${extra ? ` ${extra}` : ''}/>`;
const rect = (x, y, w, h, r = 0, filled = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"${filled ? ' class="h2t-fill"' : ''}/>`;
const circle = (x, y, r, filled = false) => `<circle cx="${x}" cy="${y}" r="${r}"${filled ? ' class="h2t-fill"' : ''}/>`;
const line = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;

// Each silhouette was drawn for this library on a 24-unit grid.
// Optional face coordinates are used only for shapes with a clear empty face area.
const definitions = [
  ['home', 'Home', 'Trang chủ', 'general', 'bounce', ['house', 'nhà', 'trang chủ', 'dashboard'],
    path('M3 10.5 12 3.3l9 7.2') + path('M5 9.1v10.4c0 .8.7 1.5 1.5 1.5h11c.8 0 1.5-.7 1.5-1.5V9.1', true) + path('M9.5 21v-7h5v7')],
  ['search', 'Search', 'Tìm kiếm', 'general', 'float', ['find', 'lookup', 'tìm', 'kính lúp'],
    circle(10.5, 10.5, 6.8, true) + line(15.4, 15.4, 21, 21)],
  ['bell', 'Bell', 'Thông báo', 'general', 'wiggle', ['notification', 'alert', 'chuông', 'nhắc việc'],
    path('M5.8 9a6.2 6.2 0 0 1 12.4 0c0 5.1 1.7 6.1 2.3 8.3H3.5C4.1 15.1 5.8 14.1 5.8 9Z', true) + path('M9.4 20.2a3.1 3.1 0 0 0 5.2 0M12 2v1'), [12, 10.8]],
  ['heart', 'Heart', 'Yêu thích', 'general', 'pulse', ['favorite', 'love', 'thích', 'trái tim'],
    path('M12 20.6 4.2 13.1C-1.2 7.8 6.6.7 12 6.4 17.4.7 25.2 7.8 19.8 13.1Z', true), [12, 10.6]],
  ['star', 'Star', 'Nổi bật', 'general', 'pop', ['favorite', 'rating', 'ngôi sao', 'đánh giá'],
    path('m12 2.8 2.9 6 6.6 1-4.8 4.6 1.2 6.6-5.9-3.1L6.1 21l1.2-6.6-4.8-4.6 6.6-1Z', true), [12, 11.7]],
  ['settings', 'Settings', 'Cài đặt', 'general', 'spin', ['gear', 'options', 'bánh răng', 'tùy chỉnh'],
    path('M9.5 3h5l.5 2.6 1.7 1 2.5-.8 2.5 4.4-2 1.8v2l2 1.8-2.5 4.4-2.5-.8-1.7 1-.5 2.6h-5L9 20.4l-1.7-1-2.5.8-2.5-4.4 2-1.8v-2l-2-1.8 2.5-4.4 2.5.8 1.7-1Z', true) + circle(12, 13, 3.2)],
  ['menu', 'Menu', 'Danh mục', 'general', 'pop', ['navigation', 'list', 'danh sách', 'điều hướng'],
    rect(3.5, 4, 4, 4, 1, true) + rect(3.5, 10, 4, 4, 1, true) + rect(3.5, 16, 4, 4, 1, true) + path('M11 6h9.5M11 12h9.5M11 18h9.5')],
  ['plus', 'Plus', 'Thêm mới', 'general', 'pop', ['add', 'new', 'tạo', 'cộng'],
    circle(12, 12, 9, true) + path('M7.8 12h8.4M12 7.8v8.4')],
  ['compass', 'Compass', 'Khám phá', 'general', 'spin', ['explore', 'direction', 'la bàn', 'khám phá'],
    circle(12, 12, 9, true) + path('m15.9 8.1-2.1 5.7-5.7 2.1 2.1-5.7Z', true)],
  ['globe', 'Globe', 'Thế giới', 'general', 'spin', ['world', 'language', 'web', 'ngôn ngữ', 'quốc tế'],
    circle(12, 12, 9, true) + path('M3.2 12h17.6M12 3c5.2 5.1 5.2 12.9 0 18-5.2-5.1-5.2-12.9 0-18ZM5 6.5c4 2.1 10 2.1 14 0M5 17.5c4-2.1 10-2.1 14 0')],
  ['link', 'Link', 'Liên kết', 'general', 'draw', ['url', 'connect', 'liên kết', 'kết nối'],
    path('m10 7 2.7-2.7a4.9 4.9 0 0 1 7 7L17 14M14 17l-2.7 2.7a4.9 4.9 0 0 1-7-7L7 10M8.2 15.8l7.6-7.6')],
  ['rocket', 'Rocket', 'Cất cánh', 'general', 'float', ['launch', 'start', 'tên lửa', 'khởi động', 'deploy'],
    path('M8.4 15.6c1.3-6.9 5.9-11.5 12-12-0.5 6.1-5.1 10.7-12 12Z', true) + path('M8.5 9H5.3L2.8 14l5.6 1.6L10 21.2l5-2.5v-3.2M6.3 17.7l-2.9 2.9') + circle(15.3, 8.7, 1.8)],

  ['folder', 'Folder', 'Thư mục', 'workspace', 'bounce', ['directory', 'files', 'thư mục', 'tệp'],
    path('M3 7V5.5C3 4.7 3.7 4 4.5 4h5l2 3h8c.8 0 1.5.7 1.5 1.5v10c0 .8-.7 1.5-1.5 1.5h-15C3.7 20 3 19.3 3 18.5Z', true) + line(3, 9, 21, 9), [12, 14]],
  ['file', 'File', 'Tài liệu', 'workspace', 'draw', ['document', 'page', 'văn bản', 'tài liệu'],
    path('M6 3h8l5 5v11.5c0 .8-.7 1.5-1.5 1.5h-11c-.8 0-1.5-.7-1.5-1.5v-15C5 3.7 5.3 3 6 3Z', true) + path('M14 3v5h5M8.5 12h7M8.5 16h5')],
  ['calendar', 'Calendar', 'Lịch hẹn', 'workspace', 'pop', ['date', 'schedule', 'lịch', 'ngày đặt', 'nhắc việc'],
    rect(3, 5, 18, 16, 2.5, true) + path('M7.5 2.5v5M16.5 2.5v5M3 10h18') + path('M7.5 14h2M14.5 14h2M7.5 17.5h2M14.5 17.5h2')],
  ['clipboard', 'Clipboard', 'Công việc', 'workspace', 'draw', ['task', 'todo', 'checklist', 'việc cần làm'],
    path('M8 5H5.5C4.7 5 4 5.7 4 6.5v13c0 .8.7 1.5 1.5 1.5h13c.8 0 1.5-.7 1.5-1.5v-13c0-.8-.7-1.5-1.5-1.5H16', true) + rect(8, 2.5, 8, 5, 1.5, true) + path('m8 14 2.5 2.5L16 11')],
  ['bookmark', 'Bookmark', 'Đánh dấu', 'workspace', 'bounce', ['save', 'saved', 'lưu', 'đánh dấu'],
    path('M6.5 3.5h11c.8 0 1.5.7 1.5 1.5v16l-7-4-7 4V5c0-.8.7-1.5 1.5-1.5Z', true), [12, 9.8]],
  ['archive', 'Archive', 'Lưu trữ', 'workspace', 'pop', ['box', 'storage', 'lưu trữ', 'kho'],
    rect(3, 3.5, 18, 4.5, 1.2, true) + path('M5 8v11c0 .8.7 1.5 1.5 1.5h11c.8 0 1.5-.7 1.5-1.5V8', true) + rect(9, 11.5, 6, 3, .8)],
  ['edit', 'Edit', 'Chỉnh sửa', 'workspace', 'wiggle', ['pencil', 'write', 'sửa', 'viết'],
    path('m4 15 11.5-11.5a2.8 2.8 0 0 1 4 4L8 19l-5 1Z', true) + path('m13.5 5.5 5 5M4 15l4 4M13 21h8')],
  ['image', 'Image', 'Hình ảnh', 'workspace', 'pop', ['picture', 'photo', 'ảnh', 'media'],
    rect(3, 3.5, 18, 17, 2.5, true) + circle(8, 8.3, 1.5) + path('m3 17 5.7-5.5 4 3.5 3.5-3 4.8 4.5')],
  ['camera', 'Camera', 'Máy ảnh', 'workspace', 'pop', ['photo', 'capture', 'chụp', 'máy ảnh'],
    path('M4.5 6.5H8L9.5 4h5L16 6.5h3.5c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15C3.7 20.5 3 19.8 3 19V8c0-.8.7-1.5 1.5-1.5Z', true) + circle(12, 13.5, 4) + circle(18, 9.5, .4)],
  ['mail', 'Mail', 'Thư', 'workspace', 'bounce', ['email', 'inbox', 'thư', 'hộp thư'],
    rect(2.5, 5, 19, 14, 2.5, true) + path('m3.5 7 8.5 6 8.5-6')],
  ['message', 'Message', 'Tin nhắn', 'workspace', 'pop', ['chat', 'conversation', 'trò chuyện', 'nhắn tin'],
    path('M5.5 3.5h13c1.7 0 3 1.3 3 3v9c0 1.7-1.3 3-3 3h-9L4 22v-4.1c-.9-.5-1.5-1.4-1.5-2.4v-9c0-1.7 1.3-3 3-3Z', true) + path('M7.5 9h9M7.5 13h6')],
  ['users', 'Users', 'Thành viên', 'workspace', 'bounce', ['team', 'people', 'account', 'người dùng', 'nhóm'],
    circle(9, 7.5, 3.5, true) + path('M2.5 20v-2.5A5.5 5.5 0 0 1 8 12h2a5.5 5.5 0 0 1 5.5 5.5V20Z', true) + path('M16 4.5a3.5 3.5 0 0 1 0 6.8M18 13a5.5 5.5 0 0 1 3.5 5V20')],

  ['cart', 'Shopping cart', 'Giỏ hàng', 'commerce', 'bounce', ['shopping', 'basket', 'mua sắm', 'giỏ'],
    path('M2 3h3l2.8 12h11.7L22 6H5.7', true) + path('M7.8 15 7 18h12') + circle(8.5, 21, 1) + circle(18, 21, 1)],
  ['bag', 'Shopping bag', 'Túi mua sắm', 'commerce', 'wiggle', ['shopping', 'purchase', 'túi', 'mua hàng'],
    path('M5 7.5h14l2 13H3Z', true) + path('M8.5 8V5.5a3.5 3.5 0 0 1 7 0V8'), [12, 14.2]],
  ['package', 'Package', 'Kiện hàng', 'commerce', 'pop', ['box', 'delivery', 'đóng gói', 'giao hàng'],
    path('m12 2.5 9 5v9l-9 5-9-5v-9Z', true) + path('m3 7.5 9 5 9-5M12 12.5v9M7.5 5l9 5v4')],
  ['gift', 'Gift', 'Quà tặng', 'commerce', 'bounce', ['present', 'bonus', 'quà', 'tặng'],
    rect(2.5, 7.5, 19, 4.5, 1, true) + path('M4.5 12v8.5h15V12M12 7.5v13', true) + path('M12 7.5c-8 0-8.4-5.5-4.6-5.5 2.1 0 3.8 3.3 4.6 5.5Zm0 0c8 0 8.4-5.5 4.6-5.5-2.1 0-3.8 3.3-4.6 5.5Z', true)],
  ['truck', 'Truck', 'Giao hàng', 'commerce', 'bounce', ['shipping', 'delivery', 'vận chuyển', 'xe tải'],
    path('M2.5 5H15v13H2.5ZM15 9h4l3 4v5h-7', true) + path('M16 13h6') + circle(6, 18.5, 2.2, true) + circle(18.5, 18.5, 2.2, true)],
  ['receipt', 'Receipt', 'Đơn hàng', 'commerce', 'draw', ['order', 'bill', 'biên lai', 'đơn hàng'],
    path('M5 2.5 8.5 5 12 2.5 15.5 5 19 2.5V22l-3.5-2.5L12 22l-3.5-2.5L5 22Z', true) + path('M8.5 9h7M8.5 13h7M8.5 17h3.5')],
  ['tag', 'Tag', 'Nhãn', 'commerce', 'wiggle', ['label', 'price', 'giá', 'nhãn'],
    path('M3 3h8.5L21 12.5 12.5 21 3 11.5Z', true) + circle(7.5, 7.5, 1.5)],
  ['store', 'Store', 'Cửa hàng', 'commerce', 'bounce', ['shop', 'market', 'cửa hàng', 'bán hàng'],
    path('M4.5 9.5v11h15v-11M3 8.5l2-5h14l2 5', true) + path('M3 8.5v1a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0v-1ZM9 8.5l1-5M15 8.5l-1-5M9 20.5V15h6v5.5')],
  ['ticket', 'Ticket', 'Ưu đãi', 'commerce', 'wiggle', ['coupon', 'discount', 'voucher', 'mã giảm giá'],
    path('M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6Z', true) + path('M15 5v2m0 3v4m0 3v2M7 9l4 6M7.3 15h0M10.7 9h0')],
  ['return', 'Return', 'Hoàn trả', 'commerce', 'draw', ['refund', 'undo', 'trả hàng', 'hoàn tiền'],
    path('M8 8h8a5.5 5.5 0 0 1 0 11H7M8 3 3 8l5 5')],

  ['wallet', 'Wallet', 'Ví điện tử', 'finance', 'pop', ['money', 'balance', 'ví', 'số dư'],
    path('M20.5 8V5.5h-15A2.5 2.5 0 0 0 3 8v10c0 1.4 1.1 2.5 2.5 2.5h15V8H5.5A2.5 2.5 0 0 1 3 5.5C3 4.1 4.1 3 5.5 3H18v2.5', true) + path('M20.5 11.5h-5a2.5 2.5 0 0 0 0 5h5Z', true) + circle(16, 14, .4)],
  ['credit-card', 'Credit card', 'Thẻ thanh toán', 'finance', 'float', ['payment', 'bank card', 'thẻ', 'thanh toán'],
    rect(2, 4.5, 20, 15, 2.5, true) + path('M2 9.5h20M6 15.5h4M13 15.5h2.5')],
  ['coins', 'Coins', 'Tiền xu', 'finance', 'bounce', ['money', 'cash', 'coin', 'tiền'],
    '<ellipse cx="9" cy="7" rx="6" ry="3" class="h2t-fill"/>' + path('M3 7v5c0 1.7 2.7 3 6 3M3 12v5c0 1.7 2.7 3 6 3h1M15 7v3') + '<ellipse cx="16" cy="13" rx="5" ry="2.5" class="h2t-fill"/>' + path('M11 13v5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-5', true)],
  ['chart', 'Chart', 'Thống kê', 'finance', 'draw', ['analytics', 'revenue', 'biểu đồ', 'doanh thu'],
    path('M3.5 3v17.5H21') + rect(7, 11, 3.5, 9.5, 1, true) + rect(13, 7, 3.5, 13.5, 1, true) + path('M7 7.5 12 3l5 1 4-2')],
  ['bank', 'Bank', 'Ngân hàng', 'finance', 'pop', ['banking', 'transfer', 'ngân hàng', 'chuyển khoản'],
    path('m12 2.5 9 5H3Z', true) + path('M4 10h16M6 10v7M12 10v7M18 10v7M4 18.5h16M2.5 21h19')],
  ['qr-code', 'QR code', 'Mã QR', 'finance', 'draw', ['qr', 'vietqr', 'scan', 'quét mã'],
    rect(3, 3, 6, 6, .8, true) + rect(15, 3, 6, 6, .8, true) + rect(3, 15, 6, 6, .8, true) + path('M15 15h3v3h3v3h-3M21 12v3M12 3v3M12 9v3H9M3 12h3M12 18v3M15 21v-3M12 15h3')],
  ['percent', 'Percent', 'Chiết khấu', 'finance', 'wiggle', ['discount', 'rate', 'phần trăm', 'chiết khấu'],
    line(5, 20, 19, 4) + circle(6.5, 6.5, 3, true) + circle(17.5, 17.5, 3, true)],
  ['invoice', 'Invoice', 'Hóa đơn', 'finance', 'draw', ['billing', 'bill', 'hóa đơn', 'kế toán'],
    path('M5.5 2.5h9l4 4v15h-15v-19Z', true) + path('M14.5 2.5v4h4M7 11h8M7 15h4M7 18.5h8')],

  ['coffee', 'Coffee', 'Cà phê', 'food', 'wiggle', ['cafe', 'cup', 'cà phê', 'ly'],
    path('M4 8h12v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z', true) + path('M16 9h2a3 3 0 0 1 0 6h-2M2.5 22h17M7 2.5v2M11 2.5v2M15 2.5v2'), [10, 13]],
  ['bowl', 'Bowl', 'Tô thức ăn', 'food', 'bounce', ['soup', 'noodle', 'tô', 'món ăn'],
    path('M2.5 10h19a9.5 9.5 0 0 1-19 0Z', true) + path('M8 20.5h8M7.5 3.5c-2 2 2 2 0 4M12 2.5c-2 2 2 2 0 4M16.5 3.5c-2 2 2 2 0 4'), [12, 13.4]],
  ['chef', 'Chef', 'Đầu bếp', 'food', 'pop', ['cook', 'kitchen', 'đầu bếp', 'bếp'],
    path('M6 16V12A4.5 4.5 0 1 1 8 3.5a5 5 0 0 1 8 0A4.5 4.5 0 1 1 18 12v4Z', true) + rect(6, 16, 12, 5, 1.2, true), [12, 9]],
  ['utensils', 'Utensils', 'Dụng cụ ăn', 'food', 'wiggle', ['fork', 'knife', 'restaurant', 'dao nĩa', 'ăn uống'],
    path('M3 3v6a3 3 0 0 0 6 0V3M6 3v18M9 9H3M19 3c-3.5 2.8-5 7-5 10h5M19 3v18')],
  ['cooking', 'Cooking', 'Chế biến', 'food', 'wiggle', ['pan', 'cook', 'cooking', 'chảo', 'nấu ăn'],
    path('M3 9h13v5.5A5.5 5.5 0 0 1 10.5 20h-2A5.5 5.5 0 0 1 3 14.5Z', true) + path('M16 11h6M5.5 3c-2 2 2 2 0 4M10 2c-2 2 2 2 0 4M14.5 3c-2 2 2 2 0 4'), [9.5, 13]],
  ['pizza', 'Pizza', 'Pizza', 'food', 'wiggle', ['food', 'slice', 'pizza', 'bánh'],
    path('M4 4a24 24 0 0 1 16 5L5 21Z', true) + path('M4 7a21 21 0 0 1 13.5 4') + circle(8.5, 10, 1) + circle(10.5, 14, 1) + circle(6.5, 16.5, .6)],
  ['cake', 'Cake', 'Bánh sinh nhật', 'food', 'bounce', ['birthday', 'celebrate', 'bánh', 'sinh nhật'],
    path('M4 12.5c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2V21H4Z', true) + path('M4 14c2.7 4 5.3-4 8 0s5.3-4 8 0M2 21h20M8 10.5V7M16 10.5V7') + path('M8 2.5c-3 3 3 3 0 0ZM16 2.5c-3 3 3 3 0 0Z', true)],
  ['drink', 'Drink', 'Đồ uống', 'food', 'float', ['beverage', 'juice', 'đồ uống', 'nước'],
    path('M5.5 8h13l-2 13h-9Z', true) + path('M4.5 8h15M12 14l2-11h5M7 12h10'), [12, 16]],
  ['rice', 'Rice bowl', 'Cơm tấm', 'food', 'bounce', ['meal', 'restaurant', 'cơm', 'cơm tấm ông mập'],
    path('M3 12h18a9 9 0 0 1-18 0Z', true) + path('M5 12a3.3 3.3 0 0 1 2-5 3 3 0 0 1 5-2 3 3 0 0 1 5 2 3.3 3.3 0 0 1 2 5M8 21h8M10 9l1 1M15 8l1 1M7.5 9.5l.5.5'), [12, 15]],
  ['timer', 'Timer', 'Hẹn giờ', 'food', 'pulse', ['time', 'cooking', 'đếm giờ', 'hẹn giờ'],
    circle(12, 14, 7.7, true) + path('M9.5 2h5M12 2v4M17.5 7.5l2-2M12 9.5v5l3 1.5')],

  ['leaf', 'Leaf', 'Chiếc lá', 'iot', 'float', ['green', 'nature', 'lá', 'xanh', 'cây'],
    path('M5.5 18.5C-1 10.5 8.5 2 21 3c1 12.5-7.5 22-15.5 15.5Z', true) + path('M3 21 15.5 8.5M8.5 15.5V10M8.5 15.5H14')],
  ['water', 'Water', 'Giọt nước', 'iot', 'bounce', ['droplet', 'humidity', 'nước', 'độ ẩm', 'tưới'],
    path('M12 2.5c-2.7 4.4-8 8.5-8 12.5a8 8 0 0 0 16 0c0-4-5.3-8.1-8-12.5Z', true), [12, 14.6]],
  ['plant', 'Plant', 'Chậu cây', 'iot', 'float', ['garden', 'grow', 'chậu', 'cây', 'mầm'],
    path('M7 15h10l-1.5 7h-7Z', true) + path('M12 15V8M12 10C6 10 3.5 7.5 3.5 3 9.5 3 12 5.5 12 10Zm0 2c0-5.5 3-8 8.5-8 0 5.5-3 8-8.5 8Z', true)],
  ['wifi', 'Wi-Fi', 'Kết nối Wi-Fi', 'iot', 'pulse', ['wireless', 'network', 'wifi', 'mạng', 'kết nối'],
    path('M2 7.5a16.5 16.5 0 0 1 20 0M5 11.8a11.5 11.5 0 0 1 14 0M8.5 16a5.8 5.8 0 0 1 7 0') + circle(12, 20.5, .65, true)],
  ['bluetooth', 'Bluetooth', 'Bluetooth', 'iot', 'pulse', ['wireless', 'connection', 'bluetooth', 'không dây'],
    path('M6 6.5 18 17l-6 4V3l6 4L6 17.5')],
  ['power', 'Power', 'Nguồn điện', 'iot', 'pop', ['on', 'off', 'bật', 'tắt', 'nguồn'],
    path('M12 2.5v9M6.5 5.5a9 9 0 1 0 11 0')],
  ['plug', 'Plug', 'Ổ cắm', 'iot', 'pop', ['electric', 'socket', 'điện', 'ổ cắm'],
    path('M6 8h12v4a6 6 0 0 1-12 0Z', true) + path('M8.5 8V2.5M15.5 8V2.5M4.5 8h15M12 18v4')],
  ['thermometer', 'Thermometer', 'Nhiệt độ', 'iot', 'pulse', ['temperature', 'heat', 'cảm biến', 'nhiệt'],
    path('M9 14.7V5a3 3 0 0 1 6 0v9.7a5 5 0 1 1-6 0Z', true) + path('M12 8v9M18 5h3M18 9h2M18 13h3') + circle(12, 18.5, 1.5, true)],
  ['sun', 'Sun', 'Ánh nắng', 'iot', 'spin', ['sunshine', 'light', 'nắng', 'ánh sáng'],
    circle(12, 12, 4.5, true) + path('M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4'), [12, 11.7]],
  ['lightbulb', 'Light bulb', 'Đèn thông minh', 'iot', 'pulse', ['idea', 'light', 'đèn', 'ý tưởng'],
    path('M8 16C1 10 5.2 2.5 12 2.5S23 10 16 16v2H8Z', true) + path('M9 21.5h6M8 18h8M12 18v-6'), [12, 8.6]],

  ['code', 'Code', 'Mã nguồn', 'dev', 'draw', ['coding', 'developer', 'lập trình', 'code'],
    path('m7.5 6.5-5 5.5 5 5.5M16.5 6.5l5 5.5-5 5.5M14 3l-4 18')],
  ['terminal', 'Terminal', 'Dòng lệnh', 'dev', 'draw', ['cli', 'console', 'shell', 'dòng lệnh'],
    rect(2.5, 4, 19, 16, 2.5, true) + path('m6.5 9 3.5 3-3.5 3M13 15.5h4.5')],
  ['branch', 'Git branch', 'Nhánh Git', 'dev', 'draw', ['git', 'version', 'nhánh', 'phiên bản'],
    circle(6, 5, 2.5, true) + circle(6, 19, 2.5, true) + circle(18, 5, 2.5, true) + path('M6 7.5v9M18 7.5v1a6 6 0 0 1-6 6H6')],
  ['database', 'Database', 'Cơ sở dữ liệu', 'dev', 'pulse', ['data', 'storage', 'database', 'dữ liệu'],
    '<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5" class="h2t-fill"/>' + path('M3.5 5.5V18c0 2 3.8 3.5 8.5 3.5s8.5-1.5 8.5-3.5V5.5M3.5 11.5c0 2 3.8 3.5 8.5 3.5s8.5-1.5 8.5-3.5', true)],
  ['server', 'Server', 'Máy chủ', 'dev', 'pulse', ['hosting', 'backend', 'máy chủ', 'hệ thống'],
    rect(3, 3, 18, 7, 2, true) + rect(3, 14, 18, 7, 2, true) + path('M7 6.5h.1M7 17.5h.1M11 6.5h6M11 17.5h6')],
  ['cloud', 'Cloud', 'Đám mây', 'dev', 'float', ['hosting', 'online', 'cloud', 'đám mây'],
    path('M7 19H17a5 5 0 0 0 1.1-9.9 6.5 6.5 0 0 0-12.6-1A5.5 5.5 0 0 0 7 19Z', true), [12, 13]],
  ['upload', 'Upload', 'Tải lên', 'dev', 'bounce', ['import', 'upload', 'tải lên', 'nhập'],
    path('M4 15v5.5h16V15M12 16V3M7 8l5-5 5 5')],
  ['download', 'Download', 'Tải xuống', 'dev', 'bounce', ['export', 'download', 'tải xuống', 'xuất'],
    path('M4 15v5.5h16V15M12 3v13M7 11l5 5 5-5')],
  ['robot', 'Robot', 'Tự động hóa', 'dev', 'wiggle', ['bot', 'automation', 'AI', 'robot', 'tự động'],
    rect(4, 7, 16, 14, 4, true) + path('M12 7V4M1.5 12v4M22.5 12v4M8.5 16.5q3.5 3 7 0') + circle(12, 2.5, 1) + circle(8.5, 12, .75, true) + circle(15.5, 12, .75, true)],
  ['bug', 'Bug', 'Gỡ lỗi', 'dev', 'wiggle', ['debug', 'issue', 'error', 'bug', 'lỗi'],
    path('M6.5 11a5.5 5.5 0 0 1 11 0v4a5.5 5.5 0 0 1-11 0Z', true) + path('M8.5 6 6.5 3M15.5 6l2-3M6.5 11H3l-1-2M17.5 11H21l1-2M6.5 15H2M17.5 15H22M7.5 19 4 21M16.5 19l3.5 2M12 9v11')],

  ['check', 'Check', 'Hoàn thành', 'status', 'draw', ['done', 'success', 'tick', 'xong', 'thành công'],
    path('m3.5 12 5.5 5.5L20.5 6')],
  ['check-circle', 'Check circle', 'Thành công', 'status', 'pop', ['success', 'complete', 'thành công', 'đã lưu'],
    circle(12, 12, 9, true) + path('m7.5 12 3 3 6-6')],
  ['close', 'Close', 'Đóng', 'status', 'pop', ['cancel', 'remove', 'close', 'hủy', 'đóng'],
    path('m5.5 5.5 13 13M18.5 5.5l-13 13')],
  ['alert', 'Alert', 'Cảnh báo', 'status', 'pulse', ['warning', 'error', 'cảnh báo', 'chú ý'],
    path('M10.2 3.8a2 2 0 0 1 3.6 0l8 14.2a2 2 0 0 1-1.8 3H4a2 2 0 0 1-1.8-3Z', true) + path('M12 8v5.5M12 17h.01')],
  ['info', 'Info', 'Thông tin', 'status', 'pop', ['about', 'information', 'thông tin', 'chi tiết'],
    circle(12, 12, 9, true) + path('M12 11v6M12 7.3h.01')],
  ['help', 'Help', 'Trợ giúp', 'status', 'wiggle', ['support', 'question', 'hỗ trợ', 'trợ giúp'],
    circle(12, 12, 9, true) + path('M9 8.5c.4-3.5 6-3.5 6 .2 0 2.5-3 2.3-3 5M12 17h.01')],
  ['loading', 'Loading', 'Đang tải', 'status', 'spin', ['loader', 'spinner', 'loading', 'chờ', 'đang tải'],
    path('M12 3a9 9 0 1 1-9 9M12 3V1M12 3h2')],
  ['refresh', 'Refresh', 'Đồng bộ', 'status', 'spin', ['sync', 'reload', 'làm mới', 'đồng bộ'],
    path('M20.5 9a8.5 8.5 0 0 0-15-3L3 9M3 3v6h6M3.5 15a8.5 8.5 0 0 0 15 3l2.5-3M21 21v-6h-6')],
  ['offline', 'Offline', 'Mất kết nối', 'status', 'wiggle', ['disconnect', 'network', 'mất mạng', 'ngoại tuyến'],
    path('m3 3 18 18M8 5.4a16 16 0 0 1 14 2.1M2 7.5a16 16 0 0 1 2.5-1.4M11.8 9.5a11.5 11.5 0 0 1 7.2 2.3M5 11.8a11.5 11.5 0 0 1 3.3-1.7M8.5 16a5.8 5.8 0 0 1 7 0') + circle(12, 20.5, .65, true)],
  ['lock', 'Lock', 'Khóa', 'status', 'pop', ['locked', 'private', 'khóa', 'riêng tư'],
    rect(4.5, 10, 15, 11.5, 2.5, true) + path('M8 10V6a4 4 0 0 1 8 0v4M12 14.5v3')],

  ['shield', 'Shield', 'Bảo vệ', 'security', 'pulse', ['security', 'safe', 'bảo vệ', 'an toàn'],
    path('m12 2.5 9 3v6c0 4.8-5.5 8.6-9 10.5-3.5-1.9-9-5.7-9-10.5v-6Z', true) + path('m7.5 11.5 3 3 6-6')],
  ['unlock', 'Unlock', 'Mở khóa', 'security', 'bounce', ['unlocked', 'access', 'mở khóa', 'truy cập'],
    rect(4.5, 10, 15, 11.5, 2.5, true) + path('M8 10V6a4 4 0 0 1 7.8-1.2M12 14.5v3')],
  ['key', 'Key', 'Chìa khóa', 'security', 'wiggle', ['password', 'credential', 'chìa khóa', 'mật khẩu'],
    circle(8, 8, 5, true) + path('m11.5 11.5 9 9M16 16l3-3M18.5 18.5l3-3') + circle(6.7, 6.7, .7)],
  ['eye', 'Eye', 'Hiển thị', 'security', 'pulse', ['view', 'visible', 'xem', 'hiện'],
    path('M2 12C6 3 18 3 22 12 18 21 6 21 2 12Z', true) + circle(12, 12, 3.2)],
  ['user-check', 'User check', 'Đã xác thực', 'security', 'pop', ['verified', 'profile', 'xác thực', 'tài khoản'],
    circle(8.5, 7, 3.5, true) + path('M2 21v-2.5A5.5 5.5 0 0 1 7.5 13.5h2A5.5 5.5 0 0 1 15 19v2', true) + path('m16 9 2 2 4-4')],
  ['fingerprint', 'Fingerprint', 'Vân tay', 'security', 'draw', ['biometric', 'identity', 'vân tay', 'sinh trắc'],
    path('M3.5 12v-1a8.5 8.5 0 0 1 17 0v2M6.5 15v-4a5.5 5.5 0 0 1 11 0v4c0 3.5-1 6-2 7M9.5 19v-8a2.5 2.5 0 0 1 5 0v5c0 2.2-.5 4.5-1.5 6M3.5 16v1M6.5 18v3M20.5 17v2')],

  ['grid', 'Grid', 'Bộ sưu tập', 'general', 'pop', ['gallery', 'layout', 'lưới', 'bộ sưu tập'],
    rect(3, 3, 7, 7, 2, true) + rect(14, 3, 7, 7, 2, true) + rect(3, 14, 7, 7, 2, true) + rect(14, 14, 7, 7, 2, true)],
  ['filter', 'Filter', 'Bộ lọc', 'general', 'pop', ['sort', 'funnel', 'lọc', 'phân loại'],
    path('M3 4h18l-7 8v7l-4 2v-9Z', true)],
  ['sliders', 'Sliders', 'Điều chỉnh', 'general', 'draw', ['controls', 'settings', 'thanh trượt', 'điều chỉnh'],
    path('M3 6h4M12 6h9M3 12h10M18 12h3M3 18h4M12 18h9') + circle(9.5, 6, 2.5, true) + circle(15.5, 12, 2.5, true) + circle(9.5, 18, 2.5, true)],
  ['palette', 'Palette', 'Bảng màu', 'general', 'wiggle', ['design', 'color', 'art', 'màu', 'thiết kế'],
    path('M12 2.5A9.5 9.5 0 0 0 12 21.5h1a2 2 0 0 0 1.5-3.4 2.1 2.1 0 0 1 1.6-3.6H18a3.5 3.5 0 0 0 3.5-3.5c0-4.7-4.2-8.5-9.5-8.5Z', true) + circle(7, 9, .8, true) + circle(11, 6.5, .8, true) + circle(16, 8, .8, true) + circle(6.5, 14, .8, true)],
  ['play', 'Play', 'Phát chuyển động', 'general', 'pop', ['animation', 'start', 'play', 'phát', 'chạy'],
    path('M7 3.5 21 12 7 20.5Z', true)],
  ['pause', 'Pause', 'Tạm dừng', 'general', 'pop', ['stop', 'pause', 'dừng', 'tạm dừng'],
    rect(5, 3.5, 4.5, 17, 1.2, true) + rect(14.5, 3.5, 4.5, 17, 1.2, true)],
  ['trash', 'Trash', 'Xóa', 'workspace', 'wiggle', ['delete', 'remove', 'bin', 'xóa', 'thùng rác'],
    path('M5.5 7.5 7 21h10l1.5-13.5', true) + path('M3 6h18M8.5 6V3h7v3M10 11v6M14 11v6')],
  ['copy', 'Copy', 'Sao chép', 'workspace', 'pop', ['duplicate', 'clipboard', 'copy', 'sao chép'],
    rect(8, 8, 13, 13, 2.2, true) + path('M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3')],
  ['clock', 'Clock', 'Thời gian', 'workspace', 'spin', ['time', 'history', 'đồng hồ', 'thời gian'],
    circle(12, 12, 9, true) + path('M12 6v6l4 2.5')],
  ['moon', 'Moon', 'Chế độ tối', 'iot', 'float', ['night', 'dark', 'mặt trăng', 'ban đêm', 'tối'],
    path('M20.5 14.1A9 9 0 0 1 9.9 3.5 9 9 0 1 0 20.5 14.1Z', true)],
  ['monitor', 'Monitor', 'Màn hình', 'dev', 'pop', ['desktop', 'computer', 'máy tính', 'màn hình'],
    rect(2.5, 3, 19, 14, 2, true) + path('M9 17v4M15 17v4M6.5 21h11M2.5 13h19')],
  ['smartphone', 'Smartphone', 'Điện thoại', 'dev', 'wiggle', ['mobile', 'responsive', 'điện thoại', 'di động'],
    rect(6, 2, 12, 20, 2.8, true) + path('M10 5h4M11 18.5h2')],
];

const definitionMap = new Map(definitions.map(([id, name, label, category, animation, tags, geometry, face]) =>
  [id, { id, name, label, category, animation, tags, geometry, face }]));

export const ICONS = definitions.map(([id, name, label, category, animation, tags]) =>
  ({ id, name, label, category, tags, animation }));

const keyframes = {
  pulse: '@keyframes h2t-icon-pulse{0%,100%{transform:scale(1)}40%{transform:scale(1.13)}65%{transform:scale(.97)}}',
  bounce: '@keyframes h2t-icon-bounce{0%,100%{transform:translateY(0) scale(1)}32%{transform:translateY(-2px) scale(1.02)}62%{transform:translateY(.6px) scale(1.07,.94)}82%{transform:translateY(-.4px) scale(.99,1.02)}}',
  wiggle: '@keyframes h2t-icon-wiggle{0%,100%{transform:rotate(0deg)}18%{transform:rotate(-12deg)}38%{transform:rotate(10deg)}58%{transform:rotate(-7deg)}78%{transform:rotate(4deg)}}',
  spin: '@keyframes h2t-icon-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
  draw: '@keyframes h2t-icon-draw{0%{stroke-dashoffset:94;opacity:.25}20%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}',
  float: '@keyframes h2t-icon-float{0%,100%{transform:translateY(0) rotate(0deg)}35%{transform:translateY(-1.7px) rotate(-3deg)}72%{transform:translateY(.5px) rotate(2deg)}}',
  pop: '@keyframes h2t-icon-pop{0%,100%{transform:scale(1)}22%{transform:scale(.76)}58%{transform:scale(1.14)}80%{transform:scale(.97)}}',
  none: '',
};

/** Keyframes for callers who want to compose their own animation classes. */
export const ICON_CSS = Object.values(keyframes).join('\n');

const aliases = {
  'shopping-cart': 'cart', notification: 'bell', droplet: 'water', loader: 'loading',
  success: 'check-circle', error: 'alert', 'file-code': 'code', 'cloud-download': 'download',
  'shopping-bag': 'bag', 'circle-check': 'check-circle', 'trash-2': 'trash', 'x': 'close',
};

let renderCount = 0;
const renderSession = Math.random().toString(36).slice(2, 8);
const escapeXml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));
const numberInRange = (value, fallback, min, max) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
};

/** Accept ordinary CSS colors; reject markup and arbitrary CSS declarations. */
const colorValue = (value, fallback) => {
  if (typeof value !== 'string') return fallback;
  const color = value.trim();
  return /^(?:#[\da-f]{3,4}|#[\da-f]{6}|#[\da-f]{8}|[a-z]{1,24}|(?:rgb|hsl)a?\([\d.,%\s/+\-]+\)|var\(--[a-z\d_-]+\))$/i.test(color) ? color : fallback;
};

/**
 * Render a complete, portable SVG.
 *
 * @param {string} id Icon ID from ICONS.
 * @param {object} options
 * @param {number} [options.size=48] Pixels, 12–512.
 * @param {string} [options.color='#7270f4'] Primary stroke color / currentColor.
 * @param {string} [options.secondary='#c4b5fd'] Fun fill color.
 * @param {number} [options.strokeWidth=1.8] Stroke width on the 24-unit grid.
 * @param {'classic'|'fun'} [options.variant='classic']
 * @param {string} [options.animation='auto'] Preset or the icon's own default.
 * @param {number} [options.duration=900] Milliseconds, 150–12000.
 * @param {boolean} [options.animate=false] Start on insertion.
 * @param {boolean} [options.loop=false] Repeat, unless reduced motion is enabled.
 * @param {'auto'|'hover'} [options.trigger='auto'] Hover takes priority over animate.
 *   Hover mode also responds to a keyboard-focused ancestor (for example a button).
 *   The SVG itself does not add a tab stop; the containing control owns interaction.
 * @param {string} [options.title] Optional accessible label.
 * @param {boolean} [options.decorative=false] Hide from assistive technology.
 * @returns {string} Unknown IDs render the help icon.
 */
export function renderIcon(id, options = {}) {
  const safeOptions = options && typeof options === 'object' ? options : {};
  const definition = definitionMap.get(aliases[id] || id) || definitionMap.get('help');
  const size = numberInRange(safeOptions.size ?? 48, 48, 12, 512);
  const strokeWidth = numberInRange(safeOptions.strokeWidth ?? 1.8, 1.8, .8, 3);
  const duration = numberInRange(safeOptions.duration ?? 900, 900, 150, 12000);
  const color = colorValue(safeOptions.color, '#7270f4');
  const secondary = colorValue(safeOptions.secondary, '#c4b5fd');
  const variant = safeOptions.variant === 'fun' ? 'fun' : 'classic';
  const requested = safeOptions.animation ?? 'auto';
  const animation = requested === 'auto' ? definition.animation : Object.hasOwn(keyframes, requested) ? requested : definition.animation;
  const trigger = safeOptions.trigger === 'hover' ? 'hover' : 'auto';
  const animate = safeOptions.animate === true || trigger === 'hover';
  const loop = safeOptions.loop === true;
  const title = escapeXml(safeOptions.title ?? definition.label);
  const scope = `h2t-i-${renderSession}-${++renderCount}`;
  const selector = `.${scope} .h2t-icon-motion`;
  const motionTarget = trigger === 'hover'
    ? [
      `.${scope}:hover .h2t-icon-motion`,
      `.${scope}:focus-visible .h2t-icon-motion`,
      `.${scope}:focus-within .h2t-icon-motion`,
      `:focus-visible .${scope} .h2t-icon-motion`,
    ].join(',')
    : selector;
  let styles = '';

  if (animate && animation !== 'none') {
    const timing = animation === 'spin' && loop ? 'linear' : 'cubic-bezier(.22,.61,.36,1)';
    const drawSetup = animation === 'draw' ? 'stroke-dasharray:94;stroke-dashoffset:0;' : '';
    styles = `<style>${keyframes[animation]}${selector}{transform-box:fill-box;transform-origin:center;${drawSetup}}${motionTarget}{animation:h2t-icon-${animation} ${duration}ms ${timing} ${loop ? 'infinite' : '1'} both}@media(prefers-reduced-motion:reduce){${selector}{animation:none!important;transform:none!important;stroke-dasharray:none!important;stroke-dashoffset:0!important;opacity:1!important}}</style>`;
  }

  const geometry = definition.geometry.replaceAll('class="h2t-fill"', variant === 'fun' ? `fill="${secondary}" fill-opacity=".62"` : 'fill="none"');
  const backdrop = variant === 'fun' ? `<rect x="1" y="1" width="22" height="22" rx="7.5" fill="${secondary}" opacity=".2"/>` : '';
  let face = '';
  if (variant === 'fun' && definition.face) {
    const [x, y] = definition.face;
    face = `<g stroke-width="1" fill="currentColor"><circle cx="${x - 1.7}" cy="${y}" r=".5" stroke="none"/><circle cx="${x + 1.7}" cy="${y}" r=".5" stroke="none"/><path d="M${x - 1.4} ${y + 1.7}q1.4 1.5 2.8 0" fill="none"/><ellipse cx="${x - 3}" cy="${y + 1.4}" rx=".85" ry=".45" fill="${color}" opacity=".22" stroke="none"/><ellipse cx="${x + 3}" cy="${y + 1.4}" rx=".85" ry=".45" fill="${color}" opacity=".22" stroke="none"/></g>`;
  }

  const accessibility = safeOptions.decorative === true ? 'aria-hidden="true"' : `role="img" aria-label="${title}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" class="h2t-motion-icon ${scope}" data-icon="${definition.id}" data-variant="${variant}" color="${color}" fill="none" ${accessibility} style="overflow:visible;flex-shrink:0">${safeOptions.decorative === true ? '' : `<title>${title}</title>`}${styles}${backdrop}<g class="h2t-icon-motion" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${geometry}${face}</g></svg>`;
}
