// GET /api/entry?ref=<mã (hoặc ?id=) 6 ký tự | mã cũ đã gộp | «Chương N, mục M» | «N.M»>
// Trả về đầy đủ một mục của «Cẩm nang sống ở Việt Nam». Mô tả đầy đủ: /openapi.json
import data from './_data/entries.json' with { type: 'json' };
import { getEntry } from '../mcp/src/search.mjs';

const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'access-control-allow-origin': '*',
  'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
};

export default {
  fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...HEADERS, 'access-control-allow-methods': 'GET, HEAD, OPTIONS' } });
    if (request.method !== 'GET' && request.method !== 'HEAD') return Response.json({ error: 'Chỉ nhận GET' }, { status: 405, headers: HEADERS });
    const params = new URL(request.url).searchParams;
    const ref = params.get('ref') ?? params.get('id') ?? '';
    const e = getEntry(data, ref.slice(0, 200));
    if (!e) {
      return Response.json({ error: `Không có mục «${ref}». Dùng mã 6 ký tự hoặc «Chương N, mục M»; tìm bằng /api/search.` }, { status: 404, headers: HEADERS });
    }
    return Response.json({ ...e, generated_at: data.generated_at, attribution: data.attribution }, { headers: HEADERS });
  },
};
