// Dữ liệu cho máy: AI agent, bot, dịch vụ khác đọc sách mà không phải tự cắt markdown.
//
//   node tools/agent/build.mjs [thư mục ra]   # mặc định public/ (Vercel gọi sau khi chép trang)
//   node tools/agent/build.mjs --snapshot     # chỉ ghi mcp/data/entries.json (bản dự phòng đóng trong gói npm)
//
// Sinh ra (đường dẫn tính từ gốc trang SITE):
//   data/entries.json          toàn bộ mục, có cấu trúc; schema ở data/entries.schema.json
//   data/e/<mã>.json           từng mục
//   e/<mã>.md                  từng mục dạng markdown, để AI đọc và trích dẫn
//   llms.txt, llms-full.txt    theo quy ước llmstxt.org
//   feed.xml                   RSS các mục mới thêm hoặc vừa sửa (lấy từ updates.json)
//   openapi.json               mô tả API tìm kiếm (api/search.mjs, api/entry.mjs) và các file tĩnh trên
// Ngoài ra ghi api/_data/entries.json cho Vercel Function đọc.
// Không tải gì, không phụ thuộc gì ngoài Node. Kết quả không nhập kho (.gitignore).
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { ROOT, SITE, REPO, BOOK_TITLE, ORIGINAL, read, readBook, stripBackLink, gitCommit, COST_W, ratioOf } from '../lib/book.mjs';
import { splitSrc } from '../lib/split-items.mjs';

// API (Vercel Functions) gọi thẳng host Vercel: proxy meotomo.com chuyển /api/search thành /api/search/ rồi trả 404
const API_HOST = 'https://howtolivebetterinvietnam.vercel.app';

