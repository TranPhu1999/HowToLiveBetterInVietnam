# Kiểm chứng: docs/bi-cho-nghi-viec-lam-gi-truoc.md

Bản Việt hoá của `docs/被裁了之后先做什么.md`. Bài chỉ chỉ đường tới các mục trong `book/`, không thêm sự kiện mới, không tra web. Mỗi con số và khẳng định được đối chiếu với câu trong mục tiếng Việt được trỏ tới. Số mục là số hiện tại trong `book/` (2026-12-16), đổi bằng `drafts/maps/NN.json`.

`node tools/check-refs.mjs --check`: đạt. Bài có 38 tham chiếu.

## Đối chiếu tham chiếu gốc → mới

| Phần gốc | Gốc | Mới | Xử lý |
|---|---|---|---|
| Mở đầu | 第 7 节第 2 条 | Chương 7, mục 2 | Giữ |
| Hôm đó 1, 2 | 第 19 节第 7 条 | Chương 19, mục 7 | Viết lại theo mục VN (mất quyền đòi tiền khi bị cho nghỉ trái luật, mất trợ cấp mất việc làm; ghi số tiền và ngày trả rồi mới ký) |
| Hôm đó 3 | 第 8 节第 41 条 | Chương 8, mục 39 | Số mới. Bỏ «không cần đối phương đồng ý»: mục VN ghi chưa tìm được điều luật nói rõ |
| Hôm đó 4 | 第 19 节第 8 条 | Chương 19, mục 8 | Giữ |
| Hôm đó 5, 6 | 第 11 节第 7, 6 条 | Chương 11, mục 7, 6 | Giữ |
| Tiền 1, 2 | 第 19 节第 4 条 (N, 12 个月平均) | Chương 19, mục 4 | Viết lại: trợ cấp mất việc làm 1 tháng/năm, ít nhất 2 tháng; trợ cấp thôi việc nửa tháng/năm; trừ năm đã đóng bảo hiểm thất nghiệp; lương bình quân 6 tháng |
| Tiền 3 | 第 19 节第 5 条 (代通知金) | Chương 19, mục 5 | Viết lại: báo trước 45, 30, 3 ngày làm việc; thiếu ngày thì trả lương ngày đó và thành trái luật |
| Tiền 4 | 第 19 节第 6 条 (2N) | Chương 19, mục 6 | Viết lại: nhận lại làm, trả lương ngày không được làm, cộng ít nhất 2 tháng lương |
| Tiền 5, 6 | 第 19 节第 2, 1 条 | Chương 19, mục 2, 1 | Giữ |
| Thêm | (không có) | Chương 19, mục 17 | Thêm: trợ cấp thôi việc không phải nộp thuế |
| Tuần đầu 1, 3 | 第 7 节第 1 条 (掌上 12333, 晚办少拿) | Chương 7, mục 1 | Viết lại: nộp trong 3 tháng, nộp online; 12 tháng trong 24 tháng; 60% |
| Tuần đầu 2 | 第 7 节第 5 条 | Chương 7, mục 5 | Chuyển xuống phần tháng đầu, viết theo mục VN |
| Tuần đầu 4 | 第 7 节第 1 条 (医保由失业保险交) | Chương 7, mục 9 | Trỏ sang Ch7 m9 vì câu này nằm ở ghi chú mục đó |
| Tuần đầu 5 | 第 7 节第 3 条 (12348) | Chương 7, mục 3 | Viết lại: chỉ một số nhóm được trợ giúp pháp lý; đòi lương vẫn miễn án phí. Bỏ số 12348 (mục VN ghi số tổng đài chưa kiểm được) |
| Tuần đầu 6 | 第 11 节第 12 条 (竞业补偿 3 个月) | Chương 11, mục 12 và Chương 19, mục 21 | Viết lại: giữ hợp đồng và văn bản; công ty đòi phạt thì hỏi căn cứ |
| Tuần đầu 7 | 第 29 节第 3 条 | Chương 29, mục 3 | Giữ |
| Thêm | (không có) | Chương 19, mục 16 | Thêm: đòi văn bản chấm dứt, xác nhận bảo hiểm, thanh toán trong 14 ngày làm việc |
| Tháng đầu 1 | 第 7 节第 2 条 (12333 监察) | Chương 7, mục 2 | Viết lại: hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ, miễn án phí |
| Tháng đầu 2 | 第 7 节第 22 条 | Chương 7, mục 21 | Số mới; viết theo mục VN |
| Tháng đầu 3 | 第 8 节第 19 条 | Chương 8, mục 18 | Số mới; mốc 6 tháng hoà giải, 1 năm ra toà |
| Tháng đầu 4 | 第 7 节第 5 条 | Chương 7, mục 5 | Giữ, viết theo mục VN |
| Tháng đầu 5 | 第 7 节第 14 条 | Chương 7, mục 13 | Số mới |
| Tháng đầu 6 | 第 7 节第 15 条 | Chương 7, mục 14 | Số mới; viết theo mục VN |
| Tháng đầu 7 | 第 7 节第 13 条 (职业培训补贴目录) | Chương 23, mục 9 | Mục gốc đã xoá (map `deleted`); trỏ sang mục VN về học nghề có tiền Nhà nước hỗ trợ |
| Tháng đầu 8 | 第 7 节第 12 条 (就业困难人员认定) | Chương 7, mục 12 | Cùng số nhưng mục VN là vay vốn giải quyết việc làm; viết lại theo mục VN |
| Sau đó 1 | 第 5 节第 27 条 | Chương 5, mục 25 | Số mới |
| Sau đó 2 | 第 29 节第 12 条 | Chương 29, mục 12 | Giữ |
| Sau đó 3 | 第 7 节第 9 条 | Chương 7, mục 9 | Viết lại theo mục VN (mua ngay khi thẻ cũ hết hạn) |
| Sau đó 4 | 第 7 节第 18 条 | Chương 7, mục 17 | Số mới; bỏ ý «không trả tiền cho người đóng hộ» (mục VN không nêu) |
| Sau đó 5 | 第 7 节第 7 条 (低保) | Chương 7, mục 7 | Viết lại: công nhận hộ nghèo, cận nghèo |
| Sau đó 6 | 第 29 节第 11 条 (12356) | Chương 29, mục 11 | Viết lại: đường dây Ngày Mai, 115 |
| Sau đó 7 | 第 8 节第 19 条 | Chương 8, mục 18 | Số mới; mốc 1 năm ra toà |

