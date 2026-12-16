# Kiểm chứng: docs/truoc-khi-doi-viec-doi-thanh-pho.md

Bản Việt hoá của `docs/换工作、换城市之前.md`. Bài chỉ chỉ đường tới các mục trong `book/`, không thêm sự kiện mới, không tra web. Mỗi con số và khẳng định được đối chiếu với câu trong mục tiếng Việt được trỏ tới. Số mục là số hiện tại trong `book/` (2026-12-16), đổi bằng `drafts/maps/NN.json`.

`node tools/check-refs.mjs --check`: đạt. Bài có 61 tham chiếu. Link tới bài dài khác dùng tên file mới `bi-cho-nghi-viec-lam-gi-truoc.md`.

## Đối chiếu tham chiếu gốc → mới

| Phần gốc | Gốc | Mới | Xử lý |
|---|---|---|---|
| Sức khoẻ 1 | 第 2 节第 39 条 | Chương 2, mục 39 | Giữ |
| Sức khoẻ 2 | 第 3 节第 13 条 | Chương 3, mục 13 | Giữ |
| Sức khoẻ 3, 4 | 第 19 节第 9 条 (三问, 三次体检) | Chương 19, mục 9 | Gộp thành một dòng theo mục VN (khám trước khi bố trí, khám định kỳ, công ty trả, giữ một bản) |
| Quan hệ 1 | 第 19 节第 16 条 | Chương 19, mục 15 | Số mới theo map |
| Quan hệ 2 | 第 22 节第 9 条 | Chương 22, mục 8 | Số mới; bỏ «cao khoảng ba phần mười» vì mục VN không nêu con số ở phần dễ hiểu |
| Quan hệ 3 | 第 10 节第 6 条 | Chương 10, mục 6 | Giữ |
| Quan hệ 4 | 第 29 节第 12 条 | Chương 29, mục 12 | Giữ |
| Quan hệ 5 | 第 3 节第 10 条 | Chương 3, mục 10 | Giữ |
| Thời gian 1, 2 | 第 4 节第 18 条 | Chương 4, mục 18 | Giữ |
| Thời gian 3, 4 | 第 4 节第 3, 2 条 | Chương 4, mục 3, 2 | Giữ |
| Tiền 1 | 第 5 节第 27 条 | Chương 5, mục 25 | Số mới |
| Tiền 2 | 第 23 节第 12 条 (紧缺职业目录) | Chương 23, mục 12 | Viết lại: hỏi trung tâm dịch vụ việc làm của tỉnh |
| Tiền 3 | 第 7 节第 17 条 (29.3%, 21.7%) | Chương 7, mục 16 | Số mới; số Trung Quốc thay bằng số Việt Nam năm 2024 trong mục VN |
| Tiền 4 | 第 31 节第 11 条 | Chương 31, mục 10 | Số mới; viết lại theo mục VN (22%, khoảng 330 nghìn đồng; làm thuê từ 1 tháng thì nơi làm phải đóng) |
| Tiền 5 | 第 23 节第 6 条 | Chương 23, mục 6 | Giữ |
| Tiền 6 | 第 19 节第 7 条 (被迫辞职也有补偿) | Chương 7, mục 2 và Chương 19, mục 20 | Viết lại: luật VN không cho nghỉ ngay vì công ty không đóng bảo hiểm; tách thành hai dòng 7 và 8 |
| Trước khi nộp đơn 1–3 | 第 11 节第 12 条 (竞业 2 年, 30%, 违约金) | Chương 11, mục 12 và Chương 19, mục 21 | Viết lại: luật VN không có điều riêng về điều khoản không làm cho đối thủ; công ty đòi phạt thì hỏi căn cứ |
| Trước khi nộp đơn 4 | 第 19 节第 2 条 | Chương 19, mục 2 | Giữ; bỏ «đừng ký tờ tự nguyện bỏ phép» (mục VN không nêu) |
| Trước khi nộp đơn 5 | 第 19 节第 1 条, 第 8 节第 19 条 | Chương 19, mục 1 và Chương 8, mục 18 | Số mới; thời hiệu theo Bộ luật Lao động VN: hoà giải 6 tháng, toà 1 năm |
| Trước khi nộp đơn 6 | 第 19 节第 8 条 | Chương 19, mục 8 | Giữ |
| Trước khi nộp đơn 7 | 第 8 节第 41 条 | Chương 8, mục 39 | Số mới. Bỏ câu «không cần đối phương đồng ý»: mục VN ghi chưa tìm được điều luật nói rõ việc này |
| Thêm | (không có) | Chương 19, mục 7 | Thêm hai dòng về báo trước và không ký đơn tự xin nghỉ khi bị ép |
| Rời chỗ cũ 1 | 第 19 节第 17 条 (离职证明, 15 天转档案) | Chương 19, mục 16 | Viết lại: văn bản chấm dứt, xác nhận bảo hiểm, thanh toán trong 14 ngày làm việc |
| Rời chỗ cũ 2 | 第 19 节第 17 条 (新单位连带赔偿) | (bỏ) | Mục VN không nêu trách nhiệm liên đới của nơi tuyển mới |
| Rời chỗ cũ 3, 4 | 第 11 节第 6, 7 条 | Chương 11, mục 6, 7 | Giữ |
| Rời chỗ cũ 5 | 第 19 节第 9 条 (离岗体检) | Chương 19, mục 9 | Viết lại: luật VN không bắt khám khi nghỉ; xin bản sao tài liệu và kết quả khám |
| Rời chỗ cũ 6 | 第 19 节第 18 条 (3 倍以内免税) | Chương 19, mục 17 | Số mới; viết lại: trợ cấp thôi việc, mất việc làm không phải nộp thuế |
| Rời chỗ cũ 7 | 第 7 节第 1 条 | Chương 7, mục 1 | Viết lại theo mục VN: nộp trong 3 tháng, đóng đủ 12 tháng trong 24 tháng |
| Rời chỗ cũ 8 | 第 29 节第 3 条 | Chương 29, mục 3 | Giữ |
| Hợp đồng mới 1 | 第 8 节第 17 条 | Chương 8, mục 16 | Số mới |
| Thêm | (không có) | Chương 19, mục 24 | Thêm: giữ một bản hợp đồng lao động |
| Hợp đồng mới 2, 3 | 第 19 节第 3 条 | Chương 19, mục 3 | Viết lại theo mục VN: 60 ngày, 30 ngày, 6 ngày làm việc; 85% |
| Hợp đồng mới 4 | 第 19 节第 3 条 (社保从第一天) | Chương 19, mục 19 | Mục VN về thử việc không nói chuyện này; thay bằng: làm từ 1 tháng mà chưa có hợp đồng bằng văn bản thì đề nghị ký ngay |
| Hợp đồng mới 5 | 第 11 节第 13 条 | Chương 11, mục 13 | Giữ, viết theo mục VN |
| Hợp đồng mới 6 | 第 11 节第 12 条 | Chương 11, mục 12 | Viết lại: đọc kỹ trước khi ký (mục VN không nói về «không trả tiền thêm vẫn có hiệu lực») |
| Chỗ ở 1 | 第 22 节第 10 条 | Chương 22, mục 9 | Số mới |
| Chỗ ở 2 | 第 15 节第 1 条 | Chương 15, mục 1 | Giữ |
| Chỗ ở 3 | 第 15 节第 6 条 (不动产登记中心) | Chương 15, mục 5 | Số mới; viết lại: xem căn cước và sổ đỏ, sổ hồng |
| Chỗ ở 4 | 第 15 节第 3 条 | Chương 15, mục 3 | Giữ |
| Chỗ ở 5 | 第 15 节第 4 条 (长租公寓资金监管) | (xoá) | Mục đã xoá (map `deleted`) |
| Chỗ ở 6 | 第 15 节第 8 条 (隔断房) | Chương 15, mục 7 | Số mới; mục VN thay bằng lối thoát khi cháy ở chung cư mini |
| Chỗ ở 7 | 第 15 节第 5 条 | Chương 15, mục 4 | Số mới |
| Chỗ ở 8 | 第 15 节第 2 条 | Chương 15, mục 2 | Giữ |
| Chỗ ở 9 | 第 5 节第 3 条 (公积金付房租) | (xoá) | Mục đã xoá (map `deleted`), Việt Nam không có quỹ công tích nhà ở |
| Chỗ ở 10 | 第 7 节第 16 条 (公租房) | Chương 7, mục 15 | Số mới; viết theo mục VN về nhà ở xã hội |
| Chỗ ở 11 | 第 15 节第 7 条 | Chương 15, mục 6 | Số mới; viết theo mục VN |
| Chỗ ở 12 | 第 15 节第 9 条 (宅基地) | Chương 15, mục 8 | Số mới; mục VN nói mua đất ở quê chỉ mua đất ở có giấy chứng nhận |
| Bảo hiểm 1 | 第 7 节第 18 条 | Chương 7, mục 17 | Số mới |
| Bảo hiểm 2, 3, 4, 5 | 第 19 节第 19 条 (关系转移, 退保, 等待期, 男 50 女 40) | Chương 19, mục 18 và Chương 7, mục 9 | Viết lại: Việt Nam không có thủ tục chuyển bảo hiểm xã hội giữa tỉnh; báo số sổ cũ, xem VssID. Bỏ mốc 50/40 tuổi. Thời gian chờ của thẻ bảo hiểm y tế lấy theo Ch7 m9 |
| Bảo hiểm 6 | 第 7 节第 18 条 (落户、积分资格) | (bỏ) | Chuyện riêng Trung Quốc |
| Bảo hiểm 7 | 第 31 节第 11 条 (户籍限制放开) | (bỏ) | Chuyện riêng Trung Quốc; làm tự do đã nêu ở phần Tiền |
| Bảo hiểm 8 | 第 7 节第 9 条 | Chương 7, mục 9 | Giữ, viết theo mục VN |
| Bảo hiểm 9 | 第 16 节第 2 条 | Chương 16, mục 2 và Chương 16, mục 6 | Viết lại: phiếu chuyển một năm; khai báo tạm trú để khám ở nơi mới |
| Bảo hiểm 10 | 第 24 节第 4 条 | Chương 24, mục 2 | Số mới; viết theo mục VN |
| Bảo hiểm 11 | 第 24 节第 5 条 | Chương 24, mục 3 | Số mới |
| Bảo hiểm 12 | 第 5 节第 2 条 (三月到六月) | Chương 5, mục 2 | Bỏ mốc tháng 3 đến 6; mục VN ghi hạn quyết toán chưa đối chiếu được |

