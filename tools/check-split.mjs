// Quy tắc tách Lợi ích, Ghi chú, Nguồn có hai bản: tools/lib/split-items.mjs (EPUB, PDF) và đoạn
// <split-rules> trong index.html (trang tra cứu, bản offline một file). Script này chạy cả hai bản trên
// từng trường của cả cuốn sách và so kết quả; đồng thời kiểm tra các khối nối lại có trùng từng ký tự
// với bản gốc không, dấu đậm ** có bị tách sang hai khối không.
// Cách dùng: node tools/check-split.mjs     có lỗi thì thoát với mã 1
import { readdirSync } from 'node:fs';
import vm from 'node:vm';
import { read, readBook } from './lib/book.mjs';
import { splitGain, splitSrc } from './lib/split-items.mjs';

const html = read('index.html');
const m = html.match(/\/\/ <split-rules>[\s\S]*?\/\/ <\/split-rules>/);
if (!m) { console.error('Không tìm thấy đoạn // <split-rules> … // </split-rules> trong index.html'); process.exit(1); }
const ctx = {};
vm.runInNewContext(`${m[0]}\nthis.splitGain = splitGain; this.splitSrc = splitSrc;`, ctx);

const { docFiles } = readBook();
const files = [...readdirSync(new URL('../book/', import.meta.url)).filter(f => f.endsWith('.md')).map(f => `book/${f}`), ...docFiles];
const problems = [];
const pieces = { 'Lợi ích': {}, 'Ghi chú': {}, 'Nguồn': {} };
let total = 0, split = 0;
for (const f of files) {
  read(f).split('\n').forEach((line, i) => {
    const mm = line.match(/^\s*- (Lợi ích|Ghi chú|Nguồn): ?(.*)$/);
    if (!mm) return;
    const [, label, body] = mm;
    const at = `${f}:${i + 1} (${label})`;
    const lib = label === 'Nguồn' ? splitSrc(body) : splitGain(body);
    const web = label === 'Nguồn' ? ctx.splitSrc(body) : ctx.splitGain(body);
    total++;
    pieces[label][lib.length] = (pieces[label][lib.length] || 0) + 1;
    if (lib.length > 1) split++;
    if (JSON.stringify(lib) !== JSON.stringify(web)) problems.push(`${at}: split-items.mjs tách thành ${lib.length} khối, index.html tách thành ${web.length} khối`);
    if (label !== 'Nguồn' && lib.join('') !== body) problems.push(`${at}: nối các khối lại không ra đúng bản gốc`);
    // Nguồn: chỉ được bỏ dấu «;» ngăn cách và khoảng trắng ở hai đầu mỗi khối
    if (label === 'Nguồn' && lib.join(';').replace(/\s+/g, '') !== body.trim().replace(/;\s*$/, '').replace(/\s+/g, '')) problems.push(`${at}: nối các khối lại (kèm dấu «;») không ra đúng bản gốc`);
    if (lib.length > 1 && lib.some(c => (c.match(/\*\*/g) || []).length % 2)) problems.push(`${at}: có khối chứa số dấu ** lẻ, chữ đậm bị tách đôi`);
  });
}
for (const p of problems) console.log(p);
const dist = o => Object.entries(o).map(([n, v]) => `${n} khối: ${v}`).join(', ');
for (const [label, o] of Object.entries(pieces)) console.log(`${label}: ${dist(o)}`);
console.log(`${files.length} file, ${total} trường Lợi ích/Ghi chú/Nguồn, tách ${split} trường, ${problems.length} lỗi`);
process.exit(problems.length ? 1 : 0);
