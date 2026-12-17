#!/usr/bin/env node
// MCP server (stdio) cho «Cẩm nang sống ở Việt Nam».
// Công cụ: search_entries, get_entry, list_chapters, get_updates, emergency. Chỉ đọc, không ghi gì ngoài cache.
// Chạy: npx cam-nang-song-vn-mcp   (biến môi trường xem src/data.mjs)
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { readFileSync } from 'node:fs';
import { loadData } from './data.mjs';
import { searchEntries, getEntry } from './search.mjs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const GRADES = ['A', 'B', 'C'];
const METRICS = ['longevity', 'money', 'time', 'freedom'];
const TIERS = ['very_high', 'high', 'normal'];
const AUDIENCE = ['pregnancy', 'infant', 'child', 'elderly_care', 'age_35', 'age_60', 'female'];
const TIER_VI = { very_high: 'rất cao', high: 'cao', normal: 'bình thường' };
const METRIC_VI = { longevity: 'tuổi thọ', money: 'tiền', time: 'thời gian, sức lực', freedom: 'tự do bản thân' };

const INSTRUCTIONS = `Công cụ tra «Cẩm nang sống ở Việt Nam»: khoảng 770 lời khuyên về sức khoẻ, tiền bạc, pháp luật, công việc, gia đình, con cái ở Việt Nam. Mỗi mục có Chi phí, Nói dễ hiểu, Lợi ích (con số gốc), Mức bằng chứng A/B/C, Nguồn và Ghi chú.
Cách dùng:
- Tình huống nguy hiểm tính mạng (ngừng thở, đột quỵ, chảy máu nhiều, ngộ độc, cháy, đuối nước…): gọi emergency trước, bảo người dùng gọi 115 ngay, rồi mới giải thích.
- Câu hỏi thường: search_entries với 2–4 từ khoá tiếng Việt (có dấu hay không đều được). Không thấy thì thử từ đồng nghĩa, từ ngắn hơn, bỏ bộ lọc, hoặc list_chapters rồi lọc theo chương. Đọc kỹ mục liên quan bằng get_entry trước khi khuyên.
- Khi trả lời: ghi «Chương N, mục M» và mã mục, kèm link; nêu mức bằng chứng; mục có Tranh cãi thì nói rõ phía ngược lại. Hiệu quả/chi phí là đánh giá của người viết, không phải bằng chứng.
- Sách không có thì nói là sách không có. Đừng bịa và gán cho sách. Sách không thay bác sĩ, luật sư; luật và mức hỗ trợ có thể đã đổi, nói rõ ngày dữ liệu.
- Ghi nguồn khi đăng lại: «Cẩm nang sống ở Việt Nam», giấy phép CC BY 4.0.`;

const text = s => ({ content: [{ type: 'text', text: s }] });
const fail = s => ({ content: [{ type: 'text', text: s }], isError: true });
const stamp = data => `(Dữ liệu sách ngày ${data.generated_at.slice(0, 10)}. Nguồn: «${data.title}», ${data.site}, giấy phép CC BY 4.0.)`;

const flags = e => [
  `Mức bằng chứng ${e.grade}`,
  e.disputed ? 'CÓ TRANH CÃI (xem Ghi chú)' : null,
  `hiệu quả/chi phí ${TIER_VI[e.value_tier]}`,
  `đổi lấy ${METRIC_VI[e.tags.metric]}`,
  e.needs_check ? 'có chỗ ghi «cần kiểm»' : null,
].filter(Boolean).join(' · ');

const brief = e => `- [${e.id}] ${e.ref} (${e.chapter_title}): ${e.title}\n  ${flags(e)}\n  Nói dễ hiểu: ${e.plain}\n  Link: ${e.url}`;

