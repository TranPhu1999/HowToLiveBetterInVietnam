// Bảng đối chiếu tham chiếu chéo: mỗi chỗ «mục N» hay «Chương N, mục M» trong sách được
// giải ra tiêu đề của mục mà nó thật sự trỏ tới, rồi ghi vào docs/doi-chieu-tham-chieu.md.
// File đó được commit, nên khi chèn hay xoá mục làm số mục xê dịch, git diff sẽ cho thấy
// ngay: số mục không đổi mà tiêu đề ở cột «trỏ tới» đổi, tức là tham chiếu bị lệch.
//
//   node tools/check-refs.mjs            # tạo lại bảng đối chiếu (sync-stats.mjs tự gọi)
//   node tools/check-refs.mjs --check    # chỉ kiểm, không ghi file; có lỗi thì thoát mã 1 (CI dùng)
//   node tools/check-refs.mjs --suspect  # liệt kê đầy đủ các tham chiếu thiếu neo (vẫn ghi file)
//
// Bản này viết lại cho bản tiếng Việt (12/2026). Bản tiếng Trung đọc «第 X 节第 Y 条»;
// bản này đọc «Chương N, mục M» (khác chương) và «mục M» (trong chương).
// Tham chiếu trong bài dài docs/ phải viết đủ «Chương N, mục M».
//
// Cắt dòng luôn dùng /\r?\n/: file trong book/ có cả CRLF lẫn LF, và dấu . của regex JS
// không khớp \r.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK_ONLY = process.argv.includes('--check');
const SUSPECT = process.argv.includes('--suspect');
const OUT_FILE = 'doi-chieu-tham-chieu.md';

// Tham chiếu trong chương («xem mục 8») chỉ tìm trong mấy trường này. Trường Nguồn toàn là
// trích dẫn văn bản ngoài («mục 4.3.1», «Mục 6 của nghị định»), quét vào chỉ ra báo nhầm.
const FIELDS = /^- (Chi phí|Nói dễ hiểu|Lợi ích|Ghi chú):/;
// Tham chiếu khác chương («Chương 11, mục 16») không lẫn với văn bản ngoài, nên quét cả Nguồn.
const CROSS_FIELDS = /^- (Chi phí|Nói dễ hiểu|Lợi ích|Ghi chú|Nguồn):/;

const files = readdirSync(resolve(ROOT, 'book')).filter(f => /^\d\d-.*\.md$/.test(f)).sort();
// docs/ chỉ lấy file .md ở gốc. Thư mục con docs/核实记录/ là nhật ký kiểm chứng, số mục
// trong đó là trạng thái lúc ghi, không đi theo sách. Bỏ cả bảng đối chiếu cũ lẫn mới.
const docs = readdirSync(resolve(ROOT, 'docs'))
  .filter(f => f.endsWith('.md') && f !== OUT_FILE && f !== '引用对照.md').sort();

// sections[số chương] = { file, titles: Map(số mục → tiêu đề) }
const sections = new Map();
for (const f of files) {
  const num = Number(f.slice(0, 2));
  const titles = new Map();
  for (const line of readFileSync(resolve(ROOT, 'book', f), 'utf8').split(/\r?\n/)) {
    const m = /^### (\d+)\. (.*)$/.exec(line);
    if (m) titles.set(Number(m[1]), m[2].trim());
  }
  sections.set(num, { file: f, titles });
}

// Phần số của một tham chiếu: «3», «3, 10 và 11», «11 đến 14», «11–14».
const SPEC = '\\d+(?:\\s*(?:,|và|đến|tới|–)\\s*\\d+)*';
// Tách thành [số mục, có phải bung từ khoảng hay không]. Khoảng («mục 11 đến 14») trỏ cả một
// khối, không thể có neo cho từng mục, nên các mục bung ra được miễn kiểm neo. Chúng vẫn vào
// bảng đối chiếu, bị lệch thì thấy qua diff.
const nums = s => {
  const out = [];
  for (const raw of s.split(/\s*(?:,|và)\s*/)) {
    const part = raw.trim();
    const r = /^(\d+)\s*(?:đến|tới|–)\s*(\d+)$/.exec(part);
    if (r) {
      const [a, b] = [Number(r[1]), Number(r[2])];
      if (b >= a && b - a <= 30) for (let i = a; i <= b; i++) out.push([i, true]);
      continue;
    }
    if (/^\d+$/.test(part)) out.push([Number(part), false]);
  }
  return out;
};

