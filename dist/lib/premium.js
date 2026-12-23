/**
 * H2T Premium · original rounded outline family, v1.4.0.
 * Continuous curves, paired functional arcs and open counterforms are its signature.
 * Complete geometry and motion travel with the SVG; no runtime dependencies.
 */
const p = d => `<path d="${d}" pathLength="100"/>`;
const c = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" pathLength="100"/>`;
const e = (x,y,rx,ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" pathLength="100"/>`;
const round = (x,y,w,h,r=2) => p(`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`);
// A gentle inflection ties the family together without adding ornamental marks.
const pair = (x,y,w=6,gap=3) => p(`M${x} ${y}C${x+w*.35} ${y-.45} ${x+w*.65} ${y+.45} ${x+w} ${y}M${x} ${y+gap}C${x+w*.35} ${y+gap-.45} ${x+w*.65} ${y+gap+.45} ${x+w} ${y+gap}`);

// [id, English name, Vietnamese label, category, motion, motion label, tags,
// stable semantic base, animated detail, optional motion direction/origin].
const drawings = [
  ['home','Home','Trang chủ','general','trace','Mở nét cửa',['nhà','dashboard','home'],
    p('M3 10.5 9.8 4.4Q12 2.5 14.2 4.4L21 10.5M5 9v9q0 3 3 3h8q3 0 3-3V9'),
    p('M9.5 21v-6q0-2.5 2.5-2.5t2.5 2.5v6')],
  ['search','Search','Tìm kiếm','general','flow','Lướt ánh nhìn',['find','lookup','kính lúp'],
    c(10.25,10.25,6.75)+p('m15.4 15.4 4.3 4.3q1.3 1.3 2.1.5'),
    p('M6.5 9.5q.4-2.7 3.2-3.3M7.2 12.5q.8 1.5 2.5 1.9'),{dx:.8,dy:-.5}],
  ['bell','Bell','Thông báo','general','sway','Nghiêng nhẹ quả chuông',['notification','alert','nhắc việc'],
    p('M5.5 14.5C7 12.5 5.5 6 10 4.7q2-1 4 0c4.5 1.3 3 7.8 4.5 9.8l1 1.5q1 2-1.5 2H6q-2.5 0-1.5-2ZM12 3v1'),
    p('M9.5 20q2.5 2 5 0M9.5 14q2.5 1 5 0'),{origin:'12px 6px',sway:4}],
  ['settings','Settings','Cài đặt','general','turn','Xoay lõi điều chỉnh',['gear','options','tùy chỉnh'],
    p('M10 3h4l.7 2.4q.8.3 1.5.9l2.4-.6 2 3.5-1.7 1.8q.2 1 0 2l1.7 1.8-2 3.5-2.4-.6q-.7.6-1.5.9L14 21h-4l-.7-2.4q-.8-.3-1.5-.9l-2.4.6-2-3.5L5.1 13q-.2-1 0-2L3.4 9.2l2-3.5 2.4.6q.7-.6 1.5-.9Z'),
    c(12,12,3.4)+p('M10.5 10q1.5-1 3 0M10.5 14q1.5 1 3 0'),{angle:35}],
  ['menu','Menu','Danh mục','general','flow','Lướt hàng điều hướng',['navigation','list','danh sách'],
    p('M4 6.5h1M4 12h1M4 17.5h1'),
    p('M9 6.5q5-.8 11 0M9 12h8M9 17.5q5 .8 11 0'),{dx:1,dy:0}],
  ['plus','Plus','Thêm mới','general','trace','Nối dấu thêm',['add','new','tạo mới','cộng'],
    p('M7 3.5H6q-2.5 0-2.5 2.5v1M17 20.5h1q2.5 0 2.5-2.5v-1'),
    p('M12 6.5v11M6.5 12h11')],
  ['grid','Grid','Tổng quan','general','flow','Dịch ô tổng quan',['layout','dashboard','bố cục','lưới'],
    round(3,3,7,7,2.2)+round(14,14,7,7,2.2),
    round(14,3,7,7,2.2)+round(3,14,7,7,2.2),{dx:.4,dy:-.6}],
  ['filter','Filter','Bộ lọc','general','flow','Đưa nội dung qua lọc',['funnel','lọc','filter'],
    p('M5 4h14q2 0 .8 1.8L14 13v5.2q0 .8-.7 1.2L10 21v-8L4.2 5.8Q3 4 5 4Z'),
    p('M8 7q4 1 8 0M10 10q2 .7 4 0'),{dx:0,dy:.8}],
  ['sliders','Sliders','Tùy chỉnh','general','flow','Trượt lõi điều khiển',['controls','tùy chọn','thanh trượt'],
    p('M3 6h3M11 6h10M3 12h10M18 12h3M3 18h3M11 18h10'),
    round(6,3.7,5,4.6,2.3)+round(13,9.7,5,4.6,2.3)+round(6,15.7,5,4.6,2.3),{dx:1,dy:0}],
  ['globe','Globe','Quốc tế','general','trace','Nối những kinh tuyến',['world','language','web','ngôn ngữ'],
    c(12,12,8.5)+p('M3.5 12h17'),
    p('M12 3.5c-5.7 3.3-5.7 13.7 0 17M12 3.5c5.7 3.3 5.7 13.7 0 17M5 7.5q7 2.5 14 0M5 16.5q7-2.5 14 0')],

  ['folder','Folder','Thư mục','workspace','flow','Lướt nếp thư mục',['directory','files','tệp','folder'],
    p('M3 9V6q0-2 2-2h3.3q1.2 0 2 1l1.4 1.5q.5.5 1.3.5h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2Z'),
    p('M3 10q5.5-1 10 0h8')+pair(7,14,6,3),{dx:0,dy:-.75}],
  ['file','File','Tài liệu','workspace','trace','Viết hai dòng nội dung',['document','page','văn bản','tệp'],
    p('M8 3h6.2q.8 0 1.4.6l2.8 2.8q.6.6.6 1.4V18q0 3-3 3H8q-3 0-3-3V6q0-3 3-3ZM14 3v3q0 2 2 2h3'),
    pair(8.5,12,7,4)],
  ['calendar','Calendar','Lịch hẹn','workspace','trace','Đánh dấu ngày hẹn',['date','schedule','ngày đặt','nhắc việc'],
    round(3.5,5,17,16,3)+p('M7.5 3v4M16.5 3v4M3.5 10h17'),
    pair(7.5,14,3,3.5)+pair(14.5,14,2,3.5)],
  ['clipboard','Clipboard','Công việc','workspace','trace','Ghi nhận công việc',['task','todo','checklist','việc cần làm'],
    p('M8 5H7q-3 0-3 3v10q0 3 3 3h10q3 0 3-3V8q0-3-3-3h-1')+round(8,2.8,8,4.4,2.2),
    pair(8,12,8,4)],
  ['edit','Edit','Chỉnh sửa','workspace','flow','Đưa nét bút xuống',['pencil','write','sửa','viết'],
    p('M4 21h8q4 0 8-.6'),
    p('m5 13.5 9.7-9.7q1.5-1.5 3 0l1.5 1.5q1.5 1.5 0 3L9.5 18q-.5.5-1.3.7l-4.2.8.8-4.7q.1-.8.7-1.3ZM13 5.5l5.5 5.5M5.2 14.1l4.7 4.2'),{dx:.6,dy:.6}],
  ['mail','Mail','Hộp thư','workspace','sway','Mở nếp thư',['email','inbox','thư','message'],
    round(3,5,18,14,3)+p('M4 17l5-4M20 17l-5-4'),
    p('m4 7 5.5 4.2q2.5 2 5 0L20 7'),{origin:'12px 7px',sway:3}],
  ['users','Users','Thành viên','workspace','flow','Kết nối thành viên',['team','people','account','người dùng','nhóm'],
    p('M3.5 20c0-4.7 2.1-7 6.5-7s6.5 2.3 6.5 7M17 13.8q3.5.8 3.5 5.7'),
    c(10,6.5,3.5)+p('M17 3.5a3.5 3.5 0 0 1 0 6.5'),{dx:0,dy:-.6}],
  ['clock','Clock','Thời gian','workspace','turn','Tiến một nhịp kim',['time','giờ','lịch'],
    c(12,12,8.5)+p('M12 3.5v1M3.5 12h1'),
    p('M12 7.5v4q0 .5.5.8l3.5 2.2'),{angle:24}],

  ['cart','Cart','Giỏ hàng','commerce','flow','Đưa hàng vào giỏ',['shopping','basket','mua sắm','giỏ'],
    p('M3 4h1.5q1.2 0 1.5 1.5l1.5 9q.3 1.5 2 1.5h8q1.5 0 1.8-1.5L21 7H6.5M8.5 16l-.7 1.5q-.7 1.5 1 1.5H19')+c(9,21,.6)+c(18,21,.6),
    pair(10,10,6,3),{dx:.6,dy:0}],
  ['bag','Bag','Túi mua sắm','commerce','sway','Nâng quai túi mềm',['shopping','purchase','mua hàng','túi'],
    p('M7 7h10q2 0 2.2 2l1 9.5Q20.5 21 18 21H6q-2.5 0-2.2-2.5l1-9.5Q5 7 7 7Z')+pair(8.5,14,7,3),
    p('M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8'),{origin:'12px 9px',sway:4}],
  ['package','Package','Kiện hàng','commerce','trace','Khép nếp đóng gói',['box','delivery','đóng gói','giao hàng'],
    p('m4.5 6 6-2.5q1.5-.6 3 0l6 2.5q1.5.6 1.5 2v8q0 1.5-1.5 2.1l-6 2.5q-1.5.6-3 0l-6-2.5Q3 17.5 3 16V8q0-1.4 1.5-2Zm-.7 1.2 7 3q1.2.5 2.4 0l7-3M12 10.5V21'),
    p('M8 4.5 16 8v4M6 13l3 1.2M6 16l3 1.2')],
  ['truck','Truck','Giao hàng','commerce','flow','Lướt kiện hàng',['shipping','delivery','vận chuyển','xe tải'],
    p('M4 5h8q2 0 2 2v11H4q-1 0-1-1V6q0-1 1-1ZM14 9h3q1 0 1.6.8l2 2.7q.4.6.4 1.5v3q0 1-1 1h-6M15 13h5')+c(7,18,2.5)+c(18,18,2.5),
    pair(6,9,5,3),{dx:1,dy:0}],
  ['receipt','Receipt','Đơn hàng','commerce','trace','Điền nội dung đơn',['order','bill','biên lai','phiếu đặt'],
    p('M8 3h8q3 0 3 3v14q0 1-1 .5l-2-1-3 1q-1 .5-2 0l-3-1-2 1Q5 21 5 20V6q0-3 3-3Z'),
    pair(8,8,8,4)+p('M8 16q2.5-.4 5 0')],
  ['store','Store','Cửa hàng','commerce','sway','Mở mái cửa hàng',['shop','market','bán hàng','dịch vụ số'],
    p('M5 11v7q0 3 3 3h8q3 0 3-3v-7M10 21v-5q0-2 2-2h2q2 0 2 2v5'),
    p('M5.5 3h13l2 5q.8 3-2 3-2 0-2-2 0 2-2.3 2T12 9q0 2-2.3 2T7.5 9q0 2-2 2-2.8 0-2-3ZM8 3l-.5 6M16 3l.5 6'),{origin:'12px 3px',sway:2}],

  ['wallet','Wallet','Ví điện tử','finance','flow','Lướt nắp ví',['money','balance','số dư','ví'],
    p('M20 8V5q0-2-2-1.7L6 5Q3 5.4 3 8v9q0 3 3 3h12q3 0 3-3V10q0-2-2-2H6Q3 8 3 6.8')+pair(7,12,5,3),
    p('M21 11h-4q-2.5 0-2.5 2.5T17 16h4M17.5 13.5h.5'),{dx:.8,dy:0}],
  ['credit-card','Credit card','Thẻ thanh toán','finance','trace','Đọc nét trên thẻ',['payment','bank card','thẻ','thanh toán'],
    round(2.5,5,19,14,3.2)+p('M2.5 9.5h19'),
    pair(6,13.5,5,2.5)+p('M16 15.5h2')],
  ['chart','Chart','Thống kê','finance','trace','Nối đường tăng trưởng',['analytics','revenue','biểu đồ','doanh thu'],
    p('M3.5 4v13.5q0 3 3 3H21M7 17v-2M12 17v-4M17 17v-7'),
    p('M6.5 12.5c2 0 2-4 4.5-4s2 2 4 2 3-4.5 6-5.5M17.5 4.8 21 5l-.5 3.5')],
  ['bank','Bank','Ngân hàng','finance','trace','Nối hàng cột',['banking','transfer','chuyển khoản','ngân hàng'],
    p('M4 8h16q1 0 .2-.6l-7-4q-1.2-.7-2.4 0l-7 4Q3 8 4 8ZM3.5 21h17M5 18.5h14'),
    p('M7 11v5M12 11v5M17 11v5')],
  ['qr-code','QR code','Mã QR','finance','flow','Lướt vùng quét',['vietqr','scan','quét mã','thanh toán'],
    round(3,3,6.5,6.5,1.8)+round(14.5,3,6.5,6.5,1.8)+round(3,14.5,6.5,6.5,1.8),
    p('M14.5 14.5h3v3H21V21h-3M12 3v2M3 12h2M12 19v2M14.5 21v-2M21 12v2'),{dx:0,dy:.5}],
  ['invoice','Invoice','Hóa đơn','finance','trace','Ghi dòng hóa đơn',['billing','bill','kế toán','hóa đơn'],
    p('M8 3h7q1 0 1.7.7l1.6 1.6Q19 6 19 7v11q0 3-3 3H8q-3 0-3-3V6q0-3 3-3M14 3v3q0 2 2 2h3'),
    pair(8,11.5,8,5)+p('M8 14h2M14 14h2')],

  ['chef','Chef','Đầu bếp','food','sway','Nghiêng nếp mũ bếp',['cook','kitchen','bếp','đầu bếp'],
    p('M6 15v3.5Q6 21 8.5 21h7q2.5 0 2.5-2.5V15M6 17h12'),
    p('M6 15v-3c-4.8 0-5.1-6.6-.5-7.2 1.3-3.7 6.5-3.7 7.5-1.3 3-1.2 5.5.4 5.5 3 4 .3 3.5 5.5-.5 5.5v3M9 10q1 2 1 4M15 10q-1 2-1 4'),{origin:'12px 16px',sway:2.5}],
  ['rice','Rice','Cơm tấm','food','flow','Lướt hai làn hơi',['meal','restaurant','cơm','cơm tấm ông mập'],
    p('M3.5 12h17c-.5 5.5-3.7 8-8.5 8s-8-2.5-8.5-8ZM5.5 12q-.5-3 2.5-3.5 1-4 4-2.5 3-1.5 4 2.5 3 .5 2.5 3.5M8.5 22h7'),
    p('M8.5 5q-1-1.2.3-2.5M15.5 5q-1-1.2.3-2.5'),{dx:.3,dy:-.9}],
  ['cooking','Cooking','Chế biến','food','flow','Lướt hơi nóng',['pan','cook','chảo','nấu ăn'],
    p('M3.5 10h13v4q0 6-6.5 6t-6.5-6ZM16.5 12H21M4 13h12'),
    p('M7 7q-1.6-1.8 0-3.5M12.5 7q-1.6-1.8 0-3.5'),{dx:.3,dy:-1}],
  ['utensils','Utensils','Dụng cụ ăn','food','trace','Đặt bộ dao nĩa',['fork','knife','restaurant','dao nĩa','ăn uống'],
    p('M7 10.5V21M18 13v8'),
    p('M3.5 3v4q0 3.5 3.5 3.5t3.5-3.5V3M7 3v4.5M18 3q-5 3.5-4.5 8.5.2 1.5 1.5 1.5h3Z')],
  ['coffee','Coffee','Cà phê','food','flow','Nâng hai làn hơi',['cafe','cup','cà phê','ly'],
    p('M4 9h12v5q0 5-6 5t-6-5ZM16 10h2a3 3 0 0 1 0 6h-2M3 21.5q7 1 14 0'),
    p('M7.5 6q-1.5-1.5 0-3M12.5 6q-1.5-1.5 0-3'),{dx:.35,dy:-1}],
  ['timer','Timer','Hẹn giờ','food','turn','Tiến nhịp hẹn giờ',['time','cooking','đếm giờ','hẹn giờ'],
    c(12,13.5,7.5)+p('M9.5 2.5h5M12 2.5V6M17.5 7.5l2-2'),
    p('M12 9v4q0 .5.5.7l2.5 1.3M6 13.5h1'),{origin:'12px 13.5px',angle:28}],

  ['leaf','Leaf','Chiếc lá','iot','sway','Nghiêng theo gân lá',['green','nature','lá','xanh','cây'],
    p('M5 17c-4-4.5-.5-11 5.5-11.5C15 5 18.5 5.5 21 3c1 8-1.5 15.5-9 16'),
    p('M3 21C6.5 15 12 12 17 8M8.5 15q-.5-3 1-5M8.5 15q3.5.5 6-1'),{origin:'5px 19px',sway:3.5}],
  ['water','Water','Giọt nước','iot','flow','Lướt hai gợn nước',['droplet','humidity','độ ẩm','tưới','nước'],
    p('M12 3c-1.7 3.8-7 7.8-7 12a7 7 0 0 0 14 0c0-4.2-5.3-8.2-7-12Z'),
    p('M8 14q2 1 4 0t4 0M8 17q2 1 4 0t4 0'),{dx:.55,dy:-.25}],
  ['plant','Plant','Chậu cây','iot','sway','Nghiêng mầm cây',['garden','grow','chậu','cây','mầm'],
    p('M6 15h12l-1.2 4.1Q16.3 21 14.5 21h-5q-1.8 0-2.3-1.9ZM7 17.5q5 1 10 0'),
    p('M12 15V9M12 10C6 11 3.5 7.5 3.5 3.5 8 3 12 5 12 10ZM12 12c-.5-5.5 3-8.5 8.5-8.5C21 8 18 12.5 12 12Z'),{origin:'12px 15px',sway:3}],
  ['wifi','Wi-Fi','Kết nối Wi-Fi','iot','trace','Nối hai vòng sóng',['wireless','network','mạng','kết nối'],
    c(12,19,.75),
    p('M3.5 7.5q8.5-7 17 0M6.5 11.5q5.5-4.5 11 0M9.5 15.3q2.5-2 5 0')],
  ['power','Power','Nguồn điện','iot','trace','Khép vòng nguồn',['on','off','bật','tắt','nguồn'],
    p('M7 5.5a8.5 8.5 0 1 0 10 0'),
    p('M12 3v8M9 3.5v3')],
  ['plug','Plug','Ổ cắm','iot','flow','Khớp chân cắm',['electric','socket','điện','ổ cắm'],
    p('M6 9h12v3q0 6-6 6t-6-6ZM4.5 9h15M12 18v3.5'),
    p('M9 3.5V9M15 3.5V9'),{dx:0,dy:.8}],
  ['thermometer','Thermometer','Nhiệt độ','iot','flow','Đọc cột nhiệt',['temperature','heat','cảm biến','nhiệt'],
    p('M8 13.7V5.5a3 3 0 0 1 6 0v8.2a4.5 4.5 0 1 1-6 0ZM18 6q1.5-.4 3 0M18 10q1.5-.4 3 0'),
    p('M11 8v10')+c(11,18,1),{dx:0,dy:-.5}],
  ['lightbulb','Light bulb','Đèn thông minh','iot','trace','Nối dây tóc',['idea','light','đèn','ý tưởng'],
    p('M8.5 17c0-3-3.5-3.3-3.5-7a7 7 0 0 1 14 0c0 3.7-3.5 4-3.5 7ZM8.5 17h7M9 20h6M10.5 22h3'),
    p('M9 9q0 3 3 3t3-3M12 12v5')],

  ['code','Code','Mã nguồn','dev','sway','Mở nét ngoặc',['coding','developer','lập trình','code'],
    p('M14 3 10 21'),
    p('m7 7-3.5 3.5q-1.5 1.5 0 3L7 17M17 7l3.5 3.5q1.5 1.5 0 3L17 17'),{sway:2.5}],
  ['terminal','Terminal','Dòng lệnh','dev','trace','Viết lệnh và con trỏ',['cli','console','shell','dòng lệnh'],
    round(3,4,18,16,3)+p('M3 8.5h18M6 6.2h.5M8.5 6.2H9'),
    p('m7 11.5 2 1.5q1.2 1 0 2L7 16.5M13 15q2-.4 4 0M13 17q2-.4 4 0')],
  ['branch','Branch','Nhánh Git','dev','trace','Nối nhánh mềm',['git','version','nhánh','phiên bản'],
    c(6,5,2.5)+c(6,19,2.5)+c(18,5,2.5),
    p('M6 7.5v9M18 7.5c0 6.5-12 2-12 9M9 10.5q2 .5 4 0')],
  ['database','Database','Cơ sở dữ liệu','dev','flow','Lướt tầng dữ liệu',['data','storage','database','dữ liệu'],
    e(12,5.5,8.5,3)+p('M3.5 5.5v12.8q0 3.2 8.5 3.2t8.5-3.2V5.5'),
    p('M3.5 10q0 3.2 8.5 3.2t8.5-3.2M3.5 14.5q0 3.2 8.5 3.2t8.5-3.2'),{dx:0,dy:.5}],
  ['server','Server','Máy chủ','dev','trace','Đọc khe máy chủ',['host','rack','máy chủ','hạ tầng'],
    round(3.5,3,17,18,3)+p('M3.5 9h17M3.5 15h17'),
    pair(7,6,3,6)+p('M7 18q1.5-.3 3 0M16 6h.5M16 12h.5M16 18h.5')],
  ['cloud','Cloud','Đám mây','dev','flow','Lướt dòng dữ liệu',['online','sync','lưu trữ','đồng bộ'],
    p('M6 19c-5 0-5.7-7.5-.5-8.5C5 4.2 14 1.6 17.5 8 24 7.5 25 19 18 19Z'),
    pair(9,12.5,6,3),{dx:.75,dy:0}],
  ['upload','Upload','Tải lên','dev','flow','Đưa tệp lên nhẹ',['send','file','upload','tải lên'],
    p('M3.5 15.5V18q0 3 3 3h11q3 0 3-3v-2.5M8 18q4-.6 8 0'),
    p('M12 15V4m-4 4 3-3q1-1 2 0l3 3'),{dx:0,dy:-1}],
  ['download','Download','Tải xuống','dev','flow','Đưa tệp vào khay',['save','file','download','tải xuống'],
    p('M3.5 15.5V18q0 3 3 3h11q3 0 3-3v-2.5M8 18q4-.6 8 0'),
    p('M12 3v11m-4-4 3 3q1 1 2 0l3-3'),{dx:0,dy:1}],

  ['check','Check','Hoàn tất','status','trace','Nối nét xác nhận',['done','success','đúng','xong'],
    p('M7 4H6Q3 4 3 7M17 20h1q3 0 3-3'),
    p('m5 12.5 3.5 3.7q1.5 1.5 3-.2L20 6')],
  ['check-circle','Check circle','Đã xác nhận','status','trace','Xác nhận trong vòng',['success','approved','thành công','xác nhận'],
    p('M20.5 10a8.5 8.5 0 1 1-5-5.8'),
    p('m7.5 11.5 2.4 2.5q1.1 1.2 2.2-.1L20 5.5')],
  ['alert','Alert','Cần xử lý','status','trace','Hiện dấu cần kiểm tra',['error','warning','lỗi','cảnh báo'],
    p('M10 4.5q2-3 4 0l7 13q1.5 3-2 3H5q-3.5 0-2-3Z'),
    p('M12 9v4.5M12 17h.01')],
  ['loading','Loading','Đang xử lý','status','turn','Quay trong thời gian xử lý',['loader','pending','đang tải','chờ'],
    c(12,12,1.6),
    p('M12 3.5a8.5 8.5 0 0 1 8.5 8.5M12 20.5A8.5 8.5 0 0 1 3.5 12'),{angle:360,continuous:true}],
  ['refresh','Refresh','Đồng bộ','status','turn','Khép vòng đồng bộ',['sync','reload','làm mới','đồng bộ'],
    pair(10,10.5,4,3),
    p('M20 8a8.5 8.5 0 0 0-14-2L3 9m0-4v3q0 1 1 1h3M4 16a8.5 8.5 0 0 0 14 2l3-3m0 4v-3q0-1-1-1h-3'),{angle:18}],

  ['shield','Shield','Bảo vệ','security','trace','Nối nét bảo vệ',['security','protect','bảo mật','lá chắn'],
    p('M12 3q3.5 2.5 8 3v5.5c0 4.6-3.5 7.4-8 9.5-4.5-2.1-8-4.9-8-9.5V6q4.5-.5 8-3Z'),
    p('M9 8.5v7M15 8.5v7M9 12q3-1 6 0')],
  ['lock','Lock','Khóa truy cập','security','flow','Khớp càng khóa',['password','private','khóa','riêng tư'],
    round(5,10,14,11,3)+pair(10,14,4,3),
    p('M8 10V7a4 4 0 0 1 8 0v3'),{dx:0,dy:.7}],
  ['key','Key','Chìa khóa','security','turn','Xoay lõi chìa',['access','credential','chìa','truy cập'],
    p('M14 11.5a5.5 5.5 0 1 0-4.5-4.5L3 13.5V18q0 1 1 1h3v-3h3v-3Z'),
    c(15.5,6.5,1.5)+p('M4.5 16.5 6 18'),{origin:'15.5px 6.5px',angle:25}],

  ['h2t-mark','H2T Mark','Dấu H2T','general','trace','Nối đường cong H2T',['brand','logo','monogram','nhận diện','h2t'],
    p('M2.5 6.5v11M7 6.5v11M17 6.5h4.5M19.25 6.5v11'),
    p('M2.5 12q2.25-1 4.5 0M10 8q0-2 2.3-2t2.2 2.5c0 2.5-4.5 4-4.5 6.5v2.5h5')],
  ['workflow','Workflow','Luồng công việc','dev','trace','Nối các bước xử lý',['automation','pipeline','tự động hóa','quy trình'],
    round(3,3,6,6,2)+round(15,15,6,6,2)+round(3,15,6,6,2),
    p('M9 6h5q4 0 4 4v5M6 9v6M9 18h6')],
  ['sensor','Sensor','Cảm biến','iot','flow','Lướt tín hiệu cảm biến',['esp32','device','đo','độ ẩm','thiết bị'],
    round(6,6,12,12,3)+p('M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3'),
    p('M9 10q3-1.2 6 0M9 14q3-1.2 6 0'),{dx:.4,dy:-.4}],
  ['order-ready','Order ready','Đơn sẵn sàng','food','trace','Xác nhận khay bàn giao',['order','ready','bàn giao','lên món','đơn hàng'],
    p('M3 17h18M5 17v-2a7 7 0 0 1 6-6.9M3 20q9 2 18 0M12 5V3'),
    p('m12 9 2.2 2.3q.8.9 1.6 0L21 5')],
];

export const PREMIUM_ANIMATIONS = Object.freeze([
  {id:'auto',label:'Theo thiết kế'},
  {id:'flow',label:'Lướt mềm'},
  {id:'sway',label:'Nghiêng nhẹ'},
  {id:'turn',label:'Xoay uyển chuyển'},
  {id:'trace',label:'Nối nét cong'},
  {id:'none',label:'Tĩnh'},
].map(Object.freeze));

const definitions = new Map(drawings.map(([id,name,label,category,animation,motionLabel,tags,base,detail,movement={}]) =>
  [id,{id,name,label,category,animation,motionLabel,tags,base,detail,movement}]));
export const PREMIUM_ICONS = Object.freeze(drawings.map(([id,name,label,category,animation,motionLabel,tags]) =>
  Object.freeze({id,name,label,category,animation,motionLabel,tags:Object.freeze([...tags,'premium','mềm mại','h2t'])})));

const animationIds = new Set(PREMIUM_ANIMATIONS.map(animation => animation.id));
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
 * Complete standalone SVG, with a stable silhouette and one animated detail.
 * size:12..512; strokeWidth:.8..3; duration:200..2400ms; default size48, stroke1.65.
 * animate:false (default) and animation:'none' remain still, including on hover.
 * Hover also responds to keyboard focus on an enclosing real button or link.
 * loop:true is explicit playground/loading behavior; normal motion plays once.
 */
export function renderPremiumIcon(id, options = {}) {
  const drawing = definitions.get(id);
  if (!drawing) throw new RangeError(`Unknown H2T Premium icon: ${String(id)}`);
  const o = options && typeof options === 'object' ? options : {};
  const size = number(o.size ?? 48,48,12,512);
  const strokeWidth = number(o.strokeWidth ?? 1.65,1.65,.8,3);
  const duration = number(o.duration ?? 800,800,200,2400);
  const requested = animationIds.has(o.animation) ? o.animation : 'auto';
  const animation = requested === 'auto' ? drawing.animation : requested;
  const animate = o.animate === true && animation !== 'none';
  const loop = o.loop === true;
  const trigger = o.trigger === 'hover' ? 'hover' : 'auto';
  const label = xml(o.title ?? `H2T Premium · ${drawing.label}`);
  const scope = `h2tprem-${session}-${++count}`;
  const root = `.${scope}`;
  const detail = `${root} .h2t-premium-detail`;
  const moving = animation === 'trace' ? `${detail}>*` : detail;
  const animationName = `${scope}-${animation}`;
  const css = [];
  if (animate) {
    const movement = drawing.movement;
    const origin = movement.origin || '12px 12px';
    const dx = movement.dx ?? .5;
    const dy = movement.dy ?? -.6;
    const angle = movement.angle ?? 24;
    const sway = movement.sway ?? 3;
    const keyframes = {
      flow:`0%,100%{transform:translate(0,0)}35%{transform:translate(${dx*.6}px,${dy*.35}px)}60%{transform:translate(${dx}px,${dy}px)}85%{transform:translate(${dx*.18}px,${dy*.3}px)}`,
      sway:`0%,100%{transform:rotate(0deg)}40%{transform:rotate(${sway}deg)}72%{transform:rotate(${-sway*.25}deg)}`,
      turn:movement.continuous ? 'from{transform:rotate(0deg)}to{transform:rotate(360deg)}' : `0%,100%{transform:rotate(0deg)}52%{transform:rotate(${angle}deg)}86%{transform:rotate(${angle*.08}deg)}`,
      trace:'0%{stroke-dashoffset:36;opacity:.72}65%{opacity:1}100%{stroke-dashoffset:0;opacity:1}',
    };
    css.push(`@keyframes ${animationName}{${keyframes[animation]}}`);
    css.push(`${detail}{transform-box:view-box;transform-origin:${origin}}`);
    if(animation === 'trace') css.push(`${moving}{stroke-dasharray:100;stroke-dashoffset:0}`);
    const selectors = [`${root}:hover`,`${root}:focus-visible`,`${root}:focus-within`,`:focus-visible ${root}`,`${root}.h2t-preview-playing`];
    const target = trigger === 'hover' ? selectors.map(selector => `${selector} .h2t-premium-detail${animation==='trace'?'>*':''}`).join(',') : moving;
    const timing = animation === 'turn' && movement.continuous ? 'linear' : 'cubic-bezier(.22,1,.36,1)';
    css.push(`${target}{animation:${animationName} ${duration}ms ${timing} ${loop?'infinite':'1'} both}`);
  }
  css.push(`@media(prefers-reduced-motion:reduce){${detail},${detail}>*{animation:none!important;transform:none!important;stroke-dasharray:none!important;stroke-dashoffset:0!important;opacity:1!important}}`);
  const accessibility = o.decorative===true ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${label}" focusable="false"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" class="h2t-premium ${scope}" data-icon="${drawing.id}" data-variant="premium" data-motion="${animation}" color="${colorValue(o.color)}" fill="none" ${accessibility} style="overflow:visible;flex-shrink:0">${o.decorative===true?'':`<title>${label}</title>`}<style>${css.join('')}</style><g stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"><g class="h2t-premium-base">${drawing.base}</g><g class="h2t-premium-detail">${drawing.detail}</g></g></svg>`;
}

/** Mount into a real DOM element; validate before replacing existing content. */
export function mountPremiumIcon(element, id = 'h2t-mark', options = {}) {
  if (!element || typeof element.replaceChildren !== 'function' || !element.ownerDocument) throw new TypeError('Pass a DOM element to mountPremiumIcon.');
  let currentId = id;
  let current = options && typeof options === 'object' ? {...options} : {};
  let destroyed = false;
  function apply(nextId,nextOptions) {
    if(destroyed) throw new Error('This H2T Premium icon was destroyed. Mount a new instance.');
    const svg = renderPremiumIcon(nextId,nextOptions);
    const Parser = element.ownerDocument.defaultView?.DOMParser || globalThis.DOMParser;
    if(!Parser) throw new Error('mountPremiumIcon requires a browser DOMParser.');
    const document = new Parser().parseFromString(svg,'image/svg+xml');
    if(document.querySelector('parsererror')) throw new Error('Invalid H2T Premium SVG output.');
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
