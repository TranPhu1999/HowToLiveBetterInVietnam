// Chạy MCP server thật qua stdio, gọi từng công cụ, kiểm tra kết quả. Không cần mạng.
//   node test/smoke.mjs [đường dẫn entries.json]
// Mặc định đọc data/entries.json (tạo bằng: node ../tools/agent/build.mjs --snapshot).
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const dataFile = process.argv[2] ?? fileURLToPath(new URL('../data/entries.json', import.meta.url));
if (!existsSync(dataFile)) { console.error(`Không có ${dataFile}; chạy node ../tools/agent/build.mjs --snapshot trước`); process.exit(1); }

const child = spawn(process.execPath, [fileURLToPath(new URL('../src/index.mjs', import.meta.url))], {
  env: { ...process.env, CAM_NANG_DATA_URL: dataFile },
  stdio: ['pipe', 'pipe', 'inherit'],
});
let buf = '';
const waiting = new Map();
child.stdout.on('data', d => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i); buf = buf.slice(i + 1);
    if (!line.trim()) continue;
    const msg = JSON.parse(line);
    waiting.get(msg.id)?.(msg); waiting.delete(msg.id);
  }
});
let nextId = 1;
const rpc = (method, params) => new Promise((res, rej) => {
  const id = nextId++;
  const timer = setTimeout(() => rej(new Error(`${method}: quá 10 giây không trả lời`)), 10000);
  waiting.set(id, m => { clearTimeout(timer); m.error ? rej(new Error(`${method}: ${JSON.stringify(m.error)}`)) : res(m.result); });
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
});
const call = async (name, args = {}) => {
  const r = await rpc('tools/call', { name, arguments: args });
  return { text: r.content.map(c => c.text).join('\n'), isError: !!r.isError };
};

try {
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'smoke', version: '0' } });
  assert.match(init.instructions ?? '', /Cẩm nang sống ở Việt Nam/);
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');

  const { tools } = await rpc('tools/list', {});
  const names = tools.map(t => t.name).sort();
  assert.deepEqual(names, ['emergency', 'get_entry', 'get_updates', 'list_chapters', 'search_entries']);
  assert.ok(tools.every(t => t.annotations?.readOnlyHint === true), 'mọi công cụ phải đánh dấu chỉ đọc');

  const s = await call('search_entries', { query: 'bi lua chuyen tien', limit: 3 });
  assert.equal(s.isError, false);
  assert.match(s.text, /Chương 8, mục 2/, 'tìm không dấu phải ra mục bị lừa chuyển tiền');
  const id = s.text.match(/\[([2-9a-hjkmnp-z]{6})\] Chương 8, mục 2/)[1];

  const e1 = await call('get_entry', { ref: id });
  assert.match(e1.text, /Mức bằng chứng: [ABC]/);
  assert.match(e1.text, /Nguồn:/);
  const e2 = await call('get_entry', { ref: 'Chương 8, mục 2' });
  assert.equal(e1.text, e2.text, 'tra theo mã và theo «Chương N, mục M» phải ra cùng một mục');
  const e3 = await call('get_entry', { ref: 'khong-co' });
  assert.equal(e3.isError, true);

  const none = await call('search_entries', { query: 'zzzz qqqq' });
  assert.match(none.text, /Sách không có mục nào khớp/);

  const f = await call('search_entries', { query: 'vắc xin', audience: ['pregnancy'], grade: ['A'], limit: 5 });
  assert.match(f.text, /Mức bằng chứng A/);
  assert.doesNotMatch(f.text, /Mức bằng chứng [BC]/);

  const ch = await call('list_chapters');
  assert.match(ch.text, /^Cẩm nang sống ở Việt Nam: \d+ mục, \d+ chương/);
  assert.match(ch.text, /13\. Tình huống khẩn cấp/);

  const em = await call('emergency', { situation: 'ngừng thở' });
  assert.match(em.text, /^Nguy hiểm tính mạng: gọi 115/);
  assert.match(em.text, /Chương 13, mục/);

  const up = await call('get_updates', { since: '2000-01-01' });
  assert.equal(up.isError, false);

  console.log(`smoke test đạt: ${names.length} công cụ, tìm không dấu, tra theo mã và vị trí, bộ lọc, khẩn cấp`);
} catch (err) {
  console.error('smoke test HỎNG:', err.message);
  process.exitCode = 1;
} finally {
  child.kill();
}
