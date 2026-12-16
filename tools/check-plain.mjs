// Kiểm tra dòng «Nói dễ hiểu»: đây là đoạn nổi bật nhất trên thẻ của trang tra cứu, phần lớn
// người đọc chỉ đọc dòng này.
// Bản gốc tiếng Trung (2026-09-28, issue #42) kiểm dòng 「说人话」 theo chữ Hán. Bản Việt (2026-12)
// đọc nhãn «- Nói dễ hiểu: », quy tắc lấy từ VIETNAM.md mục «Cách viết»:
// «2 đến 4 câu, tối đa khoảng 90 từ. Chỉ dùng số và khẳng định đã có trong Lợi ích.
//  Không dùng HR, RR, OR, CI, "phân tích gộp", "đoàn hệ", cỡ mẫu.»
//
//   node tools/check-plain.mjs            # liệt kê mọi dòng chưa đạt, có thì mã thoát 1 (CI dùng)
//   node tools/check-plain.mjs --stat     # chỉ đếm theo quy tắc, kèm phân bố số từ và số câu
//   node tools/check-plain.mjs --numbers  # kiểm thêm quy tắc ③, để rà bằng tay
//
// Mặc định kiểm ①②④; ③ phải thêm --numbers. ③ báo nhầm nhiều nên không đưa vào CI: số đường dây
// nóng (115, 111), số tiền ví dụ trong mục luật và tiền («vay 10 triệu») đều bị coi là số mới,
// trong khi cách viết đó hợp lệ.
// Bốn quy tắc:
// ① Độ dài: tối đa MAX_WORDS từ (từ = chuỗi tách bằng khoảng trắng) và tối đa MAX_SENT câu.
//    Ít hơn MIN_SENT câu cũng tính là chưa đạt (VIETNAM.md: 2 đến 4 câu).
// ② Thuật ngữ nghiên cứu: viết tắt thống kê, thiết kế nghiên cứu, cỡ mẫu. Người đọc cần chiều
//    và độ lớn, không cần biết ai làm, làm trên bao nhiêu người.
// ③ Số mới: mỗi số Ả Rập trong «Nói dễ hiểu» phải xuất hiện ở tiêu đề, «Chi phí» hoặc «Lợi ích»
//    của cùng mục. Số viết bằng chữ («một phần mười», «hai lần») không kiểm.
// ④ Văn sáo: các cụm VIETNAM.md cấm và cụm tương đương rõ ràng (danh sách VAGUE). Chỉ ghi cụm
//    chắc chắn có vấn đề; thà sót còn hơn báo nhầm, báo nhầm nhiều thì không ai đọc nữa.
// Tách dòng bằng /\r?\n/, lý do xem đầu file check-refs.mjs.
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const STAT = process.argv.includes('--stat');
const NUMBERS = process.argv.includes('--numbers');
const MAX_WORDS = 90;
const MIN_SENT = 2;
const MAX_SENT = 4;
const LABEL = 'Nói dễ hiểu';

const JARGON = [
  [/\b(?:a?HR|RR|a?OR|IRR|CI|RCT|SMD|SMR)\b|tỷ số chênh|tỉ số chênh|tỷ số nguy cơ|tỉ số nguy cơ|khoảng tin cậy/u, 'viết tắt thống kê'],
  [/phân tích gộp|đoàn hệ|tổng quan hệ thống|(?:chia nhóm|phân nhóm|thử nghiệm|phân bổ|bốc thăm) ngẫu nhiên|ngẫu nhiên có đối chứng|nhóm đối chứng|giả dược|mù đôi|cỡ mẫu/iu, 'thiết kế nghiên cứu'],
  [/\d[\d.,]*\s*(?:người tham gia|nghiên cứu|thử nghiệm|bệnh viện|bệnh nhân|đối tượng|quốc gia)/u, 'cỡ mẫu'],
  // «N ca» chỉ tính là cỡ mẫu khi câu đó không phải cách nói tỷ lệ («cứ 1000 người … 4 ca»,
  // «8 ca … trên 1000 ca sinh»): tỷ lệ tuyệt đối là cách nói dễ hiểu được khuyến khích.
  [s => sentences(s).map(x => !/(?:cứ|trên|mỗi)\s+\d/u.test(x) && x.match(/\d[\d.,]*\s*ca(?!\s*(?:đêm|làm|trực|sáng|chiều|tối|ngày|kíp))(?![\p{L}])/u)).find(Boolean)?.[0], 'cỡ mẫu'],
  [/nhóm kia|nhóm còn lại|nhóm can thiệp/iu, 'nhóm so sánh'],
];
const VAGUE = [/nói cách khác/iu, /đáng chú ý là/iu, /điều đáng chú ý/iu, /về bản chất/iu, /suy cho cùng/iu];

