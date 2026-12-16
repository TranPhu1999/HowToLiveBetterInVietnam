# Kiểm chứng: docs/viec-can-lam-truoc-sau-khi-sinh.md

Bản Việt hoá của `docs/孩子出生前后要办的事.md`. Bài chỉ chỉ đường tới các mục trong `book/`, không thêm sự kiện mới, không tra web. Mỗi con số và khẳng định được đối chiếu với câu trong mục tiếng Việt được trỏ tới. Số mục là số hiện tại trong `book/` (2026-12-16), đổi bằng `drafts/maps/NN.json`; chương 1 không có map, đã đọc tiêu đề.

`node tools/check-refs.mjs --check`: đạt. Bài có 46 tham chiếu.

## Đối chiếu tham chiếu gốc → mới

| Dòng gốc | Gốc | Mới | Xử lý |
|---|---|---|---|
| I.1 | 第 27 节第 1 条 | Chương 27, mục 1 | Giữ. Gốc «提前 3 个月», mục VN «ít nhất 1 tháng trước» → theo mục VN |
| I.2 | 第 27 节第 11 条 (生育保险连续参保) | Chương 27, mục 11 và Chương 18, mục 2 | Viết lại: kiểm tra thẻ bảo hiểm y tế (chờ 30 ngày); điều kiện 6 tháng đóng bảo hiểm xã hội để hưởng thai sản tách thành dòng I.3 |
| I.3 | 第 2 节第 2 条 | Chương 2, mục 2 | Giữ |
| I.4 | 第 5 节第 40 条 | Chương 5, mục 35 | Số mới theo map |
| II.1 | 第 27 节第 2 条 (母子健康手册, 13 周) | Chương 27, mục 2 | Viết lại: 12 tuần đầu, sổ theo dõi sức khoẻ bà mẹ và trẻ em |
| II.2 | 第 27 节第 3 条 | Chương 27, mục 3 | Gốc nói ba xét nghiệm đều miễn phí; mục VN chỉ ghi HIV miễn phí, HBsAg có giá bảo hiểm y tế → chỉ viết HIV miễn phí |
| II.3–II.6 | 第 27 节第 4, 5, 6 条; 第 34 节第 5 条 | Chương 27, mục 4, 5, 6; Chương 34, mục 5 | Giữ |
| II.7 | 第 27 节第 7 条 | Chương 27, mục 7 | Giữ |
| II.8 | 第 27 节第 9 条 | Chương 27, mục 9 | Giữ; thêm câu hỏi bác sĩ gây mê trực 24 giờ theo ghi chú mục VN |
| II.9 | 第 27 节第 10 条 | Chương 27, mục 10 | Giữ |
| II.10 | 第 27 节第 11 条 (异地生育备案) | Chương 27, mục 11 | Viết lại: sinh ở bệnh viện không phải nơi đăng ký ban đầu thì hỏi trước |
| II.11 | 第 18 节第 2 条 (98 天) | Chương 18, mục 2 | Viết lại: 6 tháng, con thứ hai 7 tháng; bố 5 đến 14 ngày làm việc |
| II.12 | 第 18 节第 3 条 (降薪调岗) | Chương 18, mục 3 | Viết lại: luật VN cấm sa thải, chấm dứt hợp đồng vì mang thai; giấy tờ cần giữ lấy theo ghi chú |
| II.13 | 第 20 节第 11 条 | Chương 20, mục 11 | Gốc «安全座椅别买二手»; mục VN «ghế ô tô trẻ em cũ phải kiểm tra kỹ rồi mới dùng» → theo mục VN |
| II.14 | 第 20 节第 10 条 | Chương 20, mục 10 | Giữ |
| II.15 | 第 27 节第 12 条 (户籍系统打得出) | Chương 27, mục 12 | Viết lại: tên bằng tiếng Việt, không số, không ký hiệu; viết thử bằng chữ có dấu |
| III.1–III.4 | 第 27 节第 8 条; 第 20 节第 4, 2, 7 条 | Chương 27, mục 8; Chương 20, mục 4, 2, 7 | Giữ |
| III.5 | 第 27 节第 13 条 | Chương 27, mục 13 | Giữ; hỏi gói nào Nhà nước trả theo ghi chú mục VN |
| IV.1 | 第 27 节第 12 条 | Chương 27, mục 12 | Giữ; danh sách trường cần đọc lấy từ ghi chú mục VN |
| IV.2 | 第 27 节第 14 条 (网上参居民医保, 12393) | Chương 27, mục 14 | Viết lại: dùng giấy chứng sinh thay thẻ; trẻ dưới 6 tuổi Nhà nước đóng |
| IV.3 | 第 1 节第 10 条 | Chương 1, mục 10 | Giữ |
| V.1 | 第 27 节第 15 条 (一个月内落户) | Chương 27, mục 15 | Viết lại: 60 ngày, VNeID. Đổi tiêu đề nhóm thành «Hai tháng đầu sau sinh» cho khớp hạn 60 ngày |
| V.2 | 第 18 节第 1 条 (育儿补贴 3600 元) | Chương 18, mục 2 và Chương 18, mục 1 | Viết lại thành hai dòng: hỗ trợ ít nhất 2 triệu đồng từ 1/1/2027 (ghi chú Ch18 m2) và giảm trừ thuế 6,2 triệu đồng/tháng (Ch18 m1) |
| V.3–V.6 | 第 20 节第 1, 5, 8, 9 条 | Chương 20, mục 1, 5, 8, 9 | Giữ |
| V.7 | 第 27 节第 7 条 | Chương 27, mục 7 | Giữ |
| VI.1 | 第 27 节第 16 条 | Chương 27, mục 16 | Giữ, chuyển lên nhóm «Hai tháng đầu» vì mốc 42 ngày |
| VI.2 | 第 20 节第 3 条 (百白破 2 月龄) | Chương 20, mục 3 | Bỏ «từ 2 tháng tuổi» (mục VN không ghi), thay bằng «theo lịch trạm y tế xã thông báo» |
| VI.3 | 第 20 节第 4 条 (含铁动物性食物) | Chương 20, mục 4 | Bỏ ý «thức ăn động vật giàu sắt» (mục 4 bản VN không nói) |
| VI.4–VI.6 | 第 20 节第 6, 12 条; 第 34 节第 4 条 | Chương 20, mục 6, 12; Chương 34, mục 4 | Giữ |
| VI.7 | 第 1 节第 11 条 (纱窗不算防护) | Chương 1, mục 11 | Bỏ ý «lưới chống muỗi không tính» (mục VN không nói); thêm ý cửa mở từ bên trong theo tiêu đề |
| VI.8 | 第 30 节第 5 条 (0 到 3 岁) | Chương 30, mục 5 | Theo mục VN: dưới 2 tuổi không ngồi xem màn hình |
| VI.9 | 第 18 节第 3 条 (哺乳 1 小时) | Chương 18, mục 3 | Viết lại: 60 phút mỗi ngày với con dưới 12 tháng |
| VI.10 | 第 5 节第 13 条 (家庭共济) | (bỏ) | Map ghi gộp sang Chương 7, mục 9, nhưng Việt Nam không có cơ chế tương đương; trẻ dưới 6 tuổi đã có bảo hiểm y tế Nhà nước đóng (đã nêu ở IV.2). Bỏ dòng |
| VI.11 | 第 5 节第 2 条 (3 岁以下婴幼儿照护扣除) | Chương 5, mục 2 | Viết lại: tự quyết toán khi có khoản giảm trừ chưa tính; giảm trừ người phụ thuộc đã nêu ở V.3 |

