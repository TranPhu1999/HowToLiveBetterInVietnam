# Việt hoá cẩm nang: quyết định và quy ước

File này ghi các quyết định khi chuyển cuốn sách sang bối cảnh Việt Nam. CLAUDE.md nay đã viết bằng tiếng Việt (2026-12-16) và chứa bộ quy tắc gộp: quy tắc gốc về chất lượng (phân cấp bằng chứng, chỉ dẫn nguồn gốc, viết dễ hiểu, không bịa số) cộng các quy ước Việt hoá dưới đây. File này vẫn là sổ ghi quyết định. Chỗ nào file này khác CLAUDE.md thì theo file này, rồi sửa CLAUDE.md cho khớp.

## Quyết định (2026-12-15, anh Phú chốt)

| # | Quyết định | Ghi chú |
|---|---|---|
| 1 | Viết bằng tiếng Việt | Tools kiểm tra dựa trên chữ Hán: check-refs đã viết lại xong cho «Chương N, mục M» (12/2026); check-plain, split rules, các bản dựng (EPUB, PDF, offline, Anki) và skill đang viết lại cho tiếng Việt (2026-12-16) |
| 2 | Ghi đè `book/`, repo riêng | Không merge ngược về repo tiếng Trung |
| 3 | Mục chỉ có ở Trung Quốc: thay bằng thứ tương đương ở Việt Nam, không có thì xoá | Lý do xoá ghi trong file kiểm chứng |
| 4 | Pilot chương 1 và chương 9 trước, duyệt xong mới làm 33 chương còn lại | Pilot đã duyệt 2026-12-15 |
| 5 | Làm tiếp 33 chương còn lại và dịch giao diện (index.html, selfcheck.html, README) sang tiếng Việt | 2026-12-15 |
| 6 | Nguồn Trung Quốc chỉ giữ khi chắc Việt Nam không có văn bản tương đương | 2026-12-16. Đã tra: Ch30 mục 4, 9 không có; mục 6 chỉ có phiếu hỏi của Bộ GD&ĐT, giữ Haarman 2020; mục 12 thêm tài liệu kèm QĐ 56/QĐ-BGDĐT (khám lại tối thiểu 6 tháng với trẻ đeo kính). Ch27 mục 8 chưa đọc được QĐ 4128/QĐ-BYT nên chưa chắc, tạm giữ |
| 7 | Mục hạ từ A xuống B vì luật Việt Nam không nêu đích danh tình huống: giữ B | 2026-12-16. Ch10 mục 19, 22; Ch11 mục 18 |
| 8 | Giấy xác nhận tình trạng hôn nhân: đăng ký kết hôn trong nước không cần nộp từ 09/01/2025, nhưng vẫn xin được (NĐ 07/2025, khoản 2 Điều 23 NĐ 123) | 2026-12-16. Sửa Ch8 mục 24 và Ch10 mục 13 |
| 9 | Gộp mục trùng: Ch32 mục 6 → Ch21 mục 2; Ch5 mục 12 → Ch7 mục 9; Ch8 mục 24 → Ch10 mục 10, 11 | 2026-12-16. Dùng `node drafts/delete-entry.mjs`; map số gốc ở `drafts/maps/NN.json` có thêm khoá `merged` |
| 10 | «Cập nhật gần đây» tính từ 2026-12-17 (`SINCE` trong tools/updates.mjs); các mục trước đó đều là bản dịch, không ghi là mới thêm | 2026-12-16. Trước đó updates.json ghi cả 771 mục là «mới thêm 2026-12-15». updates.mjs nay nhận nhãn tiếng Việt và bỏ số mục, neo trong «Chương N, mục M (…)» khi so. |

## Quyết định nhỏ (tự quyết, dễ đổi lại)

