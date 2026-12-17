// 统计对齐：改完条目跑一次。按顺序做四件事：
// ① 重算全书的统计数字，回写 README.md、index.html、tools/og.html；
// ② 调 check-refs.mjs 重算 docs/引用对照.md，调 updates.mjs 重算 updates.json；
// ③ 调 check-plain.mjs 查说人话，不合格只提示不中断；
// ④ 用无头 Chrome 把 tools/og.html 重新截成 og.png。
//
//   node tools/sync-stats.mjs                   # 全做
//   node tools/sync-stats.mjs --no-screenshot   # 不截图
//   node tools/sync-stats.mjs --check           # 只比对 ① 不写，有过时的数字则退出码 1（CI 用）
//
// Chrome 按常见安装位置找，装在别处就设环境变量 CHROME 指到可执行文件。
// og.html 用的是微软雅黑，Linux 上没有就会换成别的字体，截出来的图和 Windows 上不一样；
// CI 只跑 --check 不截图，也是这个原因。
//
// 2026-09-29 从 sync-stats.ps1 移植过来，ps1 已删：它只在 Windows 上跑，
// 网页上直接合并的外部 PR 完全经过不了它，数字过时了也没有任何检查会红。
// ① 只替换数字本身，不动任何其他文字。
// 数字口径：条目数 = book/*.md 里的 ### 标题数；节数 = book/*.md 的文件数；
// A/B/C = 证据等级行的首字母（带（争议）后缀的照样算）；争议 = 备注以「争议」开头的条数；
// TODO = 正文里含「待核实」或「TODO」的行数；链接 = 「- 来源：」和「- 备注：」行里的 http(s) 总数；
// 性价比三档的规则在 tools/lib/book.mjs，抄自 index.html。
// 切行用 /\r?\n/，理由见 check-refs.mjs 文件头。
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { COST_W as W, ratioOf } from './lib/book.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const read = f => readFileSync(join(ROOT, f), 'utf8');

// 档位规则（tools/lib/book.mjs）和 index.html 的 COST_W、e.ratio 两行一致；那两行改了那边必须跟着改，所以先比对一次
const indexText = read('index.html');
const COST_W_LINE = "const COST_W = { money:{'0':0,'少':1,'多':2}, time:{'少':0,'中':1,'多':2}, will:{'否':0,'些':1,'是':2} };";
const RATIO_LINE = "e.ratio = e.level === '大' ? (e.cs === 0 ? '极高' : (e.cs <= 2 ? '高' : '一般'))";
if (!indexText.includes(COST_W_LINE)) throw new Error('Dòng COST_W trong index.html đã đổi; hãy sửa trọng số chi phí trong tools/lib/book.mjs cho khớp');
if (!indexText.includes(RATIO_LINE)) throw new Error('Dòng e.ratio trong index.html đã đổi; hãy sửa quy tắc xếp hạng hiệu quả/chi phí trong tools/lib/book.mjs cho khớp');

const bookFiles = readdirSync(join(ROOT, 'book')).filter(f => f.endsWith('.md')).sort();
const sections = bookFiles.length;
let entries = 0, dispute = 0, todo = 0, links = 0;
const grade = { A: 0, B: 0, C: 0 };
const ratio = { '极高': 0, '高': 0, '一般': 0 };
// 成本标签里「人群=」的取值表，和 index.html 的 WHO_LABEL、侧栏「我的情况」按钮一一对应
const WHO = new Set(['怀孕', '婴幼儿', '孩子', '老人', '35岁', '60岁', '女性']);
const badWho = [];

