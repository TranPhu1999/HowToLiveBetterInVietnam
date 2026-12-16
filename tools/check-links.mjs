// Kiểm tra link hỏng: gửi yêu cầu lần lượt tới từng link ngoài trong sách và bài dài, báo link không mở được.
//
//   node tools/check-links.mjs              # kiểm tra toàn bộ, in ra terminal; trên GitHub Actions ghi thêm vào job summary
//   node tools/check-links.mjs --limit 50   # chỉ kiểm 50 link đầu, để chạy thử ở máy
//   node tools/check-links.mjs --dry-run    # chỉ trích link, không gửi yêu cầu mạng nào (kiểm tra phần đọc file)
//   node tools/check-links.mjs --help
//
// Link được lấy từ mọi dòng (không phụ thuộc nhãn «Nguồn:», «Ghi chú:»), nên đổi nhãn sang tiếng Việt
// không làm thay đổi phần trích link. Bản Việt hoá (2026-12) chỉ thêm «»“” vào ký tự cắt link và dịch output.
//
// 只报告，退出码恒为 0：gov.cn 一类站点从境外访问时通时不通，拿它挡构建只会天天红。
// 结果分两档。「确定失效」只收 404 和 410，以及 DOI 在 doi.org 登记处查不到的，这一档要回去修。
// 「没连上」是超时、403、5xx 这类，多半是对方挡了机房 IP 或临时故障，连着几周都在才值得看。
//
// DOI 不去打开出版商页面：Wiley、SAGE 这些站对机器请求一律 403，查了也白查。
// 改问 doi.org 的登记处接口，它只回答「这个 DOI 存不存在」，正好是这里要的。
import { readFileSync, readdirSync, appendFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const limitArg = process.argv.indexOf('--limit');
const LIMIT = limitArg > 0 ? Number(process.argv[limitArg + 1]) : Infinity;
const DRY = process.argv.includes('--dry-run');
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log([
    'Cách dùng: node tools/check-links.mjs [--limit N] [--dry-run]',
    '  (không tham số)  kiểm tra mọi link ngoài trong book/, docs/*.md và README.md',
    '  --limit N        chỉ kiểm N link đầu tiên',
    '  --dry-run        chỉ trích và đếm link, không truy cập mạng',
    'Mã thoát luôn là 0: công cụ chỉ báo cáo, không chặn build.',
  ].join('\n'));
  process.exit(0);
}
const CONCURRENCY = 8;
const TIMEOUT = 20000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

// 链接从哪来：book/ 每节、docs/ 根下的长文（核实记录是历史状态，不查）、README。
const files = [
  ...readdirSync(resolve(ROOT, 'book')).filter(f => /^\d\d-.*\.md$/.test(f)).map(f => `book/${f}`),
  ...readdirSync(resolve(ROOT, 'docs')).filter(f => f.endsWith('.md') && f !== '引用对照.md' && f !== 'doi-chieu-tham-chieu.md').map(f => `docs/${f}`),
  'README.md',
];