// Số so theo giá trị, không theo mặt chữ. Văn bản dùng lẫn hai kiểu: số đời thường kiểu Việt
// («1.366.200», «1,5 triệu») và số thống kê giữ dấu chấm thập phân của bài gốc («0.88»).
// Gặp chuỗi mơ hồ như «1.366» (một nghìn ba trăm hay một phẩy ba) thì sinh cả hai giá trị,
// khớp được một trong hai là đủ.
const MULT = { 'nghìn': 1e3, 'ngàn': 1e3, 'triệu': 1e6, 'tỷ': 1e9, 'tỉ': 1e9 };
function candidates(tok) {
  const c = new Set();
  if (/^\d+$/.test(tok)) c.add(Number(tok));
  if (/^\d{1,3}(?:\.\d{3})+$/.test(tok)) c.add(Number(tok.replace(/\./g, '')));   // 1.366.200, 7.000
  if (/^\d{1,3}(?:,\d{3})+$/.test(tok)) c.add(Number(tok.replace(/,/g, '')));     // 11,523 chép từ bài tiếng Anh
  if (/^\d+\.\d+$/.test(tok)) c.add(Number(tok));                                // 0.88, 8.1
  if (/^\d+,\d+$/.test(tok)) c.add(Number(tok.replace(',', '.')));               // 1,5
  if (/^\d{1,3}(?:\.\d{3})+,\d+$/.test(tok)) c.add(Number(tok.replace(/\./g, '').replace(',', '.'))); // 1.234,5
  if (/^\d{1,3}(?:,\d{3})+\.\d+$/.test(tok)) c.add(Number(tok.replace(/,/g, ''))); // 1,234.5
  if (!c.size) for (const p of tok.split(/[.,]/)) if (p) c.add(Number(p));        // dạng lạ: so từng phần
  return [...c];
}
// Mỗi số trả về một mảng các giá trị có thể (đã nhân hệ số nghìn/triệu/tỷ).
function numbers(s) {
  // Bỏ số chương, số mục trong tham chiếu: đó là chỉ đường, không phải số liệu.
  const t = s.replace(/Chương\s+\d+/giu, 'Chương').replace(/mục\s+\d+/giu, 'mục');
  const UNIT = '(nghìn|ngàn|triệu|tỷ|tỉ)(?!\\s*(?:lệ|số))(?![\\p{L}])';
  return [...t.matchAll(new RegExp(`(\\d+(?:[.,]\\d+)*)(?:\\s*${UNIT})?`, 'gu'))].map(m => {
    const base = candidates(m[1]);
    if (m[2]) return base.map(v => v * MULT[m[2]]);
    // «2,2 và 2,8 triệu», «1 đến 2,5 triệu»: số đứng trước dùng chung đơn vị với số sau.
    const next = t.slice(m.index + m[0].length).match(new RegExp(`^\\s*(?:và|đến|tới|hoặc|–|-|,)\\s*\\d[\\d.,]*\\s*${UNIT}`, 'u'));
    return next ? [...base, ...base.map(v => v * MULT[next[1]])] : base;
  });
}
// Số n trong «Nói dễ hiểu» có phải dịch từ số p ở «Lợi ích» không: làm tròn (45.6 → 46, 5801 → 5800),
// hoặc đổi tỷ số nguy cơ ra mức giảm (0.72 → thấp hơn 28%, 0.53 → thấp hơn 47%). Lệch trong 5% đều tính.
function derived(n, p) {
  const near = (a, b) => a === b || Math.abs(a - b) <= 0.05 * Math.max(Math.abs(a), Math.abs(b));
  return near(n, p) || near(n / 100, p) || (p < 1 && near(n / 100, 1 - p)) || (p > 1 && p < 100 && near(n, 100 - p));
}

