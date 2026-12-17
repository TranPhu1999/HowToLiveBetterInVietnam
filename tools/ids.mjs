// Mã cố định của từng mục: thêm `id=xxxxxx` vào cuối thẻ ẩn <!-- 成本标签: … -->.
//
//   node tools/ids.mjs           # gắn mã cho mục nào chưa có (sync-stats.mjs tự gọi)
//   node tools/ids.mjs --check   # chỉ kiểm tra; thiếu, trùng hoặc sai định dạng thì thoát mã 1 (CI dùng)
//
// Vì sao cần: «Chương N, mục M» đổi khi xoá hay chuyển mục, nên bot, agent và link đã lưu sẽ trỏ
// nhầm. Mã thì không đổi suốt đời của mục: sửa tiêu đề, chuyển chương, đổi số thứ tự đều giữ mã cũ.
// Quy tắc (ghi trong VIETNAM.md):
// - Không bao giờ sửa mã của một mục đã có mã.
// - Xoá mục thì mã đó bỏ luôn, không cấp lại cho mục khác.
// - Gộp hai mục thì giữ mã của mục còn lại; thêm mã của mục bị gộp vào `aliases=` của mục còn lại
//   (dạng aliases=abc234,xyz567) để link cũ vẫn tìm được.
// Mã mới lấy từ băm SHA-256 của «tên file|tiêu đề», nên chạy lại trên cùng nội dung ra cùng kết quả.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { ROOT, readBook } from './lib/book.mjs';

const CHECK = process.argv.includes('--check');
// Bỏ 0/1/i/l/o để đọc to hay chép tay không nhầm
const ALPHABET = '23456789abcdefghjkmnpqrstuvwxyz';
const ID_RE = /^[2-9a-hjkmnp-z]{6}$/;
const TAG_RE = /^(<!--\s*成本标签:\s*)(.*?)(\s*-->)\s*$/;

function makeId(seed) {
  const h = createHash('sha256').update(seed).digest();
  let s = '';
  for (let i = 0; i < 6; i++) s += ALPHABET[h[i] % ALPHABET.length];
  return s;
}

const { bookFiles } = readBook();
const seen = new Map();     // mã → «file, mục N»
const problems = [];
const pending = [];         // mục chưa có mã
const texts = new Map();

for (const f of bookFiles) {
  const lines = readFileSync(join(ROOT, f), 'utf8').split('\n');
  texts.set(f, lines);
  let title = null, tagged = true, where = '';
  const closeEntry = () => { if (title && !tagged) problems.push(`${where}: không có dòng 成本标签 dưới tiêu đề`); };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '');
    const h = line.match(/^### (\d+)\. (.+)$/);
    if (h) { closeEntry(); title = h[2].trim(); tagged = false; where = `${f}, mục ${h[1]}`; continue; }
    const t = line.match(TAG_RE);
    if (!t || !title || tagged) continue;
    tagged = true;
    const kv = Object.fromEntries(t[2].split(/\s+/).map(p => p.split('=')));
    const all = [kv.id, ...(kv.aliases ? kv.aliases.split(',') : [])].filter(Boolean);
    for (const id of all) {
      if (!ID_RE.test(id)) { problems.push(`${where}: mã «${id}» sai định dạng`); continue; }
      if (seen.has(id)) problems.push(`${where}: mã ${id} trùng với ${seen.get(id)}`);
      else seen.set(id, where);
    }
    if (!kv.id) pending.push({ f, i, title, where });
  }
  closeEntry();
}

if (CHECK) {
  for (const p of pending) problems.push(`${p.where}: chưa có mã (chạy node tools/ids.mjs)`);
  if (problems.length) {
    console.error(`Mã cố định có ${problems.length} lỗi:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`Mã cố định: ${seen.size} mã, không thiếu, không trùng.`);
  process.exit(0);
}

if (problems.length) {
  console.error(`Phải sửa tay trước:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
const touched = new Set();
for (const p of pending) {
  let id, n = 0;
  do { id = makeId(`${p.f}|${p.title}${n ? '|' + n : ''}`); n++; } while (seen.has(id));
  seen.set(id, p.where);
  const lines = texts.get(p.f);
  const cr = lines[p.i].endsWith('\r') ? '\r' : '';
  lines[p.i] = lines[p.i].replace(/\r$/, '').replace(TAG_RE, (_, a, body, c) => `${a}${body} id=${id}${c}`) + cr;
  touched.add(p.f);
}
for (const f of touched) writeFileSync(join(ROOT, f), texts.get(f).join('\n'));
console.log(pending.length ? `Đã gắn mã cho ${pending.length} mục trong ${touched.size} file.` : `Mã cố định: ${seen.size} mã, không có mục mới.`);