// url -> 第一次出现的位置
const where = new Map();
for (const f of files) {
  readFileSync(resolve(ROOT, f), 'utf8').split(/\r?\n/).forEach((line, i) => {
    // 来源栏的链接写成 <url>，尖括号里的整段就是链接，DOI 里的括号（10.1016/S0140-6736(15)01225-8）
    // 也原样保留；裸写的链接按空白和中文标点截断，再去掉末尾不成对的右括号。
    const found = [...line.matchAll(/<(https?:\/\/[^>\s]+)>/g)].map(m => m[1]);
    const rest = line.replace(/<https?:\/\/[^>\s]+>/g, '');
    for (const m of rest.matchAll(/https?:\/\/[^\s<>（）「」，。；、«»“”"'`\]]+/g)) {
      let url = m[0].replace(/[.,;:]+$/, '');
      while (url.endsWith(')') && (url.match(/\(/g) ?? []).length < (url.match(/\)/g) ?? []).length) url = url.slice(0, -1);
      found.push(url);
    }
    for (const url of found) if (!where.has(url)) where.set(url, `${f}:${i + 1}`);
  });
}
// 徽章、检索页自身、Release 下载链接不查：它们不是来源，挂了也会有别的地方先发现。
const SKIP = /img\.shields\.io|meotomo\.com\/howtolivebetterinvietnam|\/releases\/download\/|localhost/;
// 不少地方政府站还用着老的加密套件或证书链不全，Node 握手直接报错，浏览器却能正常打开。
// 这类单独一档，不和真正连不上的混在一起。
const TLS = /^(ERR_SSL_|UNABLE_TO_VERIFY|CERT_|SELF_SIGNED|DEPTH_ZERO)/;
const urls = [...where.keys()].filter(u => !SKIP.test(u)).slice(0, LIMIT);

if (DRY) {
  const perFile = new Map();
  for (const u of urls) { const f = where.get(u).replace(/:\d+$/, ''); perFile.set(f, (perFile.get(f) ?? 0) + 1); }
  console.log(`Chạy thử (không truy cập mạng): ${files.length} file, ${urls.length} link khác nhau sẽ được kiểm (đã bỏ ${where.size - [...where.keys()].filter(u => !SKIP.test(u)).length} link huy hiệu, trang tra cứu, file tải về).`);
  for (const [f, n] of [...perFile].sort((a, b) => a[0].localeCompare(b[0], 'vi'))) console.log(`  ${f}: ${n}`);
  const doi = urls.filter(u => /^https?:\/\/(?:dx\.)?doi\.org\//i.test(u)).length;
  console.log(`Trong đó ${doi} link DOI (hỏi doi.org), ${urls.length - doi} link thường.`);
  process.exit(0);
}

const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('quá thời gian chờ')), ms))]);

async function checkDoi(doi) {
  const r = await withTimeout(fetch(`https://doi.org/api/handles/${encodeURIComponent(doi)}`), TIMEOUT);
  if (r.status === 404) return { dead: true, why: 'doi.org không có DOI này' };
  if (!r.ok) return { dead: false, why: `doi.org trả về ${r.status}` };
  return null;
}

async function checkUrl(url) {
  const doi = /^https?:\/\/(?:dx\.)?doi\.org\/(.+)$/i.exec(url);
  if (doi) return checkDoi(decodeURIComponent(doi[1]));
  // 先 GET 不先 HEAD：有的站 HEAD 返回 403 而 GET 正常（海南省药监局就是这样），用 HEAD 会误判成死链。
  const r = await withTimeout(fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } }), TIMEOUT);
  r.body?.cancel().catch(() => {});
  if ([404, 410].includes(r.status)) return { dead: true, why: `${r.status}` };
  if (!r.ok) return { dead: false, why: `${r.status}` };
  return null;
}

const dead = [];
const flaky = [];
const tls = [];
let next = 0;
async function worker() {
  while (next < urls.length) {
    const url = urls[next++];
    try {
      const res = await checkUrl(url);
      if (res) (res.dead ? dead : flaky).push({ url, why: res.why, at: where.get(url) });
    } catch (e) {
      const why = e.cause?.code ?? e.message;
      (TLS.test(why) ? tls : flaky).push({ url, why, at: where.get(url) });
    }
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const sortAt = a => a.sort((x, y) => x.at.localeCompare(y.at, 'vi'));
const lines = [
  `## Kiểm tra link hỏng`,
  ``,
  `Đã kiểm ${urls.length} link: hỏng chắc chắn ${dead.length}, không kết nối được ${flaky.length}, lỗi bắt tay mã hoá ${tls.length}.`,
  ``,
  `### Hỏng chắc chắn (404, 410, DOI không tồn tại): cần sửa`,
  ``,
  ...(dead.length ? sortAt(dead).map(d => `- ${d.at} · ${d.why} · ${d.url}`) : ['Không có']),
  ``,
  `### Không kết nối được (quá giờ, 403, 5xx; thường do trang chặn IP máy chủ, chỉ đáng xem khi lặp lại nhiều tuần)`,
  ``,
  ...(flaky.length ? sortAt(flaky).map(d => `- ${d.at} · ${d.why} · ${d.url}`) : ['Không có']),
  ``,
  `### Lỗi bắt tay mã hoá (trang cũ dùng kiểu mã hoá Node không nhận, trình duyệt thường vẫn mở được, không cần sửa)`,
  ``,
  ...(tls.length ? sortAt(tls).map(d => `- ${d.at} · ${d.why} · ${d.url}`) : ['Không có']),
  ``,
];
console.log(lines.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
