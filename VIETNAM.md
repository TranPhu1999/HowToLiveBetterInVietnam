# Việt hoá cẩm nang: quyết định và quy ước

File này ghi các quyết định khi chuyển cuốn sách sang bối cảnh Việt Nam. CLAUDE.md (tiếng Trung) vẫn là bộ quy tắc gốc về chất lượng: phân cấp bằng chứng, chỉ dẫn nguồn gốc, viết dễ hiểu, không bịa số. Chỗ nào file này khác CLAUDE.md thì theo file này.

## Quyết định (2026-12-15, anh Phú chốt)

| # | Quyết định | Ghi chú |
|---|---|---|
| 1 | Viết bằng tiếng Việt | Tools kiểm tra (check-refs, check-plain, split rules) dựa trên chữ Hán, sẽ viết lại ở giai đoạn sau |
| 2 | Ghi đè `book/`, repo riêng | Không merge ngược về repo tiếng Trung |
| 3 | Mục chỉ có ở Trung Quốc: thay bằng thứ tương đương ở Việt Nam, không có thì xoá | Lý do xoá ghi trong file kiểm chứng |
| 4 | Pilot chương 1 và chương 9 trước, duyệt xong mới làm 33 chương còn lại | |

## Quyết định nhỏ (tự quyết, dễ đổi lại)

- Tên file chương đổi sang slug không dấu: `book/01-dung-chet-som.md`. README trỏ link theo tên mới.
- Nhãn trường đổi sang tiếng Việt (bảng dưới). Dòng chú thích `<!-- 成本标签: ... -->` **giữ nguyên cú pháp tiếng Trung** vì index.html và sync-stats đang đọc nó; sẽ đổi cùng lúc với tools.
- Mục bị xoá thì các mục sau dồn số. Tham chiếu sang chương chưa Việt hoá giữ số mục cũ, sửa ở lượt rà toàn bộ cuối cùng.
- Nguồn luật: ưu tiên trang chính thức. Trang tổng hợp thương mại (thuvienphapluat.vn, luatvietnam.vn) chỉ dùng khi không mở được trang chính thức, và ghi rõ là bản sao.
- File kiểm chứng (trích nguyên văn câu chứa số liệu + URL) để ở `docs/kiem-chung/`.

## Định dạng mục

```
### 3. <Lời khuyên, bắt đầu bằng động từ, nêu rõ tình huống và đối tượng>
<!-- 成本标签: 钱=0|少|多 时间=少|中|多 毅力=否|些|是 收益=大|中|小 口径=死亡率|金钱|时间|自由 -->
- Chi phí: ...
- Nói dễ hiểu: ...
- Lợi ích: ...
- Mức bằng chứng: A | B | C
- Nguồn: ...
- Ghi chú: ...
```

Đầu file chương: `[← Về mục lục](../README.md)`, dòng trống, `# N. Tên chương`.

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

## Tiến độ

| Chương | Trạng thái |
|---|---|
| 1. Đừng chết sớm | pilot |
| 9. Lằn ranh pháp luật người thường hay vấp | pilot |
| Còn lại | chờ duyệt pilot |