const full = (e, data) => {
  const linked = e.links_to.map(id => getEntry(data, id)).filter(Boolean).map(x => `  - [${x.id}] ${x.ref}: ${x.title}`);
  return [
    `# ${e.title}`,
    `${e.ref} (${e.chapter_title}) · Mã ${e.id} · ${flags(e)}`,
    `Link: ${e.url}`,
    '',
    `Chi phí: ${e.cost}`,
    `Nói dễ hiểu: ${e.plain}`,
    `Lợi ích: ${e.benefit}`,
    `Mức bằng chứng: ${e.grade}`,
    `Nguồn:\n${e.sources.map(s => `  - ${s}`).join('\n')}`,
    `Ghi chú: ${e.note}`,
    e.tags.audience.length ? `Dành cho: ${e.tags.audience.map(g => g.join(' + ')).join(' hoặc ')}` : 'Dành cho: mọi người',
    e.updated ? `Cập nhật: ${e.updated.added ? `mới thêm ${e.updated.added}` : `sửa ${e.updated.changed}`}` : null,
    linked.length ? `Mục liên quan:\n${linked.join('\n')}` : null,
    '',
    stamp(data),
  ].filter(x => x != null).join('\n');
};

async function withData(fn) {
  try {
    const { data } = await loadData();
    return await fn(data);
  } catch (err) {
    return fail(`Không đọc được dữ liệu sách: ${err.message}`);
  }
}

