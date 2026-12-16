// Tách các trường «Lợi ích», «Ghi chú» viết liền một dòng rất dài, và trường «Nguồn» nối nhiều tài liệu
// trên một dòng, thành các mục con ở chỗ chuyển sang một căn cứ mới hoặc một tài liệu mới.
// Lý do: một trường «Lợi ích» thường dài một hai nghìn ký tự, đọc thành một khối liền, khó thấy câu nào
// nói về nghiên cứu nào, điều luật nào.
//
// Chỉ đổi cách trình bày, không đổi chữ: các khối tách ra nối lại theo thứ tự phải trùng từng ký tự với
// bản gốc (ở cột Nguồn, thứ bị bỏ chỉ là dấu «;» dùng để ngăn cách).
// File md vẫn giữ mỗi trường một dòng, nên index.html đọc theo dòng và sync-stats đếm link không bị ảnh hưởng.
//
// Bốn đầu ra dùng cùng một bộ quy tắc: EPUB, PDF gọi splitLongItems khi build; trang tra cứu và bản
// offline một file có bản sao splitGain / splitSrc trong index.html (đoạn giữa hai dấu // <split-rules>).
// **Sửa quy tắc ở đây thì phải sửa y hệt bên index.html**; `node tools/check-split.mjs` so kết quả hai bên
// trên từng trường của cả cuốn sách.
//
// Ngưỡng: bản tiếng Trung tách khi dài từ 300 chữ Hán, khối ngắn hơn 25 chữ thì gộp lại. Cùng một nội dung,
// bản tiếng Việt dài khoảng 2,3 đến 2,9 lần (trung vị «Lợi ích» 343 → 1006 ký tự, «Ghi chú» 188 → 532),
// nên đổi thành 800 và 80 ký tự (đếm bằng String.length, giống bản cũ).

export const GAIN_MIN_LEN = 800;  // Lợi ích, Ghi chú ngắn hơn số ký tự này thì không tách
export const GAIN_MIN_CHUNK = 80; // khối tách ra ngắn hơn số này thì gộp vào khối trước