for (const f of bookFiles) {
  for (const line of read(join('book', f)).split(/\r?\n/)) {
    if (line.startsWith('### ')) entries++;
    const g = line.match(/^- (?:证据等级：|Mức bằng chứng:\s*)([ABC])/);
    if (g) grade[g[1]]++;
    if ((line.startsWith('- 备注：争议') || line.startsWith('- Ghi chú: Tranh cãi'))) dispute++;
    if (/待核实|TODO|cần kiểm(?! tra)/i.test(line)) todo++;
    if (/^- (?:(?:来源|备注)：|(?:Nguồn|Ghi chú):)/.test(line)) links += (line.match(/https?:\/\//g) ?? []).length;
    const t = line.match(/<!--\s*成本标签:\s*钱=(\S+)\s+时间=(\S+)\s+毅力=(\S+)\s+收益=(\S+)\s+口径=/);
    if (t) ratio[ratioOf(W.money[t[1]] + W.time[t[2]] + W.will[t[3]], t[4])]++;
    const w = line.match(/<!--\s*成本标签:.*\s人群=(\S+)/);
    if (w) for (const v of w[1].split(/[,+]/)) if (!WHO.has(v)) badWho.push(`${f}: ${v}`);
  }
}
if (badWho.length) { console.error(`Nhãn 人群= có giá trị không nhận ra (chỉ được dùng ${[...WHO].join(', ')}):\n  ${badWho.join('\n  ')}`); process.exitCode = 1; }

const tagged = ratio['极高'] + ratio['高'] + ratio['一般'];
if (tagged !== entries) console.warn(`Cảnh báo: ${entries - tagged} mục thiếu dòng 成本标签, tổng ba hạng hiệu quả/chi phí không khớp số mục`);
if (grade.A + grade.B + grade.C !== entries) console.warn('Cảnh báo: số dòng «Mức bằng chứng» không khớp số mục; kiểm tra xem mục nào thiếu mức bằng chứng');

// 三档百分比用最大余数法分配：先向下取整，剩下的百分点按小数部分从大到小补。
// 三个数各自四舍五入会凑出 99 或者 101（2026-09-21 加第 33 节时碰到过），这里保证加起来正好 100。
const ORDER = ['极高', '高', '一般'];
const pct = {}, rem = {};
for (const k of ORDER) {
  const exact = ratio[k] * 100 / entries;
  pct[k] = Math.floor(exact);
  rem[k] = exact - pct[k];
}
const short = 100 - ORDER.reduce((s, k) => s + pct[k], 0);
for (const k of [...ORDER].sort((a, b) => rem[b] - rem[a]).slice(0, Math.max(short, 0))) pct[k]++;

console.log(`Mục ${entries} | chương ${sections} | A ${grade.A} B ${grade.B} C ${grade.C} | tranh cãi ${dispute} | TODO ${todo} | link ${links}`);
console.log(`Hiệu quả/chi phí: rất cao ${ratio['极高']} (${pct['极高']}%), cao ${ratio['高']} (${pct['高']}%), bình thường ${ratio['一般']} (${pct['一般']}%)`);
console.log('');

const EDITS = [
  // README 已 Việt hoá（2026-12-16）：下面每条正则对的是 README 里带数字的越南语句子和徽章
  ['README.md', 'số lời khuyên ở đầu trang', /(\d+) lời khuyên, mỗi lời khuyên/g, `${entries} lời khuyên, mỗi lời khuyên`],
  ['README.md', 'huy hiệu số mục', /S%E1%BB%91%20m%E1%BB%A5c-(\d+)%20m%E1%BB%A5c/g, `S%E1%BB%91%20m%E1%BB%A5c-${entries}%20m%E1%BB%A5c`],
  ['README.md', 'huy hiệu mức bằng chứng', /A%20(\d+)%20%C2%B7%20B%20\d+%20%C2%B7%20C%20\d+/g, `A%20${grade.A}%20%C2%B7%20B%20${grade.B}%20%C2%B7%20C%20${grade.C}`],
  ['README.md', 'huy hiệu số link', /-(\d+)%20link-/g, `-${links}%20link-`],
  ['README.md', 'số mục mức A ở phần cách đọc', /chỉ còn (\d+) mục có con số cụ thể/g, `chỉ còn ${grade.A} mục có con số cụ thể`],
  ['README.md', 'số mục «rất cao» ở phần cách đọc', /chọn hiệu quả\/chi phí «rất cao» sẽ được (\d+) mục/g, `chọn hiệu quả/chi phí «rất cao» sẽ được ${ratio['极高']} mục`],
  ['README.md', 'đoạn phân cấp bằng chứng', /Cả cuốn có (\d+) mục, trong đó mức A \d+ mục, mức B \d+ mục, mức C \d+ mục\. Có \d+ mục ghi tranh cãi, \d+ chỗ/g,
    `Cả cuốn có ${entries} mục, trong đó mức A ${grade.A} mục, mức B ${grade.B} mục, mức C ${grade.C} mục. Có ${dispute} mục ghi tranh cãi, ${todo} chỗ`],
  ['README.md', 'đoạn hiệu quả/chi phí', /Cả cuốn có (\d+) mục: hiệu quả\/chi phí rất cao \d+ mục \(\d+%\), cao \d+ mục \(\d+%\), bình thường \d+ mục \(\d+%\)/g,
    `Cả cuốn có ${entries} mục: hiệu quả/chi phí rất cao ${ratio['极高']} mục (${pct['极高']}%), cao ${ratio['高']} mục (${pct['高']}%), bình thường ${ratio['一般']} mục (${pct['一般']}%)`],
  ['README.md', 'số file nội dung', /Nội dung chia theo chương thành (\d+) file/g, `Nội dung chia theo chương thành ${sections} file`],
  ['index.html', 'năm chỗ mô tả', /(\d+) lời khuyên/g, `${entries} lời khuyên`],
  ['index.html', 'numberOfPages', /numberOfPages":(\d+)/g, `numberOfPages":${entries}`],
  ['index.html', 'số mục ở đầu trang', /\d+ chương, (\d+) mục/g, `${sections} chương, ${entries} mục`],
  ['index.html', 'số file ở cột bên', /từ (\d+) file trong thư mục/g, `từ ${sections} file trong thư mục`],
  ['tools/og.html', 'og: số lời khuyên', /<b>(\d+)<\/b> lời khuyên/g, `<b>${entries}</b> lời khuyên`],
  ['tools/og.html', 'og: số mục mức A', /<b>(\d+)<\/b> mục bằng chứng mức A/g, `<b>${grade.A}</b> mục bằng chứng mức A`],
  ['tools/og.html', 'og: số link', /<b>(\d+)<\/b> link tài liệu gốc/g, `<b>${links}</b> link tài liệu gốc`],
];

const texts = new Map();
const stale = [];
for (const [file, label, pattern, repl] of EDITS) {
  const text = texts.get(file) ?? read(file);
  const found = [...text.matchAll(pattern)];
  if (found.length === 0) throw new Error(`Không tìm thấy «${label}» trong ${file}, mẫu: ${pattern}`);
  const old = found[0][1];
  // 用函数做替换值，免得替换串里的 $ 被当成分组引用
  const updated = text.replace(pattern, () => repl);
  texts.set(file, updated);
  if (updated === text) {
    console.log(`  ${file} ${label}: ${old} (không đổi)`);
    continue;
  }
  stale.push(`${file} ${label}`);
  console.log(`  ${file} ${label}: ${old} -> ${CHECK ? 'đã cũ' : `đã cập nhật (${found.length} chỗ)`}`);
}

if (CHECK) {
  if (stale.length === 0 && !badWho.length) {
    console.log('\nKiểm tra số liệu thống kê: đạt');
    process.exit(0);
  }
  if (stale.length === 0) process.exit(1);   // 只有人群标签的错，上面已经报过
  console.log(`\nCó ${stale.length} chỗ số liệu thống kê đã cũ. Chạy node tools/sync-stats.mjs ở máy (sẽ chụp lại og.png luôn), rồi commit.`);
  process.exit(1);
}

for (const [file, text] of texts) if (text !== read(file)) writeFileSync(join(ROOT, file), text);

// ② 重算交叉引用对照表：插入或删除条目会让后面的「第 X 条」集体错位，而错位后的条号
// 往往仍在范围内（2026-09-19 第 7 节那 6 处就是），只有把「引用 → 目标标题」摊开入库，
// diff 才看得见。放在截图之前，--no-screenshot 也要跑到
const runTool = name => spawnSync(process.execPath, [join(ROOT, 'tools', name)], { stdio: 'inherit' }).status;
console.log('');
// Mục mới chưa có mã cố định thì gắn luôn (tools/ids.mjs); mã cũ không bao giờ bị đổi
if (runTool('ids.mjs') !== 0) throw new Error('ids.mjs thất bại: có mã trùng hoặc sai định dạng, sửa tay rồi chạy lại');
if (runTool('check-refs.mjs') !== 0) throw new Error('check-refs.mjs thất bại');
console.log('Trước khi commit, xem diff của docs/doi-chieu-tham-chieu.md: số mục không đổi mà cột «Trỏ tới mục» đổi là tham chiếu bị lệch.');

// 最近更新：检索页的「新增」「改过」标记，工作区里没提交的改动算今天
console.log('');
if (runTool('updates.mjs') !== 0) throw new Error('updates.mjs thất bại');

// ③ 说人话检查只提示不中断：数字已经同步完了，卡在这里反而让人以为统计没更新。CI 里它会红
console.log('');
if (runTool('check-plain.mjs') !== 0) console.log('Các dòng «Nói dễ hiểu» liệt kê ở trên chưa đạt; sửa trước khi commit (quy tắc ở đầu file tools/check-plain.mjs).');

if (process.argv.includes('--no-screenshot')) process.exit(0);

// ④ 截 og.png
const CHROME_PATHS = [
  process.env.CHROME,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];
const chrome = CHROME_PATHS.find(p => p && existsSync(p));
if (!chrome) throw new Error('Không tìm thấy Chrome; đặt biến môi trường CHROME trỏ tới file chạy, hoặc thêm --no-screenshot để bỏ qua bước chụp ảnh');

// 每次用全新的 user-data-dir：否则 Chrome 会拿缓存里的旧 og.html 渲染，截出来还是旧数字。
// --screenshot 必须给绝对路径：给相对路径 Chrome 什么都不写，还照样返回 0
const profile = mkdtempSync(join(tmpdir(), 'og-shot-'));
const target = join(ROOT, 'og.png');
const startedAt = Date.now();
// Chrome 把「xxx bytes written」这类信息写在 stderr 上，不是报错，直接丢掉
spawnSync(chrome, [
  '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1200,630', `--user-data-dir=${profile}`, `--screenshot=${target}`,
  pathToFileURL(join(ROOT, 'tools', 'og.html')).href,
], { stdio: 'ignore' });
rmSync(profile, { recursive: true, force: true });

// 自检：文件是这次写的、大小在正常区间。过了这两关就不必再打开图看，省一次读图的开销
const png = statSync(target);
if (png.mtimeMs < startedAt - 1000) throw new Error('og.png không được ghi trong lần chạy này, chụp ảnh thất bại');
if (png.size < 120 * 1024 || png.size > 400 * 1024) throw new Error(`og.png có kích thước bất thường (${png.size} byte), bình thường từ 120KB đến 400KB; mở ra xem có bị vẽ hỏng không`);
console.log(`\nĐã chụp lại og.png: ${png.size} byte, tự kiểm tra đạt. Chỉ cần mở ảnh xem khi có sửa bố cục tools/og.html.`);
