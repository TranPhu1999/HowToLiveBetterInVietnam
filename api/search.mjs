// GET /api/search?q=…&chapter=&grade=&metric=&value_tier=&money=&audience=&exclude_disputed=&limit=
// Tìm mục trong «Cẩm nang sống ở Việt Nam». Mô tả đầy đủ: /openapi.json
// Dữ liệu: api/_data/entries.json do tools/agent/build.mjs sinh lúc build trên Vercel (không nhập kho).
import data from './_data/entries.json' with { type: 'json' };
import { searchEntries, summary } from '../mcp/src/search.mjs';

const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'access-control-allow-origin': '*',
  'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
};

export default {
  fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...HEADERS, 'access-control-allow-methods': 'GET, HEAD, OPTIONS' } });
    if (request.method !== 'GET' && request.method !== 'HEAD') return Response.json({ error: 'Chỉ nhận GET' }, { status: 405, headers: HEADERS });
    const p = new URL(request.url).searchParams;
    const q = (p.get('q') ?? '').slice(0, 200);
    const r = searchEntries(data, {
      query: q,
      chapter: p.get('chapter') || undefined,
      grade: p.get('grade'),
      metric: p.get('metric'),
      value_tier: p.get('value_tier'),
      money: p.get('money'),
      audience: p.get('audience'),
      exclude_disputed: p.get('exclude_disputed') === 'true' || p.get('exclude_disputed') === '1',
      limit: p.get('limit') ?? 10,
    });
    return Response.json({
      query: q,
      total: r.total,
      generated_at: data.generated_at,
      note: r.total ? undefined : 'Sách không có mục khớp. Thử từ khoá khác hoặc bỏ bộ lọc; đừng trả lời như thể sách có nói.',
      results: r.results.map(x => summary(x.entry, x.score)),
      attribution: data.attribution,
    }, { headers: HEADERS });
  },
};
