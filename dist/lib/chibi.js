/** H2T Motion Studio · original, dependency-free vector characters. */
export const CHARACTERS = [
  { id: 'buddy', name: 'H2T Buddy', role: 'Người bạn đồng hành', color: '#8B78E6', description: 'Một lời chào nhỏ, một ngày thật vui. Buddy luôn sẵn sàng đồng hành cùng bạn.' },
  { id: 'luna', name: 'H2T Luna', role: 'Cô nàng sáng tạo', color: '#AA83E7', description: 'Thông minh, tò mò và mê những ý tưởng mới. Luna dành cho góc làm việc và lập trình.' },
  { id: 'bot', name: 'H2T Bot', role: 'Trợ lý tí hon', color: '#8A80E7', description: 'Robot nhỏ với trái tim lớn. Chuyên gia tự động hóa, đồng bộ và kết nối.' },
  { id: 'mam', name: 'H2T Mầm', role: 'Người bạn xanh', color: '#63B995', description: 'Một mầm cây biết quan tâm. Người bạn của khu vườn, cảm biến và những thói quen tốt.' },
  { id: 'map', name: 'H2T Mập', role: 'Bếp trưởng vui vẻ', color: '#F3A073', description: 'Đầu bếp ấm áp cho gian bếp, đơn hàng và những bữa cơm đầy yêu thương.' },
  { id: 'miu', name: 'H2T Miu', role: 'Mèo nhỏ tinh nghịch', color: '#EDB06D', description: 'Một chút nghịch ngợm, một chút đáng yêu. Miu biến những khoảnh khắc nhỏ thành niềm vui.' },
];

export const CHIBI_STATES = [
  { id: 'welcome', label: 'Chào mừng', description: 'Một cái vẫy tay làm quen.' },
  { id: 'happy', label: 'Vui vẻ', description: 'Một ngày thật nhiều niềm vui.' },
  { id: 'success', label: 'Thành công', description: 'Hoàn tất rồi, tuyệt lắm!' },
  { id: 'loading', label: 'Đang tải', description: 'Chờ một chút, sắp xong rồi.' },
  { id: 'empty', label: 'Chưa có dữ liệu', description: 'Bắt đầu với điều đầu tiên nhé.' },
  { id: 'error', label: 'Có lỗi', description: 'Có một chút trục trặc cần xử lý.' },
  { id: 'offline', label: 'Mất kết nối', description: 'Đang chờ kết nối trở lại.' },
  { id: 'thinking', label: 'Suy nghĩ', description: 'Để mình nghĩ thêm một chút.' },
  { id: 'sleep', label: 'Nghỉ ngơi', description: 'Nạp năng lượng cho ý tưởng mới.' },
  { id: 'warning', label: 'Chú ý', description: 'Có điều bạn cần kiểm tra.' },
  { id: 'working', label: 'Làm việc', description: 'Tập trung tạo nên điều tuyệt vời.' },
  { id: 'celebrate', label: 'Ăn mừng', description: 'Một cột mốc mới, cùng ăn mừng!' },
];