function createServer() {
  const server = new McpServer({ name: 'cam-nang-song-vn', version: pkg.version }, { instructions: INSTRUCTIONS });
  const readOnly = { readOnlyHint: true, openWorldHint: false };

  server.registerTool('search_entries', {
    title: 'Tìm mục trong Cẩm nang sống ở Việt Nam',
    description: 'Tìm lời khuyên theo từ khoá tiếng Việt (không phân biệt dấu) và bộ lọc. Trả về danh sách mục: mã, chương/mục, tiêu đề, mức bằng chứng, «Nói dễ hiểu», link. Dùng 2–4 từ khoá cụ thể; không thấy thì thử cách nói khác. Xem đầy đủ một mục bằng get_entry.',
    inputSchema: z.object({
      query: z.string().optional().describe('Từ khoá, ví dụ «bảo hiểm thất nghiệp», «sốt trẻ em», «bị lừa chuyển tiền». Bỏ trống để chỉ lọc.'),
      chapter: z.number().int().min(1).optional().describe('Chỉ tìm trong một chương (xem list_chapters)'),
      grade: z.array(z.enum(GRADES)).optional().describe('Mức bằng chứng cần lấy'),
      metric: z.array(z.enum(METRICS)).optional().describe('Đổi lấy gì: longevity=tuổi thọ, money=tiền, time=thời gian, freedom=tự do/pháp lý'),
      value_tier: z.array(z.enum(TIERS)).optional().describe('Hiệu quả/chi phí'),
      audience: z.array(z.enum(AUDIENCE)).optional().describe('Tình huống của người hỏi (mang thai, có con nhỏ…). Mục dành cho mọi người luôn được giữ.'),
      exclude_disputed: z.boolean().optional().describe('Bỏ các mục có tranh cãi'),
      limit: z.number().int().min(1).max(20).optional().describe('Số kết quả, mặc định 8'),
    }),
    annotations: readOnly,
  }, args => withData(data => {
    const r = searchEntries(data, { ...args, limit: args.limit ?? 8 });
    if (!r.total) {
      return text(`Sách không có mục nào khớp${args.query ? ` «${args.query}»` : ''} với bộ lọc này. Thử từ khoá ngắn hơn hoặc từ đồng nghĩa, bỏ bộ lọc, hoặc dùng list_chapters để chọn chương. Nếu vẫn không có, hãy nói với người dùng là sách không đề cập, đừng tự trả lời như thể sách có nói.\n${stamp(data)}`);
    }
    return text(`Tìm thấy ${r.total} mục, hiện ${r.results.length} mục đầu:\n\n${r.results.map(x => brief(x.entry)).join('\n\n')}\n\n${stamp(data)}`);
  }));

  server.registerTool('get_entry', {
    title: 'Xem đầy đủ một mục',
    description: 'Lấy toàn văn một mục: Chi phí, Nói dễ hiểu, Lợi ích, Mức bằng chứng, Nguồn, Ghi chú, các mục liên quan. Nhận mã cố định 6 ký tự, link …#m-<mã>, hoặc «Chương 4, mục 4» / «4.4».',
    inputSchema: z.object({ ref: z.string().min(1).describe('Mã mục hoặc «Chương N, mục M»') }),
    annotations: readOnly,
  }, ({ ref }) => withData(data => {
    const e = getEntry(data, ref);
    return e ? text(full(e, data)) : fail(`Không có mục «${ref}». Mã mục gồm 6 ký tự (ví dụ ${data.entries[0].id}); hoặc ghi «Chương N, mục M». Dùng search_entries để tìm.`);
  }));

  server.registerTool('list_chapters', {
    title: 'Danh sách chương',
    description: 'Liệt kê các chương: số, tên, số mục, đoạn giới thiệu. Dùng để chọn chương rồi lọc search_entries theo chapter.',
    annotations: readOnly,
  }, () => withData(data => text(
    `${data.title}: ${data.stats.entries} mục, ${data.chapters.length} chương. Mức A ${data.stats.grade.A}, B ${data.stats.grade.B}, C ${data.stats.grade.C}.\n\n`
    + data.chapters.map(c => `${c.n}. ${c.title} (${c.entry_count} mục)${c.intro ? `\n   ${c.intro.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').slice(0, 220)}` : ''}`).join('\n')
    + `\n\n${stamp(data)}`)));

  server.registerTool('get_updates', {
    title: 'Mục mới thêm hoặc vừa sửa',
    description: 'Liệt kê các mục mới thêm hoặc sửa nội dung từ một ngày trở đi. Dùng để báo người dùng thay đổi gần đây.',
    inputSchema: z.object({
      since: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('Ngày bắt đầu YYYY-MM-DD; mặc định 30 ngày trước'),
      limit: z.number().int().min(1).max(50).optional(),
    }),
    annotations: readOnly,
  }, ({ since, limit }) => withData(data => {
    const from = since ?? new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const hits = data.entries
      .map(e => ({ e, date: e.updated?.added ?? e.updated?.changed }))
      .filter(x => x.date && x.date >= from)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit ?? 20);
    if (!hits.length) return text(`Không có mục nào mới thêm hoặc sửa từ ${from}.\n${stamp(data)}`);
    return text(hits.map(({ e, date }) => `- ${date} ${e.updated.added ? 'Mới thêm' : 'Đã sửa'}: [${e.id}] ${e.ref}: ${e.title}\n  ${e.url}`).join('\n') + `\n\n${stamp(data)}`);
  }));

  server.registerTool('emergency', {
    title: 'Tình huống khẩn cấp',
    description: 'Dùng ngay khi có nguy hiểm tính mạng hoặc sức khoẻ cấp tính. Trả về số khẩn cấp Việt Nam và các bước làm trước tiên trong chương «Tình huống khẩn cấp» khớp với mô tả.',
    inputSchema: z.object({ situation: z.string().optional().describe('Mô tả ngắn, ví dụ «ngừng thở», «bỏng», «rắn cắn», «trẻ bị hóc»') }),
    annotations: readOnly,
  }, ({ situation }) => withData(data => {
    const numbers = data.emergency_numbers.map(x => `${x.number}: ${x.service}`).join(' · ');
    const emergencyChapter = data.chapters.find(c => /khẩn cấp/i.test(c.title))?.n;
    let hits = [];
    if (situation) {
      hits = searchEntries(data, { query: situation, chapter: emergencyChapter, limit: 3 }).results;
      if (!hits.length) hits = searchEntries(data, { query: situation, limit: 3 }).results;
    }
    const steps = hits.map(x => `- [${x.entry.id}] ${x.entry.ref}: ${x.entry.title}\n  ${x.entry.plain}\n  ${x.entry.url}`);
    return text([
      'Nguy hiểm tính mạng: gọi 115 (cấp cứu) ngay, rồi làm theo hướng dẫn của tổng đài.',
      `Số khẩn cấp: ${numbers}.`,
      situation ? (steps.length ? `\nViệc làm trước tiên trong sách:\n${steps.join('\n')}` : `\nSách không có mục khớp «${situation}». Gọi 115 và làm theo tổng đài.`) : '',
      `\n${stamp(data)}`,
    ].join('\n'));
  }));

  return server;
}

serveStdio(createServer);
console.error(`cam-nang-song-vn-mcp ${pkg.version} đang chạy (stdio)`);