## Con số và khẳng định trong bài, câu nguyên văn ở mục đích

| Trong bài | Mục | Câu nguyên văn |
|---|---|---|
| Ký đơn tự xin nghỉ là bỏ quyền đòi tiền; ký thoả thuận mất trợ cấp mất việc làm | Ch19 m7 | «ký đơn tự xin nghỉ là bỏ quyền đòi tiền khi bị cho nghỉ trái luật, ít nhất 2 tháng lương. Bị cắt giảm mà ký thoả thuận thì mất trợ cấp mất việc làm.» |
| Ghi số tiền, ngày trả; mang về đọc một đêm | Ch19 m7 | «Muốn thoả thuận nghỉ thì ghi rõ số tiền và ngày trả vào biên bản; chưa ghi thì chưa ký. Mang giấy về đọc một đêm không gây hậu quả pháp lý nào.» |
| Giữ file gốc, ghi lúc nào, ở đâu, với ai | Ch8 m39 | Tiêu đề mục |
| Chỉ lưu tài liệu của mình | Ch19 m8 | «Chỉ lưu tài liệu về quan hệ lao động của chính mình.» |
| 1 tháng/năm, ít nhất 2 tháng | Ch19 m4 | «mỗi năm làm việc được một tháng lương, ít nhất 2 tháng» |
| Nửa tháng/năm; trừ năm đóng bảo hiểm thất nghiệp | Ch19 m4 | «được nửa tháng lương mỗi năm. Những năm đã đóng bảo hiểm thất nghiệp thì không tính vào hai khoản này.» |
| Lương bình quân 6 tháng liền kề | Ch19 m4 | «Tiền lương để tính là lương bình quân 6 tháng liền kề theo hợp đồng.» |
| 45, 30, 3 ngày làm việc; thiếu ngày là trái luật | Ch19 m5 | «Báo trước thiếu là cho nghỉ trái luật, công ty còn phải trả lương những ngày không báo trước.» |
| Thông báo bằng văn bản | Ch19 m5 | «Thông báo chấm dứt phải bằng văn bản (Điều 45), nên đòi bản giấy hoặc email chính thức» |
| Nhận lại, trả lương, ít nhất 2 tháng; thêm trợ cấp thôi việc | Ch19 m6 | Tiêu đề mục; «Trước khi kiện, hỏi luật sư hoặc trung tâm trợ giúp pháp lý.» |
| Không nộp thuế trợ cấp | Ch19 m17 | Tiêu đề mục |
| 14 ngày làm việc | Ch19 m16 | Tiêu đề mục |
| Nộp trong 3 tháng, online; quá hạn mất quyền | Ch7 m1 | «Quá 3 tháng kể từ ngày nghỉ mới nộp hồ sơ thì mất quyền này.» |
| 12 tháng trong 24 tháng; 60% | Ch7 m1 | «Đã đóng bảo hiểm thất nghiệp đủ 12 tháng trong 24 tháng trước khi nghỉ thì mỗi tháng được nhận 60% mức lương đóng bảo hiểm.» |
| Quỹ đóng bảo hiểm y tế khi hưởng trợ cấp | Ch7 m9 | «Đang hưởng trợ cấp thất nghiệp thì quỹ đóng bảo hiểm y tế cho bạn» |
| Trợ giúp pháp lý cho một số nhóm; đòi lương miễn án phí | Ch7 m3 | «luật chỉ liệt kê một số nhóm như hộ nghèo, người có công, trẻ em»; «Khi đó kiện đòi lương vẫn được miễn án phí» |
| Giữ hợp đồng, phụ lục, văn bản | Ch11 m12 | «Khi nghỉ, giữ bản hợp đồng, phụ lục và mọi văn bản công ty gửi.» |
| Hoà giải viên qua UBND xã, Sở Nội vụ; miễn án phí | Ch7 m2 | Tiêu đề mục |
| Hoà giải 6 tháng, toà 1 năm | Ch8 m18 | «Bộ luật Lao động 2019, Điều 190: thời hiệu yêu cầu hoà giải viên lao động là 6 tháng … Tòa án … là 01 năm kể từ ngày phát hiện» |
| Hỗ trợ học phí và tiền ăn tối đa 6 tháng | Ch23 m9 | «Người đang hưởng trợ cấp thất nghiệp được hỗ trợ học phí và tiền ăn, tối đa 6 tháng.» |
| Vay tối đa 200 triệu đồng; vẫn phải trả | Ch7 m12 | «Người lao động có phương án làm ăn được vay tối đa 200 triệu đồng … Đây vẫn là khoản vay phải trả, nên chỉ vay khi phương án đã rõ ràng.» |
| Quỹ dự phòng: khỏi vay lãi cao, bán lỗ | Ch5 m25 | «Khi mất việc hay ốm, bạn không phải vay lãi cao hay bán lỗ khoản đầu tư.» |
| Hoãn ba tháng việc lớn hơn một tháng thu nhập | Ch29 m12 | «Việc gì số tiền lớn hơn một tháng thu nhập, hoặc khó rút lại, thì hoãn ba tháng.» |
| Mua ngay khi thẻ hết hạn; đứt từ 90 ngày chờ 30 ngày | Ch7 m9 | «Mất việc thì mua ngay khi thẻ cũ hết hạn, để không rơi vào khoảng chờ 30 ngày.» |
| 1,5 triệu và 2 triệu đồng | Ch7 m7 | Tiêu đề mục |
| Ngày Mai 096 306 1414; 115 | Ch29 m11 | «Đường dây Ngày Mai (096 306 1414)»; «Đang nguy hiểm thì gọi 115.» |

