// Đóng skill life-decision-guide cùng toàn bộ nội dung sách thành một file zip dùng offline.
// Cách dùng: node tools/skill/build.mjs [đường dẫn ra] [--flat]   mặc định ra dist/life-decision-guide.zip
//
// Trong kho, skill chỉ có một file SKILL.md, nội dung sách lấy từ kho trên máy hoặc tải từ GitHub.
// Đem đi nơi khác tải lên hay gửi cho người khác thì bên kia thường không vào được GitHub, nên gói
// kèm luôn nội dung sách. Trong gói có:
//   life-decision-guide/SKILL.md              nguyên văn, lấy từ skills/life-decision-guide/
//   life-decision-guide/README.md             gói này là gì, cài thế nào, đóng ngày nào
//   life-decision-guide/references/README.md  README của sách (Bước 2 của SKILL.md đọc bảng câu hỏi trong đó)
//   life-decision-guide/references/book/      nội dung các chương
//   life-decision-guide/references/docs/      các bài dài có link trong README (không kèm hồ sơ kiểm chứng)
//   life-decision-guide/references/index.tsv  mỗi mục một dòng: tiêu đề, nhãn chi phí, mức hiệu quả/chi phí, mức bằng chứng
//   life-decision-guide/references/VERSION.txt    thời điểm đóng gói và mã commit
//
// Mặc định zip có thêm một lớp thư mục life-decision-guide/, giải nén vào ~/.claude/skills/ là đúng chỗ.
// Nơi tải lên yêu cầu SKILL.md nằm ở gốc file nén thì thêm --flat.
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { zip } from '../lib/zip.mjs';
// BOOK_TITLE là tên sách tiếng Việt; ORIGINAL là tác phẩm gốc tiếng Trung, chỉ dùng để ghi nguồn.
import { ROOT, REPO, SITE, BOOK_TITLE as TITLE, ORIGINAL, read, readBook, COST_W, ratioOf, gitCommit, buildStamp, STAMP_TZ } from '../lib/book.mjs';

const args = process.argv.slice(2);
const flat = args.includes('--flat');
const OUT = resolve(ROOT, args.find(a => !a.startsWith('--')) ?? 'dist/life-decision-guide.zip');
const NAME = 'life-decision-guide';

// Nhãn chi phí trong sách vẫn giữ cú pháp tiếng Trung (<!-- 成本标签: … -->), vì index.html và
// sync-stats đọc nó. Trong index.tsv thì ghi giá trị bằng tiếng Việt để tìm và đọc cho dễ.
// Nghĩa lấy theo các bảng nhãn trong index.html (LENS_LABEL, RATIO_LABEL, LEVEL_LABEL, LABEL, WHO_LABEL).
const VI = {
  ratio: { '极高': 'rất cao', '高': 'cao', '一般': 'bình thường' },
  level: { '大': 'lớn', '中': 'vừa', '小': 'nhỏ' },
  lens: { '死亡率': 'tuổi thọ', '金钱': 'tiền', '时间': 'thời gian', '自由': 'tự do' },
  money: { '0': 'không tốn', '少': 'ít', '多': 'nhiều' },
  time: { '少': 'tiện tay', '中': 'vài giờ', '多': 'mỗi ngày' },
  will: { '否': 'không', '些': 'một chút', '是': 'lâu dài' },
  who: {
    '怀孕': 'mang thai hoặc chuẩn bị mang thai', '婴幼儿': 'nhà có con dưới 3 tuổi', '孩子': 'nhà có con 3 đến 18 tuổi', '老人': 'nhà có người già',
    '35岁': 'từ 35 tuổi', '60岁': 'từ 60 tuổi', '女性': 'nữ',
  },
};
const vi = (map, v, where) => {
  if (!(v in map)) throw new Error(`${where}: giá trị «${v}» không có trong bảng dịch nhãn của build.mjs`);
  return map[v];
};
// 人群=: dấu phẩy là «hoặc», dấu cộng là «và». Trong index.tsv ghi «/» là hoặc, «+» là và.
const whoVi = (v, where) => v.split(',').map(or => or.split('+').map(x => vi(VI.who, x, where)).join(' + ')).join(' / ');

