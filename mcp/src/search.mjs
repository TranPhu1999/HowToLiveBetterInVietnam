// Tìm kiếm trên entries.json của «Cẩm nang sống ở Việt Nam».
// Không phụ thuộc gì, chạy được trong Node ≥20 và trong Vercel Function (api/search.mjs dùng chung file này).
//
// Cách chấm điểm: tiếng Việt là ngôn ngữ đơn âm tiết, nên một âm tiết («cho», «có») xuất hiện ở
// hầu hết mọi mục. Vì vậy ngoài từng âm tiết còn so cặp âm tiết liền nhau («đau ngực», «bảo hiểm»),
// cặp khớp được nhiều điểm hơn. Mỗi lần khớp nhân với IDF để từ hiếm nặng hơn từ phổ biến.
// So khớp không phân biệt dấu: «dau nguc» tìm ra «đau ngực».

export function fold(s) {
  return String(s ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase();
}

const tokens = s => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
const bigrams = t => t.slice(1).map((w, i) => `${t[i]} ${w}`);

// Trọng số theo trường: tiêu đề quan trọng nhất, rồi đến phần «Nói dễ hiểu»
const FIELDS = [['title', 4], ['plain', 2], ['chapter_title', 1], ['cost', 0.5], ['benefit', 0.5], ['note', 0.5]];
// Chuẩn hoá theo độ dài trường kiểu BM25: trường dài (Lợi ích, Ghi chú hàng nghìn chữ) nhắc một từ
// nhiều lần không được điểm gấp nhiều lần tiêu đề ngắn nhắc đúng từ đó một lần
const K1 = 1.2, B = 0.75;

const INDEX = new WeakMap();
function indexOf(data) {
  let idx = INDEX.get(data);
  if (idx) return idx;
  const df = new Map();
  const docs = data.entries.map(e => {
    const count = arr => arr.reduce((m, t) => m.set(t, (m.get(t) ?? 0) + 1), new Map());
    const fields = FIELDS.map(([f, w]) => {
      const t = tokens(e[f]);
      return { name: f, w, len: t.length, uni: count(t), bi: count(bigrams(t)) };
    });
    const terms = new Set(fields.flatMap(f => [...f.uni.keys(), ...f.bi.keys()]));
    for (const t of terms) df.set(t, (df.get(t) ?? 0) + 1);
    return { e, fields };
  });
  const N = docs.length;
  const idf = t => Math.log(1 + N / (1 + (df.get(t) ?? 0)));
  const avgLen = FIELDS.map((_, i) => docs.reduce((a, d) => a + d.fields[i].len, 0) / Math.max(N, 1) || 1);
  for (const d of docs) d.fields.forEach((f, i) => { f.norm = K1 * (1 - B + B * f.len / avgLen[i]); });
  idx = { docs, idf, byId: new Map(), byRef: new Map() };
  for (const e of data.entries) {
    idx.byId.set(e.id, e);
    for (const a of e.aliases ?? []) idx.byId.set(a, e);
    idx.byRef.set(`${e.chapter}.${e.item}`, e);
  }
  INDEX.set(data, idx);
  return idx;
}

const asList = v => v == null || v === '' ? [] : (Array.isArray(v) ? v : String(v).split(','));

function matchesFilters(e, f) {
  if (f.chapter != null && f.chapter !== '' && e.chapter !== Number(f.chapter)) return false;
  const grade = asList(f.grade), metric = asList(f.metric), tier = asList(f.value_tier), money = asList(f.money);
  if (grade.length && !grade.includes(e.grade)) return false;
  if (metric.length && !metric.includes(e.tags.metric)) return false;
  if (tier.length && !tier.includes(e.value_tier)) return false;
  if (money.length && !money.includes(e.tags.money)) return false;
  if (f.exclude_disputed && e.disputed) return false;
  // Đối tượng: mục không ghi đối tượng là ai cũng áp dụng, luôn giữ lại.
  // Mục có ghi thì giữ khi một nhóm (các điều kiện nối bằng «và») nằm trọn trong danh sách người hỏi đưa vào.
  const audience = asList(f.audience);
  if (audience.length && e.tags.audience.length) {
    if (!e.tags.audience.some(group => group.every(a => audience.includes(a)))) return false;
  }
  return true;
}

/**
 * @param {object} data   entries.json đã parse
 * @param {object} opts   { query, chapter, grade, metric, value_tier, money, audience, exclude_disputed, limit }
 *                        Các bộ lọc nhận mảng hoặc chuỗi cách nhau bằng dấu phẩy.
 * @returns {{ total: number, results: Array<{ entry: object, score: number }> }}
 */
export function searchEntries(data, opts = {}) {
  const idx = indexOf(data);
  const limit = Math.min(Math.max(Number(opts.limit) || 10, 1), 50);
  const qTok = tokens(opts.query);
  const qUni = [...new Set(qTok)];
  const qBi = [...new Set(bigrams(qTok))];
  const scored = [];
  for (const { e, fields } of idx.docs) {
    if (!matchesFilters(e, opts)) continue;
    if (!qUni.length) { scored.push({ entry: e, score: 0 }); continue; }
    // BM25: số lần xuất hiện bão hoà dần và chia theo độ dài trường
    const bm = (n, f) => n ? n * (K1 + 1) / (n + f.norm) : 0;
    let score = 0, hit = 0;
    for (const t of qUni) {
      let s = 0;
      for (const f of fields) s += f.w * bm(f.uni.get(t), f);
      if (s) { hit++; score += s * idx.idf(t); }
    }
    for (const t of qBi) {
      let s = 0;
      for (const f of fields) s += f.w * bm(f.bi.get(t), f);
      score += 3 * s * idx.idf(t);
    }
    // Phải khớp ít nhất 60% số âm tiết của câu hỏi, để «cho con bú» không kéo ra mọi mục có chữ «cho»
    if (hit / qUni.length < 0.6) continue;
    // Tiêu đề hoặc «Nói dễ hiểu» chứa đủ mọi âm tiết của câu hỏi (không cần đúng thứ tự: «đau ngực» và «ngực đau»)
    const idfSum = qUni.reduce((a, t) => a + idx.idf(t), 0);
    for (const f of fields) {
      if (f.name === 'title' && qUni.every(t => f.uni.has(t))) score += 6 * idfSum;
      if (f.name === 'plain' && qUni.every(t => f.uni.has(t))) score += 2 * idfSum;
    }
    scored.push({ entry: e, score: Math.round(score * 100) / 100 });
  }
  // Điểm bằng nhau thì mục có mức bằng chứng cao hơn đứng trước
  if (qUni.length) scored.sort((a, b) => b.score - a.score || a.entry.grade.localeCompare(b.entry.grade));
  return { total: scored.length, results: scored.slice(0, limit) };
}

/**
 * Tìm một mục theo mã cố định (k3f9qa), mã cũ đã gộp (aliases), link …#m-k3f9qa,
 * hoặc theo vị trí hiện tại: «4.4», «4/4», «Chương 4, mục 4», «e-4-4».
 */
export function getEntry(data, key) {
  const idx = indexOf(data);
  const k = String(key ?? '').trim();
  const id = k.replace(/^.*#m-/, '').toLowerCase();
  if (idx.byId.has(id)) return idx.byId.get(id);
  const pos = fold(k).match(/(\d+)\D+(\d+)/);
  if (pos) return idx.byRef.get(`${Number(pos[1])}.${Number(pos[2])}`) ?? null;
  return null;
}

/** Bản tóm tắt gọn của một mục, dùng trong danh sách kết quả */
export function summary(e, score) {
  return {
    id: e.id, ref: e.ref, title: e.title, chapter: e.chapter, chapter_title: e.chapter_title,
    plain: e.plain, grade: e.grade, disputed: e.disputed, value_tier: e.value_tier,
    metric: e.tags.metric, audience: e.tags.audience, url: e.url,
    ...(score != null ? { score } : {}),
  };
}
