// Kiểm tra trang tự kiểm tra (selfcheck.html) bằng câu hỏi và nội dung sách thật:
// ngưỡng tuổi, chuyển đáp án cũ, và điều kiện áp dụng trong kết quả.
// node tools/check-selfcheck.mjs (không phụ thuộc gói ngoài, không ghi file)
//
// 2026-12: viết lại cho bản tiếng Việt. Bản cũ dùng khoá tiếng Trung («低钠盐», «乙肝两对半»,
// «空腹血糖»...) trong khi selfcheck.html đã đổi khoá sang tiêu đề tiếng Việt, nên
// GROUPS...find(q => q.key === '乙肝两对半') trả về undefined và qid(undefined) ném TypeError.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const html = read('selfcheck.html');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)?.[1];
assert.ok(script, 'Không tìm thấy script của trang tự kiểm tra');
const parts = Object.fromEntries(readdirSync(new URL('book/', root))
  .filter(f => f.endsWith('.md')).map(f => [`book/${f}`, read(`book/${f}`)]));
const elements = new Map();
const element = id => {
  if (!elements.has(id)) elements.set(id, {
    innerHTML:'', textContent:'', value:'', hidden:false, removed:false,
    listeners:new Map(),
    addEventListener(type, fn) { this.listeners.set(type, fn); },
    remove() { this.removed = true; },
  });
  return elements.get(id);
};
const warnings = [];
// Khoá câu hỏi = số chương + đoạn chữ trong tiêu đề (xem GROUPS trong selfcheck.html).
const SALT = 'muối ít natri', HEPB = 'Xét nghiệm viêm gan B';
const oldAnswers = {'p:age':'30', 'p:sex':'f', 'p:kid':'n', [`2:${SALT}`]:'n', [`1:${HEPB}`]:'y'};
const context = vm.createContext({
  window:{__CORPUS__:{readme:read('README.md'), parts}},
  document:{getElementById:element},
  localStorage:{getItem:() => JSON.stringify(oldAnswers), setItem:() => {}},
  location:{protocol:'http:'}, scrollTo:() => {},
  console:{error:message => warnings.push(message)},
});
vm.runInContext(script, context);
await new Promise(resolve => setImmediate(resolve));
assert.equal(element('status').removed, true, element('status').textContent);
assert.deepEqual(warnings, [], 'Mỗi câu hỏi phải tìm được mục tương ứng trong sách');
const run = code => vm.runInContext(code, context);
const findQ = key => `GROUPS.flatMap(g => g.qs).find(q => q.key === ${JSON.stringify(key)})`;
// Các mục «also» (việc liên quan) chỉ được tìm khi vẽ kết quả, nên kiểm riêng ở đây.
run('GROUPS.flatMap(g => g.qs).flatMap(q => q.also || []).forEach(a => find(a.sec, a.key))');
assert.deepEqual(warnings, [], 'Mỗi «việc liên quan» (also) phải tìm được mục trong sách');
for (const key of [SALT, HEPB]) assert.ok(run(findQ(key)), `selfcheck.html không còn câu hỏi có khoá «${key}»`);

assert.equal(run('profileDone()'), false, 'Nhóm tuổi kiểu cũ (p:age) không được coi là tuổi thật');
assert.equal(run(`ans[${JSON.stringify(`2:${SALT}`)}]`), 'n', 'Đổi trường tuổi phải giữ nguyên các đáp án khác');
assert.equal(run(`ans[qid(${findQ(HEPB)})]`), undefined,
  'Câu viêm gan B đã đổi nghĩa (rev) thì không được dùng lại đáp án «đã làm» cũ');
for (const age of ['', 'abc', '-1', '121', '39.5']) {
  run(`ans['p:ageYears'] = ${JSON.stringify(age)}`);
  assert.equal(run('profileDone()'), false, `Phải từ chối tuổi không hợp lệ: ${age}`);
}
const expected = [
  ['xét nghiệm đường huyết',35], ['sàng lọc ung thư vú',40], ['sàng lọc ung thư đại trực tràng',45],
  ['tiêm vắc xin zona',50], ['tiêm vắc xin cúm mỗi năm',60], ['tiêm vắc xin phế cầu',65], ['đo mật độ xương',65],
];
for (const [key, min] of expected) {
  assert.ok(run(findQ(key)), `selfcheck.html không còn câu hỏi có khoá «${key}»`);
  for (const age of [min - 1, min]) {
    run(`ans['p:ageYears'] = '${age}'`);
    assert.equal(run('profileDone()'), true);
    assert.equal(run(`activeQs().some(q => q.key === ${JSON.stringify(key)})`), age >= min,
      `Trạng thái hiển thị của «${key}» ở tuổi ${age}`);
  }
}
run("ans['p:ageYears'] = '65'; ans['p:sex'] = 'm'");
assert.equal(run("activeQs().some(q => q.key === 'sàng lọc ung thư vú' || q.key === 'đo mật độ xương')"), false,
  'Nam giới không được hỏi sàng lọc ung thư vú và đo mật độ xương');

// Khi chưa đổi sang muối ít natri, thẻ kết quả và danh sách sao chép đều phải giữ lời nhắc về thận và thuốc.
run('renderOut()');
for (const output of [element('todo').innerHTML, element('copy-text').value]) {
  assert.match(output, /suy thận/);
  assert.match(output, /thuốc giữ kali/);
}
const noteOrder = element('todo').innerHTML;
assert.ok(noteOrder.indexOf('class="caution"') < noteOrder.indexOf('class="human"'),
  'Điều kiện áp dụng phải hiện trước phần Nói dễ hiểu');
run("ENTRIES[0].note = '<img src=x onerror=alert(1)>'");
const escaped = run('card(ENTRIES[0], [])');
assert.ok(escaped.includes('&lt;img'));
assert.ok(!escaped.includes('<img'), 'Ghi chú phải được thoát ký tự HTML');

// Gọi thật bộ xử lý ô nhập tuổi của trang, kiểm tra lưu và hỏi lại khớp nhau.
run('renderAsk()');
const profileHtml = element('profile-qs').innerHTML;
element('qs').listeners.get('input')({target:{
  matches:selector => selector === 'input[data-k="p:ageYears"]', value:'40',
}});
assert.equal(run("ans['p:ageYears']"), '40');
assert.equal(element('profile-qs').innerHTML, profileHtml, 'Khi gõ tuổi không được dựng lại phần thông tin cơ bản');
const total = run('GROUPS.flatMap(g => g.qs).length');
console.log(`Kiểm tra trang tự kiểm tra đạt: ${total} câu hỏi đều tìm được mục, 7 ngưỡng tuổi, chuyển đáp án cũ, kiểm tra ô tuổi, thứ tự Ghi chú và sao chép`);