## Con số và khẳng định trong bài, câu nguyên văn ở mục đích

| Trong bài | Mục | Câu nguyên văn |
|---|---|---|
| Mỗi 5 năm ca đêm thêm khoảng 7%; chi phí bằng không nếu tính lúc chọn | Ch2 m39 | «mỗi 5 năm làm ca đêm, nguy cơ bệnh tim mạch tăng thêm khoảng 7%»; «Nếu tính khoản này ngay khi chọn nghề thì chi phí bằng không.» |
| 70 giờ ra gần bằng 56 giờ | Ch3 m13 | «Làm 70 giờ một tuần ra gần bằng làm 56 giờ» |
| Hỏi yếu tố độc hại, giữ một bản kết quả | Ch19 m9 | «Khi ký hợp đồng, hỏi rõ công việc tiếp xúc những yếu tố độc hại nào. Mỗi lần khám, xin một bản kết quả để tự giữ.» |
| Bị bắt nạt dễ bệnh tim mạch, đột quỵ hơn khoảng 59% | Ch19 m15 | «Người bị bắt nạt ở chỗ làm về sau dễ mắc bệnh tim mạch, đột quỵ hơn khoảng 59%» |
| Đổi việc là cái giá cao nhất | Ch19 m15 | «Đổi việc là cái giá cao nhất, đi hay ở do bạn tự tính.» |
| Một phần ba chia tay trong 3 tháng đầu | Ch10 m6 | «khoảng một nửa cặp yêu xa đi tới được bước ở gần nhau, nhưng một phần ba trong số đó chia tay trong vòng 3 tháng đầu» |
| Hoãn ba tháng; kể cho người không có quyền lợi | Ch29 m12 | «Trước hết kể cho một người không có quyền lợi gì trong chuyện đó nghe» |
| Bớt 30 phút mỗi chiều, giữ khoảng 5 giờ mỗi tuần | Ch4 m18 | «Bớt 30 phút mỗi chiều thì mỗi tuần giữ lại được khoảng 5 giờ.» |
| Tranh cãi: bù bằng công việc, nhà ở tốt hơn | Ch4 m18 | «Họ cho rằng nhìn chung người ta bù được thiệt hại của việc đi làm xa bằng công việc hay nhà ở tốt hơn.» |
| 3 đến 6 tháng chi tiêu | Ch5 m25 | Tiêu đề mục |
| 2,8 triệu đồng, ăn uống gần 1,4 triệu đồng, năm 2024 | Ch7 m16 | «Năm 2024, mỗi người Việt chi cho đời sống khoảng 2,8 triệu đồng một tháng, riêng ăn uống gần 1,4 triệu đồng.» |
| 22%, khoảng 330 nghìn đồng năm 2026 | Ch31 m10 | «Tự đóng bảo hiểm xã hội tự nguyện bằng 22% mức thu nhập bạn tự chọn, mỗi tháng thấp nhất khoảng 330 nghìn đồng theo mức năm 2026.» |
| Không đóng bảo hiểm không cho nghỉ ngay; nợ lương thì được | Ch19 m20 | «việc công ty không đóng bảo hiểm không có trong danh sách được nghỉ ngay không cần báo trước; chỉ nợ lương, trả lương chậm mới có» |
| 45, 30, 3 ngày; báo thiếu mất trợ cấp, bồi thường nửa tháng lương | Ch19 m7 | «tự nghỉ mà báo trước thiếu ngày thì mất trợ cấp thất nghiệp, mất trợ cấp thôi việc và phải bồi thường nửa tháng lương» |
| Ghi khoản phạt, thời hạn, ngành; luật không có điều riêng | Ch11 m12 | «Bộ luật Lao động không có điều riêng về cấm làm cho đối thủ sau khi nghỉ, không buộc công ty trả tiền bù và không giới hạn thời gian cấm.» |
| Đối chiếu ngày phép với phòng nhân sự | Ch19 m2 | «Trước khi nghỉ việc, đối chiếu số ngày phép chưa nghỉ với phòng nhân sự.» |
| Hoà giải 6 tháng, toà 1 năm | Ch8 m18 | «thời hiệu yêu cầu hoà giải viên lao động là 6 tháng … Thời hiệu yêu cầu Tòa án giải quyết tranh chấp lao động cá nhân là 01 năm» |
| Thanh toán trong 14 ngày làm việc | Ch19 m16 | Tiêu đề mục |
| Luật không bắt khám khi nghỉ; bệnh phát hiện sau | Ch19 m9 | «Luật Việt Nam không bắt khám khi nghỉ việc. Vì vậy, trước khi nghỉ, xin bản sao các tài liệu về quá trình làm việc … Bụi phổi hay điếc nghề nghiệp có thể phát hiện sau khi đã thôi việc.» |
| Trợ cấp thôi việc không phải nộp thuế | Ch19 m17 | Tiêu đề mục |
| Nộp trong 3 tháng; 12 tháng trong 24 tháng | Ch7 m1 | Tiêu đề mục; «Đã đóng bảo hiểm thất nghiệp đủ 12 tháng trong 24 tháng trước khi nghỉ» |
| Hợp đồng 2 bản, giữ 1 bản | Ch19 m24 | «Hợp đồng lao động làm thành 2 bản, người lao động giữ 1 bản.» |
| 60, 30, 6 ngày; 85%; một lần | Ch19 m3 | Tiêu đề mục |
| Từ 1 tháng chưa có hợp đồng bằng văn bản | Ch19 m19 | Tiêu đề mục |
| Nhà ở xã hội: chỉ thuê không phải chứng minh nhà ở, thu nhập | Ch7 m15 | «Khi chỉ thuê, không mua, bạn không phải chứng minh điều kiện về nhà ở và thu nhập.» |
| Không cần chuyển bảo hiểm xã hội; VssID | Ch19 m18 | Tiêu đề mục |
| Đổi nơi khám ban đầu trong 15 ngày đầu mỗi quý | Ch19 m18 | «muốn đổi nơi khám ban đầu thì đổi trong 15 ngày đầu mỗi quý» |
| Đứt từ 90 ngày, chờ 30 ngày | Ch7 m9 | «Lần đầu mua hoặc để đứt từ 90 ngày trở lên, thẻ chỉ có giá trị sau 30 ngày kể từ ngày đóng» |
| Đi làm vài tháng thường được hoàn thuế | Ch5 m2 | «Ai chỉ đi làm vài tháng trong năm thường được hoàn thuế» |