const CROSS_RE = new RegExp(`Chương\\s+(\\d+),\\s*mục\\s+(${SPEC})`, 'g');
// Phần nối tiếp của một tham chiếu khác chương: «(neo), mục 31» hoặc «(neo) và mục 38».
// Chỉ nối khi giữa hai «mục» không có gì ngoài một cặp ngoặc neo và dấu phẩy hay chữ «và».
const CHAIN_RE = new RegExp(`^\\s*(?:\\([^()]*\\))?\\s*(?:,\\s*và|,|và)\\s*mục\\s+(${SPEC})`);
// «mục» đứng riêng (không phải «danh mục», «tiểu mục», «đề mục», «chuyên mục», «hạng mục»).
const LOCAL_RE = new RegExp(`(?<![\\p{L}])([Mm]ục)\\s+(${SPEC})`, 'gu');
const NOT_LOCAL_PREV = /(?:danh|tiểu|đề|chuyên|hạng)\s*$/i;
// Số mục của văn bản ngoài: «mục 4.3.1», «Mục 3.3(g)».
const DOTTED_NEXT = /^[.(][\da-z]/;
// Trích dẫn văn bản ngoài, nhận diện bằng thứ đứng sát ngay trước «mục N»: tên văn bản trong
// «…» hay "…", số hiệu văn bản («Nghị định 82/2020/NĐ-CP, …»), «Điều/khoản/điểm/Phần/Phụ lục»,
// hoặc «chương <tên chương của văn bản>,». Chỉ nhận «sát ngay trước», không đoán theo cửa sổ
// dài. Cái giá là trích dẫn văn bản ngoài phải tự nêu tên văn bản: viết «Mục 6 của nghị định
// ghi …», không viết trơn «Mục 6 ghi …» (đằng nào câu cũng phải tự hiểu được).
const CITE_TAIL = /(?:[»"”]\s*,?|\d+\/[\w/-]*\s*,?|(?:Điều|điều|khoản|điểm|Phần|phần|Phụ lục|phụ lục)\s+[\w.]+\s*,?|[Cc]hương\s+[IVXLC]+\s*,?|[Cc]hương\s+[^,.;\d]{2,40},|(?:của|trong|theo)\s+(?:luật|Luật|nghị định|Nghị định|thông tư|Thông tư|quyết định|Quyết định|hướng dẫn|văn bản|tài liệu|báo cáo|bản)[^,.;]{0,40})$/;
// Sau «mục N» là «của …/trong …» + văn bản ngoài thì cũng là trích dẫn: «Mục 6 của nghị định».
const CITE_AFTER = /^\s*(?:của|trong)\s+(?:giấy phép|luật|nghị định|thông tư|quyết định|hướng dẫn|văn bản|tài liệu|báo cáo|bản|công ước|điều lệ|quy chế|tiêu chuẩn|chương trình)/i;

// Chỉ đường tương đối («xem mục trên», «như mục trước») bị cấm: nó không mang số mục, chèn
// mục mới là lệch theo mà bảng đối chiếu không thấy. Cách viết số nhiều/đếm («các mục dưới
// đây», «Bảy mục sau») là lời dẫn chung, không trỏ một mục cụ thể, nên cho qua.
const RELATIVE_RE = /(?<![\p{L}])(?<!(?:các|những|mấy|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|\d+)\s)mục\s+(?:ngay\s+)?(?:trên|dưới|trước|sau|kế tiếp|tiếp theo|bên trên|bên dưới)(?![\p{L}])/giu;

// Tách âm tiết tiếng Việt, chữ thường. Neo được tính theo chuỗi âm tiết liên tiếp trùng với
// tiêu đề mục đích. Từ quá phổ biến không tự mình làm neo được: một chuỗi chỉ toàn những từ
// này («của bạn», «không được») trùng tiêu đề là chuyện ngẫu nhiên.
const STOP = new Set(('và là của có cho với các những một khi thì mà để bị đã đang sẽ này đó ở trong ra vào lên ' +
  'xuống bạn mình nếu hay hoặc từ đến theo về như cũng vẫn phải nên không được người rồi lại còn ' +
  'nhiều ít hơn rất chỉ đi làm xem mục chương nói trên dưới trước sau tiếp').split(' '));
const syl = s => (s.toLowerCase().match(/[\p{L}]+/gu) ?? []);
const longest = (text, title) => {
  const a = syl(text), b = syl(title);
  let best = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      let n = 0;
      while (i + n < a.length && j + n < b.length && a[i + n] === b[j + n]) n++;
      if (!n || n <= best) continue;
      if (a.slice(i, i + n).every(w => STOP.has(w))) continue;
      best = n;
    }
  }
  return best;
};
// Từ viết tắt và số cũng là neo: 115, HIV, BHYT, PrEP. Chỉ nhận từ viết tắt (từ 2 chữ hoa,
// hoặc chữ hoa xen giữa như PrEP) và số từ 3 chữ số. Không nhận chữ thường: tiếng Việt
// không dấu («con», «xem», «tim») cũng là chữ Latinh, nhận vào thì neo nào cũng trùng.
const TOKEN_RE = /(?<![\p{L}\d])(?:[A-Z]{2,}[A-Za-z0-9]*|[A-Z][a-z]+[A-Z][A-Za-z0-9]*|\d{3,})(?![\p{L}\d])/gu;
const token = (text, title) => (text.match(TOKEN_RE) ?? [])
  .some(t => new RegExp(`(?<![\\p{L}\\d])${t}(?![\\p{L}\\d])`, 'u').test(title));

const out = [];
const problems = [];
const suspects = [];
const weak = [];
let total = 0;

const targets = [
  ...files.map(f => ({ f, dir: 'book', isDoc: false })),
  ...docs.map(f => ({ f, dir: 'docs', isDoc: true })),
];

// Vị trí dấu ngắt cuối cùng trong s. Dấu chấm trong số («3.5», «0.69») không tính.
const lastIdx = (s, marks) => {
  for (let k = s.length - 1; k >= 0; k--) {
    if (!marks.includes(s[k])) continue;
    if (s[k] === '.' && /\d/.test(s[k - 1] ?? '') && /\d/.test(s[k + 1] ?? '')) continue;
    return k;
  }
  return -1;
};
const SENT = ['.', ';', '!', '?', ':'];
// Một tham chiếu trước đó trên cùng dòng cũng là ranh giới: trong «Chương 1, mục 30 (a),
// mục 31 (b)», neo «(a)» thuộc mục 30, không được tính làm neo cho mục 31.
const cutPrevRef = s => {
  let k = -1;
  for (const m of s.matchAll(/[Mm]ục\s+\d+(?:\s*\([^()]*\))?/g)) k = m.index + m[0].length;
  return k < 0 ? s : s.slice(k);
};
// Ngữ cảnh rộng: từ đầu câu tới chỗ tham chiếu (tối đa 120 ký tự).
const ctxOf = (line, idx) => {
  const before = cutPrevRef(line.slice(0, idx));
  return before.slice(lastIdx(before, SENT) + 1).slice(-120).replace(/\|/g, '｜').trim();
};
// Ngữ cảnh hẹp: chỉ mệnh đề (tính theo dấu phẩy) chứa tham chiếu. Mệnh đề quá ngắn
// («…, xem mục 11») thì lùi thêm một mệnh đề.
const narrowOf = (line, idx) => {
  const before = cutPrevRef(line.slice(0, idx));
  const marks = [...SENT, ','];
  const k1 = lastIdx(before, marks);
  const tail = before.slice(k1 + 1);
  if (syl(tail).filter(w => !STOP.has(w)).length >= 2 || k1 < 0) return tail;
  const head = before.slice(0, k1);
  return head.slice(lastIdx(head, marks) + 1) + ',' + tail;
};
// Chữ ngay sau tham chiếu. Có ngoặc neo «mục 16 (giấy vay và bảo lãnh)» thì chỉ lấy phần
// trong ngoặc; không có thì lấy tới tham chiếu kế tiếp hoặc hết câu (tối đa 60 ký tự).
const afterOf = rest => {
  const p = /^\s*\(([^()]*)\)/.exec(rest);
  if (p) return p[1].replace(/\|/g, '｜');
  let end = rest.search(/[.;!?](?!\d)|[Mm]ục\s+\d|Chương\s+\d/);
  return (end === -1 ? rest : rest.slice(0, end)).slice(0, 60).replace(/\|/g, '｜');
};

for (const { f, dir, isDoc } of targets) {
  const num = isDoc ? 0 : Number(f.slice(0, 2));
  const self = isDoc ? null : sections.get(num);
  const lines = readFileSync(resolve(ROOT, dir, f), 'utf8').split(/\r?\n/);
  const rows = [];
  let cur = 0;
  let unit = isDoc ? 'đầu bài' : 'đầu chương';

  lines.forEach((line, i) => {
    if (isDoc) {
      const h = /^#{1,6}\s+(.+?)\s*$/.exec(line);
      if (h) { unit = h[1].slice(0, 30); return; }
    } else {
      const t = /^### (\d+)\. (.*)$/.exec(line);
      if (t) { cur = Number(t[1]); unit = `mục ${cur}`; return; }
    }
    const inEntry = !isDoc && cur > 0;
    if (inEntry ? !CROSS_FIELDS.test(line) : !line.trim()) return;
    if (line.startsWith('<!--')) return;

    for (const m of line.matchAll(RELATIVE_RE)) {
      problems.push(`${f}:${i + 1} ${unit} dùng chỉ đường tương đối «${m[0]}», đổi thành «mục N (từ neo)»`);
    }

    // Khác chương: «Chương N, mục M». Cách viết nối tiếp «Chương 1, mục 30 (…), mục 31 (…)
    // và mục 38 (…)» vẫn thuộc Chương 1: các «mục» nối sau được tính cùng chương, và bị xoá
    // khỏi dòng trước khi quét tham chiếu trong chương.
    const crossSpans = [];
    for (const m of line.matchAll(CROSS_RE)) {
      const target = sections.get(Number(m[1]));
      const parts = [{ spec: m[2], at: m.index, end: m.index + m[0].length }];
      let end = m.index + m[0].length;
      for (;;) {
        const c = CHAIN_RE.exec(line.slice(end));
        if (!c) break;
        const at = end + c[0].lastIndexOf('mục');
        end += c[0].length;
        parts.push({ spec: c[1], at, end });
      }
      crossSpans.push([m.index, end]);
      for (const p of parts) {
        const rest = line.slice(p.end);
        for (const [x, range] of nums(p.spec)) {
          const title = target?.titles.get(x);
          rows.push({ from: unit, range, ref: `Chương ${m[1]}, mục ${x}`, title, line: i + 1,
            ctx: ctxOf(line, p.at), narrow: narrowOf(line, p.at), after: afterOf(rest) });
          if (!target) problems.push(`${f}:${i + 1} ${unit} trỏ «Chương ${m[1]}, mục ${x}»: không có chương này`);
          else if (!title) problems.push(`${f}:${i + 1} ${unit} trỏ «Chương ${m[1]}, mục ${x}»: chương đó không có mục này`);
        }
      }
    }

    // Bài dài không có khái niệm «trong chương»: «mục N» trơn trong docs/ không quét.
    if (isDoc) return;
    if (inEntry && !FIELDS.test(line)) return;

    // Xoá các tham chiếu khác chương (giữ nguyên độ dài để chỉ số không lệch).
    let stripped = line;
    for (const [a, b] of crossSpans) stripped = stripped.slice(0, a) + ' '.repeat(b - a) + stripped.slice(b);
    for (const m of stripped.matchAll(LOCAL_RE)) {
      const before = stripped.slice(0, m.index);
      const rest = stripped.slice(m.index + m[0].length);
      if (NOT_LOCAL_PREV.test(before)) continue;
      if (DOTTED_NEXT.test(rest)) continue;
      if (CITE_TAIL.test(before.replace(/\s+$/, ''))) continue;
      if (CITE_AFTER.test(rest)) continue;
      for (const [x, range] of nums(m[2])) {
        const title = self.titles.get(x);
        rows.push({ from: unit, range, ref: `mục ${x}`, title, line: i + 1,
          ctx: ctxOf(stripped, m.index), narrow: narrowOf(stripped, m.index), after: afterOf(rest) });
        if (!title) problems.push(`${f}:${i + 1} ${unit} trỏ «mục ${x}»: chương này chỉ có ${self.titles.size} mục (nếu đây là số mục của văn bản ngoài thì ghi rõ tên văn bản)`);
        if (inEntry && x === cur) problems.push(`${f}:${i + 1} mục ${cur} tự trỏ vào chính nó`);
      }
    }
  });

  // Neo: chữ quanh tham chiếu phải có một đoạn trùng với tiêu đề mục đích, để khi số mục bị
  // lệch thì thấy ngay. Trong mệnh đề chứa tham chiếu hoặc ngay sau nó cần 2 âm tiết liên tiếp
  // trùng (một từ ghép); xa hơn trong cùng câu thì cần 3.
  for (const r of rows) {
    if (!r.title || r.range) continue;
    const near = r.narrow + ' ' + r.after;
    const wide = r.ctx + ' ' + r.after;
    if (token(near, r.title) || longest(near, r.title) >= 2 || longest(wide, r.title) >= 3) continue;
    const list = longest(wide, r.title) >= 2 ? weak : suspects;
    list.push(`${f}:${r.line} ${r.from} → «${r.ref}» ${r.title.slice(0, 60)}\n      …${r.ctx.slice(-60)}【${r.ref}】${r.after.slice(0, 60)}`);
  }

  if (!rows.length) continue;
  total += rows.length;
  out.push(`## ${isDoc ? 'docs/' : ''}${basename(f, '.md')}\n`);
  out.push('| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |');
  out.push('| --- | --- | --- | --- |');
  for (const r of rows) {
    const title = r.title ? r.title : '**mục không tồn tại**';
    out.push(`| ${r.from} | ${r.ref} | ${title} | …${r.ctx.slice(-60)}… |`);
  }
  out.push('');
}

const body = [
  '# Bảng đối chiếu tham chiếu chéo',
  '',
  'File này do `node tools/check-refs.mjs` tạo ra. Đừng sửa tay.',
  '',
  'Tham chiếu «mục N» trong sách chỉ ghi số mục, không ghi nội dung. Chèn hay xoá một mục',
  'thì các tham chiếu phía sau đều lệch, mà số mục lệch thường vẫn nằm trong phạm vi nên',
  'kiểm tra vượt phạm vi không bắt được. Vì vậy bảng này ghi ra tiêu đề mà mỗi tham chiếu',
  '**thật sự trỏ tới** và được commit. Sửa mục xong thì tạo lại bảng. Trong `git diff`,',
  'chỗ nào số mục không đổi mà tiêu đề đổi là tham chiếu đã bị lệch.',
  '',
  'Phạm vi quét: phần mở đầu và các mục của mỗi chương trong `book/`, cộng các bài dài',
  'ở gốc `docs/`. Bài dài không có «trong chương», nên «mục N» trơn trong bài dài không',
  'được quét; tham chiếu trong bài dài phải viết đủ «Chương N, mục M».',
  '',
  'Lớp bảo vệ thứ hai là **neo**: quanh mỗi tham chiếu phải có một cụm từ trùng với tiêu đề',
  'mục đích, ví dụ «xem mục 16 (giấy vay và bảo lãnh)». Trong mệnh đề chứa tham chiếu cần',
  '2 âm tiết liên tiếp trùng, xa hơn trong cùng câu cần 3. Cụm chỉ gồm từ phổ biến («của',
  'bạn», «không được») không tính. `--check` coi tham chiếu không có neo là lỗi. Tham chiếu',
  'theo khoảng («mục 11 đến 14») được miễn neo.',
  '',
  `Tổng cộng ${total} tham chiếu.`,
  '',
  ...out,
].join('\n');

if (problems.length) {
  console.log('Cần xem lại:');
  for (const p of problems) console.log('  ' + p);
  console.log('');
}
if (SUSPECT && suspects.length) {
  console.log(`Tham chiếu không có neo (${suspects.length}):`);
  for (const s of suspects) console.log('  ' + s);
  console.log('');
}
if (SUSPECT && weak.length) {
  console.log(`Neo chỉ trùng ở xa, ngoài mệnh đề (${weak.length}):`);
  for (const s of weak) console.log('  ' + s);
  console.log('');
}

if (CHECK_ONLY) {
  if (suspects.length) {
    console.log(`${suspects.length} tham chiếu không có neo, lệch thì không ai thấy. Thêm «(từ neo)» lấy từ tiêu đề mục đích (chạy --suspect để xem hết):`);
    for (const s of suspects.slice(0, 10)) console.log('  ' + s.split('\n')[0]);
    if (suspects.length > 10) console.log(`  …và ${suspects.length - 10} chỗ khác`);
  }
  if (weak.length) {
    console.log(`${weak.length} tham chiếu chỉ có neo ở xa, coi như không có neo (chạy --suspect để xem hết):`);
    for (const s of weak.slice(0, 10)) console.log('  ' + s.split('\n')[0]);
    if (weak.length > 10) console.log(`  …và ${weak.length - 10} chỗ khác`);
  }
  const bad = problems.length + suspects.length + weak.length;
  console.log(bad ? `Tổng cộng ${bad} chỗ cần xử lý` : `Kiểm tra tham chiếu đạt: ${total} tham chiếu đều trỏ đúng chỗ và có neo`);
  process.exit(bad ? 1 : 0);
}

writeFileSync(resolve(ROOT, 'docs', OUT_FILE), body, 'utf8');
console.log(`Đã ghi docs/${OUT_FILE}, ${total} tham chiếu`);