const SNAPSHOT = process.argv.includes('--snapshot');
const OUT = resolve(ROOT, process.argv.slice(2).find(a => !a.startsWith('--')) ?? 'public');
const SCHEMA_VERSION = 1;
const LICENSE = { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/deed.vi' };

// ---------- Từ vựng: giá trị trong thẻ 成本标签 (tiếng Trung) → mã tiếng Anh cho máy, kèm nghĩa tiếng Việt ----------
// Nghĩa tiếng Việt chép từ index.html (LABEL_TIP, LENS_LABEL, LEVEL_LABEL, WHO_LABEL, RATIO_LABEL) và README.
const VOCAB = {
  money: { '0': ['none', 'Không tốn tiền, hoặc còn tiết kiệm được'], '少': ['low', 'Vài chục nghìn đến vài trăm nghìn đồng, hoặc dưới khoảng 500 nghìn đồng/tháng'], '多': ['high', 'Từ vài triệu đồng trở lên, hoặc chi đáng kể trong thời gian dài'] },
  time: { '少': ['low', 'Vài phút một lần, hoặc tiện tay làm luôn'], '中': ['medium', 'Vài giờ một lần, hoặc vài giờ mỗi tuần'], '多': ['high', 'Chiếm thời gian mỗi ngày'] },
  effort: { '否': ['none', 'Làm một lần là xong'], '些': ['some', 'Đổi một thói quen, hoặc chịu khó một chút'], '是': ['long_term', 'Phải chống lại thói quen trong thời gian dài'] },
  benefit_size: { '大': ['large', 'Lợi ích lớn'], '中': ['medium', 'Lợi ích vừa'], '小': ['small', 'Lợi ích nhỏ'] },
  metric: { '死亡率': ['longevity', 'Đổi lấy tuổi thọ (tử vong, bệnh, sống sót)'], '金钱': ['money', 'Đổi lấy tiền'], '时间': ['time', 'Đổi lấy thời gian, sức lực'], '自由': ['freedom', 'Đổi lấy tự do bản thân (trách nhiệm pháp lý, thông tin cá nhân)'] },
  audience: { '怀孕': ['pregnancy', 'Mang thai hoặc chuẩn bị mang thai'], '婴幼儿': ['infant', 'Nhà có con dưới 3 tuổi'], '孩子': ['child', 'Nhà có con 3 đến 18 tuổi'], '老人': ['elderly_care', 'Nhà có người già'], '35岁': ['age_35', 'Từ 35 tuổi'], '60岁': ['age_60', 'Từ 60 tuổi'], '女性': ['female', 'Nữ'] },
  value_tier: { '极高': ['very_high', 'Hiệu quả/chi phí rất cao'], '高': ['high', 'Hiệu quả/chi phí cao'], '一般': ['normal', 'Hiệu quả/chi phí bình thường (vẫn nên làm, tự cân nhắc chi phí)'] },
};
const code = (dim, zh, where) => {
  const v = VOCAB[dim][zh];
  if (!v) throw new Error(`${where}: giá trị «${zh}» của ${dim} không có trong bảng VOCAB của tools/agent/build.mjs`);
  return v[0];
};
const vocabOut = Object.fromEntries(Object.entries(VOCAB).map(([dim, m]) => [dim, Object.fromEntries(Object.values(m))]));
vocabOut.grade = {
  A: 'Có con số cụ thể, nguồn kiểm được (phân tích gộp, đoàn hệ lớn, thử nghiệm ngẫu nhiên; với luật là đã dẫn nguyên văn văn bản). Không có nghĩa là chắc chắn nhân quả.',
  B: 'Có nghiên cứu ủng hộ nhưng không nói được con số chắc chắn, hoặc mẫu nhỏ, nghiên cứu đơn lẻ.',
  C: 'Kinh nghiệm của người viết hoặc cách làm được thừa nhận rộng rãi, không có tài liệu nghiên cứu trực tiếp.',
};
vocabOut.disputed = 'Mục có bằng chứng phía ngược lại; phần Ghi chú bắt đầu bằng «Tranh cãi» và nêu rõ.';

// Số khẩn cấp: chép từ phần mở đầu chương 13 (book/13-*.md)
const EMERGENCY = [
  { number: '115', service: 'Cấp cứu y tế' },
  { number: '113', service: 'Công an' },
  { number: '114', service: 'Cứu hoả và cứu nạn, cứu hộ' },
  { number: '111', service: 'Tổng đài bảo vệ trẻ em' },
];

// ---------- Đọc sách ----------
const book = readBook();
const { bookFiles } = book;
// Mô tả lấy từ README; bỏ link markdown (có link tương đối như VIETNAM.md, ra ngoài kho là gãy) và chữ đậm
const description = book.description.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const FIELD = { 'Chi phí': 'cost', 'Nói dễ hiểu': 'plain', 'Lợi ích': 'benefit', 'Mức bằng chứng': 'grade', 'Nguồn': 'sources_raw', 'Ghi chú': 'note' };
const updates = existsSync(join(ROOT, 'updates.json')) ? JSON.parse(read('updates.json')).items : {};

const chapters = [], entries = [];
for (const file of bookFiles) {
  const md = read(file);
  const head = md.match(/^# (\d+)\. (.+)$/m);
  if (!head) throw new Error(`${file}: không có dòng «# N. Tên chương»`);
  const ch = { n: Number(head[1]), title: head[2].trim(), file, intro: '', entry_count: 0,
    url: `${SITE}?sec=${head[1]}`, md_url: SITE + file };
  chapters.push(ch);
  let e = null;
  const intro = [];
  for (const line of md.split('\n')) {
    const h = line.match(/^### (\d+)\. (.+)$/);
    if (h) {
      e = { chapter: ch.n, chapter_title: ch.title, item: Number(h[1]), title: h[2].trim() };
      entries.push(e); ch.entry_count++;
      continue;
    }
    if (!e) {
      if (line && !line.startsWith('#') && !line.startsWith('[←')) intro.push(line);
      continue;
    }
    const tag = line.match(/^<!--\s*成本标签:\s*(.*?)\s*-->/);
    if (tag) { e.tag = Object.fromEntries(tag[1].split(/\s+/).map(kv => kv.split('='))); continue; }
    const f = line.match(/^- (Chi phí|Nói dễ hiểu|Lợi ích|Mức bằng chứng|Nguồn|Ghi chú):\s?(.*)$/);
    if (f) e[FIELD[f[1]]] = f[2].trim();
  }
  ch.intro = intro[0] ?? '';
}

const posToId = new Map();
for (const e of entries) {
  if (!e.tag?.id) throw new Error(`Chương ${e.chapter}, mục ${e.item}: chưa có mã cố định, chạy node tools/ids.mjs`);
  posToId.set(`${e.chapter}.${e.item}`, e.tag.id);
}

const out = entries.map(e => {
  const where = `Chương ${e.chapter}, mục ${e.item}`;
  const t = e.tag;
  const grade = (e.grade ?? '').match(/^[ABC]/)?.[0];
  if (!grade) throw new Error(`${where}: thiếu «Mức bằng chứng»`);
  const audience = t['人群'] ? t['人群'].split(',').map(g => g.split('+').map(a => code('audience', a, where))) : [];
  const ratio = ratioOf(COST_W.money[t['钱']] + COST_W.time[t['时间']] + COST_W.will[t['毅力']], t['收益']);
  const text = [e.cost, e.plain, e.benefit, e.note].join('\n');
  const links = [...new Set([...text.matchAll(/Chương (\d+), mục (\d+)/g)].map(m => posToId.get(`${m[1]}.${m[2]}`)).filter(Boolean))]
    .filter(id => id !== t.id);
  const upd = updates[`${e.chapter}-${e.item}`];
  return {
    id: t.id,
    aliases: t.aliases ? t.aliases.split(',') : [],
    chapter: e.chapter,
    chapter_title: e.chapter_title,
    item: e.item,
    ref: `Chương ${e.chapter}, mục ${e.item}`,
    title: e.title,
    cost: e.cost ?? '',
    plain: e.plain ?? '',
    benefit: e.benefit ?? '',
    grade,
    sources: e.sources_raw ? splitSrc(e.sources_raw) : [],
    note: e.note ?? '',
    disputed: /^Tranh cãi/.test(e.note ?? ''),
    needs_check: /cần kiểm(?! tra)|TODO/i.test(text + (e.sources_raw ?? '')),
    tags: {
      money: code('money', t['钱'], where),
      time: code('time', t['时间'], where),
      effort: code('effort', t['毅力'], where),
      benefit_size: code('benefit_size', t['收益'], where),
      metric: code('metric', t['口径'], where),
      audience,
    },
    value_tier: code('value_tier', ratio, where),
    links_to: links,
    updated: upd ? (upd.added ? { added: upd.added } : { changed: upd.changed, fields: upd.fields }) : null,
    url: `${SITE}#m-${t.id}`,
    md_url: `${SITE}e/${t.id}.md`,
  };
});

// ---------- Ngày giờ build theo giờ Việt Nam, dạng ISO ----------
const now = new Date();
const vn = new Date(now.getTime() + 7 * 3600e3).toISOString().replace(/\.\d+Z$/, '+07:00');
const commit = gitCommit();

const data = {
  schema_version: SCHEMA_VERSION,
  title: BOOK_TITLE,
  description,
  site: SITE,
  repo: REPO,
  license: LICENSE,
  attribution: `«${BOOK_TITLE}» (${REPO}), phỏng theo «${ORIGINAL.title}» của ${ORIGINAL.author} (${ORIGINAL.url}). Giấy phép CC BY 4.0. Nếu sửa nội dung thì ghi rõ đã sửa và ngày lấy dữ liệu.`,
  generated_at: vn,
  commit,
  usage_notes: [
    `Khi dùng nội dung, ghi chương, mục và mã (ví dụ «${out[0].ref}, mã ${out[0].id}») kèm link url của mục.`,
    'Luôn nêu mức bằng chứng. Mục có disputed=true phải nhắc phần «Tranh cãi» trong Ghi chú.',
    'Sách không thay bác sĩ, luật sư. Tình huống khẩn cấp: gọi số trong emergency_numbers trước.',
    'Luật và mức hỗ trợ thay đổi; nói rõ dữ liệu lấy ngày generated_at.',
    'Thông tin không có trong sách thì nói là sách không có, đừng tự bịa thêm và gán cho sách.',
  ],
  emergency_numbers: EMERGENCY,
  vocab: vocabOut,
  stats: {
    entries: out.length,
    chapters: chapters.length,
    grade: { A: out.filter(e => e.grade === 'A').length, B: out.filter(e => e.grade === 'B').length, C: out.filter(e => e.grade === 'C').length },
    disputed: out.filter(e => e.disputed).length,
  },
  chapters,
  entries: out,
};

const json = JSON.stringify(data);
const writeTo = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };

if (SNAPSHOT) {
  writeTo(join(ROOT, 'mcp/data/entries.json'), json);
  console.log(`mcp/data/entries.json: ${out.length} mục, ${(json.length / 1048576).toFixed(1)} MB`);
  process.exit(0);
}

// ---------- JSON Schema ----------
const enumOf = dim => Object.values(VOCAB[dim]).map(v => v[0]);
const ENTRY_SCHEMA = {
  type: 'object',
  required: ['id', 'chapter', 'item', 'ref', 'title', 'plain', 'grade', 'disputed', 'tags', 'value_tier', 'url'],
  properties: {
    id: { type: 'string', pattern: '^[2-9a-hjkmnp-z]{6}$', description: 'Mã cố định, không đổi khi số thứ tự mục đổi' },
    aliases: { type: 'array', items: { type: 'string' }, description: 'Mã cũ của các mục đã gộp vào mục này' },
    chapter: { type: 'integer' }, chapter_title: { type: 'string' },
    item: { type: 'integer', description: 'Số thứ tự hiện tại trong chương; có thể đổi, đừng lưu lâu dài' },
    ref: { type: 'string', description: '«Chương N, mục M» theo số thứ tự hiện tại' },
    title: { type: 'string' },
    cost: { type: 'string', description: 'Chi phí (markdown)' },
    plain: { type: 'string', description: 'Nói dễ hiểu: tóm tắt lợi ích bằng lời thường (markdown)' },
    benefit: { type: 'string', description: 'Lợi ích, kèm con số gốc (markdown)' },
    grade: { enum: ['A', 'B', 'C'] },
    sources: { type: 'array', items: { type: 'string' }, description: 'Mỗi phần tử một tài liệu, có link <https://…>' },
    note: { type: 'string', description: 'Ghi chú; bắt đầu bằng «Tranh cãi» nếu có bằng chứng ngược lại' },
    disputed: { type: 'boolean' },
    needs_check: { type: 'boolean', description: 'Có chỗ ghi «cần kiểm»' },
    tags: {
      type: 'object',
      properties: {
        money: { enum: enumOf('money') }, time: { enum: enumOf('time') }, effort: { enum: enumOf('effort') },
        benefit_size: { enum: enumOf('benefit_size') }, metric: { enum: enumOf('metric') },
        audience: { type: 'array', description: 'Rỗng = ai cũng áp dụng. Mỗi phần tử là một nhóm điều kiện «và»; giữa các nhóm là «hoặc».', items: { type: 'array', items: { enum: enumOf('audience') } } },
      },
    },
    value_tier: { enum: enumOf('value_tier'), description: 'Hiệu quả/chi phí; là đánh giá của người viết (mức C), không phải bằng chứng' },
    links_to: { type: 'array', items: { type: 'string' }, description: 'Mã các mục được nhắc tới trong mục này' },
    updated: { type: ['object', 'null'], description: 'Ngày mới thêm (added) hoặc sửa gần nhất (changed), dạng YYYY-MM-DD' },
    url: { type: 'string', format: 'uri', description: 'Link cố định trên trang tra cứu' },
    md_url: { type: 'string', format: 'uri' },
  },
};
const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: `${SITE}data/entries.schema.json`,
  title: `${BOOK_TITLE}: entries.json`,
  type: 'object',
  required: ['schema_version', 'generated_at', 'chapters', 'entries'],
  properties: {
    schema_version: { const: SCHEMA_VERSION },
    generated_at: { type: 'string', format: 'date-time' },
    commit: { type: 'string' },
    usage_notes: { type: 'array', items: { type: 'string' } },
    emergency_numbers: { type: 'array' },
    vocab: { type: 'object', description: 'Nghĩa tiếng Việt của từng giá trị mã hoá' },
    chapters: { type: 'array', items: { type: 'object', required: ['n', 'title', 'entry_count'] } },
    entries: { type: 'array', items: { $ref: '#/$defs/entry' } },
  },
  $defs: { entry: ENTRY_SCHEMA },
};

// ---------- OpenAPI ----------
const base = SITE.replace(/\/$/, '');
const listParam = (name, values, desc) => ({
  name, in: 'query', required: false,
  description: `${desc}. Giá trị: ${values.join(', ')}. Nhiều giá trị cách nhau bằng dấu phẩy.`,
  schema: { type: 'string' },
});
const SUMMARY_KEYS = ['id', 'ref', 'title', 'chapter', 'chapter_title', 'plain', 'grade', 'disputed', 'value_tier', 'url'];
const SUMMARY_SCHEMA = { type: 'object', properties: { ...Object.fromEntries(SUMMARY_KEYS.map(k => [k, ENTRY_SCHEMA.properties[k]])), metric: { enum: enumOf('metric') }, score: { type: 'number' } } };
const openapi = {
  openapi: '3.1.0',
  info: {
    title: `${BOOK_TITLE} API`,
    version: String(SCHEMA_VERSION),
    description: `Tra cứu ${out.length} mục của «${BOOK_TITLE}»: lời khuyên về sức khoẻ, tiền bạc, pháp luật, công việc, gia đình ở Việt Nam, mỗi mục có chi phí, lợi ích, mức bằng chứng A/B/C và nguồn. ${data.usage_notes.join(' ')} Giấy phép nội dung: CC BY 4.0.`,
    license: { name: 'CC BY 4.0', url: LICENSE.url },
  },
  // meotomo.com thêm dấu / vào cuối đường dẫn (trailingSlash của site đó) nên /api/* qua proxy bị 404; để host Vercel lên đầu
  servers: [{ url: API_HOST }, { url: base }],
  paths: {
    '/api/search': {
      get: {
        operationId: 'searchEntries',
        summary: 'Tìm mục theo từ khoá (không phân biệt dấu) và bộ lọc',
        parameters: [
          { name: 'q', in: 'query', required: false, description: 'Từ khoá tiếng Việt, có dấu hay không dấu đều được', schema: { type: 'string' } },
          { name: 'chapter', in: 'query', required: false, schema: { type: 'integer' } },
          listParam('grade', ['A', 'B', 'C'], 'Mức bằng chứng'),
          listParam('metric', enumOf('metric'), 'Thước đo'),
          listParam('value_tier', enumOf('value_tier'), 'Hiệu quả/chi phí'),
          listParam('money', enumOf('money'), 'Chi phí tiền'),
          listParam('audience', enumOf('audience'), 'Tình huống của người hỏi; mục không ghi đối tượng luôn được giữ'),
          { name: 'exclude_disputed', in: 'query', required: false, schema: { type: 'boolean' } },
          { name: 'limit', in: 'query', required: false, schema: { type: 'integer', minimum: 1, maximum: 50, default: 10 } },
        ],
        responses: { 200: { description: 'Kết quả', content: { 'application/json': { schema: { type: 'object', properties: { total: { type: 'integer' }, generated_at: { type: 'string' }, results: { type: 'array', items: SUMMARY_SCHEMA } } } } } } },
      },
    },
    '/api/entry': {
      get: {
        operationId: 'getEntry',
        summary: 'Lấy đầy đủ một mục theo mã cố định, mã cũ, hoặc «Chương N, mục M»',
        parameters: [{ name: 'ref', in: 'query', required: true, schema: { type: 'string', example: out[0].id } }],
        responses: { 200: { description: 'Mục', content: { 'application/json': { schema: ENTRY_SCHEMA } } }, 404: { description: 'Không có mục này' } },
      },
    },
    '/data/entries.json': { get: { operationId: 'getAllEntries', summary: 'Toàn bộ dữ liệu (schema: /data/entries.schema.json)', responses: { 200: { description: 'OK' } } } },
    '/feed.xml': { get: { operationId: 'getFeed', summary: 'RSS các mục mới thêm hoặc vừa sửa', responses: { 200: { description: 'OK' } } } },
  },
};

// ---------- Markdown từng mục ----------
const entryMd = e => [
  `# ${e.title}`,
  '',
  `${e.ref} (${e.chapter_title}) · Mã ${e.id} · Mức bằng chứng ${e.grade}${e.disputed ? ' · Tranh cãi' : ''}`,
  `Link: ${e.url}`,
  '',
  `- Chi phí: ${e.cost}`,
  `- Nói dễ hiểu: ${e.plain}`,
  `- Lợi ích: ${e.benefit}`,
  `- Mức bằng chứng: ${e.grade}`,
  '- Nguồn:',
  ...e.sources.map(s => `  - ${s}`),
  `- Ghi chú: ${e.note}`,
  '',
  '---',
  `Trích từ ${data.attribution} Dữ liệu ngày ${vn.slice(0, 10)}.`,
  '',
].join('\n');

// ---------- llms.txt ----------
const llms = [
  `# ${BOOK_TITLE}`,
  '',
  `> ${description}`,
  '',
  `${out.length} mục trong ${chapters.length} chương. Mỗi mục có: Chi phí, Nói dễ hiểu, Lợi ích (kèm con số gốc), Mức bằng chứng A/B/C, Nguồn (tài liệu gốc có link) và Ghi chú. Mức A ${data.stats.grade.A}, B ${data.stats.grade.B}, C ${data.stats.grade.C}; ${data.stats.disputed} mục có tranh cãi.`,
  '',
  'Khi trả lời bằng nội dung sách:',
  ...data.usage_notes.map(s => `- ${s}`),
  `- Số khẩn cấp: ${EMERGENCY.map(x => `${x.number} ${x.service.toLowerCase()}`).join(', ')}.`,
  '',
  '## Dữ liệu cho máy',
  '',
  `- [entries.json](${SITE}data/entries.json): toàn bộ mục có cấu trúc (mã cố định, thẻ chi phí, mức bằng chứng, nguồn). Schema: ${SITE}data/entries.schema.json`,
  `- [API tìm kiếm](${API_HOST}/api/search?q=bao%20hiem%20xa%20hoi): tìm không phân biệt dấu, có bộ lọc. Mô tả OpenAPI: ${SITE}openapi.json`,
  `- [Một mục theo mã](${API_HOST}/api/entry?ref=${out[0].id}): hoặc file tĩnh ${SITE}e/<mã>.md`,
  `- [RSS cập nhật](${SITE}feed.xml)`,
  `- [MCP server, gói npm cam-nang-song-vn-mcp](${REPO}/tree/main/mcp): công cụ search_entries, get_entry, list_chapters, get_updates, emergency`,
  '',
  '## Chương',
  '',
  ...chapters.map(c => `- [${c.n}. ${c.title}](${c.md_url}): ${c.entry_count} mục`),
  '',
  '## Optional',
  '',
  `- [llms-full.txt](${SITE}llms-full.txt): toàn văn mọi chương trong một file`,
  `- [README](${SITE}README.md): cách đọc, thuật ngữ, mục lục`,
  `- [Mã nguồn](${REPO})`,
  '',
].join('\n');

const full = [
  `# ${BOOK_TITLE}`, '', `> ${description}`, '', data.attribution, `Dữ liệu ngày ${vn.slice(0, 10)}, commit ${commit.slice(0, 7)}.`, '',
  ...bookFiles.map(f => stripBackLink(read(f))
    .replace(/^(### .+)\n<!--\s*成本标签:.*?\bid=(\w+).*?-->/gm, (_, h, id) => `${h}\nMã ${id} · ${SITE}#m-${id}`)
    .replace(/<!--[\s\S]*?-->\n?/g, '')),
].join('\n');

// ---------- RSS ----------
const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FIELD_VI = { 标题: 'Tiêu đề', 成本: 'Chi phí', 说人话: 'Nói dễ hiểu', 收益: 'Lợi ích', 证据等级: 'Mức bằng chứng', 备注: 'Ghi chú' };
const feedItems = out.filter(e => e.updated)
  .map(e => ({ e, date: e.updated.added ?? e.updated.changed }))
  .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 100);
const rfc822 = d => new Date(`${d}T00:00:00+07:00`).toUTCString();
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${xml(BOOK_TITLE)}: mục mới và mục vừa sửa</title>
<link>${xml(SITE)}</link>
<atom:link href="${xml(SITE)}feed.xml" rel="self" type="application/rss+xml"/>
<description>${xml(description)}</description>
<language>vi</language>
<lastBuildDate>${now.toUTCString()}</lastBuildDate>
${feedItems.map(({ e, date }) => `<item>
<title>${xml(`${e.updated.added ? 'Mới thêm' : `Đã sửa (${(e.updated.fields ?? []).map(f => FIELD_VI[f] ?? f).join(', ')})`}: ${e.title}`)}</title>
<link>${xml(e.url)}</link>
<guid isPermaLink="false">${e.id}@${date}</guid>
<pubDate>${rfc822(date)}</pubDate>
<category>${xml(e.chapter_title)}</category>
<description>${xml(`${e.ref} · Mức bằng chứng ${e.grade}. ${e.plain}`)}</description>
</item>`).join('\n')}
</channel>
</rss>
`;

// ---------- Ghi ra ----------
rmSync(join(OUT, 'e'), { recursive: true, force: true });
rmSync(join(OUT, 'data'), { recursive: true, force: true });
writeTo(join(OUT, 'data/entries.json'), json);
writeTo(join(OUT, 'data/entries.schema.json'), JSON.stringify(schema, null, 1));
for (const e of out) {
  writeTo(join(OUT, 'data/e', `${e.id}.json`), JSON.stringify(e));
  writeTo(join(OUT, 'e', `${e.id}.md`), entryMd(e));
}
writeTo(join(OUT, 'llms.txt'), llms);
writeTo(join(OUT, 'llms-full.txt'), full);
writeTo(join(OUT, 'feed.xml'), feed);
writeTo(join(OUT, 'openapi.json'), JSON.stringify(openapi, null, 1));
writeTo(join(ROOT, 'api/_data/entries.json'), json);
console.log(`Dữ liệu cho máy: ${out.length} mục, ${chapters.length} chương → ${OUT} (entries.json ${(json.length / 1048576).toFixed(1)} MB, llms-full.txt ${(full.length / 1048576).toFixed(1)} MB, RSS ${feedItems.length} mục)`);
