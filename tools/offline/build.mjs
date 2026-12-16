// 把 index.html + README + book/*.md 打成一个自包含的 HTML：双击就能看，不用服务器、不用联网。
// 用法：node tools/offline/build.mjs [输出路径]   默认输出 dist/HowToLiveBetter.html
// 正文内联进 window.__CORPUS__，index.html 的 init() 认这个变量就不再发请求；
// 站内相对链接改成线上地址，侧栏图片转成 data URI，其余一个字不动。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { ROOT, REPO, SITE, STAMP_TZ, read, gitCommit, buildStamp } from '../lib/book.mjs';

const OUT = resolve(ROOT, process.argv[2] ?? 'dist/HowToLiveBetter.html');
const STAMP = buildStamp();
const COMMIT = gitCommit();

// ---------- 正文 ----------
const readme = read('README.md');
const files = [...new Set([...readme.matchAll(/\]\((book\/[^)]+\.md)\)/g)].map(m => m[1]))].sort();
if (!files.length) throw new Error('Mục lục README không có file book/ nào, bản offline sẽ trống');
// 长文（docs/*.md）也要带上：检索页的长文弹窗就地渲染它们，离线副本里没有就只剩
// 一个点不开的 GitHub 链接。清单从 README 里扒，和 EPUB、PDF 两套构建用的是同一处。
const docs = [...new Set([...readme.matchAll(/\]\((docs\/[^)#/]+\.md)\)/g)].map(m => m[1]))].sort();
const corpus = {
  readme,
  parts: Object.fromEntries(files.map(f => [f, read(f)])),
  docs: Object.fromEntries(docs.map(f => [f, read(f)])),
  // 最近更新的标记，tools/updates.mjs 生成、入库
  updates: JSON.parse(read('updates.json')),
};
// </script 会提前关掉脚本标签；\/ 在 JS 字符串里就是 /，内容不变
const corpusJson = JSON.stringify(corpus).replace(/<\/script/gi, '<\\/script');

// ---------- 页面 ----------
let html = read('index.html');
const must = (needle, label) => {
  if (!html.includes(needle)) throw new Error(`index.html không còn ${label}, phải sửa script bản offline theo: ${needle}`);
};

// 统计脚本不能跟着离线版走：别人双击打开的副本不该往外发请求，断网时还要等超时
const GA_START = '<!-- ga:start', GA_END = '<!-- ga:end -->';
must(GA_START, 'dấu mở đoạn GA');
must(GA_END, 'dấu đóng đoạn GA');
html = html.slice(0, html.indexOf(GA_START)) + html.slice(html.indexOf(GA_END) + GA_END.length);
// 只查外连域名：主脚本里的 track() 带 typeof 守卫，没有 gtag 也能跑，不算残留
if (/googletagmanager|google-analytics/.test(html)) throw new Error('Bỏ phần giữa hai dấu đánh dấu rồi mà vẫn còn tên miền thống kê, bản offline sẽ gửi request ra ngoài');

// 相对链接在本地打开时是死的，改成线上地址
must('href="README.md"', 'link README.md');
must('href="book/"', 'link book/');
must('href="selfcheck.html"', 'link trang tự kiểm tra');
html = html
  .replaceAll('href="README.md"', `href="${REPO}/blob/main/README.md"`)
  .replaceAll('href="selfcheck.html"', `href="${SITE}selfcheck.html"`)
  .replaceAll('href="book/"', `href="${REPO}/tree/main/book"`)
  .replaceAll('<a class="title" href="./"', `<a class="title" href="${SITE}"`);

// 侧栏广告图和赞赏码转 data URI，否则离线打开是个裂图。
// Việt hoá 版（723c320）把广告和赞赏码从 index.html 删了，页面里没有就跳过，不再当错误
for (const [img, mime] of [['ads/mcyyy-side.webp', 'image/webp'], ['ads/wechat-reward.png', 'image/png']]) {
  if (!html.includes(`src="${img}"`)) continue;
  const data = readFileSync(resolve(ROOT, img)).toString('base64');
  html = html.replace(`src="${img}"`, `src="data:${mime};base64,${data}"`);
}

// 页脚注明这是哪一版的离线副本
const foot = '<div class="foot">';
must(foot, 'chân trang');
const commitNote = COMMIT ? `, commit nội dung ${COMMIT.slice(0, 7)}` : '';
html = html.replace(foot, `${foot}Bản offline, tạo lúc ${STAMP} (${STAMP_TZ})${commitNote}; nội dung còn tiếp tục được cập nhật, hãy lấy <a href="${SITE}">bản trực tuyến</a> làm chuẩn.<br>`);

// 正文要在主脚本之前就位
const mainScript = '\n<script>\n/* ---------- 调试面板';
must(mainScript, 'phần đầu script chính');
html = html.replace(mainScript, `\n<script>window.__CORPUS__=${corpusJson}</script>${mainScript}`);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html);
const kb = n => (n / 1024 | 0) + ' KB';
console.log(`Đã tạo ${OUT}: ${files.length} file chương, ${docs.length} bài dài, ${kb(Buffer.byteLength(html))} (nội dung sách ${kb(Buffer.byteLength(corpusJson))})`);