// Exported SVGs may be pasted together after being made in different sessions.
// Keep their CSS/keyframes independent even when each session starts at 1.
const session = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
let instance = 0;
const INK = '#40374F';
const SKIN = '#FFDBC4';
const escapeXML = value => String(value).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[s]));
const number = (value, fallback, min, max) => Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Number(value))) : fallback;
const color = (value, fallback) => typeof value === 'string' && /^(#[0-9a-fA-F]{3,4}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8})$/.test(value) ? value : fallback;
const line = (d, stroke = INK, width = 2.8, attrs = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const shape = (d, fill, attrs = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" ${attrs}/>`;

function eyes(state, robot = false) {
  const ink = robot ? '#D8FFF2' : INK;
  if (['happy', 'success', 'celebrate'].includes(state)) return line('M72 83q8-12 16 0M112 83q8-12 16 0', ink, robot ? 4.3 : 3.2);
  if (state === 'sleep') return line('M72 83q8 7 16 0M112 83q8 7 16 0', ink, 3.1);
  if (state === 'error') return line('m74 75 10 10m0-10-10 10m42-10 10 10m0-10-10 10', ink, 3.1);
  if (state === 'thinking') return `<g class="h2tc-eyes"><ellipse cx="82" cy="78" rx="4.2" ry="6.2" fill="${ink}"/><ellipse cx="122" cy="78" rx="4.2" ry="6.2" fill="${ink}"/></g>` + line('m72 69 12-2m30 3 10 1', ink, 2.4);
  if (['empty', 'offline'].includes(state)) return `<g class="h2tc-eyes"><ellipse cx="80" cy="83" rx="4.3" ry="6.3" fill="${ink}"/><ellipse cx="120" cy="83" rx="4.3" ry="6.3" fill="${ink}"/></g>` + line('m72 71 12 3m32 0 12-3', ink, 2.2);
  if (state === 'warning') return `<g class="h2tc-eyes"><ellipse cx="80" cy="80" rx="4.5" ry="7" fill="${ink}"/><ellipse cx="120" cy="80" rx="4.5" ry="7" fill="${ink}"/></g>`;
  return `<g class="h2tc-eyes"><ellipse cx="80" cy="81" rx="4.2" ry="6" fill="${ink}"/><ellipse cx="120" cy="81" rx="4.2" ry="6" fill="${ink}"/>${!robot ? '<circle cx="81.2" cy="79" r="1.3" fill="#FFF8EE"/><circle cx="121.2" cy="79" r="1.3" fill="#FFF8EE"/>' : ''}</g>`;
}

function mouth(state, robot = false, cat = false) {
  const ink = robot ? '#D8FFF2' : INK;
  if (['happy', 'success', 'celebrate'].includes(state)) return `<path d="M89 95q11 1 22 0c-1 17-21 17-22 0Z" fill="${robot ? '#E6FFF6' : '#A55A72'}" stroke="${ink}" stroke-width="2"/><path d="M94 104q6-4 12 0" fill="#F5A2AE"/>`;
  if (['empty', 'offline'].includes(state)) return line('M93 102q7-7 14 0', ink, 2.5);
  if (['error', 'warning'].includes(state)) return `<ellipse cx="100" cy="99" rx="5" ry="6.4" fill="${robot ? '#D8FFF2' : '#AA6378'}" stroke="${ink}" stroke-width="1.8"/>`;
  if (state === 'sleep') return line('M95 99q5 3 10 0', ink, 2.4);
  if (state === 'thinking') return line('M96 100h8', ink, 2.5);
  if (cat) return line('m96 94 4 3 4-3m-4 3q-1 8-8 4m8-4q1 8 8 4', ink, 2.2);
  return line('M92 96q8 9 16 0', ink, 2.8);
}

function cheeks(robot = false) {
  if (robot) return '<path d="M68 92h7m50 0h7" fill="none" stroke="#AF9CEB" stroke-width="3.5" stroke-linecap="round"/>';
  return '<ellipse cx="66.5" cy="94" rx="8" ry="4.8" fill="#F3A5A4" opacity=".6"/><ellipse cx="133.5" cy="94" rx="8" ry="4.8" fill="#F3A5A4" opacity=".6"/>';
}

function arms(character, state, primary) {
  const isBot = character === 'bot', isPlant = character === 'mam', isCat = character === 'miu';
  const sleeve = isBot ? '#F4F0FC' : character === 'map' ? '#FFF9F1' : primary;
  const hand = isBot ? '#DBD5F4' : isPlant ? '#BCE8C9' : isCat ? '#FFE1AE' : SKIN;
  const leftUp = ['celebrate', 'happy', 'error'].includes(state);
  const rightUp = ['welcome', 'success', 'celebrate', 'happy', 'warning'].includes(state);
  const left = leftUp ? 'M70 128Q48 119 44 101' : 'M70 128Q50 132 48 151';
  const right = rightUp ? 'M132 128Q152 118 152 99' : state === 'thinking' ? 'M132 130Q144 111 126 106' : 'M132 128Q149 137 150 152';
  const leftY = leftUp ? 100 : 151, rightX = state === 'thinking' ? 126 : rightUp ? 152 : 150, rightY = state === 'thinking' ? 106 : rightUp ? 98 : 152;
  return `<g class="h2tc-arm-left">${line(left, INK, 18)}${line(left, sleeve, 13.5)}<circle cx="${leftUp ? 44 : 48}" cy="${leftY}" r="8" fill="${hand}" stroke="${INK}" stroke-width="2.3"/>${leftUp ? line('M41 95v5', INK, 1.6) : ''}</g><g class="h2tc-arm-right">${line(right, INK, 18)}${line(right, sleeve, 13.5)}<circle cx="${rightX}" cy="${rightY}" r="8" fill="${hand}" stroke="${INK}" stroke-width="2.3"/>${rightUp ? line('M149 93v5', INK, 1.6) : ''}</g>`;
}

function feet(character, primary) {
  if (character === 'mam') return shape('M77 163q-15 4-13 13 14 3 25-8M122 163q15 4 13 13-14 3-25-8', '#6EB58B');
  if (character === 'miu') return `<rect x="71" y="158" width="24" height="20" rx="10" fill="${primary}" stroke="${INK}" stroke-width="2.6"/><rect x="105" y="158" width="24" height="20" rx="10" fill="${primary}" stroke="${INK}" stroke-width="2.6"/>` + line('M78 173v4m8-4v4m26-4v4m8-4v4', INK, 1.5);
  if (character === 'bot') return '<rect x="75" y="158" width="19" height="14" rx="7" fill="#BFB7EA" stroke="#40374F" stroke-width="2.6"/><rect x="106" y="158" width="19" height="14" rx="7" fill="#BFB7EA" stroke="#40374F" stroke-width="2.6"/><rect x="68" y="168" width="29" height="11" rx="5.5" fill="#FAF7FF" stroke="#40374F" stroke-width="2.6"/><rect x="103" y="168" width="29" height="11" rx="5.5" fill="#FAF7FF" stroke="#40374F" stroke-width="2.6"/>';
  return '<path d="M76 157v14m47-14v14" stroke="#40374F" stroke-width="17" stroke-linecap="round"/><path d="M76 158v10m47-10v10" stroke="#59536D" stroke-width="12" stroke-linecap="round"/><rect x="65" y="168" width="29" height="11" rx="5.5" fill="#F8F4FF" stroke="#40374F" stroke-width="2.5"/><rect x="106" y="168" width="29" height="11" rx="5.5" fill="#F8F4FF" stroke="#40374F" stroke-width="2.5"/>' + line('M69 175h20m22 0h19', '#BFB6D9', 2);
}

function torso(character, primary, secondary) {
  if (character === 'buddy') return shape('M81 114h38q16 6 17 32l-4 20H68l-4-20q1-26 17-32Z', primary) + shape('M81 115q19 21 38 0l-8-3H89Z', secondary) + line('M90 129v12m20-12v12', '#FCF8FF', 2.6) + '<rect x="83" y="145" width="34" height="14" rx="5" fill="#FFFFFF" opacity=".18"/>' + line('M88 149v6m24-6v6', '#FCF8FF', 1.8) + '<circle cx="100" cy="148" r="2.5" fill="#FAF6FF"/>';
  if (character === 'luna') return shape('M82 115h36q16 9 16 32l5 19H61l5-19q0-23 16-32Z', primary) + '<path d="M80 118q20 16 40 0l-5 8q-15 14-30 0Z" fill="#E9D7F9" stroke="#40374F" stroke-width="2"/><path d="M87 132v24m26-24v24" stroke="#F9EFFC" stroke-width="5"/><rect x="87" y="137" width="26" height="21" rx="5" fill="#70548E"/><path d="m97 145-4 3 4 3m6-6 4 3-4 3" fill="none" stroke="#E5D9FA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
  if (character === 'bot') return `<rect x="66" y="116" width="68" height="52" rx="21" fill="#FBF9FF" stroke="${INK}" stroke-width="2.7"/><path d="M77 155q23 9 46 0" fill="none" stroke="${secondary}" stroke-width="7"/><rect x="83" y="127" width="34" height="21" rx="8" fill="${primary}"/><path d="M95 132q-5-4-7 1t12 11q14-8 12-12t-8 0l-4 4Z" fill="#E3FFF0"/><circle cx="76" cy="128" r="2" fill="#B6A8D6"/><circle cx="124" cy="128" r="2" fill="#B6A8D6"/>`;
  if (character === 'mam') return `<ellipse cx="100" cy="142" rx="34" ry="28" fill="${primary}" stroke="${INK}" stroke-width="2.7"/><ellipse cx="100" cy="145" rx="21" ry="20" fill="${secondary}"/>` + shape('M100 124q-22-14-26-1 9 14 26 1 17 13 26-1-4-13-26 1Z', '#6DB88B') + line('M100 128v20', '#5B9F77', 2.1) + '<circle cx="100" cy="153" r="2.4" fill="#5B9F77"/>';
  if (character === 'map') return shape('M79 115h42q17 10 17 34l-4 18H66l-4-18q0-24 17-34Z', '#FFFAF3') + `<path d="M78 122v17q22 11 44 0v-17l7 4v39H71v-39Z" fill="${primary}" stroke="${INK}" stroke-width="2.4"/><path d="M85 146h30v13H85Z" fill="${secondary}" stroke="${INK}" stroke-width="2"/><path d="M91 122v9m18-9v9" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="100" cy="128" r="2" fill="#75687D"/>`;
  return `<ellipse cx="100" cy="141" rx="34" ry="29" fill="${primary}" stroke="${INK}" stroke-width="2.6"/><ellipse cx="100" cy="146" rx="22" ry="21" fill="${secondary}"/><path d="M77 121q23 10 46 0" fill="none" stroke="#8C77CE" stroke-width="7"/><circle cx="100" cy="127" r="6.5" fill="#F9D275" stroke="${INK}" stroke-width="2"/>` + line('M100 125v4', INK, 1.7);
}

function chefHat() {
  return '<path d="M65 49V34c-17-3-16-24-1-27 7-2 12 1 16 6 6-19 33-17 38 0 14-13 34-1 29 13-1 5-6 9-12 10v13Z" fill="#FFFEFA" stroke="#40374F" stroke-width="2.6" stroke-linejoin="round"/><path d="M66 39q34-4 68 0v13H66Z" fill="#ECE5F3" stroke="#40374F" stroke-width="2.3"/><path d="M80 25v10m19-15v15m20-10v10" stroke="#D8CEE2" stroke-width="2.8" stroke-linecap="round"/>';
}

function head(character, state, primary, secondary, extraHat) {
  let base = '', decoration = '';
  if (['buddy', 'luna', 'map'].includes(character)) {
    if (character === 'luna') base += '<path d="M45 69Q39 14 97 16q63-4 59 53l5 51q-15 10-30-2H69q-15 11-30-2Z" fill="#4B365F" stroke="#40374F" stroke-width="2.8"/>';
    base += `<circle cx="54" cy="83" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/><circle cx="146" cy="83" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/><rect x="53" y="34" width="94" height="87" rx="39" fill="${SKIN}" stroke="${INK}" stroke-width="2.8"/>`;
    base += '<path d="M57 90q4 26 43 27t43-27q-1 32-43 33T57 90Z" fill="#F5C4B2" opacity=".6"/>';
    if (character === 'buddy') decoration += '<path d="M51 73Q41 46 55 31q12-19 33-15 21-15 41 2 31 9 20 55l-13-17q-11 3-22-15-12 20-39 13l-8 12-4-15Z" fill="#494058" stroke="#40374F" stroke-width="2.8" stroke-linejoin="round"/><path d="M66 35q17-14 36-10M111 26q17 0 25 13" fill="none" stroke="#685C79" stroke-width="4" stroke-linecap="round"/>';
    if (character === 'luna') decoration += '<path d="M50 72q-7-53 48-51 56-4 53 51l-13-16q-25 5-38-17-8 20-32 19Z" fill="#4B365F" stroke="#40374F" stroke-width="2.6"/><path d="M64 39q14-11 27-11" fill="none" stroke="#78618D" stroke-width="4" stroke-linecap="round"/><path d="m128 46 13 9m-10-13 13 9" stroke="#D9B4E8" stroke-width="4" stroke-linecap="round"/>';
    if (character === 'map') decoration += chefHat();
  } else if (character === 'bot') {
    base += '<path d="M100 37V22" stroke="#40374F" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="17" r="6" fill="#CABCF0" stroke="#40374F" stroke-width="2.5"/><rect x="40" y="64" width="16" height="30" rx="8" fill="#C6BCEB" stroke="#40374F" stroke-width="2.6"/><rect x="144" y="64" width="16" height="30" rx="8" fill="#C6BCEB" stroke="#40374F" stroke-width="2.6"/><rect x="49" y="36" width="102" height="85" rx="29" fill="#FCF9FF" stroke="#40374F" stroke-width="2.8"/><path d="M63 48h24" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><rect x="61" y="59" width="78" height="47" rx="19" fill="#514461" stroke="#40374F" stroke-width="2"/>';
    decoration += `<rect x="87" y="111" width="26" height="4" rx="2" fill="${primary}"/><circle cx="130" cy="49" r="3" fill="#95D7B7"/>`;
  } else if (character === 'mam') {
    base += shape('M61 73q-16-16-25-6 3 16 22 23m81-17q16-16 25-6-3 16-22 23', '#87CCA2');
    base += `<path d="M55 78q0-43 45-43t45 43q7 43-45 45T55 78Z" fill="${secondary}" stroke="${INK}" stroke-width="2.8"/>`;
    decoration += shape('M101 42q-30 1-29-27 25-2 30 22 3-29 29-29 4 28-30 34Z', primary) + line('M100 43 84 26m17 15 17-19', '#4D9D76', 2.4);
    decoration += '<path d="M66 54q6-6 14-8" fill="none" stroke="#E5F7E7" stroke-width="4" stroke-linecap="round"/>';
  } else {
    base += `<path d="M54 60 51 22q21-4 36 18h26q16-22 35-18l-2 38q12 11 8 33-7 31-54 30-47 1-54-30-4-22 8-33Z" fill="${primary}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="m60 49-1-17q11 2 17 12m48 0q8-10 15-12l-1 17" fill="#F6C0AF" stroke="#CD8D72" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="100" cy="101" rx="23" ry="15" fill="${secondary}"/><path d="m92 44 3 13m13-13-3 13" stroke="#CC9059" stroke-width="4" stroke-linecap="round"/>`;
    decoration += line('M61 96 48 93m13 9-14 2m92-8 13-3m-13 9 14 2', '#8C654F', 1.8);
  }
  const isBot = character === 'bot';
  let face = cheeks(isBot) + eyes(state, isBot) + mouth(state, isBot, character === 'miu');
  if (character === 'luna') face += '<g fill="none" stroke="#7C5F92" stroke-width="2.5"><circle cx="80" cy="82" r="14"/><circle cx="120" cy="82" r="14"/><path d="M94 81q6-5 12 0M66 79l-9-3m77 3 9-3"/></g><path d="m71 75 5-4m34 4 5-4" stroke="#FFF8FC" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>';
  if (character === 'map') face += '<path d="M100 92q-8-5-15 3 8 6 15-1 7 7 15 1-7-8-15-3" fill="#66505C"/>';
  if (['working', 'loading'].includes(state) && !isBot) face += '<path d="M142 61q-6 8-1 11 7 1 1-11Z" fill="#A8CCE8" stroke="#76A6CD" stroke-width="1.2"/>';
  return `<g class="h2tc-head">${base}${face}${decoration}${extraHat && character !== 'map' ? '<g transform="translate(0 -5)">' + chefHat() + '</g>' : ''}</g>`;
}

function laptop(primary) {
  return `<g class="h2tc-prop"><path d="M68 142h64l-5 30H73Z" fill="#E5DEF6" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M72 146h56l-3 21H75Z" fill="${primary}" opacity=".24"/><path d="M64 172h72q0 7-9 7H73q-9 0-9-7Z" fill="#C6B9E2" stroke="${INK}" stroke-width="2.3"/><path d="m96 151-5 5 5 5m8-10 5 5-5 5" fill="none" stroke="#76628F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path class="h2tc-screen" d="M100 153v6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></g>`;
}

function plant() {
  return `<g class="h2tc-prop">${line('M100 156v-23', '#558567', 3)}${shape('M100 144q-23 0-21-20 18-1 21 20 2-20 21-24 6 21-21 24Z', '#9BD3AB')}<path d="M84 149h32l-4 25H88Z" fill="#E7A17E" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="81" y="147" width="38" height="8" rx="3" fill="#F3B693" stroke="${INK}" stroke-width="2.2"/>${line('M91 161h17', '#C98870', 2.2)}</g>`;
}

function props(character, state, primary, accessory) {
  if (accessory === 'none') return '';
  if (accessory === 'laptop') return laptop(primary);
  if (accessory === 'plant') return plant();
  if (state === 'working' || (character === 'luna' && !['success','celebrate','empty','error','offline','warning','loading','sleep','thinking'].includes(state))) return laptop(primary);
  if (state === 'loading') return `<g class="h2tc-prop"><circle cx="100" cy="152" r="23" fill="#FFFAEF" stroke="${INK}" stroke-width="2.6"/><circle cx="100" cy="152" r="17.5" fill="#F4E8D5"/><path d="M100 136v3m0 26v3m-16-16h3m26 0h3" stroke="#BD9976" stroke-width="2.3" stroke-linecap="round"/><path class="h2tc-clock" d="M100 152v-10" stroke="#806695" stroke-width="3" stroke-linecap="round"/><path d="m100 152 7 5" stroke="#806695" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="152" r="2.5" fill="#806695"/></g>`;
  if (state === 'empty') return `<g class="h2tc-prop"><path d="m76 142 24-10 24 10v29l-24 8-24-8Z" fill="#E9BB8C" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="m76 142 24 9 24-9m-24 9v28" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="m76 142-11 8 24 10 11-9 11 9 24-10-11-8-24 9Z" fill="#F5D4AA" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M94 143q6 3 12 0" fill="none" stroke="#BC936F" stroke-width="2" stroke-linecap="round"/></g>`;
  if (state === 'warning' || state === 'error') return `<g class="h2tc-prop"><path d="m100 131 25 42H75Z" fill="${state === 'error' ? '#F4B6AD' : '#F5D686'}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${line('M100 144v13', INK, 3.7)}<circle cx="100" cy="164" r="2.2" fill="${INK}"/></g>`;
  if (state === 'offline') return `<g class="h2tc-prop">${line('M66 158q0-15 20-15m28 0q20 0 20 15', '#746484', 4)}<rect x="78" y="135" width="14" height="17" rx="4" fill="#E5DDED" stroke="${INK}" stroke-width="2.2"/><rect x="108" y="135" width="14" height="17" rx="4" fill="#E5DDED" stroke="${INK}" stroke-width="2.2"/>${line('m92 140 5-3m-5 11 5 3m11-14-5-3m5 14-5 3', '#A1788B', 2.2)}<path d="m94 165 12 12m0-12-12 12" stroke="#D18488" stroke-width="3.4" stroke-linecap="round"/></g>`;
  if (state === 'success') return `<g class="h2tc-prop"><path d="m87 158-4 20 17-7 17 7-4-20Z" fill="#B7A2E0" stroke="${INK}" stroke-width="2.1"/><circle cx="100" cy="150" r="22" fill="#D7EFDD" stroke="${INK}" stroke-width="2.5"/><circle cx="100" cy="150" r="16.5" fill="#AAD5BA"/><path d="m91 150 6 6 12-13" fill="none" stroke="#4B7E68" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if (character === 'mam' && state === 'welcome') return '<g class="h2tc-prop"><path d="M51 140h19v23H51Z" fill="#F3CE8C" stroke="#40374F" stroke-width="2.3" stroke-linejoin="round"/><path d="M70 147q14-3 12 8t-12 4m-18-11-13-6-3 7 15 9" fill="none" stroke="#40374F" stroke-width="2.5" stroke-linejoin="round"/><path d="M54 138v-4h12v4" fill="none" stroke="#40374F" stroke-width="2.4" stroke-linecap="round"/></g>';
  if (character === 'map' && state === 'welcome') return '<g class="h2tc-prop"><path d="M50 147v-19" stroke="#8B5D55" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="119" rx="7" ry="11" fill="#E5BF8C" stroke="#40374F" stroke-width="2.3"/></g>';
  return '';
}

function ambient(state) {
  if (state === 'celebrate' || state === 'success') return '<g class="h2tc-confetti" fill="none" stroke-linecap="round"><path d="m29 42 5 7m130-23-5 8m7 38 6-4m-148 36 7-4" stroke="#D8AA67" stroke-width="4"/><path d="m44 18 5 6m111 92 6 4" stroke="#A68BCB" stroke-width="4"/><circle cx="29" cy="76" r="3.2" fill="#8FC5AD"/><circle cx="165" cy="51" r="3.4" fill="#E6A6B2"/><rect x="153" y="13" width="5.5" height="5.5" rx="1.4" fill="#C7B7E4" transform="rotate(17 155 15)"/></g>';
  if (state === 'thinking') return '<g class="h2tc-bubble"><path d="M158 22q-18 0-18 14t17 14l-1 8 8-10q13-4 12-14-1-12-18-12Z" fill="#EDE5FA" stroke="#B9A6D6" stroke-width="2"/><path d="M153 32q1-6 7-4t2 8l-4 3v2" fill="none" stroke="#9278B0" stroke-width="2.6" stroke-linecap="round"/><circle cx="158" cy="45" r="1.5" fill="#9278B0"/></g>';
  if (state === 'sleep') return '<g class="h2tc-sleep" fill="none" stroke="#A394C8" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M148 47h10l-10 11h10M162 26h13l-13 14h13M178 11h8l-8 9h8"/></g>';
  if (state === 'offline') return '<g class="h2tc-bubble" fill="none" stroke="#B1A0C9" stroke-width="2.4" stroke-linecap="round"><path d="M151 29q13-10 26 0m-22 6q9-7 18 0m-14 6q5-4 10 0"/><path d="m153 21 22 26" stroke="#CC9CAE"/><circle cx="164" cy="47" r="1.8" fill="#B1A0C9" stroke="none"/></g>';
  if (state === 'happy') return '<g class="h2tc-bubble"><path d="M158 36q-8-10-12-2t13 17q20-13 12-20-6-5-13 5Z" fill="#EDBBC9" stroke="#C993AC" stroke-width="2"/></g>';
  return '';
}

function animationStyle(scope, state, duration, loop, animate) {
  const n = loop ? 'infinite' : '1';
  const slow = Math.max(1800, duration * 2.7);
  const basic = `.${scope} .h2tc-body{transform-origin:100px 168px}.${scope} .h2tc-head{transform-origin:100px 117px}.${scope} .h2tc-arm-right{transform-origin:132px 128px}.${scope} .h2tc-arm-left{transform-origin:70px 128px}.${scope} .h2tc-eyes{transform-origin:100px 81px}.${scope} .h2tc-clock{transform-origin:100px 152px}`;
  if (!animate) return basic;
  let active = `.${scope} .h2tc-eyes{animation:${scope}-blink ${slow * 1.4}ms ease ${n}}`;
  if (['welcome', 'thinking', 'empty', 'offline'].includes(state)) active += `.${scope} .h2tc-body{animation:${scope}-float ${slow}ms ease-in-out ${n}}`;
  if (state === 'welcome') active += `.${scope} .h2tc-arm-right{animation:${scope}-wave ${duration}ms ease-in-out ${n}}`;
  if (['happy', 'celebrate', 'success'].includes(state)) active += `.${scope} .h2tc-body{animation:${scope}-hop ${duration}ms ease-in-out ${n}}.${scope} .h2tc-confetti{animation:${scope}-confetti ${duration * 1.6}ms ease-in-out ${n}}`;
  if (state === 'celebrate') active += `.${scope} .h2tc-arm-left{animation:${scope}-wave ${duration}ms ease-in-out ${n}}.${scope} .h2tc-arm-right{animation:${scope}-wave ${duration}ms ease-in-out ${n} reverse}`;
  if (state === 'loading') active += `.${scope} .h2tc-clock{animation:${scope}-spin ${duration * 2}ms linear ${n}}.${scope} .h2tc-head{animation:${scope}-nod ${slow}ms ease-in-out ${n}}`;
  if (state === 'error') active += `.${scope} .h2tc-body{animation:${scope}-shake ${duration}ms ease-in-out ${n}}`;
  if (state === 'warning') active += `.${scope} .h2tc-prop{animation:${scope}-alert ${duration * 1.6}ms ease-in-out ${n}}`;
  if (state === 'thinking') active += `.${scope} .h2tc-head{animation:${scope}-tilt ${slow}ms ease-in-out ${n}}`;
  if (state === 'sleep') active += `.${scope} .h2tc-body{animation:${scope}-breathe ${slow}ms ease-in-out ${n}}.${scope} .h2tc-sleep{animation:${scope}-zzz ${slow}ms ease-in-out ${n}}`;
  if (state === 'working') active += `.${scope} .h2tc-head{animation:${scope}-nod ${duration * 1.5}ms ease-in-out ${n}}.${scope} .h2tc-screen{animation:${scope}-cursor ${duration * .7}ms steps(2,end) ${n}}`;
  active += `.${scope} .h2tc-bubble{animation:${scope}-float ${slow}ms ease-in-out ${n}}`;
  return `${basic}${active}
@keyframes ${scope}-blink{0%,43%,48%,100%{transform:scaleY(1)}45%,46%{transform:scaleY(.12)}}
@keyframes ${scope}-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes ${scope}-wave{0%,100%{transform:rotate(0deg)}25%,65%{transform:rotate(-17deg)}45%,85%{transform:rotate(7deg)}}
@keyframes ${scope}-hop{0%,100%{transform:translateY(0) scale(1)}18%{transform:translateY(1px) scale(1.02,.98)}50%{transform:translateY(-10px) rotate(-2deg)}78%{transform:translateY(1px) scale(1.02,.98)}}
@keyframes ${scope}-confetti{0%,100%{opacity:.35;transform:translateY(-4px)}45%{opacity:1}80%{transform:translateY(5px);opacity:.7}}
@keyframes ${scope}-spin{to{transform:rotate(360deg)}}
@keyframes ${scope}-nod{0%,100%{transform:rotate(0deg)}50%{transform:rotate(2deg) translateY(1.5px)}}
@keyframes ${scope}-tilt{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-5deg)}}
@keyframes ${scope}-shake{0%,30%,100%{transform:translateX(0)}8%,20%{transform:translateX(-3px)}14%,26%{transform:translateX(3px)}}
@keyframes ${scope}-alert{0%,100%{opacity:1}50%{opacity:.68}}
@keyframes ${scope}-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.018,1.025)}}
@keyframes ${scope}-zzz{0%,100%{opacity:.45;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}
@keyframes ${scope}-cursor{0%,100%{opacity:1}50%{opacity:0}}
@media(prefers-reduced-motion:reduce){.${scope} *{animation:none!important;transition:none!important}}`;
}

/**
 * Render an accessible, standalone SVG. No shared stylesheet or runtime needed.
 * @param {string} character buddy | luna | bot | mam | map | miu
 * @param {string} state one of CHIBI_STATES
 * @param {object} options size, color, secondary, animate, loop, duration, accessory
 * @returns {string}
 */
export function renderChibi(character = 'buddy', state = 'welcome', options = {}) {
  options = options && typeof options === 'object' ? options : {};
  const selected = CHARACTERS.find(item => item.id === character) || CHARACTERS[0];
  character = selected.id;
  const selectedState = CHIBI_STATES.find(item => item.id === state) || CHIBI_STATES[0];
  state = selectedState.id;
  const size = number(options.size, 160, 16, 4096);
  const duration = number(options.duration, 1200, 200, 12000);
  const primary = color(options.color, selected.color);
  const defaults = { buddy: '#B7A6F0', luna: '#DCC3F2', bot: '#DBD4F1', mam: '#CAEBD0', map: '#F9D4A8', miu: '#FFE8BD' };
  const secondary = color(options.secondary, defaults[character]);
  const accessory = ['default', 'none', 'laptop', 'plant', 'chef'].includes(options.accessory) ? options.accessory : 'default';
  const scope = `h2tc-${session}-${(++instance).toString(36)}`;
  const animate = options.animate !== false;
  const title = `${selected.name} — ${selectedState.label}`;
  const tail = character === 'miu' ? `${line('M129 163q42-2 34-34-4-14-13-8', INK, 15)}${line('M129 163q42-2 34-34-4-14-13-8', primary, 10)}${line('M161 140q4-9-1-14', '#F9DBAC', 10)}` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" role="img" aria-label="${escapeXML(title)}" class="${scope}"><title>${escapeXML(title)}</title><style>${animationStyle(scope, state, duration, options.loop !== false, animate)}</style><ellipse cx="100" cy="183" rx="48" ry="7" fill="#40374F" opacity=".08"/><g class="h2tc-body">${tail}${feet(character, primary)}${arms(character, state, primary)}${torso(character, primary, secondary)}${head(character, state, primary, secondary, accessory === 'chef')}${props(character, state, primary, accessory)}</g>${ambient(state)}</svg>`;
}

export const CHIBI_VERSION = '1.0.0';