## Phần bỏ đi và lý do

- Quy định cạnh tranh của Trung Quốc (chỉ áp cho quản lý cấp cao, tối đa 2 năm, bù 30% lương): luật Việt Nam không có điều tương ứng (Ch11 m12).
- «离职证明» với bốn nội dung bắt buộc và «15 天内转档案»: thay bằng ba thứ ở Ch19 m16. Trách nhiệm liên đới của đơn vị mới: mục VN không nêu.
- «离岗体检»: luật Việt Nam không bắt (Ch19 m9).
- Mức miễn thuế «3 lần lương bình quân»: thay bằng quy định Việt Nam không tính thuế trợ cấp thôi việc (Ch19 m17).
- «社保从上班第一天交»: mục VN về thử việc không nêu; thay bằng Ch19 m19.
- Căn hộ thuê dài hạn có tài khoản giám sát (gốc 15:4) và rút quỹ công tích trả tiền thuê (gốc 5:3): mục đã xoá.
- «隔断房»: thay bằng lối thoát khi cháy ở chung cư mini (Ch15 m7).
- Chuyển quan hệ bảo hiểm xã hội giữa tỉnh, mốc nam 50 nữ 40, ảnh hưởng tới hộ khẩu và tích điểm, mở rộng tham gia theo hộ khẩu: chế độ riêng Trung Quốc.
- Hạn quyết toán thuế «tháng 3 đến tháng 6»: mục VN ghi hạn theo Nghị định 252/2026 chưa đối chiếu được.

## Chưa kiểm

Không có. Bài không thêm số nào ngoài số đã có trong các mục được trỏ tới.