- Tên file chương đổi sang slug không dấu: `book/01-dung-chet-som.md`. README trỏ link theo tên mới.
- Nhãn trường đổi sang tiếng Việt (bảng dưới). Dòng chú thích `<!-- 成本标签: ... -->` **giữ nguyên cú pháp tiếng Trung** vì index.html và sync-stats đang đọc nó; sẽ đổi cùng lúc với tools.
- Mục bị xoá thì các mục sau dồn số. Tham chiếu sang chương chưa Việt hoá giữ số mục cũ, sửa ở lượt rà toàn bộ cuối cùng.
- Nguồn luật: ưu tiên trang chính thức. Trang tổng hợp thương mại (thuvienphapluat.vn, luatvietnam.vn) chỉ dùng khi không mở được trang chính thức, và ghi rõ là bản sao.
- File kiểm chứng (trích nguyên văn câu chứa số liệu + URL) để ở `docs/kiem-chung/`.

## Định dạng mục

```
### 3. <Lời khuyên, bắt đầu bằng động từ, nêu rõ tình huống và đối tượng>
<!-- 成本标签: 钱=0|少|多 时间=少|中|多 毅力=否|些|是 收益=大|中|小 口径=死亡率|金钱|时间|自由 id=xxxxxx -->
- Chi phí: ...
- Nói dễ hiểu: ...
- Lợi ích: ...
- Mức bằng chứng: A | B | C
- Nguồn: ...
- Ghi chú: ...
```

Đầu file chương: `[← Về mục lục](../README.md)`, dòng trống, `# N. Tên chương`.

**Mã mục cố định `id=`** (2026-12-17 thêm, để bot, agent và đường link bên ngoài trỏ được vào một mục mà không vỡ khi số mục dồn):

- Mỗi mục có một mã 6 ký tự trong dòng chú thích, ví dụ `id=zb3u4t`. Bảng chữ: `23456789abcdefghjkmnpqrstuvwxyz` (bỏ 0, 1, i, l, o cho khỏi nhầm).
- Mục mới không cần tự viết mã. `node tools/sync-stats.mjs` gọi `tools/ids.mjs`, tự gắn mã cho mục chưa có. CI chạy `node tools/ids.mjs --check`: thiếu mã, trùng mã hoặc sai định dạng thì đỏ.
- **Không bao giờ đổi mã của mục đã có, kể cả khi sửa tiêu đề hay chuyển mục sang chương khác.** Mã gắn với nội dung, không gắn với vị trí.
- **Không bao giờ dùng lại mã của mục đã xoá.**
- Gộp hai mục thì giữ mã của mục còn lại, ghi mã của mục bị xoá vào `aliases=` (ví dụ `id=zb3u4t aliases=k7m2qp`). Đường link và agent dùng mã cũ vẫn tới đúng mục.
- Đường link cố định trên trang tra cứu là `#m-<mã>`. Trang tự đổi sang `#e-<chương>-<mục>` khi mở. `#e-…` vẫn dùng được, nhưng nó đổi khi số mục dồn.
- Mã dùng ở: `data/entries.json`, `llms.txt`, `e/<mã>.md`, `/api/entry?ref=`, gói MCP `cam-nang-song-vn-mcp` (xem [mcp/README.md](mcp/README.md)).

Ngưỡng tiền cho `收益` khi thước đo là tiền (quy đổi từ ngưỡng của CLAUDE.md, cũng là chú giải trên trang tra cứu): `大` = hàng chục triệu đồng; `中` = một đến vài triệu đồng; `小` = vài trăm nghìn đồng.

Ngưỡng tiền trong tag `钱`: `0` = không tốn hoặc tiết kiệm được; `少` = vài chục nghìn đến vài trăm nghìn đồng, hoặc dưới khoảng 500 nghìn đồng/tháng; `多` = từ vài triệu đồng trở lên hoặc chi lâu dài đáng kể. Các khoá khác giữ nghĩa như CLAUDE.md.

## Cách viết