## Con số và khẳng định trong bài, câu nguyên văn ở mục đích

| Trong bài | Mục | Câu nguyên văn |
|---|---|---|
| 0,4 mg, ít nhất 1 tháng trước | Ch27 m1 | Tiêu đề mục |
| Mua theo hộ lần đầu chờ 30 ngày | Ch27 m11 | Tiêu đề mục |
| Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trong 12 tháng | Ch18 m2 | «Mẹ đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trong 12 tháng trước khi sinh thì được nghỉ 6 tháng, từ con thứ hai là 7 tháng.» |
| Bố 5 đến 14 ngày làm việc | Ch18 m2 | Tiêu đề mục |
| Hỗ trợ ít nhất 2 triệu đồng, xã chi khi khai sinh | Ch18 m2 | «Từ 1/1/2027, Nghị định 168/2026 cho hỗ trợ ít nhất 2 triệu đồng mỗi phụ nữ khi sinh con ở tỉnh có mức sinh dưới mức thay thế, hoặc sinh đủ 2 con trước 35 tuổi. Uỷ ban nhân dân cấp xã chi khoản này cùng lúc đăng ký khai sinh.» |
| Khám thai lần đầu trong 12 tuần | Ch27 m2 | Tiêu đề mục |
| HIV miễn phí | Ch27 m3 | «Phụ nữ mang thai tự nguyện xét nghiệm HIV thì được miễn phí theo luật.» |
| Bác sĩ gây mê trực 24 giờ | Ch27 m9 | «Làm được hay không còn tuỳ bệnh viện có bác sĩ gây mê trực 24 giờ hay không, hãy hỏi rõ khi đi khám thai.» |
| Sinh không phải nơi đăng ký ban đầu thì hỏi trước | Ch27 m11 | «Định sinh ở bệnh viện không phải nơi đăng ký ban đầu thì hỏi trước xem được trả bao nhiêu.» |
| Giữ quyết định, thông báo điều chuyển, phiếu lương, tin nhắn | Ch18 m3 | «Giữ lại quyết định cho nghỉ, thông báo điều chuyển, phiếu lương, tin nhắn» |
| Nệm mua mới, ghế ô tô cũ kiểm tra kỹ | Ch20 m11 | Tiêu đề mục; «không chắc thì đừng dùng» |
| Tên bằng tiếng Việt, không số, ký hiệu; viết thử có dấu | Ch27 m12 | «Tên con phải bằng tiếng Việt hoặc tiếng dân tộc khác của Việt Nam, không đặt bằng số hay ký tự không phải chữ.»; «Tên định đặt nên viết thử bằng chữ có dấu đầy đủ, tránh chữ hiếm gõ khó.» |
| Gọi 115 khi vỡ ối | Ch27 m8 | Tiêu đề mục |
| Viêm gan B trong 24 giờ, huyết thanh | Ch20 m2 | Tiêu đề mục |
| Các trường cần đọc trên giấy chứng sinh | Ch27 m12 | «Đọc lại họ tên, ngày sinh, số định danh cá nhân và nơi cư trú của mẹ, giới tính và ngày giờ sinh của con.» |
| Giấy chứng sinh bản gốc hay bản chụp; dưới 6 tuổi Nhà nước đóng | Ch27 m14 | «Con chưa có thẻ thì đưa giấy chứng sinh, bản gốc hay bản chụp đều được.»; «Trẻ dưới 6 tuổi có bảo hiểm y tế do Nhà nước đóng.» |
| Dưới 1 tuổi ghế quay về phía sau | Ch1 m10 | «Trẻ dưới 1 tuổi ngồi ghế quay mặt về phía sau xe.» |
| 60 ngày, VNeID, thường trú, thẻ bảo hiểm y tế | Ch27 m15 | Tiêu đề mục |
| 6,2 triệu đồng/tháng, hạn 31/12, người bậc thuế cao đăng ký | Ch18 m1 | «hạn chót là 31/12 của năm tính thuế»; «Bố mẹ cùng nộp thuế thì để người có bậc thuế cao hơn đăng ký con sẽ được lợi hơn.» |
| 70 ℃ | Ch20 m5 | Tiêu đề mục |
| Dưới 3 tháng, 38 ℃ | Ch20 m8 | Tiêu đề mục |
| Đặt con vào cũi, đi ra chỗ khác vài phút | Ch20 m9 | «Khi sắp không kìm được, đặt con vào cũi rồi đi ra chỗ khác vài phút» |
| 42 ngày | Ch27 m16 | Tiêu đề mục |
| 1 năm sau sinh | Ch27 m7 | Tiêu đề mục |
| Lịch trạm y tế xã thông báo; tiêm bù | Ch20 m3 | «Lịch tiêm theo tháng tuổi do trạm y tế xã thông báo và ghi trong sổ theo dõi tiêm chủng.» |
| Dưới 2 tuổi không xem màn hình | Ch30 m5 | Tiêu đề mục |
| 60 phút mỗi ngày, đủ lương | Ch18 m3 | «Khi nuôi con dưới 12 tháng, bạn được nghỉ 60 phút mỗi ngày mà vẫn hưởng đủ lương.» |