## Phần bỏ đi và lý do

- Tính «N» kiểu Trung Quốc (mỗi năm một tháng, dưới nửa năm nửa tháng, 12 tháng bình quân gồm cả thưởng): thay bằng trợ cấp thôi việc và trợ cấp mất việc làm theo Bộ luật Lao động 2019 (Ch19 m4).
- «代通知金» và ba trường hợp cụ thể của luật Trung Quốc: thay bằng thời hạn báo trước theo luật Việt Nam (Ch19 m5).
- «2N»: thay bằng hậu quả cho nghỉ trái luật theo Điều 41 (Ch19 m6).
- «掌上 12333», «电子社保卡», «晚办一个月就少拿一个月», «12348», «12356», «12333 投诉劳动监察»: số và ứng dụng Trung Quốc; thay bằng nộp online, hoà giải viên lao động, đường dây Ngày Mai. Số tổng đài trợ giúp pháp lý Việt Nam không ghi vì Ch7 m3 chưa kiểm được.
- «竞业补偿, 3 个月未付可解除»: luật Việt Nam không có điều tương ứng (Ch11 m12).
- «职业培训补贴目录»: mục gốc 7:13 đã xoá; thay bằng Ch23 m9.
- «就业困难人员认定, 公益性岗位»: không có ở Việt Nam theo mục VN; thay bằng vay vốn Ngân hàng Chính sách xã hội (Ch7 m12).
- «低保»: thay bằng công nhận hộ nghèo, cận nghèo (Ch7 m7).
- «不用花钱找人挂靠代缴»: mục VN về bảo lưu bảo hiểm xã hội không nêu.

## Chưa kiểm

Không có. Bài không thêm số nào ngoài số đã có trong các mục được trỏ tới.