- Người đọc: người Việt trưởng thành, không học chuyên ngành, kể cả người lớn tuổi đọc chậm.
- Mỗi câu một ý, khoảng 25 từ, tối đa 40 từ. Câu có chủ ngữ rõ (bạn, bác sĩ, công an, toà án).
- **Nói dễ hiểu**: 2 đến 4 câu, tối đa khoảng 90 từ. Chỉ dùng số và khẳng định đã có trong **Lợi ích**. Không dùng HR, RR, OR, CI, "phân tích gộp", "đoàn hệ", cỡ mẫu.
- **Lợi ích**: giữ nguyên số gốc của nghiên cứu. Cách dịch tỷ số:
  - OR: "tỷ số chênh OR 0.58 (95% CI 0.50–0.68)". Không đổi thành "khả năng gấp X lần". Kết cục hiếm (dưới 10% ở nhóm đối chứng) thì được thêm "kết cục này hiếm nên tỷ số chênh gần với nguy cơ tương đối".
  - HR: "tỷ số nguy cơ HR 0.74", được viết "nguy cơ thấp hơn khoảng 26%".
  - RR: "nguy cơ tương đối RR 0.31", được viết "xác suất bằng khoảng 0,3 lần".
- Số thống kê chép từ bài báo giữ dấu chấm thập phân như bản gốc để đối chiếu. Số tiền và số đời thường viết kiểu Việt: "200 nghìn đồng", "1,5 triệu đồng", "khoảng 2,3 tỷ đồng".
- Điều luật: viết việc cần làm trước, số điều luật để trong **Nguồn**. Mức phạt, mức án ghi đúng khung trong luật.
- Mục "luật bảo vệ bạn" phải ghi chi phí quá trình: có phải kiện không, thời hạn tố tụng theo luật (kiểm điều luật Bộ luật Tố tụng dân sự trước khi dùng), ai trả phí luật sư.
- Tránh văn AI: không câu tự giới thiệu ("mục này chỉ nói..."), không câu đúc kết cuối đoạn, không ẩn dụ bắt người đọc tự dịch, không lạm dụng "nói cách khác", "đáng chú ý là".
- Ghi chú có tranh cãi phải mở đầu bằng "Tranh cãi:".
- Tham chiếu: "xem Chương X, mục Y (từ khoá trong tiêu đề mục đó)". Không viết "mục trên", "mục sau".
- Ghi chú chỉ ghi kết luận và con số, tối đa một link (và chỉ trỏ vào docs/). Tài liệu đặt hết ở **Nguồn**. Mỗi mục tối đa khoảng 10 dòng.

## Nguồn cho bối cảnh Việt Nam

- Văn bản luật: vbpl.vn, phapluat.gov.vn, congbao.chinhphu.vn, chinhphu.vn, quochoi.vn, cổng thông tin các bộ.
- Bản án, án lệ: congbobanan.toaan.gov.vn, anle.toaan.gov.vn, vksndtc.gov.vn.
- Y tế: moh.gov.vn, kcb.vn (Cục Quản lý Khám chữa bệnh), vncdc.gov.vn, tiemchungmorong.vn, WHO Việt Nam.
- Thống kê: nso.gov.vn (Cục Thống kê), WHO, GBD.
- Báo chí: chỉ bài gốc có ký tên phóng viên (VnExpress, Tuổi Trẻ, Thanh Niên, Nhân Dân, VTV...), đủ 5 điều kiện trong CLAUDE.md, kèm link web.archive.org.
- Văn bản thay đổi nhanh. Luôn kiểm tra tình trạng hiệu lực tại thời điểm viết. Các thay đổi lớn đã biết (cần tự kiểm lại): Bộ luật Hình sự sửa đổi 2025; Luật Trật tự, an toàn giao thông đường bộ 2024 và Nghị định 168/2024/NĐ-CP; Luật Bảo hiểm xã hội 2024; chính quyền địa phương hai cấp từ 1/7/2025 (bỏ cấp huyện, còn 34 tỉnh thành); sáp nhập bộ ngành năm 2025.

## Quy trình cho 33 chương còn lại