// Đếm câu: tách sau . ! ? … (có thể kèm ngoặc, nháy đóng) khi theo sau là khoảng trắng.
// Dấu chấm giữa hai chữ số (0.88, 1.366.200) không theo sau bởi khoảng trắng nên không bị tách.
// Che các chữ viết tắt hay gặp để «TP. Hồ Chí Minh», «v.v. » không bị đếm thành hết câu.
const ABBR = /(?<![\p{L}])(v\.v|TP|Tp|PGS|GS|TS|ThS|BS|BSCKII|BSCKI|Dr|Mr|Mrs|Ms|St|No|vs|et al|Th)\./gu;
function sentences(s) {
  const t = s.replace(ABBR, '$1·').trim();
  return t.split(/[.!?…]+["»”’)\]]*\s+/u).filter(x => /[\p{L}\d]/u.test(x));
}
const words = s => s.trim().split(/\s+/).filter(Boolean);

const bad = [];
const count = { 'độ dài': 0, 'thuật ngữ': 0, 'số mới': 0, 'văn sáo': 0 };
const detail = { 'quá số từ': 0, 'quá số câu': 0, 'ít hơn 2 câu': 0 };
const wordDist = [], sentDist = [];
let total = 0, missing = 0, longSent = 0;
const missingAt = [];

const files = readdirSync(resolve(ROOT, 'book')).filter(f => /^\d\d-.*\.md$/.test(f)).sort();
for (const f of files) {
  const sec = Number(f.slice(0, 2));
  const lines = readFileSync(resolve(ROOT, 'book', f), 'utf8').split(/\r?\n/);
  let no = 0, title = '', fields = {};
  const flush = () => {
    if (!no) return;
    const plain = fields[LABEL];
    if (plain == null || !plain.trim()) { missing++; missingAt.push(`Chương ${sec}, mục ${no}`); return; }
    total++;
    const where = `Chương ${sec}, mục ${no}`;
    const problems = [];
    const nw = words(plain).length, ss = sentences(plain), ns = ss.length;
    wordDist.push(nw); sentDist.push(ns);
    if (ss.some(x => words(x).length > 40)) longSent++;
    const len = [];
    if (nw > MAX_WORDS) { len.push(`${nw} từ, quá ${MAX_WORDS}`); detail['quá số từ']++; }
    if (ns > MAX_SENT) { len.push(`${ns} câu, quá ${MAX_SENT}`); detail['quá số câu']++; }
    if (ns < MIN_SENT) { len.push(`${ns} câu, ít hơn ${MIN_SENT}`); detail['ít hơn 2 câu']++; }
    if (len.length) { problems.push(...len); count['độ dài']++; }
    const jar = JARGON.map(([re, name]) => [typeof re === 'function' ? re(plain) : plain.match(re)?.[0], name])
      .filter(([hit]) => hit).map(([hit, name]) => `${name} «${hit}»`);
    if (jar.length) { problems.push(...jar); count['thuật ngữ']++; }
    if (NUMBERS) {
      const pool = numbers([title, fields['Chi phí'] ?? '', fields['Lợi ích'] ?? ''].join(' ')).flat();
      const fresh = numbers(plain).filter(cs => !cs.some(n => pool.some(p => derived(n, p))))
        .map(cs => cs[0]);
      const uniq = [...new Set(fresh)];
      if (uniq.length) { problems.push(`số không có trong Lợi ích: ${uniq.join(', ')}`); count['số mới']++; }
    }
    const vague = VAGUE.filter(re => re.test(plain)).map(re => plain.match(re)[0]);
    if (vague.length) { problems.push(`văn sáo «${vague.join('», «')}»`); count['văn sáo']++; }
    if (problems.length) bad.push(`${f}  ${where}: ${problems.join('; ')}`);
  };
  for (const line of lines) {
    const h = line.match(/^### (\d+)\. (.*)$/);
    if (h) { flush(); no = Number(h[1]); title = h[2]; fields = {}; continue; }
    const m = line.match(/^- (Nói dễ hiểu|Chi phí|Lợi ích):\s?(.*)$/);
    if (m && no) fields[m[1]] = m[2];
  }
  flush();
}

if (!STAT) for (const b of bad) console.log(b);
const rules = NUMBERS ? Object.entries(count) : Object.entries(count).filter(([k]) => k !== 'số mới');
console.log(`\n«${LABEL}» có ${total} dòng, chưa đạt ${bad.length} dòng: ` +
  rules.map(([k, v]) => `${k} ${v}`).join(', ') +
  ` (độ dài gồm: ${Object.entries(detail).map(([k, v]) => `${k} ${v}`).join(', ')})`);
if (missing) console.log(`Có ${missing} mục thiếu dòng «${LABEL}»: ${missingAt.slice(0, 20).join('; ')}${missing > 20 ? '; …' : ''}`);
if (STAT && total) {
  const q = (arr, p) => { const a = [...arr].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(p * a.length))]; };
  const hist = arr => Object.entries(arr.reduce((h, v) => (h[v] = (h[v] ?? 0) + 1, h), {})).map(([k, v]) => `${k} câu: ${v}`).join(', ');
  console.log(`Số từ: p50 ${q(wordDist, 0.5)}, p90 ${q(wordDist, 0.9)}, lớn nhất ${Math.max(...wordDist)}; quá ${MAX_WORDS} từ: ${wordDist.filter(n => n > MAX_WORDS).length} dòng`);
  console.log(`Số câu: p50 ${q(sentDist, 0.5)}, p90 ${q(sentDist, 0.9)}, lớn nhất ${Math.max(...sentDist)}; phân bố ${hist(sentDist)}`);
  console.log(`Tham khảo (không tính là lỗi): ${longSent} dòng có câu dài quá 40 từ`);
}
if (bad.length && !STAT) process.exit(1);
