// Nạp entries.json cho MCP server.
// Thứ tự: bản trên mạng (lưu cache, mặc định 12 giờ tải lại một lần) → cache cũ nếu mạng lỗi
// → bản dự phòng đóng sẵn trong gói (data/entries.json, tạo lúc npm pack).
//
// Biến môi trường:
//   CAM_NANG_DATA_URL    nguồn dữ liệu; http(s) hoặc đường dẫn file trên máy (mặc định trang chính thức)
//   CAM_NANG_TTL_HOURS   bao lâu tải lại một lần (mặc định 12)
//   CAM_NANG_CACHE_DIR   thư mục cache (mặc định $XDG_CACHE_HOME hoặc ~/.cache, thư mục con cam-nang-song-vn-mcp)
//   CAM_NANG_OFFLINE=1   không tải mạng, chỉ dùng cache hoặc bản đóng sẵn
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_URL = 'https://meotomo.com/howtolivebetterinvietnam/data/entries.json';
const SOURCE = process.env.CAM_NANG_DATA_URL || DEFAULT_URL;
const TTL_MS = (Number(process.env.CAM_NANG_TTL_HOURS) || 12) * 3600e3;
const OFFLINE = process.env.CAM_NANG_OFFLINE === '1';
const CACHE_DIR = process.env.CAM_NANG_CACHE_DIR
  || join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'cam-nang-song-vn-mcp');
const BUNDLED = fileURLToPath(new URL('../data/entries.json', import.meta.url));
const SUPPORTED_SCHEMA = 1;

let memo = null; // { data, origin, loadedAt }

function check(data, from) {
  if (data?.schema_version !== SUPPORTED_SCHEMA || !Array.isArray(data.entries)) {
    throw new Error(`${from}: không phải entries.json schema_version ${SUPPORTED_SCHEMA}; cập nhật gói cam-nang-song-vn-mcp`);
  }
  return data;
}

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));

async function fromNetwork(meta) {
  const headers = { 'user-agent': 'cam-nang-song-vn-mcp' };
  if (meta?.etag && meta.url === SOURCE) headers['if-none-match'] = meta.etag;
  const res = await fetch(SOURCE, { headers, signal: AbortSignal.timeout(10000) });
  if (res.status === 304) return { notModified: true };
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  const data = check(JSON.parse(text), SOURCE);
  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(join(CACHE_DIR, 'entries.json'), text);
  await writeFile(join(CACHE_DIR, 'meta.json'), JSON.stringify({ url: SOURCE, fetched_at: new Date().toISOString(), etag: res.headers.get('etag') }));
  return { data };
}

/** Trả về { data, origin } với origin là 'network' | 'cache' | 'cache-stale' | 'bundled' | 'file' */
export async function loadData({ force = false } = {}) {
  if (memo && !force && Date.now() - memo.loadedAt < TTL_MS) return memo;

  // Nguồn là file trên máy: đọc thẳng, không cache
  if (!/^https?:\/\//.test(SOURCE)) {
    const path = SOURCE.startsWith('file:') ? fileURLToPath(SOURCE) : SOURCE;
    memo = { data: check(await readJson(path), path), origin: 'file', loadedAt: Date.now() };
    return memo;
  }

  const meta = await readJson(join(CACHE_DIR, 'meta.json')).catch(() => null);
  const cached = async () => check(await readJson(join(CACHE_DIR, 'entries.json')), 'cache');
  const fresh = meta?.url === SOURCE && Date.now() - Date.parse(meta.fetched_at) < TTL_MS;

  if (fresh && !force) {
    try { memo = { data: await cached(), origin: 'cache', loadedAt: Date.now() }; return memo; } catch { /* cache hỏng thì tải lại */ }
  }
  let netError = OFFLINE ? new Error('CAM_NANG_OFFLINE=1') : null;
  if (!OFFLINE) {
    try {
      const r = await fromNetwork(meta);
      if (r.notModified) {
        await writeFile(join(CACHE_DIR, 'meta.json'), JSON.stringify({ ...meta, fetched_at: new Date().toISOString() }));
        memo = { data: await cached(), origin: 'cache', loadedAt: Date.now() };
      } else {
        memo = { data: r.data, origin: 'network', loadedAt: Date.now() };
      }
      return memo;
    } catch (err) { netError = err; }
  }
  try { memo = { data: await cached(), origin: 'cache-stale', loadedAt: Date.now() }; return memo; } catch { /* không có cache */ }
  try { memo = { data: check(await readJson(BUNDLED), 'bản đóng sẵn'), origin: 'bundled', loadedAt: Date.now() }; return memo; } catch { /* gói không có bản đóng sẵn */ }
  throw new Error(`Không tải được dữ liệu sách từ ${SOURCE} (${netError?.message}) và không có cache hay bản đóng sẵn.`);
}