## Phần bỏ đi và lý do

- «生育保险连续参保月数», «异地生育备案»: chế độ Trung Quốc; thay bằng điều kiện 6 tháng bảo hiểm xã hội (Ch18 m2) và hỏi trước khi sinh ở nơi không đăng ký (Ch27 m11).
- «《母子健康手册》», «孕 13 周前»: thay bằng sổ theo dõi sức khoẻ bà mẹ và trẻ em, 12 tuần đầu (Ch27 m2).
- «产假 98 天，产前 15 天»: thay bằng 6 hoặc 7 tháng (Ch18 m2). Không viết mốc nghỉ trước sinh vì mục VN chỉ nêu «không quá 2 tháng» trong câu về con thứ hai.
- «12393», «网上参居民医保»: thủ tục Trung Quốc; thay bằng giấy chứng sinh thay thẻ (Ch27 m14) và thẻ cấp cùng khai sinh (Ch27 m15).
- «育儿补贴每孩每年 3600 元»: Trung Quốc; thay bằng giảm trừ thuế và hỗ trợ khi sinh (Ch18 m1, m2).
- «百白破从 2 月龄», «含铁多的动物性食物», «纱窗不算防护», «0 到 3 岁»: mục VN tương ứng không nêu, bỏ hoặc thay theo mục VN.
- «家庭共济»: không có ở Việt Nam.
- «3 岁以下婴幼儿照护专项附加扣除»: thay bằng giảm trừ người phụ thuộc (Ch18 m1) và quyết toán thuế (Ch5 m2).

## Chưa kiểm

Không có. Bài không thêm số nào ngoài số đã có trong các mục được trỏ tới.