- Mỗi chương (hoặc mỗi phần chương, khoảng 15 mục) giao cho một tác tử con. Tác tử viết bản nháp vào `drafts/NN-pK.md` (thư mục `drafts/` không đưa lên git, không deploy) và ghi kiểm chứng vào `docs/kiem-chung/chNN-K.md`. Người điều phối ghép bản nháp thành `book/NN-<slug>.md`, đánh lại số, xoá file tiếng Trung cũ, sửa README.
- Trong bản nháp, tiêu đề mục giữ **số gốc** của bản tiếng Trung: `### 12. ...`. Mục mới đánh `### MỚI-1. ...`, `### MỚI-2. ...`. Mục bị xoá thì bỏ khỏi bản nháp và ghi lý do trong file kiểm chứng.
- Tham chiếu trong bản nháp viết bằng ngoặc vuông kép để người điều phối thay số tự động:
  - Cùng chương: `xem mục [[12]] (từ khoá)`, số là số gốc.
  - Chương khác chưa Việt hoá xong: `xem Chương 5, mục [[5:12]] (từ khoá)`, số là số gốc của chương 5.
  - Chương 1 và 9 đã xong: viết thẳng số hiện tại, không dùng ngoặc: `xem Chương 1, mục 25 (ý nghĩ tự tử)`.
- Nghiên cứu y học quốc tế đã kiểm ở dự án gốc thì giữ nguyên số liệu, không mở lại từng bài. Phần phải kiểm mới: luật, thủ tục, đường dây nóng, giá, số liệu Việt Nam.
- Đoạn mở đầu chương do tác tử phần 1 viết. Phần điều hướng theo nhóm (chương từ 20 mục) do người điều phối viết sau khi ghép.

### Tên file các chương

| Chương | File |
|---|---|
| 2 | `02-dung-chet-dan-mon.md` |
| 3 | `03-dung-phi-suc-luc.md` |
| 4 | `04-dung-phi-thoi-gian.md` |
| 5 | `05-dung-phi-tien.md` |
| 6 | `06-danh-sach-nguoc.md` |
| 7 | `07-khi-khong-co-tien.md` |
| 8 | `08-dung-tu-hai-minh.md` |
| 10 | `10-yeu-va-cuoi.md` |
| 11 | `11-lan-ranh-cho-dan-cong-nghe.md` |
| 12 | `12-khoi-nghiep-kinh-doanh.md` |
| 13 | `13-tinh-huong-khan-cap.md` |
| 14 | `14-tai-khoan-va-bao-mat.md` |
| 15 | `15-thue-nha-mua-nha.md` |
| 16 | `16-song-voi-benh-man-tinh.md` |
| 17 | `17-nha-co-nguoi-gia.md` |
| 18 | `18-nuoi-con-co-dang.md` |
| 19 | `19-di-lam-nghi-viec-tai-nan-lao-dong.md` |
| 20 | `20-cham-tre-so-sinh.md` |
| 21 | `21-ra-nuoc-ngoai-du-lich.md` |
| 22 | `22-thu-gian.md` |
| 23 | `23-hoc-ky-nang-gi.md` |
| 24 | `24-di-kham-benh.md` |
| 25 | `25-khi-nguoi-than-qua-doi.md` |
| 26 | `26-lam-website-nen-tang.md` |
| 27 | `27-mang-thai-va-sinh-con.md` |
| 28 | `28-dung-vi-ngoai-hinh.md` |
| 29 | `29-sau-cu-soc-lon.md` |
| 30 | `30-con-di-hoc.md` |
| 31 | `31-sau-18-tuoi.md` |
| 32 | `32-du-hoc.md` |
| 33 | `33-song-sau-khi-khuyet-tat.md` |
| 34 | `34-thuoc-trong-nha.md` |
| 35 | `35-tham-hoa-lon.md` |

## Tiến độ

| Chương | Trạng thái |
|---|---|
| 1. Đừng chết sớm | đã duyệt |
| 9. Lằn ranh pháp luật người thường hay vấp | đã duyệt |
| Còn lại | đang làm |