// Sau một dấu chấm kết thúc câu, câu tiếp theo mở đầu bằng một trong các mẫu này thì coi là sang căn cứ mới
export const GAIN_TOPIC_START = [
  // văn bản pháp luật mới: «Nghị định 168/2024/NĐ-CP …», «Bộ luật Hình sự, Điều 22 …», «Theo Thông tư 64/2025 …»,
  // «Ở Việt Nam, Luật …». Sau tên loại văn bản phải là chữ hoa, chữ số hoặc «số», để «Luật cũng …», «Nghị định này …» không tính
  /^(?:(?:Theo|Còn theo|Ngoài ra,? theo)\s+|(?:Ở|Tại) Việt Nam,?\s+(?:theo\s+)?)?(?:Bộ luật|Luật|Pháp lệnh|Hiến pháp|Nghị định|Nghị quyết|Thông tư(?: liên tịch)?|Quyết định|Công văn|Chỉ thị|Văn bản hợp nhất|Án lệ|Bản án|Quy chuẩn|Tiêu chuẩn)\s+(?:\p{Lu}|\d|số\s)/u,
  // nghiên cứu khác: «Một nghiên cứu …», «Một phân tích gộp khác …», «Thêm một thử nghiệm …»
  /^(?:Một|Thêm một|Còn một|Lại một)\s+(?:nghiên cứu|thử nghiệm|phân tích(?: gộp)?|tổng quan(?: hệ thống)?|tổng hợp|khảo sát|điều tra|báo cáo|đoàn hệ|bài tổng quan|bài báo|hướng dẫn)(?=[\s,:.;)]|$)/u,
  // thứ tự: «Nghiên cứu thứ hai …», «Phân tích gộp thứ ba …», «Vụ thứ hai …»
  /^(?:Nghiên cứu|Thử nghiệm|Phân tích(?: gộp)?|Tổng quan|Khảo sát|Điều tra|Báo cáo|Vụ(?: án| việc)?|Trường hợp|Bản án)\s+thứ\s+(?:hai|ba|tư|năm|sáu|bảy|tám|chín|mười|[2-9])(?=[\s,:.;)]|$)/u,
  // vụ việc: «Vụ việc: theo Báo …», «Vụ khác …»
  /^(?:Vụ|Vụ án|Vụ việc|Trường hợp)(?::|\s+khác)/u,
  /^(?:Tổng quan|Bản tổng quan|Bài tổng quan)\s+Cochrane/u,
  // hướng dẫn chuyên môn: «Hướng dẫn NICE …», «Hướng dẫn của Bộ Y tế …», «Hướng dẫn năm 2020 …»; «Hướng dẫn cũng …» không tính
  /^(?:Hướng dẫn|Khuyến cáo|Khuyến nghị|Đồng thuận)\s+(?:của\s+|năm\s+)?(?:\p{Lu}|\d)/u,
  // cơ quan y tế kèm hướng dẫn, báo cáo, số liệu trong vài chục ký tự đầu: «WHO khuyến cáo …», «Bộ Y tế chưa có khuyến nghị …»
  /^(?:Tổ chức Y tế Thế giới|WHO|Trung tâm Kiểm soát[^.,]{0,40}|CDC|NICE|NHS|USPSTF|FDA|IARC|UNICEF|Bộ Y tế)[^.]{0,40}?(?:hướng dẫn|khuyến cáo|khuyến nghị|đồng thuận|báo cáo|thống kê|số liệu|dữ liệu|ước tính)/u,
  // căn cứ ở một nước khác: «Ở Đan Mạch, một nghiên cứu …», «Ở Việt Nam, hướng dẫn năm 2014 của Bộ Y tế …»
  /^(?:Ở|Tại)\s+(?:Mỹ|Hoa Kỳ|Anh|Pháp|Đức|Ý|Nhật(?: Bản)?|Hàn Quốc|Trung Quốc|Đài Loan|Hồng Kông|Singapore|Thái Lan|Úc|Canada|Hà Lan|Đan Mạch|Thuỵ Điển|Thụy Điển|Na Uy|Phần Lan|Thuỵ Sĩ|Thụy Sĩ|Tây Ban Nha|Bỉ|Ấn Độ|châu Âu|Bắc Âu|Việt Nam)[^.]{0,40}?(?:nghiên cứu|thử nghiệm|phân tích(?: gộp)?|tổng quan|tổng hợp|khảo sát|điều tra|báo cáo|đoàn hệ|hướng dẫn|khuyến cáo|tài liệu)(?=[\s,:.;)]|$)/u,
  /^(?:Dữ liệu|Số liệu)\s+(?:của|từ)\s+\p{Lu}/u,
  /^Điều tra\s+(?:\p{Lu}|quốc gia|dân số)/u,
];

