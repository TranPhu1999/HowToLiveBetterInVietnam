// 把 README + book/*.md + docs/*.md 排成一本 PDF：pandoc 把 Markdown 转成 typst，typst 排版。
// 用法：node tools/pdf/build.mjs [输出路径]   默认输出 dist/HowToLiveBetter.pdf
// 需要 pandoc（≥3.1，要有 typst 输出）和 typst（≥0.13）在 PATH 上，或用环境变量 PANDOC、TYPST 指路径。
// 版面在 tools/pdf/template.typ 里；正文一个字都不改，只做三件事：
// 去掉「← 回总目录」、给每节的标题挂上锚点、把仓库内的链接改成书内跳转或 GitHub 网址。
import { writeFileSync, mkdirSync, statSync } from 'node:fs';
import { resolve, dirname, posix, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, REPO, SITE, BOOK_TITLE as TITLE, ORIGINAL, STAMP_TZ, read, readBook, gitCommit, buildStamp, stripBackLink } from '../lib/book.mjs';
import { splitLongItems } from '../lib/split-items.mjs';

const OUT = resolve(ROOT, process.argv[2] ?? 'dist/HowToLiveBetter.pdf');
const WORK = resolve(ROOT, 'dist/pdf-build.md');
const PANDOC = process.env.PANDOC ?? 'pandoc';
const TYPST = process.env.TYPST ?? 'typst';
const STAMP = buildStamp();          // múi giờ (STAMP_TZ) ghi trong mẫu và trang thông tin phiên bản, truyền riêng qua -V stamptz
const COMMIT = gitCommit();

const { description, frontMd, contentsMd, bookFiles, docFiles } = readBook();

// ---------- 页（每页一个一级标题，一级标题在 typst 里另起一页） ----------
const anchorOf = new Map();
bookFiles.forEach(f => anchorOf.set(f, 'sec-' + (basename(f).match(/^\d+/)?.[0] ?? anchorOf.size + 1)));
docFiles.forEach((f, i) => anchorOf.set(f, `doc-${i + 1}`));

const pages = [
  { src: 'README.md', md: `# Lời mở đầu\n\n${description}\n\n${frontMd}`, anchor: 'front' },
  { src: 'README.md', md: contentsMd.replace(/^## Mục lục/, '# Tóm tắt các chương'), anchor: 'contents' },
  ...[...bookFiles, ...docFiles].map(src => ({ src, md: splitLongItems(stripBackLink(read(src))), anchor: anchorOf.get(src) })),
  { src: 'README.md', md: aboutMd(), anchor: 'about' },
];

function aboutMd() {
  const commitLine = COMMIT ? `- Commit nội dung: ${COMMIT.slice(0, 7)}\n` : '';
  return `# Thông tin phiên bản

File PDF này được dàn trang tự động từ các file Markdown trong kho. Mỗi lần nội dung thay đổi, một bản mới được dàn lại. Bản bạn đang đọc:

- Thời điểm tạo: ${STAMP} (${STAMP_TZ})
${commitLine}- Tải bản mới nhất, tra cứu trực tuyến, góp ý: ${REPO}
- Trang tra cứu trực tuyến (lọc theo từ khoá, chương, mức bằng chứng và chi phí, cũng lưu được thành một file để đọc offline): ${SITE}

Các link trỏ tới chương khác trong sách đã được đổi thành link nhảy trong sách. Link tới những file không đưa vào sách, như hồ sơ kiểm chứng hay giấy phép, được đổi thành địa chỉ GitHub.

Bản tiếng Việt dựa trên «${ORIGINAL.title}» của ${ORIGINAL.author} (${ORIGINAL.url}), viết lại cho người sống ở Việt Nam.

Nội dung phát hành theo giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Bạn được chép lại, chỉnh sửa, dùng vào việc thương mại. Khi dùng phải ghi nguồn «${TITLE}» kèm link kho, ghi cả tác phẩm gốc «${ORIGINAL.title}» của ${ORIGINAL.author}. Nếu đã sửa nội dung thì ghi rõ là đã sửa.`;
}

// ---------- 链接：书内的改成锚点，书外的改成绝对网址 ----------
function rewriteLinks(md, src) {
  return md.replace(/\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (all, href, title) => {
    if (/^(https?:|mailto:)/.test(href)) return all;
    // README 里指向自身小节的锚点（#目录 这种）在书里不一定有，指回 GitHub 上的 README
    if (href.startsWith('#')) return `](${REPO}/blob/main/README.md${href}${title ?? ''})`;
    const [path] = href.split('#');
    const target = posix.normalize(posix.join(posix.dirname(src), path));
    const anchor = anchorOf.get(target);
    if (anchor) return `](#${anchor}${title ?? ''})`;
    const kind = target.endsWith('/') ? 'tree' : 'blob';
    return `](${REPO}/${kind}/main/${target}${title ?? ''})`;
  });
}

const body = pages.map(p => {
  const md = rewriteLinks(p.md, p.src)
    .replace(/<!--[\s\S]*?-->/g, '')                       // 成本标签这类 HTML 注释不进 PDF
    .replace(/^(# .+?)\s*$/m, `$1 {#${p.anchor}}`);        // 给这一页的一级标题挂锚点
  if (!md.includes(`{#${p.anchor}}`)) throw new Error(`${p.src} không có tiêu đề cấp 1, không gắn được neo`);
  return md.trim();
}).join('\n\n');

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(WORK, body);

// ---------- pandoc → typst → pdf ----------
const run = (cmd, args) => {
  try {
    return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    if (err.code === 'ENOENT') throw new Error(`Không tìm thấy ${cmd}. Cài nó, hoặc đặt biến môi trường ${cmd === PANDOC ? 'PANDOC' : 'TYPST'} trỏ tới file chạy`);
    throw new Error(`${cmd} lỗi:\n${err.stderr || err.stdout || err.message}`);
  }
};

// -V 的值原样进 typst 标记：去掉 Markdown 的加粗和链接，转义 typst 的特殊字符
function plainText(md) {
  return md.replace(/\*\*/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[\\#*_`$<>@\[\]]/g, c => '\\' + c);
}

const typFile = resolve(ROOT, 'dist/pdf-build.typ');
run(PANDOC, [
  '--from=gfm+attributes', '--to=typst', '--wrap=none',
  `--template=${resolve(ROOT, 'tools/pdf/template.typ')}`,
  '-V', `booktitle=${TITLE}`, '-V', `subtitle=${plainText(description)}`,
  '-V', `builddate=${STAMP}`, '-V', `stamptz=${STAMP_TZ}`, '-V', `commit=${COMMIT.slice(0, 7) || 'không rõ'}`,
  '-V', `site=${SITE}`, '-V', `repo=${REPO}`,
  '-o', typFile, WORK,
]);
const log = run(TYPST, ['compile', typFile, OUT, '--root', ROOT]);
if (log.trim()) console.log(log.trim());

const entries = pages.filter(p => bookFiles.includes(p.src))
  .reduce((n, p) => n + p.md.split('\n').filter(l => l.startsWith('### ')).length, 0);
console.log(`Đã tạo ${OUT}: ${bookFiles.length} chương, ${entries} mục, ${docFiles.length} bài dài, ${(statSync(OUT).size / 1048576).toFixed(1)} MB`);