// Chính xác đến phút, theo giờ Việt Nam (buildStamp trong tools/lib/book.mjs).
const stamp = buildStamp();

// ---------- Đọc các mục, chỉ lấy mấy thứ chỉ mục cần ----------
function parseSection(file) {
  const md = read(file);
  const head = md.match(/^# (\d+)\. (.+)$/m);
  if (!head) throw new Error(`${file}: không tìm thấy dòng «# N. Tên chương»`);
  const entries = [];
  let e = null;
  for (const line of md.split('\n')) {
    const h = line.match(/^### (\d+)\. (.+)$/);
    if (h) { e = { n: h[1], title: h[2].trim() }; entries.push(e); continue; }
    if (!e) continue;
    const tag = line.match(/^<!--\s*成本标签:\s*(.*?)\s*-->/);
    if (tag) {
      for (const kv of tag[1].split(/\s+/)) { const [k, v] = kv.split('='); e[k] = v; }
      continue;
    }
    const grade = line.match(/^- Mức bằng chứng:\s*([ABC])/);
    if (grade) e.grade = grade[1];
    if (/^- Ghi chú:\s*Tranh cãi/.test(line)) e.dispute = true;
  }
  return { file, sec: head[1], name: head[2].trim(), entries };
}

const { bookFiles, docFiles } = readBook();
const sections = bookFiles.map(parseSection);

const COLS = ['Chương', 'Mục', 'Tiêu đề', 'Hiệu quả/chi phí', 'Lợi ích', 'Thước đo', 'Tiền', 'Thời gian', 'Kiên trì', 'Bằng chứng', 'Tranh cãi', 'Đối tượng', 'File'];
const rows = [];
const tally = { '极高': 0, '高': 0, '一般': 0 };
let disputes = 0;
for (const s of sections) {
  for (const e of s.entries) {
    const where = `Chương ${s.sec}, mục ${e.n}`;
    const tagged = e.钱 in COST_W.money && e.时间 in COST_W.time && e.毅力 in COST_W.will && e.收益;
    if (!tagged) throw new Error(`${where}: nhãn chi phí thiếu, chỉ mục không tính được mức hiệu quả/chi phí`);
    const ratio = ratioOf(COST_W.money[e.钱] + COST_W.time[e.时间] + COST_W.will[e.毅力], e.收益);
    tally[ratio]++;
    if (e.dispute) disputes++;
    rows.push([s.sec, e.n, e.title.replace(/\t/g, ' '), VI.ratio[ratio], vi(VI.level, e.收益, where),
      e.口径 ? vi(VI.lens, e.口径, where) : '', vi(VI.money, e.钱, where), vi(VI.time, e.时间, where), vi(VI.will, e.毅力, where),
      e.grade ?? '', e.dispute ? 'Tranh cãi' : '', e.人群 ? whoVi(e.人群, where) : '', s.file]);
  }
}
const index = [COLS, ...rows].map(r => r.join('\t')).join('\n') + '\n';

// ---------- Hai file hướng dẫn trong gói ----------
const commit = gitCommit();
const version = `${TITLE} · skill life-decision-guide
Thời điểm đóng gói: ${stamp} (${STAMP_TZ})
Phiên bản nội dung: ${commit ? commit.slice(0, 7) : 'không rõ'}
${sections.length} chương, ${rows.length} mục, ${docFiles.length} bài dài
Nội dung mới nhất: ${REPO}
`;

const readme = `# Skill quyết định trong cuộc sống (${NAME})

Skill này để trợ lý AI trả lời câu hỏi cụ thể theo «${TITLE}»: có nên làm không, có đáng không, chọn cái nào, gặp chuyện thì làm gì trước, được nhận khoản tiền nào, làm vậy có phạm luật không.

Skill tra các mục liên quan trong sách trước, rồi xếp thứ tự theo cách sách tính toán để trả lời, mỗi ý ghi rõ lấy từ chương mấy, mục mấy. Không tra thấy thì nói không tra thấy, không tự bịa số theo trí nhớ.

## Trong gói có gì

- \`SKILL.md\`: quy tắc cho trợ lý AI.
- \`references/\`: toàn bộ nội dung sách, ${sections.length} chương, ${rows.length} mục, thêm ${docFiles.length} bài dài. Tra được mà không cần mạng.
- \`references/index.tsv\`: mỗi mục một dòng, có nhãn chi phí, mức hiệu quả/chi phí và mức bằng chứng, dùng để tìm và xếp thứ tự.
- \`references/VERSION.txt\`: thời điểm đóng gói nội dung này. Gói này đóng lúc ${stamp} (${STAMP_TZ}).

## Cài thế nào

Đặt cả thư mục \`${NAME}\` vào thư mục skill của trợ lý AI, rồi mở lại phiên làm việc.

- Claude Code: \`~/.claude/skills/\`
- Codex: \`~/.agents/skills/\`
- Trợ lý khác có hỗ trợ SKILL.md: đặt vào thư mục skill của nó, hoặc bảo nó đọc thẳng file SKILL.md này.

Cài xong, hỏi thẳng «bạn nhờ tôi ký bảo lãnh vay tiền, có nên ký không», «mỗi ngày đi làm mất hai tiếng có đáng không» là skill tự chạy.

## Giới hạn

Sách chỉ đưa hướng chung, không thay bác sĩ, luật sư, kế toán. Với bệnh cụ thể, vụ việc cụ thể, thuế cụ thể, skill chỉ theo các mục trong sách để chỉ hướng và nói nên tìm ai.

Nội dung sách luôn được cập nhật. Số tiền, thời hạn, danh sách về chính sách có thể thay đổi. Câu trả lời sẽ ghi kèm ngày đóng gói này. Việc quan trọng thì hãy kiểm lại qua link chính thức ở dòng «Nguồn» của mục.

## Nguồn và giấy phép

Nội dung lấy từ dự án mã nguồn mở «${TITLE}».

- Kho: ${REPO}
- Trang tra cứu trực tuyến: ${SITE}

Bản này phỏng theo «${ORIGINAL.title}» của ${ORIGINAL.author} (${ORIGINAL.url}), giấy phép CC BY 4.0.

Nội dung sách (phần chữ trong \`references/\`) phát hành theo CC BY 4.0. Đăng lại, chỉnh sửa thì phải ghi nguồn và kèm link giấy phép https://creativecommons.org/licenses/by/4.0/deed.vi . SKILL.md dùng giấy phép MIT.
`;

// ---------- Đóng gói ----------
const prefix = flat ? '' : `${NAME}/`;
const text = s => Buffer.from(s, 'utf8');
const files = [
  { name: `${prefix}SKILL.md`, data: text(read(`skills/${NAME}/SKILL.md`)) },
  { name: `${prefix}README.md`, data: text(readme) },
  { name: `${prefix}references/README.md`, data: text(read('README.md')) },
  { name: `${prefix}references/index.tsv`, data: text(index) },
  { name: `${prefix}references/VERSION.txt`, data: text(version) },
  ...[...bookFiles, ...docFiles].map(f => ({ name: `${prefix}references/${f}`, data: text(read(f)) })),
];

const buf = zip(files, new Date(), { unix: true });
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, buf);

const raw = files.reduce((n, f) => n + f.data.length, 0);
console.log(`${sections.length} chương, ${rows.length} mục | rất cao ${tally['极高']}, cao ${tally['高']}, bình thường ${tally['一般']} | tranh cãi ${disputes} | bài dài ${docFiles.length}`);
console.log(`${files.length} file, giải nén ra ${(raw / 1024 / 1024).toFixed(2)} MB, zip ${(buf.length / 1024).toFixed(0)} KB${flat ? ' (SKILL.md ở gốc file nén)' : ''}`);
console.log(OUT);