// Ngoặc và dấu trích dẫn: dấu chấm hay dấu «;» ở bên trong không phải chỗ tách
const SPLIT_OPEN = '(«“「『《（', SPLIT_CLOSE = ')»”」』》）';
// Từ đứng ngay trước dấu chấm mà là chữ viết tắt thì dấu chấm đó không kết thúc câu:
// «TP. Hồ Chí Minh», «St. John's wort», «et al.», «v.v.», «U.S.»
const SPLIT_ABBR = /(?:^|[\s(«“])(?:TP|Tp|TS|PGS|GS|ThS|BS|CN|KS|St|Dr|Mr|Mrs|Ms|Jr|Sr|Inc|Ltd|Co|Corp|No|Vol|tr|pp|vs|al|(?:\p{L}\.)+\p{L})$/u;

// Lợi ích, Ghi chú: cắt câu ở dấu «. » (chấm + dấu cách) nằm ngoài ngoặc, ngoài «…», "…", ngoài **đậm**
// và ngoài link <https://…>; số như 0.88 hay 1.366.200 không có dấu cách sau dấu chấm nên không bị cắt.
// Câu nào mở đầu bằng căn cứ mới thì bắt đầu một khối mới.
export function splitGain(text) {
  if (!text || text.length < GAIN_MIN_LEN) return [text];
  const sentences = [];
  let buf = '', depth = 0, quote = false, bold = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '<' && text.startsWith('<http', i)) {
      const j = text.indexOf('>', i);
      if (j > 0) { buf += text.slice(i, j + 1); i = j; continue; }
    }
    if (c === '*' && text[i + 1] === '*') { bold = !bold; buf += '**'; i++; continue; }
    if (c === '"') quote = !quote;
    else if (SPLIT_OPEN.includes(c)) depth++;
    else if (SPLIT_CLOSE.includes(c)) depth = Math.max(0, depth - 1);
    buf += c;
    if (c === '.' && depth === 0 && !quote && !bold && text[i + 1] === ' ' && !SPLIT_ABBR.test(buf.slice(0, -1))) {
      while (text[i + 1] === ' ') buf += text[++i];
      sentences.push(buf); buf = '';
    }
  }
  if (buf) sentences.push(buf);
  const chunks = [];
  for (const s of sentences) {
    const head = s.replace(/^\*\*/, '');
    if (chunks.length && GAIN_TOPIC_START.some(re => re.test(head))) chunks.push(s);
    else if (chunks.length) chunks[chunks.length - 1] += s;
    else chunks.push(s);
  }
  const out = [];
  for (const c of chunks) {
    if (out.length && c.length < GAIN_MIN_CHUNK) out[out.length - 1] += c;
    else out.push(c);
  }
  if (out.length > 1 && out[0].length < GAIN_MIN_CHUNK) out.splice(0, 2, out[0] + out[1]);
  return out;
}

// Nguồn: mỗi tài liệu một dòng. Các tài liệu ngăn nhau bằng «; » hoặc « ; », và mỗi tài liệu kết thúc
// bằng link <https://…> (có khi kèm một chú thích trong ngoặc). Vì vậy chỉ tách ở dấu «;» theo sau là
// khoảng trắng, nằm ngoài ngoặc, ngoài «…», "…", và đoạn từ dấu «;» trước đó đến đây có chứa link.
// Dấu «;» không kèm link là nằm giữa một tài liệu: giữa hai đoạn trích «…»; «…», giữa các điều khoản
// «Điều 7 khoản 6; Điều 32 khoản 10», hay sau «et al.» trong danh sách tác giả.
export function splitSrc(text) {
  const parts = [];
  let buf = '', seg = '', depth = 0, quote = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '<' && text.startsWith('<http', i)) {
      const j = text.indexOf('>', i);
      if (j > 0) { buf += text.slice(i, j + 1); seg += text.slice(i, j + 1); i = j; continue; }
    }
    if (c === '"') quote = !quote;
    else if (SPLIT_OPEN.includes(c)) depth++;
    else if (SPLIT_CLOSE.includes(c)) depth = Math.max(0, depth - 1);
    if (c === ';' && depth === 0 && !quote && /\s/.test(text[i + 1] || ' ')) {
      if (seg.includes('<http')) { parts.push(buf); buf = ''; seg = ''; continue; }
      seg = '';
    } else seg += c;
    buf += c;
  }
  parts.push(buf);
  return parts.map(s => s.trim()).filter(Boolean);
}

// Mục con mở đầu kiểu «1. » sẽ bị markdown hiểu là danh sách có số, nên escape
const safe = s => s.replace(/^(\d+)([.)])(\s)/, '$1\\$2$3');

// Cho EPUB, PDF: viết lại trường dài trong md thành «- Lợi ích:» kèm một danh sách con
export function splitLongItems(md) {
  return md.split('\n').map(line => {
    const m = line.match(/^(\s*)- (Lợi ích|Ghi chú|Nguồn): ?(.*)$/);
    if (!m) return line;
    const [, indent, label, body] = m;
    const chunks = label === 'Nguồn' ? splitSrc(body) : splitGain(body);
    if (chunks.length < 2) return line;
    return `${indent}- ${label}:\n` + chunks.map(c => `${indent}  - ${safe(c.trim())}`).join('\n');
  }).join('\n');
}
