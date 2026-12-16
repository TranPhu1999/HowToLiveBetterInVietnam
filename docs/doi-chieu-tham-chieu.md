# Bảng đối chiếu tham chiếu chéo

File này do `node tools/check-refs.mjs` tạo ra. Đừng sửa tay.

Tham chiếu «mục N» trong sách chỉ ghi số mục, không ghi nội dung. Chèn hay xoá một mục
thì các tham chiếu phía sau đều lệch, mà số mục lệch thường vẫn nằm trong phạm vi nên
kiểm tra vượt phạm vi không bắt được. Vì vậy bảng này ghi ra tiêu đề mà mỗi tham chiếu
**thật sự trỏ tới** và được commit. Sửa mục xong thì tạo lại bảng. Trong `git diff`,
chỗ nào số mục không đổi mà tiêu đề đổi là tham chiếu đã bị lệch.

Phạm vi quét: phần mở đầu và các mục của mỗi chương trong `book/`, cộng các bài dài
ở gốc `docs/`. Bài dài không có «trong chương», nên «mục N» trơn trong bài dài không
được quét; tham chiếu trong bài dài phải viết đủ «Chương N, mục M».

Lớp bảo vệ thứ hai là **neo**: quanh mỗi tham chiếu phải có một cụm từ trùng với tiêu đề
mục đích, ví dụ «xem mục 16 (giấy vay và bảo lãnh)». Trong mệnh đề chứa tham chiếu cần
2 âm tiết liên tiếp trùng, xa hơn trong cùng câu cần 3. Cụm chỉ gồm từ phổ biến («của
bạn», «không được») không tính. `--check` coi tham chiếu không có neo là lỗi. Tham chiếu
theo khoảng («mục 11 đến 14») được miễn neo.

Tổng cộng 2028 tham chiếu.

## 01-dung-chet-som

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Thắt dây an toàn mỗi lần đi ô tô, cả ghế trước lẫn ghế sau | …thắt dây an toàn (… |
| đầu chương | mục 2 | Đi xe máy, xe máy điện thì đội mũ bảo hiểm và cài quai chặt, cho cả trẻ em ngồi sau | …), đội mũ bảo hiểm và cài quai (… |
| đầu chương | mục 9 | Lái xe không vượt tốc độ, không uống rượu bia, không cầm điện thoại, buồn ngủ thì dừng xe nghỉ | …), lái xe không uống rượu bia (… |
| đầu chương | mục 10 | Đi ô tô cùng trẻ dưới 10 tuổi thì cho trẻ ngồi ghế an toàn ở hàng sau, không bế trên tay | …), ghế an toàn cho trẻ (… |
| đầu chương | mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …lắp đầu báo khói (… |
| đầu chương | mục 4 | Mua gas ở cửa hàng đủ điều kiện, đặt bình cách bếp ít nhất 1,5 m; ngửi thấy mùi gas thì khoá van, mở cửa, không bật tắt điện | …), mua gas ở cửa hàng đủ điều kiện (… |
| đầu chương | mục 6 | Không sạc xe máy điện, xe đạp điện ở hành lang, cầu thang hay qua đêm không người trông; ở chung cư thì sạc ở khu sạc riêng | …), không sạc xe máy điện ở hành lang (… |
| đầu chương | mục 26 | Trong nhà có sẵn bình chữa cháy, chăn chữa cháy, mặt nạ thoát hiểm và túi sơ cứu, mỗi năm kiểm tra một lần | …), có sẵn bình chữa cháy (… |
| đầu chương | mục 41 | Lắp chắn bảo vệ, đeo kính bảo hộ và thêm tấm che mặt rồi mới dùng máy mài cầm tay; cầm chắc bằng hai tay, đừng lắp lưỡi cưa gỗ để cắt gỗ | …), lắp chắn bảo vệ máy mài (… |
| đầu chương | mục 45 | Trước khi xuống bể phốt, hố ga, hầm biogas, bể chứa phân, giếng sâu, hầm ủ, bồn lên men: phải thông gió, đo khí đạt, có đồ bảo hộ và người canh bên trên, thiếu một thứ thì không xuống. Thấy người ngã gục bên dưới thì đừng nhảy xuống cứu, gọi 114 và 115 | …), trước khi xuống bể phốt phải thông gió (… |
| đầu chương | mục 11 | Nhà có trẻ nhỏ thì lắp chặn mở cửa sổ hoặc lưới, khung chắn ban công; khung chắn phải có cửa mở được từ bên trong để thoát khi cháy | …lắp chặn mở cửa sổ (… |
| đầu chương | mục 12 | Không rời mắt khỏi trẻ khi ở gần nước, cho trẻ học bơi; đi thuyền, tắm sông, tắm biển thì mặc áo phao | …), không rời mắt khỏi trẻ khi ở gần nước (… |
| đầu chương | mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …), người từ 60 tuổi tập thăng bằng (… |
| đầu chương | mục 5 | Không hái, không mua, không ăn nấm rừng lạ; mọi "mẹo dân gian" thử nấm độc đều sai | …), không ăn nấm rừng lạ (… |
| đầu chương | mục 36 | Không nhặt, không tháo, không bán những khối kim loại lạ không rõ nguồn gốc; thấy biển cảnh báo phóng xạ hình ba cánh quạt thì tránh xa | …), không nhặt khối kim loại lạ (… |
| đầu chương | mục 47 | Mộc nhĩ, nấm tuyết ngâm nở thì ăn hết trong bữa, đừng ngâm qua đêm; bánh phở, bánh ướt, bún tươi mua về ăn trong ngày | …mộc nhĩ ngâm nở ăn hết trong bữa (… |
| đầu chương | mục 49 | Ở nhà, cất đồ ăn đã nấu vào tủ lạnh trong vòng 2 giờ, nồi lớn thì chia hộp nông cho nhanh nguội; đồ ăn thừa trong tủ lạnh ăn hết trong 3 ngày và hâm thật nóng; rã đông thịt trong ngăn mát hoặc bằng lò vi sóng | …), cất đồ ăn đã nấu vào tủ lạnh (… |
| đầu chương | mục 50 | Không uống rượu trôi nổi, không nhãn mác, rượu nghi pha cồn; uống xong một hai ngày mà nhìn mờ, nôn nhiều, khó thở, lơ mơ thì đi cấp cứu ngay, người uống cùng chưa có triệu chứng cũng đi khám | …), không uống rượu trôi nổi (… |
| đầu chương | mục 52 | Không ăn tiết canh lợn, lòng lợn, nem chạo, nem chua hay thịt lợn tái sống; không mổ, không ăn lợn ốm, lợn chết; sốt cao sau khi ăn hoặc mổ lợn thì đi viện ngay | …), không ăn tiết canh lợn (… |
| đầu chương | mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …xét nghiệm viêm gan B (… |
| đầu chương | mục 15 | Bị đinh sắt, dằm gỗ đâm hoặc vết thương dính đất thì xử lý ngay trong ngày, hỏi bác sĩ có cần tiêm phòng uốn ván không | …), tiêm phòng uốn ván (… |
| đầu chương | mục 16 | Tiêm vắc xin HPV cho bé gái càng sớm càng tốt; phụ nữ đến 30 tuổi chưa tiêm thì vẫn nên tiêm | …), tiêm vắc xin HPV (… |
| đầu chương | mục 20 | Người có bệnh tim mạch và người cao tuổi tiêm vắc xin cúm mỗi năm | …), vắc xin cúm mỗi năm (… |
| đầu chương | mục 21 | Từ 50 tuổi, tiêm vắc xin zona (giời leo) loại tái tổ hợp | …), vắc xin zona (… |
| đầu chương | mục 22 | Từ 65 tuổi, tiêm vắc xin phế cầu | …), vắc xin phế cầu (… |
| đầu chương | mục 44 | Người trưởng thành xét nghiệm kháng thể viêm gan C một lần; dương tính thì làm tiếp xét nghiệm HCV RNA; nếu bị bệnh, uống thuốc 12 tuần thì phần lớn khỏi hẳn | …), xét nghiệm kháng thể viêm gan C (… |
| đầu chương | mục 48 | Ho trên 2 tuần, ho ra đờm hoặc ho ra máu: đi khám lao ở trạm y tế hoặc bệnh viện có khoa lao; nếu bị lao thì uống thuốc đủ phác đồ, đừng thấy đỡ là bỏ | …), đi khám lao (… |
| đầu chương | mục 51 | Bị sốt xuất huyết thì từ ngày thứ 3 đến ngày thứ 6 của bệnh, dù đã hết sốt vẫn theo dõi dấu hiệu cảnh báo, có dấu hiệu là vào viện ngay; chỉ hạ sốt bằng paracetamol, không dùng aspirin, ibuprofen | …), theo dõi dấu hiệu cảnh báo sốt xuất huyết (… |
| đầu chương | mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …đo huyết áp (… |
| đầu chương | mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …), xét nghiệm đường huyết (… |
| đầu chương | mục 17 | Phụ nữ 40 đến 70 tuổi đi sàng lọc ung thư vú; chụp X-quang tuyến vú 1 đến 2 năm một lần | …), sàng lọc ung thư vú (… |
| đầu chương | mục 18 | Phụ nữ từ 30 tuổi đi sàng lọc ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …), sàng lọc ung thư cổ tử cung (… |
| đầu chương | mục 19 | Từ 45 đến 50 tuổi, sàng lọc ung thư đại trực tràng bằng xét nghiệm tìm máu ẩn trong phân hoặc nội soi đại tràng | …), sàng lọc ung thư đại trực tràng (… |
| đầu chương | mục 23 | Xét nghiệm vi khuẩn Helicobacter pylori (HP), dương tính thì điều trị diệt khuẩn | …), xét nghiệm vi khuẩn Helicobacter (… |
| đầu chương | mục 24 | Người hút thuốc nặng chụp CT ngực liều thấp mỗi năm một lần | …), chụp CT ngực liều thấp (… |
| đầu chương | mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …), đo mật độ xương (… |
| đầu chương | mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …), thuốc chống loãng xương (… |
| đầu chương | mục 43 | Thấy hồi hộp, tim đập loạn thì đi đo điện tim; nếu là rung nhĩ, nhờ bác sĩ đánh giá để uống thuốc chống đông phòng đột quỵ, đừng thay bằng aspirin | …), đo điện tim khi tim đập loạn (… |
| đầu chương | mục 46 | Từ 45 tuổi, ai có cha mẹ, anh chị em ruột bị ung thư dạ dày, nhiễm vi khuẩn HP hoặc đã bị viêm teo dạ dày thì hỏi bác sĩ về nội soi dạ dày định kỳ | …), nội soi dạ dày định kỳ (… |
| đầu chương | mục 27 | Thấy máu trong nước tiểu bằng mắt thường thì đi khám một lần, dù không đau, dù hôm sau nước tiểu đã trong lại | …máu trong nước tiểu (… |
| đầu chương | mục 28 | Gặp vấn đề về cương dương thì đi kiểm tra tim mạch trước, đừng coi đó chỉ là "chuyện phòng the" | …), vấn đề cương dương thì kiểm tra tim mạch (… |
| đầu chương | mục 29 | Giảm cân, bỏ thuốc lá, kiểm soát huyết áp và đường huyết thì chức năng cương dương cũng có thể khá lên | …), giảm cân bỏ thuốc lá giúp cương dương (… |
| đầu chương | mục 30 | Dùng bao cao su suốt cuộc quan hệ tình dục, không dùng chung kim tiêm với người khác | …), dùng bao cao su (… |
| đầu chương | mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …), xét nghiệm HIV (… |
| đầu chương | mục 38 | Nam quan hệ tình dục với nam có hành vi nguy cơ cao: đến phòng khám PrEP để hỏi thuốc dự phòng trước phơi nhiễm HIV, uống đều thì nguy cơ nhiễm giảm khoảng bảy phần mười | …), thuốc dự phòng trước phơi nhiễm HIV (… |
| đầu chương | mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …khi có ý nghĩ tự tử gọi ngay cho người hỗ trợ (… |
| đầu chương | mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …), nói ngay với một người bên cạnh (… |
| đầu chương | mục 37 | Khi cờ bạc đến mức vay tiền để gỡ, tâm trạng buồn chán kéo dài: nói ngay với người thân, gọi hỗ trợ, rồi giao thẻ ngân hàng và mật khẩu thanh toán cho người nhà giữ | …), cờ bạc đến mức vay tiền để gỡ (… |
| đầu chương | mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …), được cứu sống sau ngộ độc vẫn để lại di chứng (… |
| đầu chương | mục 34 | Đừng đánh cược "nằm vài hôm là khỏi" với ngã từ trên cao: phần lớn người vào ICU chấn thương sống sót, nhưng cái giá tính bằng năm | …), ngã từ trên cao (… |
| đầu chương | mục 35 | Đừng bán thận vì nghĩ "mất một quả không sao": quả còn lại phải làm việc của hai quả, và 86% người từng bán thận nói sức khoẻ kém đi | …), đừng bán thận (… |
| đầu chương | mục 42 | Hỏi thẳng người thân đang có tâm trạng bất thường "Có khi nào bạn nghĩ đến chuyện tự tử không?"; hỏi như vậy không làm họ muốn tự tử hơn | …), hỏi thẳng người thân có nghĩ đến chuyện tự tử không (… |
| mục 2 | Chương 22, mục 11 | Đội mũ khi trượt tuyết, trượt ván, trượt patin, đi xe đạp địa hình; đi xe đạp điện thì luật bắt đội mũ bảo hiểm | …Trượt tuyết, trượt patin, đi xe đạp địa hình xem… |
| mục 2 | Chương 30, mục 20 | Đừng để con dưới 16 tuổi đi xe máy, xe máy điện ra đường; con đi xe đạp điện thì phải đội mũ bảo hiểm: con đâm người thì bố mẹ bồi thường, con bị đâm cũng có thể phải tự chịu một phần | …Tuổi được tự lái xe của trẻ xem… |
| mục 3 | mục 11 | Nhà có trẻ nhỏ thì lắp chặn mở cửa sổ hoặc lưới, khung chắn ban công; khung chắn phải có cửa mở được từ bên trong để thoát khi cháy | …Lối thoát thứ hai khi cháy nhà ống xem… |
| mục 4 | Chương 13, mục 19 | Báo khí CO kêu, hoặc cả nhà cùng đau đầu, chóng mặt, buồn nôn khi đang sưởi than, chạy máy phát điện: đưa mọi người ra ngoài trời trước, rồi mới gọi điện | …Ngộ độc khí CO là chuyện khác, xem… |
| mục 5 | mục 47 | Mộc nhĩ, nấm tuyết ngâm nở thì ăn hết trong bữa, đừng ngâm qua đêm; bánh phở, bánh ướt, bún tươi mua về ăn trong ngày | …Mộc nhĩ, nấm tuyết ngâm quá lâu là loại độc khác, xem… |
| mục 8 | Chương 2, mục 45 | Phát hiện tiền đái tháo đường (đường huyết cao hơn bình thường nhưng chưa đến mức đái tháo đường) thì ăn bớt, giảm cân, vận động nhiều để lùi đái tháo đường lại, và tái khám, xét nghiệm đường huyết theo lịch bác sĩ hẹn | …Mức giảm cụ thể và lịch tái khám xem… |
| mục 9 | Chương 34, mục 12 | Uống thuốc cảm, thuốc chống dị ứng có clorpheniramin hay diphenhydramin thì trong những ngày uống thuốc đừng lái xe, đừng làm việc trên cao, đừng vận hành máy | … dị ứng có chlorpheniramin, diphenhydramin gây buồn ngủ, xem… |
| mục 9 | Chương 3, mục 27 | Ngáy to, có người thấy bạn ngừng thở khi ngủ, ban ngày buồn ngủ cả khi lái xe: đi bệnh viện đo giấc ngủ để tìm ngưng thở khi ngủ; mức vừa và nặng thì đeo máy thở | …Hay buồn ngủ khi lái, ngáy to xem… |
| mục 10 | mục 2 | Đi xe máy, xe máy điện thì đội mũ bảo hiểm và cài quai chặt, cho cả trẻ em ngồi sau | …Trẻ ngồi sau xe máy đội mũ bảo hiểm xem… |
| mục 11 | Chương 20, mục 15 | Khi sắm đồ cho trẻ thì đừng mua xe tập đi có bánh xe; muốn cho con ngồi chơi thì dùng bàn chơi đứng không bánh xe hoặc quây cũi chơi | …Trẻ ngồi xe tập đi có bánh xe ngã cầu thang xem… |
| mục 13 | Chương 17, mục 8 | Cha mẹ bị đục thuỷ tinh thể đến mức nhìn đường không rõ thì đưa đi khám mắt để xét mổ; bị cả hai mắt thì đừng để mắt thứ hai quá lâu | …ng làm ngã nhiều hơn, đục thuỷ tinh thể ảnh hưởng đi lại xem… |
| mục 13 | Chương 17, mục 9 | Người già dắt chó thì cầm dây trong lòng bàn tay, đừng quấn dây vào tay; thu dây ngắn lại; dạy chó đi theo không lao lên trước | …Người già dắt chó bị kéo ngã xem… |
| mục 13 | mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …Xương có chịu được cú ngã hay không xem… |
| mục 14 | Chương 16, mục 11 | Nhiễm viêm gan B mạn (HBsAg dương tính) thì siêu âm gan và xét nghiệm chỉ dấu ung thư gan định kỳ theo hẹn; bác sĩ chỉ định thuốc kháng vi rút thì uống lâu dài, đừng tự ngừng | …HBsAg dương tính thì khám chuyên khoa gan, xem… |
| mục 16 | mục 18 | Phụ nữ từ 30 tuổi đi sàng lọc ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …Tiêm rồi vẫn phải đi sàng lọc ung thư cổ tử cung, xem… |
| mục 19 | Chương 16, mục 14 | Ung thư đại tràng đã mổ và hoá trị xong thì tham gia chương trình tập luyện có người hướng dẫn, tập đủ ba năm | …Người đã mổ và hoá trị ung thư đại tràng, việc tập luyện xem… |
| mục 20 | Chương 27, mục 18 | Mang thai thì tiêm một mũi vắc xin cúm bất hoạt (loại tiêm), giai đoạn nào của thai kỳ cũng tiêm được; không dùng vắc xin cúm xịt mũi | …Phụ nữ mang thai xem… |
| mục 20 | Chương 16, mục 12 | Bị phổi tắc nghẽn mạn tính (COPD) thì mỗi lần tái khám, nhờ bác sĩ hoặc dược sĩ xem bạn dùng bình hít một lượt; đã nằm viện vì đợt cấp thì sau khi ra viện đi tập phục hồi chức năng hô hấp | …Người bệnh phổi tắc nghẽn mạn tính xem… |
| mục 23 | mục 46 | Từ 45 tuổi, ai có cha mẹ, anh chị em ruột bị ung thư dạ dày, nhiễm vi khuẩn HP hoặc đã bị viêm teo dạ dày thì hỏi bác sĩ về nội soi dạ dày định kỳ | …người từ 45 tuổi thuộc nhóm nguy cơ cao xem… |
| mục 25 | Chương 29, mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | …Danh sách đường dây hỗ trợ và nơi khám xem… |
| mục 25 | mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …i gian này và kết cục lâu dài sau lần tự tử không thành, xem… |
| mục 25 | mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Hậu quả để lại sau khi được cứu sống, xem… |
| mục 26 | Chương 13, mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …Cách dùng garô xem… |
| mục 26 | mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Thiết bị báo khói, báo khí CO xem… |
| mục 28 | mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …Những thứ cần kiểm tra trùng với… |
| mục 28 | mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …và… |
| mục 28 | mục 29 | Giảm cân, bỏ thuốc lá, kiểm soát huyết áp và đường huyết thì chức năng cương dương cũng có thể khá lên | …Cách cải thiện xem… |
| mục 28 | mục 27 | Thấy máu trong nước tiểu bằng mắt thường thì đi khám một lần, dù không đau, dù hôm sau nước tiểu đã trong lại | …Cũng không ghi "nhỏ" như… |
| mục 29 | Chương 2, mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …bỏ thuốc lá xem… |
| mục 29 | Chương 2, mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …giảm cân xem… |
| mục 29 | Chương 28, mục 4 | Đừng mua thuốc giảm cân hứa "giảm nhanh", cà phê, trà, kẹo giảm cân bán trôi nổi | …Cách nhận diện thực phẩm chức năng mua trên mạng xem… |
| mục 29 | mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …huyết áp xem… |
| mục 30 | Chương 13, mục 38 | Nghi đã phơi nhiễm HIV thì trong 72 giờ đi lấy thuốc dự phòng sau phơi nhiễm (PEP), càng sớm càng tốt | …Đã lỡ phơi nhiễm thì xem… |
| mục 30 | mục 38 | Nam quan hệ tình dục với nam có hành vi nguy cơ cao: đến phòng khám PrEP để hỏi thuốc dự phòng trước phơi nhiễm HIV, uống đều thì nguy cơ nhiễm giảm khoảng bảy phần mười | …Nam quan hệ tình dục đồng giới xem… |
| mục 31 | Chương 27, mục 3 | Ngay lần khám thai đầu tiên, xét nghiệm HIV, giang mai và viêm gan B; mẹ dương tính vẫn có cách chặn lây sang con | …Xét nghiệm HIV, giang mai, viêm gan B khi mang thai xem… |
| mục 32 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Những việc nên làm trước khi tâm trạng sa sút xem… |
| mục 32 | Chương 8, mục 14 | Người thân nói «không ai được yên», «mang con theo cùng chết», đừng coi là lời nói lúc giận: gọi 113 hoặc 115, đưa đi khám tâm thần | …Khi người thân để lộ ý định này, bạn làm được gì thì xem… |
| mục 32 | mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …a phương tiện gây chết người và các số điện thoại hỗ trợ xem… |
| mục 32 | mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Di chứng sau khi được cứu sống xem… |
| mục 32 | mục 42 | Hỏi thẳng người thân đang có tâm trạng bất thường "Có khi nào bạn nghĩ đến chuyện tự tử không?"; hỏi như vậy không làm họ muốn tự tử hơn | …Nghi người bên cạnh có ý nghĩ này thì có thể hỏi thẳng, xem… |
| mục 33 | Chương 13, mục 19 | Báo khí CO kêu, hoặc cả nhà cùng đau đầu, chóng mặt, buồn nôn khi đang sưởi than, chạy máy phát điện: đưa mọi người ra ngoài trời trước, rồi mới gọi điện | …Xử trí tại chỗ khi ngộ độc khí CO xem… |
| mục 33 | Chương 13, mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …huốc men thì đừng gây nôn, mang theo chai thuốc đi viện, xem… |
| mục 33 | mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Không trữ thuốc trừ sâu và thuốc ngủ trong nhà xem… |
| mục 34 | Chương 17, mục 7 | Nhà có người nằm liệt giường lâu ngày, coi loét do tì đè là kẻ thù số một: dùng đệm hơi chống loét chạy điện, trở mình định giờ, mỗi ngày xem một lượt các chỗ xương nhô | … thời gian nằm lâu, loét do tì đè là điều cần canh nhất, xem… |
| mục 34 | Chương 13, mục 11 | Một bên chân đột nhiên sưng, căng, ấn đau: đi khám sớm; thêm khó thở đột ngột hoặc đau ngực thì gọi 115 ngay | …Huyết khối tĩnh mạch sâu và thuyên tắc phổi xem… |
| mục 34 | mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …Khi ý nghĩ tự tử xuất hiện thì làm gì xem… |
| mục 34 | mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Hậu quả của ngộ độc xem… |
| mục 35 | Chương 9, mục 22 | Không bán thận hay bộ phận cơ thể của mình, và không giúp ai tìm người bán | …xem… |
| mục 35 | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Người đã phải chạy thận xem… |
| mục 37 | Chương 9, mục 13 | Chơi bài, đánh cờ với người quen thì không ăn tiền; không làm cái, không thu tiền xâu, không cá cược qua mạng | …Lằn ranh pháp luật về cờ bạc xem… |
| mục 37 | Chương 8, mục 42 | Người nhà cờ bạc mắc nợ thì đừng vội trả thay: nợ do vợ hoặc chồng vi phạm pháp luật mà có là nợ riêng của người đó | …Người nhà nợ cờ bạc thì có phải trả thay không, xem… |
| mục 37 | mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Khi ý nghĩ tự tử xuất hiện, xem… |
| mục 37 | mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …và… |
| mục 38 | Chương 13, mục 38 | Nghi đã phơi nhiễm HIV thì trong 72 giờ đi lấy thuốc dự phòng sau phơi nhiễm (PEP), càng sớm càng tốt | …Đã có hành vi nguy cơ thì xem… |
| mục 38 | mục 30 | Dùng bao cao su suốt cuộc quan hệ tình dục, không dùng chung kim tiêm với người khác | …h lây qua đường tình dục khác, vẫn phải dùng bao cao su, xem… |
| mục 39 | mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …để bớt ngã xem… |
| mục 39 | mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …Phát hiện loãng xương rồi thì xem… |
| mục 40 | mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …Phát hiện loãng xương bằng cách nào xem… |
| mục 41 | Chương 19, mục 10 | Bụi phổi, điếc do tiếng ồn không chữa khỏi được: đòi công ty cấp đủ khẩu trang chống bụi, nút tai, kính bảo hộ miễn phí; thấy rõ nguy cơ tai nạn đe doạ tính mạng thì được dừng việc, báo ngay quản lý, mà vẫn được trả lương | …khẩu trang và nút tai xem… |
| mục 41 | Chương 13, mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …Bị cắt trúng mạch máu lớn thì ấn chặt vết thương, xem… |
| mục 41 | Chương 13, mục 47 | Bị đứt rời ngón tay, ngón chân: ấn chặt vết thương cầm máu trước; phần bị đứt bọc gạc ẩm, cho vào túi kín, đặt túi vào nước đá; đến bệnh viện có bác sĩ phẫu thuật bàn tay | …Bị đứt ngón tay thì xem… |
| mục 42 | mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Ở lại với họ, cất thuốc và thuốc trừ sâu ra xa, xem… |
| mục 42 | mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | … lúc ý nghĩ xuất hiện đến lúc hành động thường rất ngắn, xem… |
| mục 43 | Chương 34, mục 3 | Người từ 60 tuổi, từng xuất huyết dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau nhóm ibuprofen | …ừng tự uống thêm ibuprofen hay thuốc giảm đau cùng nhóm, xem… |
| mục 43 | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Thuốc phải uống lâu dài, xem… |
| mục 43 | Chương 13, mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …bên người thì gọi 115 ngay dù đang uống thuốc hay không, xem… |
| mục 43 | mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …Tăng huyết áp cũng làm tăng điểm nguy cơ, xem… |
| mục 44 | mục 30 | Dùng bao cao su suốt cuộc quan hệ tình dục, không dùng chung kim tiêm với người khác | …Không dùng chung kim tiêm xem… |
| mục 44 | mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …Viêm gan B xem… |
| mục 44 | mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …HIV xem… |
| mục 45 | Chương 19, mục 10 | Bụi phổi, điếc do tiếng ồn không chữa khỏi được: đòi công ty cấp đủ khẩu trang chống bụi, nút tai, kính bảo hộ miễn phí; thấy rõ nguy cơ tai nạn đe doạ tính mạng thì được dừng việc, báo ngay quản lý, mà vẫn được trả lương | …ó, đo khí, người canh và dây an toàn thì có thể từ chối, xem… |
| mục 45 | Chương 13, mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …không thở bình thường thì ép tim, xem… |
| mục 45 | Chương 13, mục 25 | Thấy người đuối nước, hô hoán và gọi 114, 115; đưa sào, ném phao từ trên bờ, không nhảy xuống nước | …g nghiệp, hàng xóm hay người lạ thì cách làm cũng vậy, giống… |
| mục 45 | mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Khí CO trong nhà xem… |
| mục 46 | Chương 6, mục 7 | Không có triệu chứng thì đừng chụp PET-CT toàn thân hay làm gói xét nghiệm chất chỉ điểm ung thư | …gói dấu ấn ung thư xem… |
| mục 46 | Chương 13, mục 49 | Đi ngoài phân đen như hắc ín, dính bồn cầu: đi cấp cứu ngay trong ngày; choáng váng, vã mồ hôi lạnh hoặc nôn ra máu thì gọi 115 | …đi cấp cứu trong ngày, xem… |
| mục 46 | mục 23 | Xét nghiệm vi khuẩn Helicobacter pylori (HP), dương tính thì điều trị diệt khuẩn | …Người nhiễm HP thì xem… |
| mục 47 | mục 5 | Không hái, không mua, không ăn nấm rừng lạ; mọi "mẹo dân gian" thử nấm độc đều sai | …Nấm dại xem… |
| mục 48 | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Lý do chung để uống đủ thuốc xem… |
| mục 48 | mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …HIV xem… |
| mục 48 | mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …, đường huyết xem… |
| mục 49 | Chương 27, mục 21 | Khi mang thai, không ăn sữa và phô mai mềm chưa tiệt trùng, đồ nguội, thịt nguội, cá xông khói lạnh; đồ ăn chín và đồ ăn thừa lấy từ tủ lạnh ra thì hâm nóng kỹ rồi mới ăn | …Phụ nữ mang thai có danh sách thực phẩm cần tránh riêng, xem… |
| mục 49 | mục 47 | Mộc nhĩ, nấm tuyết ngâm nở thì ăn hết trong bữa, đừng ngâm qua đêm; bánh phở, bánh ướt, bún tươi mua về ăn trong ngày | …gạo ướt để lâu là chất độc khác, đun sôi không phá được, xem… |
| mục 50 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …Uống rượu nói chung xem… |
| mục 51 | Chương 34, mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …g uống chồng nhiều loại thuốc cảm cùng chứa paracetamol, xem… |

## 02-dung-chet-dan-mon

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …bỏ thuốc lá càng sớm càng tốt (… |
| đầu chương | mục 2 | Không hút thuốc trong nhà và trên xe ô tô, cũng đừng để khách hút trong nhà | …), không hút thuốc trong nhà và trên xe (… |
| đầu chương | mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …), hỏi bác sĩ về thuốc hỗ trợ cai (… |
| đầu chương | mục 4 | Chọn một ngày bỏ thuốc lá; có thể bỏ hẳn một lần, cũng có thể giảm dần rồi bỏ hẳn | …), chọn một ngày bỏ thuốc (… |
| đầu chương | mục 5 | Gọi tổng đài tư vấn cai thuốc lá miễn phí 1800 6606, hoặc đến phòng tư vấn cai thuốc lá ở bệnh viện, để có người theo dõi trong lúc cai | …), gọi tổng đài tư vấn cai thuốc lá (… |
| đầu chương | mục 6 | Đừng chuyển sang thuốc lá điện tử hay thuốc lá nung nóng để cai thuốc: ở Việt Nam đã cấm dùng từ năm 2025, người dùng bị phạt 3 đến 5 triệu đồng | …), đừng chuyển sang thuốc lá điện tử (… |
| đầu chương | mục 8 | Không ăn trầu cau | …), không ăn trầu cau (… |
| đầu chương | mục 19 | Uống ít hoặc không uống rượu bia | …), uống ít hoặc không uống rượu bia (… |
| đầu chương | mục 20 | Người ngày nào cũng uống rượu, hễ ngừng là run tay, tim đập nhanh thì đừng tự cai ở nhà | …), ngừng là run tay thì đừng tự cai (… |
| đầu chương | mục 21 | Muốn bớt rượu bia thì trước hết đếm xem mỗi tuần uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | …), đếm xem mỗi tuần uống bao nhiêu (… |
| đầu chương | mục 7 | Không uống nước ngọt có đường; đổi sang loại không đường cũng chưa phải là giải pháp | …không uống nước ngọt có đường (… |
| đầu chương | mục 18 | Ăn ít thịt chế biến sẵn (xúc xích, lạp xưởng, thịt xông khói, giăm bông, thịt hộp, pate) | …), ăn ít thịt chế biến sẵn (… |
| đầu chương | mục 28 | Ăn ít thực phẩm siêu chế biến (snack đóng gói, mì gói, bánh ngọt công nghiệp, đồ ăn nhanh) | …), ăn ít thực phẩm siêu chế biến (… |
| đầu chương | mục 30 | Đồ uống nóng thì để nguội bớt rồi hãy uống, đừng uống trà, canh, cà phê nóng bỏng | …), đồ uống nóng thì để nguội bớt (… |
| đầu chương | mục 46 | Lạc, ngô, các loại hạt, gạo, bột trong nhà bị mốc thì bỏ cả gói, đừng nhặt bỏ hạt mốc rồi ăn phần còn lại; nhai thấy hạt có vị đắng thì nhổ ra ngay | …), đồ khô bị mốc thì bỏ cả gói (… |
| đầu chương | mục 47 | Không ăn gỏi cá, cá sống, lẩu cá nhúng tái, cá muối hay ngâm giấm làm từ cá nước ngọt; ai đã hay ăn thì đi xét nghiệm phân tìm trứng sán lá gan nhỏ một lần, có sán thì uống praziquantel theo đơn bác sĩ | …), không ăn gỏi cá nước ngọt (… |
| đầu chương | mục 9 | Đổi muối ăn trong nhà sang muối ít natri (muối có kali), nhất là nhà có người từng đột quỵ hoặc người từ 60 tuổi bị tăng huyết áp | …đổi sang muối ít natri (… |
| đầu chương | mục 22 | Mỗi ngày ăn một nắm nhỏ các loại hạt, kể cả lạc | …), mỗi ngày một nắm nhỏ các loại hạt (… |
| đầu chương | mục 23 | Đổi một phần thịt đỏ (thịt lợn, thịt bò) sang cá và thịt gia cầm | …), đổi thịt đỏ sang cá và thịt gia cầm (… |
| đầu chương | mục 24 | Đổi một phần cơm gạo trắng, bánh mì trắng sang ngũ cốc nguyên hạt (gạo lứt, yến mạch, bánh mì nguyên cám) | …), đổi cơm trắng sang ngũ cốc nguyên hạt (… |
| đầu chương | mục 25 | Mỗi tuần uống trà từ ba lần trở lên | …), mỗi tuần uống trà từ ba lần (… |
| đầu chương | mục 26 | Mỗi ngày uống ba đến bốn ly cà phê, tổng caffeine không quá 400 mg, không thêm đường, không pha nhiều sữa đặc hay kem béo; phụ nữ mang thai, phụ nữ có nguy cơ gãy xương cao và người uống vào thấy hồi hộp, lo âu, mất ngủ thì không áp dụng | …), mỗi ngày ba đến bốn ly cà phê (… |
| đầu chương | mục 27 | Mỗi ngày ăn đủ 5 phần (khoảng 400 g) rau và trái cây | …), ăn đủ 5 phần rau và trái cây (… |
| đầu chương | mục 33 | Ăn ớt từ bốn bữa mỗi tuần trở lên, nếu dạ dày chịu được | …), ăn ớt từ bốn bữa mỗi tuần (… |
| đầu chương | mục 34 | Mỗi ngày uống một đến hai phần sữa hoặc ăn sữa chua | …), uống sữa hoặc ăn sữa chua (… |
| đầu chương | mục 35 | Không cần kiêng trứng, mỗi ngày ăn không quá một quả là được | …), không cần kiêng trứng (… |
| đầu chương | mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …đi bộ đủ 7.000–8.000 bước (… |
| đầu chương | mục 14 | Thường xuyên chơi cầu lông, bóng bàn, quần vợt và các môn dùng vợt khác | …), chơi các môn dùng vợt (… |
| đầu chương | mục 15 | Gom các hoạt động gắng sức ngắn như leo cầu thang, đi bộ thật nhanh cho kịp việc thành khoảng 4–5 phút mỗi ngày | …), gom các hoạt động gắng sức ngắn (… |
| đầu chương | mục 16 | Mỗi tuần tập sức mạnh cơ bắp 30–60 phút | …), tập sức mạnh cơ bắp (… |
| đầu chương | mục 17 | Đừng ngồi liền một mạch quá lâu, cứ một lúc lại đứng dậy đi lại | …), đừng ngồi liền một mạch quá lâu (… |
| đầu chương | mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …), giữ BMI trong khoảng 20–25 (… |
| đầu chương | mục 44 | Vốn đã muốn nuôi chó thì tính việc dắt chó đi dạo hằng ngày vào lượng đi bộ; đừng nuôi chó chỉ để sống lâu | …), tính việc dắt chó đi dạo vào lượng đi bộ (… |
| đầu chương | mục 45 | Phát hiện tiền đái tháo đường (đường huyết cao hơn bình thường nhưng chưa đến mức đái tháo đường) thì ăn bớt, giảm cân, vận động nhiều để lùi đái tháo đường lại, và tái khám, xét nghiệm đường huyết theo lịch bác sĩ hẹn | …), phát hiện tiền đái tháo đường (… |
| đầu chương | mục 13 | Mỗi đêm ngủ khoảng 7 tiếng, giờ ngủ giờ dậy cố định | …mỗi đêm ngủ khoảng 7 tiếng (… |
| đầu chương | mục 37 | Ngủ trưa trong vòng nửa tiếng, đừng quá một tiếng; ngày nào cũng phải ngủ một hai tiếng mới chịu được thì đi khám tìm nguyên nhân | …), ngủ trưa trong vòng nửa tiếng (… |
| đầu chương | mục 38 | Thức khuya thì ngủ bù ngay tối hôm sau, đừng dồn đến cuối tuần | …), thức khuya thì ngủ bù ngay tối hôm sau (… |
| đầu chương | mục 39 | Làm ca đêm càng nhiều năm, nguy cơ tim mạch càng cao; đổi được vị trí thì đổi sớm | …), làm ca đêm thì đổi vị trí sớm (… |
| đầu chương | mục 29 | Nấu ăn, sưởi ấm đừng đốt than, củi, bếp than tổ ong; đổi sang điện hoặc gas | …đừng đốt than, củi để nấu ăn và sưởi (… |
| đầu chương | mục 40 | Mua dầu ăn đóng chai có nhãn ghi rõ cơ sở sản xuất, ngày sản xuất và hạn dùng; đừng mua dầu lạc ép thủ công, dầu đong bán lẻ không rõ nguồn gốc | …), mua dầu ăn đóng chai có nhãn (… |
| đầu chương | mục 41 | Nấu ăn bằng dầu thực vật thay cho mỡ lợn, bơ; không cần đổi nhiều loại dầu cho khoẻ, cũng đừng trông vào dầu hạt lanh để bảo vệ tim | …), dùng dầu thực vật thay mỡ lợn (… |
| đầu chương | mục 42 | Khi xào, rán, chiên, bật máy hút mùi từ lúc bật bếp đến lúc nấu xong | …), bật máy hút mùi khi xào rán (… |
| đầu chương | mục 10 | Đánh răng kỹ, mỗi ngày làm sạch kẽ răng một lần; mất răng thì đi khám nha khoa | …đánh răng kỹ, làm sạch kẽ răng (… |
| đầu chương | mục 12 | Định kỳ xét nghiệm mỡ máu; đã được bác sĩ kê thuốc huyết áp, thuốc mỡ máu thì uống đều mỗi ngày, đừng tự ngừng | …), định kỳ xét nghiệm mỡ máu và uống thuốc đều (… |
| đầu chương | mục 31 | Ban ngày ra ngoài đón chút nắng, đừng ở trong nhà cả ngày không thấy ánh sáng | …), ban ngày ra ngoài đón nắng (… |
| đầu chương | mục 36 | Có điều kiện thì ngâm bồn nước ấm, đừng chỉ tắm vòi sen; người già và người có bệnh tim mạch không ngâm nước quá nóng, quá lâu | …), ngâm bồn nước ấm (… |
| đầu chương | mục 43 | Phụ nữ quanh tuổi mãn kinh bị bốc hoả, đổ mồ hôi đêm ảnh hưởng cuộc sống thì đi khám phụ khoa để được đánh giá liệu pháp hormone; đừng cố chịu, đừng tự mua thuốc, càng đừng dùng nó để phòng bệnh tim | …), bốc hoả quanh tuổi mãn kinh thì đi khám (… |
| mục 1 | mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Cách bỏ thuốc xem… |
| mục 1 | mục 4 | Chọn một ngày bỏ thuốc lá; có thể bỏ hẳn một lần, cũng có thể giảm dần rồi bỏ hẳn | …,… |
| mục 1 | mục 5 | Gọi tổng đài tư vấn cai thuốc lá miễn phí 1800 6606, hoặc đến phòng tư vấn cai thuốc lá ở bệnh viện, để có người theo dõi trong lúc cai | …,… |
| mục 1 | mục 2 | Không hút thuốc trong nhà và trên xe ô tô, cũng đừng để khách hút trong nhà | …Khói thuốc của người khác xem… |
| mục 2 | mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …Tự bỏ thuốc xem… |
| mục 3 | mục 4 | Chọn một ngày bỏ thuốc lá; có thể bỏ hẳn một lần, cũng có thể giảm dần rồi bỏ hẳn | …Vì vậy nên dùng cùng… |
| mục 3 | mục 5 | Gọi tổng đài tư vấn cai thuốc lá miễn phí 1800 6606, hoặc đến phòng tư vấn cai thuốc lá ở bệnh viện, để có người theo dõi trong lúc cai | …và… |
| mục 4 | mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Sản phẩm nicotin có ở Việt Nam xem… |
| mục 5 | mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Thuốc nên dùng kèm xem… |
| mục 6 | Chương 22, mục 4 | Không ăn kẹo, không uống nước người lạ đưa, không nhận ống tinh dầu người khác đưa; ly nước đã rời khỏi tầm mắt thì gọi ly mới | …Không nhận ống tinh dầu từ người lạ, xem… |
| mục 6 | mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Muốn cai, dùng… |
| mục 6 | mục 5 | Gọi tổng đài tư vấn cai thuốc lá miễn phí 1800 6606, hoặc đến phòng tư vấn cai thuốc lá ở bệnh viện, để có người theo dõi trong lúc cai | …và… |
| mục 10 | Chương 24, mục 9 | Trước khi trồng răng (cấy ghép implant), hỏi rõ giá trọn gói gồm những gì, kiểm tra phòng khám có giấy phép; bảo hiểm y tế không trả răng giả | …Trồng răng tốn bao nhiêu xem… |
| mục 12 | Chương 1, mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …Hạ huyết áp được lợi bao nhiêu xem… |
| mục 12 | Chương 1, mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …Xét nghiệm đường huyết xem… |
| mục 12 | Chương 16, mục 13 | Có đái tháo đường (típ 1 thì từ năm thứ 5 của bệnh) hoặc tăng huyết áp thì mỗi năm xét nghiệm tỷ số albumin/creatinin niệu và creatinin máu để phát hiện sớm bệnh thận mạn | …ười tăng huyết áp, đái tháo đường kiểm tra thận hằng năm xem… |
| mục 12 | Chương 6, mục 18 | Đừng tự bỏ tiền mua gói khám sức khoẻ tổng quát để phòng bệnh; làm những xét nghiệm sàng lọc có bằng chứng theo tuổi và giới | …Gói khám tổng quát xem… |
| mục 13 | Chương 3, mục 26 | Mất ngủ kéo dài (từ ba đêm mỗi tuần, quá ba tháng) thì làm liệu pháp nhận thức hành vi cho mất ngủ trước, đừng vội uống thuốc ngủ dài ngày | …Mất ngủ kéo dài chữa thế nào xem… |
| mục 13 | mục 38 | Thức khuya thì ngủ bù ngay tối hôm sau, đừng dồn đến cuối tuần | …Thức khuya rồi bù thế nào xem… |
| mục 14 | mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …tính theo tổng lượng vận động xem… |
| mục 16 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …ới người già, tập sức mạnh còn giúp chống ngã và giữ cơ, xem… |
| mục 16 | Chương 6, mục 33 | Người trung niên, cao tuổi đau gối do thoái hoá (thoái hoá khớp gối, rách sụn chêm do thoái hoá) thì đừng vội mổ nội soi cắt lọc, rửa khớp hay cắt sụn chêm; trước hết giảm cân, tập cơ đùi | …gối do thoái hoá thì tập cơ đùi có ích hơn nội soi khớp, xem… |
| mục 19 | mục 21 | Muốn bớt rượu bia thì trước hết đếm xem mỗi tuần uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | …Muốn bớt uống thì xem… |
| mục 19 | mục 20 | Người ngày nào cũng uống rượu, hễ ngừng là run tay, tim đập nhanh thì đừng tự cai ở nhà | …Người uống hằng ngày không được tự cai đột ngột, xem… |
| mục 20 | mục 19 | Uống ít hoặc không uống rượu bia | …Mỗi tuần uống bao nhiêu là nhiều xem… |
| mục 20 | mục 21 | Muốn bớt rượu bia thì trước hết đếm xem mỗi tuần uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | …Muốn bớt uống thì xem… |
| mục 21 | mục 20 | Người ngày nào cũng uống rượu, hễ ngừng là run tay, tim đập nhanh thì đừng tự cai ở nhà | …Đã có triệu chứng cai thì xem… |
| mục 22 | mục 46 | Lạc, ngô, các loại hạt, gạo, bột trong nhà bị mốc thì bỏ cả gói, đừng nhặt bỏ hạt mốc rồi ăn phần còn lại; nhai thấy hạt có vị đắng thì nhổ ra ngay | …Lạc, hạt bị mốc hoặc có vị đắng thì bỏ cả gói, xem… |
| mục 25 | mục 30 | Đồ uống nóng thì để nguội bớt rồi hãy uống, đừng uống trà, canh, cà phê nóng bỏng | …Đừng uống trà nóng bỏng, nhiệt độ đồ uống xem… |
| mục 26 | Chương 3, mục 4 | Sau 2 giờ chiều không uống cà phê, trà đặc hay đồ uống có caffeine | …yên không uống caffeine sau 2 giờ chiều nói về giấc ngủ, xem… |
| mục 28 | mục 7 | Không uống nước ngọt có đường; đổi sang loại không đường cũng chưa phải là giải pháp | …Nên làm trước… |
| mục 28 | mục 18 | Ăn ít thịt chế biến sẵn (xúc xích, lạp xưởng, thịt xông khói, giăm bông, thịt hộp, pate) | …và… |
| mục 29 | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …đun trong nhà kín còn có nguy cơ ngộ độc khí CO, xem… |
| mục 32 | Chương 6, mục 26 | Đừng trông vào ăn sáng hay nhịn ăn gián đoạn 16:8 để giữ cân; giờ ăn thì chọn giờ bạn duy trì được lâu dài | …8 đều không có thêm lợi ích, xem… |
| mục 34 | mục 7 | Không uống nước ngọt có đường; đổi sang loại không đường cũng chưa phải là giải pháp | …Sữa và sữa chua có đường là thêm đường vào khẩu phần, xem… |
| mục 36 | Chương 22, mục 10 | Uống rượu rồi đừng ngâm suối nước nóng, xông hơi, về nhà cũng đừng ngâm bồn nước nóng | …hông ngâm bồn, không tắm suối nước nóng, không xông hơi, xem… |
| mục 37 | Chương 3, mục 11 | Buổi chiều buồn ngủ thì chợp mắt 10 phút, đừng ngủ nửa tiếng | …Chợp mắt ngắn cho tỉnh xem… |
| mục 37 | Chương 3, mục 27 | Ngáy to, có người thấy bạn ngừng thở khi ngủ, ban ngày buồn ngủ cả khi lái xe: đi bệnh viện đo giấc ngủ để tìm ngưng thở khi ngủ; mức vừa và nặng thì đeo máy thở | …Ngáy và ngừng thở khi ngủ xem… |
| mục 37 | mục 13 | Mỗi đêm ngủ khoảng 7 tiếng, giờ ngủ giờ dậy cố định | …Ngủ đêm bao lâu xem… |
| mục 38 | Chương 3, mục 2 | Dậy vào một giờ cố định mỗi sáng, cả cuối tuần cũng vậy | …hơn, không bảo hôm sau ngủ đến trưa, nên không mâu thuẫn với… |
| mục 38 | mục 13 | Mỗi đêm ngủ khoảng 7 tiếng, giờ ngủ giờ dậy cố định | …à lệch giờ xã hội, tự nó có liên quan đến bệnh tim mạch, xem… |
| mục 39 | mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …bỏ thuốc lá xem… |
| mục 39 | mục 12 | Định kỳ xét nghiệm mỡ máu; đã được bác sĩ kê thuốc huyết áp, thuốc mỡ máu thì uống đều mỗi ngày, đừng tự ngừng | …, huyết áp và mỡ máu xem… |
| mục 39 | mục 38 | Thức khuya thì ngủ bù ngay tối hôm sau, đừng dồn đến cuối tuần | …, ngủ bù sau ca đêm xem… |
| mục 40 | mục 46 | Lạc, ngô, các loại hạt, gạo, bột trong nhà bị mốc thì bỏ cả gói, đừng nhặt bỏ hạt mốc rồi ăn phần còn lại; nhai thấy hạt có vị đắng thì nhổ ra ngay | …Lạc, ngô, hạt trong nhà bị mốc thì xem… |
| mục 42 | mục 29 | Nấu ăn, sưởi ấm đừng đốt than, củi, bếp than tổ ong; đổi sang điện hoặc gas | …Nấu ăn, sưởi ấm không đốt than củi xem… |
| mục 43 | Chương 1, mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …n nhắc khi không dùng được thuốc chống loãng xương khác, xem… |
| mục 43 | Chương 1, mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …và… |
| mục 44 | Chương 8, mục 28 | Nuôi chó phải dắt dây hoặc đeo rọ mõm khi ra nơi công cộng, tiêm phòng dại đủ; chó cắn người thì chủ phải bồi thường | …y, rọ mõm, tiêm phòng dại, chó cắn người phải bồi thường xem… |
| mục 44 | Chương 17, mục 9 | Người già dắt chó thì cầm dây trong lòng bàn tay, đừng quấn dây vào tay; thu dây ngắn lại; dạy chó đi theo không lao lên trước | …Người già dắt chó cầm dây thế nào để khỏi ngã xem… |
| mục 44 | mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …iệc dắt chó hằng ngày vào lượng đi bộ, đủ chưa thì đối chiếu… |
| mục 45 | Chương 1, mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …Ai nên đi xét nghiệm xem… |
| mục 45 | mục 7 | Không uống nước ngọt có đường; đổi sang loại không đường cũng chưa phải là giải pháp | …Bỏ đồ ngọt trước, xem… |
| mục 45 | mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …Lượng vận động đối chiếu… |
| mục 45 | mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …Cân nặng đối chiếu… |
| mục 46 | Chương 1, mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …chưa xét nghiệm thì xem… |
| mục 46 | Chương 1, mục 47 | Mộc nhĩ, nấm tuyết ngâm nở thì ăn hết trong bữa, đừng ngâm qua đêm; bánh phở, bánh ướt, bún tươi mua về ăn trong ngày | …Mộc nhĩ ngâm lâu là chất độc khác, gây ngộ độc cấp, xem… |
| mục 46 | mục 40 | Mua dầu ăn đóng chai có nhãn ghi rõ cơ sở sản xuất, ngày sản xuất và hạn dùng; đừng mua dầu lạc ép thủ công, dầu đong bán lẻ không rõ nguồn gốc | …Mua dầu xem… |
| mục 46 | mục 22 | Mỗi ngày ăn một nắm nhỏ các loại hạt, kể cả lạc | …Hạt không mốc vẫn nên ăn, xem… |
| mục 47 | Chương 1, mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …Viêm gan B, C cũng hại gan, gây ung thư, xem… |
| mục 47 | Chương 1, mục 44 | Người trưởng thành xét nghiệm kháng thể viêm gan C một lần; dương tính thì làm tiếp xét nghiệm HCV RNA; nếu bị bệnh, uống thuốc 12 tuần thì phần lớn khỏi hẳn | …và… |

## 03-dung-phi-suc-luc

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …ng có ý nghĩ tự tử, các số điện thoại hỗ trợ ở Việt Nam có ở… |
| đầu chương | mục 19 | Coi công an, bác sĩ, nhân viên giao dịch là người làm việc theo quy định, đừng coi là nhân vật: thứ đẩy việc đi là giấy tờ và thời hạn, không phải cảm xúc | …… |
| đầu chương | mục 15 | Coi ý nghĩ «chắc chắn mọi chuyện sẽ tệ hơn» là triệu chứng, đừng coi là sự thật | …… |
| đầu chương | mục 22 | Coi cảm giác «người khác đòi hỏi mình phải hoàn hảo» là triệu chứng, đừng coi là sự thật | …và… |
| đầu chương | mục 1 | Tắt các thông báo không cần thiết; khi làm việc, để điện thoại ra ngoài tầm mắt | …tắt thông báo không cần thiết (… |
| đầu chương | mục 5 | Gom email và tin nhắn lại, mỗi ngày chỉ xử lý vào vài lần cố định | …), gom email và tin nhắn lại (… |
| đầu chương | mục 6 | Khi làm việc cần suy nghĩ liền mạch, chặn cả những lần cắt ngang chỉ vài giây | …), chặn cả những lần cắt ngang vài giây (… |
| đầu chương | mục 7 | Mỗi lúc chỉ làm một việc, đừng vừa họp vừa trả lời tin nhắn | …), mỗi lúc chỉ làm một việc (… |
| đầu chương | mục 12 | Làm việc ở văn phòng mở thì đeo nút bịt tai, hoặc tìm phòng yên tĩnh cho những việc cần ghi nhớ | …), đeo nút bịt tai ở văn phòng mở (… |
| đầu chương | mục 13 | Đừng cứ tăng mãi giờ làm mỗi tuần: quá khoảng 49 giờ, làm thêm một giờ ra thêm càng ít việc | …), đừng cứ tăng mãi giờ làm mỗi tuần (… |
| đầu chương | mục 2 | Dậy vào một giờ cố định mỗi sáng, cả cuối tuần cũng vậy | …dậy vào một giờ cố định (… |
| đầu chương | mục 3 | Mỗi đêm ngủ đủ 7 đến 8 tiếng, đừng coi 6 tiếng là đủ | …), mỗi đêm ngủ đủ 7 đến 8 tiếng (… |
| đầu chương | mục 4 | Sau 2 giờ chiều không uống cà phê, trà đặc hay đồ uống có caffeine | …), sau 2 giờ chiều không uống cà phê (… |
| đầu chương | mục 8 | Một tiếng trước khi ngủ không nhìn màn hình phát sáng; muốn đọc thì đọc sách giấy hoặc máy đọc sách mực điện tử tắt đèn nền | …), một tiếng trước khi ngủ không nhìn màn hình (… |
| đầu chương | mục 9 | Đến giờ thì đi ngủ, đừng thức khuya vì game, video ngắn hay phim khiêu dâm | …), đến giờ thì đi ngủ (… |
| đầu chương | mục 10 | Khuya rồi thì đừng ra quyết định lớn, đừng gửi tin nhắn quan trọng | …), khuya rồi thì đừng ra quyết định lớn (… |
| đầu chương | mục 11 | Buổi chiều buồn ngủ thì chợp mắt 10 phút, đừng ngủ nửa tiếng | …), buổi chiều buồn ngủ thì chợp mắt 10 phút (… |
| đầu chương | mục 26 | Mất ngủ kéo dài (từ ba đêm mỗi tuần, quá ba tháng) thì làm liệu pháp nhận thức hành vi cho mất ngủ trước, đừng vội uống thuốc ngủ dài ngày | …), mất ngủ kéo dài thì làm liệu pháp nhận thức hành vi (… |
| đầu chương | mục 27 | Ngáy to, có người thấy bạn ngừng thở khi ngủ, ban ngày buồn ngủ cả khi lái xe: đi bệnh viện đo giấc ngủ để tìm ngưng thở khi ngủ; mức vừa và nặng thì đeo máy thở | …), ngáy to và ngừng thở khi ngủ thì đi đo giấc ngủ (… |
| đầu chương | mục 14 | Khi thấy mình cứ nghĩ đi nghĩ lại một chuyện bực bội, chuyển sang làm một việc phải dùng tay | …cứ nghĩ đi nghĩ lại thì chuyển sang việc dùng tay (… |
| đầu chương | mục 15 | Coi ý nghĩ «chắc chắn mọi chuyện sẽ tệ hơn» là triệu chứng, đừng coi là sự thật | …), coi ý nghĩ «mọi chuyện sẽ tệ hơn» là triệu chứng (… |
| đầu chương | mục 21 | Khi thấy «ai cũng thấy mình bẽ mặt», hãy chia ước đoán đó cho hai | …), chia ước đoán «ai cũng thấy mình bẽ mặt» cho hai (… |
| đầu chương | mục 22 | Coi cảm giác «người khác đòi hỏi mình phải hoàn hảo» là triệu chứng, đừng coi là sự thật | …ảm giác «người khác đòi mình phải hoàn hảo» là triệu chứng (… |
| đầu chương | mục 17 | Khi nổi giận thì rời chỗ đó trước; coi việc người kia làm như trời đổ mưa, đừng coi là kẻ thù | …khi nổi giận thì rời chỗ đó trước (… |
| đầu chương | mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …khi tâm trạng sa sút thì làm trước mấy việc rẻ mà hiệu quả (… |
| đầu chương | mục 23 | Khi tức giận, đừng xả bằng đấm bao cát hay chạy một vòng; hãy làm cho cơ thể chậm lại trước | …), đừng xả giận bằng đấm bao cát (… |
| đầu chương | mục 24 | Có chuyện đè nặng trong lòng thì có thể viết suy nghĩ và cảm xúc ra giấy vài ngày liền, nhưng đừng trông vào nó để chữa bệnh | …), viết suy nghĩ và cảm xúc ra giấy vài ngày liền (… |
| đầu chương | mục 16 | Bớt những mối quan hệ làm bạn hao mòn, tập từ chối những việc mình không muốn nhận | …tập từ chối những việc mình không muốn nhận (… |
| đầu chương | mục 19 | Coi công an, bác sĩ, nhân viên giao dịch là người làm việc theo quy định, đừng coi là nhân vật: thứ đẩy việc đi là giấy tờ và thời hạn, không phải cảm xúc | …), coi công an, bác sĩ là người làm việc theo quy định (… |
| đầu chương | mục 20 | Đừng coi chuyện «người khác sống thế nào» là thứ phải đọc mỗi ngày: đặt giới hạn hoặc tắt ứng dụng hay lướt đời sống bạn bè đồng trang lứa | …), đặt giới hạn cho chuyện «người khác sống thế nào» (… |
| đầu chương | mục 25 | Đau bụng kinh thì uống thuốc giảm đau nhóm ibuprofen, đừng cố chịu; đau đến mức phải nghỉ làm, nghỉ học, hoặc uống thuốc ba tháng vẫn không đỡ thì đi khám phụ khoa | …đau bụng kinh thì uống thuốc giảm đau nhóm ibuprofen (… |
| mục 2 | Chương 2, mục 38 | Thức khuya thì ngủ bù ngay tối hôm sau, đừng dồn đến cuối tuần | …Thỉnh thoảng thức khuya thì bù thế nào, xem… |
| mục 3 | Chương 2, mục 13 | Mỗi đêm ngủ khoảng 7 tiếng, giờ ngủ giờ dậy cố định | …âu liên quan thế nào đến nguy cơ tử vong thì tính riêng, xem… |
| mục 4 | Chương 2, mục 26 | Mỗi ngày uống ba đến bốn ly cà phê, tổng caffeine không quá 400 mg, không thêm đường, không pha nhiều sữa đặc hay kem béo; phụ nữ mang thai, phụ nữ có nguy cơ gãy xương cao và người uống vào thấy hồi hộp, lo âu, mất ngủ thì không áp dụng | …Mức trần mỗi ngày xem… |
| mục 4 | mục 3 | Mỗi đêm ngủ đủ 7 đến 8 tiếng, đừng coi 6 tiếng là đủ | …Bớt caffeine đổi lại được thời gian ngủ, cộng thêm với… |
| mục 6 | mục 1 | Tắt các thông báo không cần thiết; khi làm việc, để điện thoại ra ngoài tầm mắt | …Loại thứ hai phải kết hợp với… |
| mục 6 | mục 5 | Gom email và tin nhắn lại, mỗi ngày chỉ xử lý vào vài lần cố định | …và… |
| mục 9 | mục 3 | Mỗi đêm ngủ đủ 7 đến 8 tiếng, đừng coi 6 tiếng là đủ | …Cái giá của việc thức khuya xem… |
| mục 11 | Chương 2, mục 37 | Ngủ trưa trong vòng nửa tiếng, đừng quá một tiếng; ngày nào cũng phải ngủ một hai tiếng mới chịu được thì đi khám tìm nguyên nhân | …gắn với tỷ lệ tử vong và nguy cơ bệnh mạch vành cao hơn, xem… |
| mục 14 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Nếu nghĩ quẩn đã đi đến ý định tự làm hại mình, xem… |
| mục 18 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …các số hỗ trợ khác xem… |
| mục 18 | Chương 22, mục 5 | Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy; tập càng gắng sức, hiệu quả chống trầm cảm càng lớn | …Chi tiết về vận động xem… |
| mục 19 | Chương 8, mục 37 | Báo công an thì xin biên bản tiếp nhận; không khởi tố thì đòi thông báo nêu lý do, rồi khiếu nại trong 15 ngày | …Quy trình đầy đủ sau khi báo công an xem… |
| mục 19 | Chương 24, mục 8 | Muốn cảm ơn bác sĩ đã chữa cho mình thì viết thư cảm ơn, góp ý qua hòm thư, khảo sát hài lòng; đừng đưa phong bì | …Muốn cảm ơn bác sĩ đã cứu mình, xem… |
| mục 19 | Chương 8, mục 38 | Không đưa tiền, quà cho người đang xử lý vụ việc của mình: từ 2 triệu đồng là tội đưa hối lộ; bị ép đưa mà tự khai báo trước khi bị phát giác thì được coi là không có tội | …xem… |
| mục 20 | Chương 4, mục 15 | Đặt giới hạn cứng cho video ngắn và việc lướt mạng không mục đích | …Giới hạn tổng thời gian màn hình xem… |
| mục 20 | Chương 4, mục 16 | Không bật tivi và đọc tin cuộn liên tục; thông tin cần biết thì xem tập trung vào giờ cố định | …và… |
| mục 20 | Chương 6, mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …Mua sắm để tìm lại cảm giác vị thế xem… |
| mục 20 | Chương 6, mục 24 | Đừng chi thêm tiền đổi nhà, đổi xe, đổi nhóm bạn chỉ để "nhích lên một bậc trong nhóm người xung quanh" | …Tiêu thêm tiền để «nhích lên một bậc» xem… |
| mục 20 | mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Khi tâm trạng sa sút, xem… |
| mục 22 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …tử thì gọi người hỗ trợ và cất xa phương tiện nguy hiểm, xem… |
| mục 22 | Chương 8, mục 14 | Người thân nói «không ai được yên», «mang con theo cùng chết», đừng coi là lời nói lúc giận: gọi 113 hoặc 115, đưa đi khám tâm thần | …Người bên cạnh để lộ ý nghĩ này thì bạn làm được gì, xem… |
| mục 22 | Chương 30, mục 8 | Theo khuyến nghị phòng bệnh của Mỹ, cho con từ 12 đến 18 tuổi làm sàng lọc trầm cảm; câu hỏi tâm lý trong phiếu khám ở trường không phải là chẩn đoán | …Sàng lọc trầm cảm cho trẻ xem… |
| mục 22 | mục 15 | Coi ý nghĩ «chắc chắn mọi chuyện sẽ tệ hơn» là triệu chứng, đừng coi là sự thật | …Giống sự bi quan ở… |
| mục 23 | Chương 22, mục 7 | Muốn bình tĩnh lại ngay thì thở kiểu thở dài theo chu kỳ trong 5 phút: hít vào hai nhịp, thở ra thật dài | …và… |
| mục 23 | Chương 22, mục 5 | Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy; tập càng gắng sức, hiệu quả chống trầm cảm càng lớn | …Về lâu dài nó có tác dụng với tâm trạng sa sút, xem… |
| mục 23 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …lúc đó việc cần xử lý không phải cảm xúc của bạn, xem… |
| mục 23 | mục 17 | Khi nổi giận thì rời chỗ đó trước; coi việc người kia làm như trời đổ mưa, đừng coi là kẻ thù | …Cách dùng ngay tại chỗ xem… |
| mục 24 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …àng viết càng khó chịu thì dừng lại và gọi người hỗ trợ, xem… |
| mục 25 | Chương 34, mục 3 | Người từ 60 tuổi, từng xuất huyết dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau nhóm ibuprofen | …xem… |
| mục 25 | Chương 34, mục 5 | Mang thai từ tuần 20 trở đi thì đừng tự uống thuốc giảm đau nhóm ibuprofen | …mang thai từ tuần 20 trở đi thì đừng tự uống, xem… |
| mục 25 | Chương 34, mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …giới hạn mỗi ngày xem… |
| mục 25 | Chương 34, mục 9 | Bị đau đầu thì mỗi tháng đừng uống thuốc giảm đau đến 15 ngày, thuốc giảm đau phối hợp đừng đến 10 ngày; quá mức đó, cơn đau đầu có thể do chính thuốc gây ra | …Ngưỡng ở… |
| mục 26 | Chương 6, mục 34 | Đừng trông vào melatonin để chữa mất ngủ kéo dài; trung bình nó chỉ giúp ngủ sớm hơn khoảng 7 phút, hãy làm liệu pháp nhận thức hành vi cho mất ngủ trước | …Đừng mong chữa mất ngủ kéo dài bằng melatonin, xem… |
| mục 26 | mục 2 | Dậy vào một giờ cố định mỗi sáng, cả cuối tuần cũng vậy | …Khi đó cố định giờ dậy trước, xem… |
| mục 26 | mục 4 | Sau 2 giờ chiều không uống cà phê, trà đặc hay đồ uống có caffeine | …, rồi xem… |
| mục 26 | mục 8 | Một tiếng trước khi ngủ không nhìn màn hình phát sáng; muốn đọc thì đọc sách giấy hoặc máy đọc sách mực điện tử tắt đèn nền | …và… |
| mục 26 | mục 27 | Ngáy to, có người thấy bạn ngừng thở khi ngủ, ban ngày buồn ngủ cả khi lái xe: đi bệnh viện đo giấc ngủ để tìm ngưng thở khi ngủ; mức vừa và nặng thì đeo máy thở | …ngày buồn ngủ nhiều thì phải loại trừ ngưng thở khi ngủ, xem… |
| mục 26 | mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Vừa buồn chán vừa ngủ kém, xem… |
| mục 27 | Chương 1, mục 9 | Lái xe không vượt tốc độ, không uống rượu bia, không cầm điện thoại, buồn ngủ thì dừng xe nghỉ | …Lái xe mà buồn ngủ thì dừng xe trước, xem… |
| mục 27 | Chương 2, mục 37 | Ngủ trưa trong vòng nửa tiếng, đừng quá một tiếng; ngày nào cũng phải ngủ một hai tiếng mới chịu được thì đi khám tìm nguyên nhân | …Ban ngày phải ngủ trưa rất lâu, xem… |
| mục 27 | mục 26 | Mất ngủ kéo dài (từ ba đêm mỗi tuần, quá ba tháng) thì làm liệu pháp nhận thức hành vi cho mất ngủ trước, đừng vội uống thuốc ngủ dài ngày | …Mất ngủ kéo dài xem… |

## 04-dung-phi-thoi-gian

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 2 | mục 3 | Khi quyết định có làm tiếp không, chỉ xem phần sẽ phải bỏ thêm và phần sẽ thu về, không xem đã bỏ vào bao nhiêu | …úc quyết định chỉ xem phần sẽ bỏ thêm và phần sẽ thu về, xem… |
| mục 9 | mục 1 | Đổi câu "tôi định làm việc này" thành "mấy giờ, ở đâu, gặp tình huống gì thì làm gì" | …Việc cụ thể cần làm xem… |
| mục 9 | mục 7 | Chia việc lớn thành các việc nhỏ rồi mới ước tính thời gian và bắt tay vào làm | …,… |
| mục 9 | mục 8 | Việc không có hạn chót từ bên ngoài thì tự đặt một ngày phải xong | …,… |
| mục 10 | Chương 3, mục 1 | Tắt các thông báo không cần thiết; khi làm việc, để điện thoại ra ngoài tầm mắt | …ể điện thoại khuất tầm mắt thì đã có người đo trực tiếp, xem… |
| mục 11 | Chương 2, mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Bỏ thuốc lá cụ thể thế nào xem… |
| mục 12 | mục 1 | Đổi câu "tôi định làm việc này" thành "mấy giờ, ở đâu, gặp tình huống gì thì làm gì" | … thật sự diễn ra, hãy gắn nó vào một tình huống cố định, xem… |
| mục 13 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Nếu trì hoãn đi kèm buồn bã hay lo âu rõ rệt, làm trước theo… |
| mục 13 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử thì xem… |
| mục 13 | mục 10 | Để thứ cần dùng ngay trong tầm tay, dời thứ không muốn đụng ra xa; đừng trông vào việc cố nhịn lúc đó | …Kiểm soát kích thích xem… |
| mục 15 | Chương 3, mục 20 | Đừng coi chuyện «người khác sống thế nào» là thứ phải đọc mỗi ngày: đặt giới hạn hoặc tắt ứng dụng hay lướt đời sống bạn bè đồng trang lứa | …Xem… |
| mục 15 | Chương 3, mục 20 | Đừng coi chuyện «người khác sống thế nào» là thứ phải đọc mỗi ngày: đặt giới hạn hoặc tắt ứng dụng hay lướt đời sống bạn bè đồng trang lứa | …xem nguồn ở… |

## 05-dung-phi-tien

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Tắt hết các khoản gia hạn tự động không còn dùng, chuyển sang tự gia hạn khi đến hạn | …tắt các khoản gia hạn tự động (… |
| đầu chương | mục 3 | Mỗi năm xem lại gói cước điện thoại và internet, gói thừa thì hạ xuống; nhà mạng không cho chuyển mạng giữ số thì khiếu nại | …), xem lại gói cước điện thoại và internet (… |
| đầu chương | mục 10 | Không mua gói bảo hành mở rộng cho đồ điện tử, điện máy | …), không mua gói bảo hành mở rộng (… |
| đầu chương | mục 11 | Khi được kê đơn hoặc đi mua thuốc, hỏi có thuốc khác hãng cùng hoạt chất, cùng hàm lượng, giá rẻ hơn không | …), hỏi thuốc khác hãng cùng hoạt chất (… |
| đầu chương | mục 12 | Uống nước máy đun sôi, không đặt bình nước 20 lít quanh năm, không mua nước đóng chai | …), uống nước máy đun sôi (… |
| đầu chương | mục 19 | Tập gym thì mua theo buổi hoặc gói ngắn, trừ khi bạn đã đi đều hơn một năm | …), tập gym mua theo buổi (… |
| đầu chương | mục 21 | Chờ 24 giờ trước khi mua món đắt không cần gấp; mua online thì đọc chính sách đổi trả của sàn trước khi đặt | …), chờ 24 giờ trước khi mua món đắt (… |
| đầu chương | mục 22 | Đừng tích trữ hàng vì «giá gạch» và các đợt sale lớn | …), đừng tích trữ hàng vì giá gạch (… |
| đầu chương | mục 4 | Không mua vé số | …không mua vé số (… |
| đầu chương | mục 7 | Không tặng quà cho người livestream, không nạp tiền game, không chốt đơn theo cảm hứng | …), không tặng quà cho người livestream (… |
| đầu chương | mục 8 | Con dưới 15 tuổi tự nạp tiền game, tặng quà livestream mà bố mẹ không đồng ý thì có thể yêu cầu toà tuyên vô hiệu để đòi lại tiền; con từ 15 tuổi thì luật cho tự giao dịch | …), con dưới 15 tuổi tự nạp tiền game (… |
| đầu chương | mục 9 | Dạy con nhớ một câu: trên mạng, ai bảo con dùng điện thoại của bố mẹ để chuyển tiền, đọc mã OTP, hay dặn con giấu bố mẹ, đều là kẻ lừa đảo | …), dạy con nhớ một câu khi bị hỏi mã trên mạng (… |
| đầu chương | mục 31 | Mua vòng tay đá, ngọc, đồng hồ hàng hiệu, đồ sưu tầm thì tính là tiền đã tiêu, đừng tính là tiền để dành | …), vòng tay đá, đồng hồ hàng hiệu tính là tiền đã tiêu (… |
| đầu chương | mục 32 | Đọc đúng tên đá trên giấy kiểm định và lưu lại lời quảng cáo khi mua đá quý, ngọc, trang sức đắt tiền, nhất là qua livestream | …), đọc đúng tên đá trên giấy kiểm định (… |
| đầu chương | mục 20 | Đòi hợp đồng bằng văn bản và đọc điều khoản chấm dứt trước khi trả trước cho gói dịch vụ từ 3 tháng trở lên (phòng tập, lớp học, spa) | …đòi hợp đồng bằng văn bản khi trả trước (… |
| đầu chương | mục 27 | Mua online thì tin quy định của sàn và của luật, đừng tin lời người livestream và các «đánh giá tốt» | …), mua online thì tin quy định của sàn (… |
| đầu chương | mục 28 | Mua qua livestream gặp sự cố: yêu cầu sàn cung cấp thông tin người bán, sàn phải đưa | …), mua qua livestream gặp sự cố (… |
| đầu chương | mục 29 | Mua phải thực phẩm không an toàn: giữ lại thực phẩm, bao bì, hoá đơn trước khi khiếu nại, rồi đòi bồi thường thiệt hại thực tế | …), mua phải thực phẩm không an toàn (… |
| đầu chương | mục 30 | Mua đồ điện, đồ gia dụng lớn thì kiểm tra dấu hợp quy, xuất xứ và nhãn năng lượng trước khi mua | …), đồ điện, đồ gia dụng lớn kiểm tra dấu hợp quy (… |
| đầu chương | mục 45 | Đi tour theo đoàn mà bị đưa vào cửa hàng không có trong chương trình thì có quyền không mua, giữ hoá đơn và báo công ty lữ hành; công ty tự đổi chương trình khi chưa được khách đồng ý là vi phạm | …), đi tour bị đưa vào cửa hàng (… |
| đầu chương | mục 2 | Mỗi năm tự quyết toán thuế thu nhập cá nhân nếu bạn có khoản được giảm trừ mà nơi làm việc chưa tính | …tự quyết toán thuế thu nhập cá nhân (… |
| đầu chương | mục 18 | Tính trước số thuế giảm được khi mua bảo hiểm hưu trí tự nguyện hoặc nhân thọ để trừ thuế thu nhập cá nhân; người không phải nộp thuế thì đừng mua chỉ vì lý do này | …), bảo hiểm hưu trí tự nguyện (… |
| đầu chương | mục 41 | Không có nơi làm việc đóng bảo hiểm xã hội thì tự đóng bảo hiểm xã hội tự nguyện, ưu tiên đóng đủ 15 năm; đóng mức thấp nhất thì hưởng lương hưu khoảng 6 đến 8 năm là gỡ lại số tiền đã đóng | …), tự đóng bảo hiểm xã hội tự nguyện (… |
| đầu chương | mục 5 | Nghe «lãi cao», «cam kết giữ vốn», «chắc chắn lời» từ nơi không phải ngân hàng thì bỏ đi | …nghe «lãi cao, cam kết giữ vốn» thì bỏ đi (… |
| đầu chương | mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …), không trả tối thiểu thẻ tín dụng (… |
| đầu chương | mục 13 | Không mua bán cổ phiếu liên tục; thị trường lên xuống mạnh càng ít động tay | …), không mua bán cổ phiếu liên tục (… |
| đầu chương | mục 14 | Không vay tiền để đầu tư, không dùng đòn bẩy, không mua thứ mình không hiểu | …), không vay tiền để đầu tư (… |
| đầu chương | mục 15 | Dùng quỹ chỉ số thị trường rộng thay cho quỹ chủ động làm phần tiền giữ lâu dài | …), quỹ chỉ số thị trường rộng (… |
| đầu chương | mục 16 | Trong cùng một loại quỹ mở, chọn quỹ có tổng phí thấp hơn | …), chọn quỹ có tổng phí thấp hơn (… |
| đầu chương | mục 17 | Đừng dồn hết tiền vào một cổ phiếu, một nền tảng hay một mảnh đất | …), đừng dồn hết tiền vào một chỗ (… |
| đầu chương | mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …), quỹ dự phòng 3 đến 6 tháng chi tiêu (… |
| đầu chương | mục 26 | Trước khi trả trước nợ vay mua nhà, làm một phép so sánh thay vì làm theo cảm giác | …), trước khi trả trước nợ vay mua nhà (… |
| đầu chương | mục 33 | Cổ phiếu đang lỗ cũng bán theo quy tắc đã đặt từ trước, đừng mua thêm ở giá thấp để «bình quân giá» rồi chờ gỡ | …), cổ phiếu đang lỗ bán theo quy tắc (… |
| đầu chương | mục 40 | Đừng nạp tiền vào sàn tiền mã hoá chưa được Bộ Tài chính cấp phép, đừng theo nhóm «kèo» hay người lạ rủ mua USDT; muốn có tài sản mã hoá thì chỉ dùng tổ chức được cấp phép và coi như tiền có thể mất hết | …), đừng nạp tiền vào sàn tiền mã hoá chưa được cấp phép (… |
| đầu chương | mục 46 | Nhân viên ngân hàng mời mua sản phẩm «lãi cao hơn tiết kiệm» thì hỏi rõ ai phát hành, có phải tiền gửi không, và đọc kỹ giấy tờ trước khi ký; trái phiếu, bảo hiểm, chứng chỉ quỹ không phải tiền gửi | …), nhân viên ngân hàng mời mua sản phẩm lãi cao (… |
| đầu chương | mục 23 | Ưu tiên bảo hiểm chỉ để bảo vệ; coi phần «hoàn phí», «lãi đầu tư» trong bảo hiểm nhân thọ là phần không được bảo đảm | …ưu tiên bảo hiểm chỉ để bảo vệ (… |
| đầu chương | mục 24 | Mua thêm bảo hiểm trách nhiệm dân sự tự nguyện cho xe: bảo hiểm bắt buộc có mức trần, phần vượt nhà bạn tự trả | …), bảo hiểm trách nhiệm dân sự tự nguyện cho xe (… |
| đầu chương | mục 34 | Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi; tổn thất nhỏ thì để quỹ dự phòng lo | …), chỉ mua bảo hiểm cho tổn thất không gánh nổi (… |
| đầu chương | mục 35 | Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm tử kỳ cho người kiếm tiền trước, đừng mua cho con trước | …), bảo hiểm tử kỳ cho người kiếm tiền (… |
| đầu chương | mục 36 | Đã ký hợp đồng bảo hiểm trên 1 năm rồi đổi ý thì huỷ trong 21 ngày cân nhắc, được hoàn phí đã đóng sau khi trừ chi phí hợp lý | …), huỷ hợp đồng trong 21 ngày (… |
| đầu chương | mục 37 | Vay ngân hàng không bắt buộc phải mua bảo hiểm; trước khi ký ở quầy, xem kỹ giấy tờ là sổ tiết kiệm hay hợp đồng bảo hiểm | …), vay ngân hàng không bắt buộc mua bảo hiểm (… |
| đầu chương | mục 38 | Bị tư vấn sai khi mua bảo hiểm thì tự khiếu nại với công ty bảo hiểm; đừng trả tiền cho «dịch vụ lấy lại tiền bảo hiểm», đừng nghe đại lý xúi huỷ hợp đồng cũ để mua cái mới | …), bị tư vấn sai thì tự khiếu nại (… |
| đầu chương | mục 39 | Ghi tên người thụ hưởng cụ thể trên hợp đồng bảo hiểm và cho người nhà biết có hợp đồng; khi có chuyện, nộp hồ sơ đòi tiền trong 1 năm | …), ghi tên người thụ hưởng cụ thể (… |
| đầu chương | mục 42 | Nhận xe mới thì kiểm tra xe tại chỗ, giữ hoá đơn, sổ bảo hành và mọi phiếu sửa chữa; cùng một lỗi đã bảo hành từ 3 lần mà vẫn hỏng thì đòi đổi xe hoặc trả lại tiền | …nhận xe mới thì kiểm tra tại chỗ (… |
| đầu chương | mục 43 | Mua xe cũ ở salon thì đưa xe đi kiểm tra độc lập trước khi trả tiền, ghi vào hợp đồng «không phải xe tai nạn, xe ngập nước»; bị giấu tình trạng thì đòi trả xe, lấy lại tiền | …), mua xe cũ ở salon (… |
| đầu chương | mục 44 | Mua xe ở đại lý thì đòi bảng giá và mọi khoản phí ghi rõ trên hợp đồng; không phải mua phụ kiện, bảo hiểm, gói vay mà mình không muốn để được mua xe | …), mua xe ở đại lý đòi bảng giá và mọi khoản phí (… |
| mục 1 | Chương 26, mục 12 | Bán gói hội viên tự gia hạn thì báo người dùng ít nhất 7 ngày làm việc trước mỗi lần hết hạn và để người dùng huỷ bất kỳ lúc nào | … làm trang web bán gói hội viên phải nhắc khách thế nào, xem… |
| mục 5 | Chương 12, mục 25 | Gọi vốn làm ăn thì chỉ nói chuyện trực tiếp với người quen; không đăng lên mạng xã hội, lên nhóm để rủ người lạ góp tiền và hứa trả gốc cộng lãi | … kinh doanh mà muốn vay tiền, rủ người góp vốn, lằn ranh xem… |
| mục 6 | Chương 7, mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …Vay ngoài thì tránh vay nặng lãi, xem… |
| mục 6 | Chương 7, mục 22 | Thẻ tín dụng, khoản vay qua app đã không trả nổi thì tự gọi tổng đài chính thức xin cơ cấu lại thời hạn trả nợ; đừng vay mới trả cũ, đừng trả tiền cho dịch vụ «xoá nợ xấu», «làm đẹp CIC» | …Đã không trả nổi thì xem… |
| mục 6 | mục 44 | Mua xe ở đại lý thì đòi bảng giá và mọi khoản phí ghi rõ trên hợp đồng; không phải mua phụ kiện, bảo hiểm, gói vay mà mình không muốn để được mua xe | …Tiền cửa hàng thu thêm khi làm hồ sơ vay mua xe, xem… |
| mục 7 | mục 8 | Con dưới 15 tuổi tự nạp tiền game, tặng quà livestream mà bố mẹ không đồng ý thì có thể yêu cầu toà tuyên vô hiệu để đòi lại tiền; con từ 15 tuổi thì luật cho tự giao dịch | …uật chỉ cho cha mẹ đòi lại một số khoản con nhỏ tự tiêu, xem… |
| mục 7 | Chương 10, mục 22 | Vợ hoặc chồng lén lấy tiền chung đem cho người ngoài hay tặng quà cho người livestream số tiền lớn: chưa ly hôn vẫn có thể yêu cầu toà chia tài sản chung, ly hôn thì toà tính lỗi khi chia | …ng lấy tiền chung tặng quà người livestream số tiền lớn, xem… |
| mục 8 | mục 7 | Không tặng quà cho người livestream, không nạp tiền game, không chốt đơn theo cảm hứng | …Người lớn tự nạp tiền, tặng quà thì xem… |
| mục 9 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Tiền bị kẻ gian lừa thì phải báo công an ngay, xem… |
| mục 9 | Chương 8, mục 3 | Nhớ quy tắc «6 không» chống lừa đảo: không đưa thông tin, không bấm đường link lạ, không chuyển tiền trước; cơ quan nhà nước không điều tra qua điện thoại | …Các quy tắc chống lừa đảo cho người lớn xem… |
| mục 9 | Chương 8, mục 4 | Thấy mặt trong video, nghe giọng trong điện thoại chưa phải là đã xác minh; hễ dính đến chuyển tiền thì cúp máy, gọi lại bằng số cũ đã lưu trong danh bạ | …và… |
| mục 9 | Chương 8, mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Bị nhờ đọc mã xác thực hộ người khác, xem… |
| mục 9 | mục 8 | Con dưới 15 tuổi tự nạp tiền game, tặng quà livestream mà bố mẹ không đồng ý thì có thể yêu cầu toà tuyên vô hiệu để đòi lại tiền; con từ 15 tuổi thì luật cho tự giao dịch | …Cần tách với… |
| mục 11 | Chương 16, mục 3 | Tái khám đúng khoảng cách bác sĩ hẹn, ghi kết quả mỗi lần vào cùng một cuốn sổ, mang kết quả cũ khi đi khám nơi khác | …c khác hãng thì ghi lại các chỉ số sau mỗi lần đo để so, xem… |
| mục 14 | mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …ẻ tín dụng để đầu tư cũng là dùng đòn bẩy, lãi của chúng xem… |
| mục 16 | mục 15 | Dùng quỹ chỉ số thị trường rộng thay cho quỹ chủ động làm phần tiền giữ lâu dài | …Quỹ chỉ số xem… |
| mục 17 | mục 15 | Dùng quỹ chỉ số thị trường rộng thay cho quỹ chủ động làm phần tiền giữ lâu dài | …hỉ số thị trường rộng là một cách chia tiền đỡ tốn công, xem… |
| mục 18 | mục 23 | Ưu tiên bảo hiểm chỉ để bảo vệ; coi phần «hoàn phí», «lãi đầu tư» trong bảo hiểm nhân thọ là phần không được bảo đảm | …Bảo hiểm có phần đầu tư thì phí và rủi ro xem… |
| mục 18 | mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Đừng dùng quỹ dự phòng để đóng, xem… |
| mục 19 | mục 20 | Đòi hợp đồng bằng văn bản và đọc điều khoản chấm dứt trước khi trả trước cho gói dịch vụ từ 3 tháng trở lên (phòng tập, lớp học, spa) | …Đã trả trước gói dài thì đọc… |
| mục 20 | mục 19 | Tập gym thì mua theo buổi hoặc gói ngắn, trừ khi bạn đã đi đều hơn một năm | …Vì vậy cách chắc nhất vẫn là nạp ít, theo… |
| mục 23 | mục 38 | Bị tư vấn sai khi mua bảo hiểm thì tự khiếu nại với công ty bảo hiểm; đừng trả tiền cho «dịch vụ lấy lại tiền bảo hiểm», đừng nghe đại lý xúi huỷ hợp đồng cũ để mua cái mới | …Muốn huỷ hợp đồng thì đọc… |
| mục 25 | mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …Lãi vay tiêu dùng và thẻ tín dụng tính theo năm xem… |
| mục 25 | mục 18 | Tính trước số thuế giảm được khi mua bảo hiểm hưu trí tự nguyện hoặc nhân thọ để trừ thuế thu nhập cá nhân; người không phải nộp thuế thì đừng mua chỉ vì lý do này | …để đóng bảo hiểm hưu trí hay bảo hiểm có phần tiết kiệm, xem… |
| mục 26 | mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Dù chọn bên nào, giữ đủ quỹ dự phòng trước, xem… |
| mục 27 | Chương 8, mục 21 | Mua online bị lừa, mua đồ cũ bị lừa: báo sàn trước, báo công an sau; mua của người kinh doanh dưới 100 triệu đồng thì kiện theo thủ tục rút gọn | …Bị lừa chuyển khoản khi mua bán online xem… |
| mục 27 | mục 20 | Đòi hợp đồng bằng văn bản và đọc điều khoản chấm dứt trước khi trả trước cho gói dịch vụ từ 3 tháng trở lên (phòng tập, lớp học, spa) | …thủ tục, thời hạn và phí luật sư xem… |
| mục 27 | mục 21 | Chờ 24 giờ trước khi mua món đắt không cần gấp; mua online thì đọc chính sách đổi trả của sàn trước khi đặt | …Trả hàng xem… |
| mục 28 | mục 20 | Đòi hợp đồng bằng văn bản và đọc điều khoản chấm dứt trước khi trả trước cho gói dịch vụ từ 3 tháng trở lên (phòng tập, lớp học, spa) | …thủ tục xem… |
| mục 28 | mục 27 | Mua online thì tin quy định của sàn và của luật, đừng tin lời người livestream và các «đánh giá tốt» | …Không được hoàn tiền trên sàn thì đọc… |
| mục 29 | Chương 12, mục 8 | Làm thực phẩm để bán thì trước tiên xem cần giấy phép gì: cơ sở sản xuất, quán ăn phải có giấy chứng nhận đủ điều kiện an toàn thực phẩm, còn bán nhỏ lẻ, thức ăn đường phố, hàng bao gói sẵn thì không phải xin nhưng vẫn phải giữ đủ điều kiện | …Tự làm thực phẩm để bán xem… |
| mục 29 | Chương 12, mục 10 | Bán thực phẩm thường hay thực phẩm bảo vệ sức khoẻ thì không quảng cáo là chữa bệnh, không mượn hình bác sĩ, bệnh viện hay thư cảm ơn của người bệnh | …và… |
| mục 29 | mục 20 | Đòi hợp đồng bằng văn bản và đọc điều khoản chấm dứt trước khi trả trước cho gói dịch vụ từ 3 tháng trở lên (phòng tập, lớp học, spa) | …thủ tục và phí luật sư xem… |
| mục 30 | mục 27 | Mua online thì tin quy định của sàn và của luật, đừng tin lời người livestream và các «đánh giá tốt» | …Mua trên sàn xem… |
| mục 31 | mục 32 | Đọc đúng tên đá trên giấy kiểm định và lưu lại lời quảng cáo khi mua đá quý, ngọc, trang sức đắt tiền, nhất là qua livestream | …Kiểm tra đá thật giả xem… |
| mục 32 | mục 28 | Mua qua livestream gặp sự cố: yêu cầu sàn cung cấp thông tin người bán, sàn phải đưa | …Livestream gặp sự cố xem… |
| mục 33 | mục 13 | Không mua bán cổ phiếu liên tục; thị trường lên xuống mạnh càng ít động tay | …… |
| mục 33 | mục 17 | Đừng dồn hết tiền vào một cổ phiếu, một nền tảng hay một mảnh đất | …Thực tế nó làm số tiền bạn dồn vào một mã tăng lên, xem… |
| mục 34 | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Bảo hiểm y tế xem… |
| mục 34 | Chương 7, mục 19 | Trước khi đổ bệnh nặng, giữ bảo hiểm y tế rồi mới tính mua thêm bảo hiểm sức khỏe thương mại; đọc kỹ điều khoản tái tục và khai thật bệnh đang có | …và… |
| mục 34 | Chương 21, mục 4 | Đi nước ngoài thì mua bảo hiểm du lịch có chi phí y tế và vận chuyển cấp cứu, đừng chỉ mua bảo hiểm trễ chuyến bay | …Ra nước ngoài xem… |
| mục 34 | mục 24 | Mua thêm bảo hiểm trách nhiệm dân sự tự nguyện cho xe: bảo hiểm bắt buộc có mức trần, phần vượt nhà bạn tự trả | …Có xe thì xem… |
| mục 34 | mục 35 | Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm tử kỳ cho người kiếm tiền trước, đừng mua cho con trước | …Nhà có người sống nhờ thu nhập của bạn thì xem… |
| mục 34 | mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Tổn thất nhỏ dựa vào đâu, xem… |
| mục 37 | mục 36 | Đã ký hợp đồng bảo hiểm trên 1 năm rồi đổi ý thì huỷ trong 21 ngày cân nhắc, được hoàn phí đã đóng sau khi trừ chi phí hợp lý | …Đã lỡ ký thì huỷ trong 21 ngày, xem… |
| mục 37 | mục 38 | Bị tư vấn sai khi mua bảo hiểm thì tự khiếu nại với công ty bảo hiểm; đừng trả tiền cho «dịch vụ lấy lại tiền bảo hiểm», đừng nghe đại lý xúi huỷ hợp đồng cũ để mua cái mới | …Bị tư vấn sai thì khiếu nại ra sao, xem… |
| mục 37 | mục 46 | Nhân viên ngân hàng mời mua sản phẩm «lãi cao hơn tiết kiệm» thì hỏi rõ ai phát hành, có phải tiền gửi không, và đọc kỹ giấy tờ trước khi ký; trái phiếu, bảo hiểm, chứng chỉ quỹ không phải tiền gửi | …Nhân viên mời mua sản phẩm đầu tư khác, xem… |
| mục 38 | Chương 7, mục 22 | Thẻ tín dụng, khoản vay qua app đã không trả nổi thì tự gọi tổng đài chính thức xin cơ cấu lại thời hạn trả nợ; đừng vay mới trả cũ, đừng trả tiền cho dịch vụ «xoá nợ xấu», «làm đẹp CIC» | …h vụ «xoá nợ», «giảm lãi» cho thẻ tín dụng là cùng kiểu, xem… |
| mục 38 | mục 36 | Đã ký hợp đồng bảo hiểm trên 1 năm rồi đổi ý thì huỷ trong 21 ngày cân nhắc, được hoàn phí đã đóng sau khi trừ chi phí hợp lý | …ó đóng phí thì hỏi công ty về thời gian gia hạn 60 ngày, xem… |
| mục 39 | Chương 25, mục 6 | Tiền của người mất nằm ở nhiều nơi thì lần lượt đi nhận tiền: trợ cấp mai táng 25,3 triệu đồng và tiền tuất của bảo hiểm xã hội, hỗ trợ mai táng nếu người mất hưởng trợ cấp xã hội; nộp hồ sơ trong 90 ngày | …Khi người thân mất, đi nhận các khoản tiền ở từng nơi, xem… |
| mục 39 | Chương 29, mục 13 | Đừng coi cái chết là cách trả nợ: tự tử trong 2 năm đầu thì bảo hiểm nhân thọ không trả, không được tính là tai nạn lao động, nợ vẫn trừ vào di sản trước | …Lấy cái chết để trả nợ là đường không đi được, xem… |
| mục 40 | Chương 9, mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …hộ người khác là chuyện khác và có thể bị xử lý hình sự, xem… |
| mục 40 | mục 5 | Nghe «lãi cao», «cam kết giữ vốn», «chắc chắn lời» từ nơi không phải ngân hàng thì bỏ đi | …Lời mời «lãi cao», «bảo đảm có lời» nhận ra thế nào, xem… |
| mục 41 | Chương 7, mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …ỉ việc ở công ty có bảo hiểm bắt buộc, nối tiếp thế nào, xem… |
| mục 41 | Chương 19, mục 18 | Đổi chỗ làm, chuyển sang tỉnh khác thì báo nơi làm mới số sổ bảo hiểm xã hội cũ để đóng tiếp, không cần làm thủ tục chuyển bảo hiểm xã hội; xem lại quá trình đóng trên VssID | …Đổi chỗ làm, đổi tỉnh, xem… |
| mục 41 | Chương 31, mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Không đóng nổi mức thấp nhất, xem… |
| mục 42 | mục 43 | Mua xe cũ ở salon thì đưa xe đi kiểm tra độc lập trước khi trả tiền, ghi vào hợp đồng «không phải xe tai nạn, xe ngập nước»; bị giấu tình trạng thì đòi trả xe, lấy lại tiền | …Mua xe cũ ở salon, xem… |
| mục 43 | mục 42 | Nhận xe mới thì kiểm tra xe tại chỗ, giữ hoá đơn, sổ bảo hành và mọi phiếu sửa chữa; cùng một lỗi đã bảo hành từ 3 lần mà vẫn hỏng thì đòi đổi xe hoặc trả lại tiền | …Xe còn trong thời hạn bảo hành của hãng, xem… |
| mục 43 | mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …Vay mua xe so sánh thế nào, xem… |
| mục 44 | Chương 8, mục 21 | Mua online bị lừa, mua đồ cũ bị lừa: báo sàn trước, báo công an sau; mua của người kinh doanh dưới 100 triệu đồng thì kiện theo thủ tục rút gọn | …Khoản nhỏ mà muốn kiện, thủ tục kiện số tiền nhỏ xem… |
| mục 44 | mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …Phí vay mua xe phải tính gộp vào lãi suất năm để so, xem… |
| mục 45 | Chương 17, mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …bị rủ đi tour «0 đồng» kèm bán hàng, chiêu lừa người già xem… |
| mục 46 | Chương 17, mục 3 | Để tiền của cha mẹ ở một tài khoản riêng; khoản chi lớn thì phải có hai người cùng biết | …người già, khoản chi lớn nên có hai người cùng xác nhận, xem… |
| mục 46 | mục 5 | Nghe «lãi cao», «cam kết giữ vốn», «chắc chắn lời» từ nơi không phải ngân hàng thì bỏ đi | …Lãi cao bất thường, xem… |
| mục 46 | mục 37 | Vay ngân hàng không bắt buộc phải mua bảo hiểm; trước khi ký ở quầy, xem kỹ giấy tờ là sổ tiết kiệm hay hợp đồng bảo hiểm | …Tờ giấy ký ở quầy là sổ tiết kiệm hay hợp đồng bảo hiểm, xem… |

## 06-danh-sach-nguoc

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Đừng uống vitamin tổng hợp để sống lâu hay để phòng bệnh tim mạch | …vitamin tổng hợp (… |
| đầu chương | mục 2 | Đừng uống dầu cá loại thường để phòng bệnh tim mạch | …), dầu cá loại thường (… |
| đầu chương | mục 3 | Người không thiếu vitamin D thì đừng uống bổ sung vitamin D để sống lâu | …), uống bổ sung vitamin D (… |
| đầu chương | mục 4 | Đừng uống viên chống oxy hoá (beta-caroten, vitamin E, vitamin A) để phòng ung thư | …), viên chống oxy hoá để phòng ung thư (… |
| đầu chương | mục 5 | Đừng trông vào glucosamine hay chondroitin để chữa thoái hoá khớp gối | …), glucosamine chữa thoái hoá khớp gối (… |
| đầu chương | mục 6 | Đừng uống vitamin C để phòng cảm lạnh | …), vitamin C phòng cảm lạnh (… |
| đầu chương | mục 10 | Đừng bỏ nhiều tiền mua thực phẩm chức năng, cao bổ, đồ bổ để "bồi bổ cơ thể" | …), bỏ nhiều tiền mua thực phẩm chức năng (… |
| đầu chương | mục 11 | Ruột không có vấn đề thì đừng uống men vi sinh dài ngày | …), uống men vi sinh dài ngày (… |
| đầu chương | mục 13 | Đừng mua sản phẩm thải độc, thanh lọc ruột, enzyme, nước kiềm | …), sản phẩm thải độc, thanh lọc ruột (… |
| đầu chương | mục 30 | Gãy xương rồi thì đừng trông vào uống thật nhiều canxi hay ăn nước hầm xương để xương mau liền | …), uống thật nhiều canxi sau gãy xương (… |
| đầu chương | mục 34 | Đừng trông vào melatonin để chữa mất ngủ kéo dài; trung bình nó chỉ giúp ngủ sớm hơn khoảng 7 phút, hãy làm liệu pháp nhận thức hành vi cho mất ngủ trước | …), melatonin chữa mất ngủ kéo dài (… |
| đầu chương | mục 7 | Không có triệu chứng thì đừng chụp PET-CT toàn thân hay làm gói xét nghiệm chất chỉ điểm ung thư | …chụp PET-CT toàn thân (… |
| đầu chương | mục 18 | Đừng tự bỏ tiền mua gói khám sức khoẻ tổng quát để phòng bệnh; làm những xét nghiệm sàng lọc có bằng chứng theo tuổi và giới | …), gói khám sức khoẻ tổng quát (… |
| đầu chương | mục 19 | Đi khám thấy axit uric cao nhưng chưa từng bị gút, chưa từng đau thì đừng bắt đầu uống thuốc hạ axit uric | …), axit uric cao nhưng chưa từng bị gút (… |
| đầu chương | mục 20 | Đi khám thấy sỏi túi mật nhưng chưa từng đau thì đừng mổ cắt túi mật để phòng trước | …), sỏi túi mật chưa từng đau (… |
| đầu chương | mục 21 | Đừng kiêng canxi để phòng sỏi thận | …), kiêng canxi để phòng sỏi thận (… |
| đầu chương | mục 33 | Người trung niên, cao tuổi đau gối do thoái hoá (thoái hoá khớp gối, rách sụn chêm do thoái hoá) thì đừng vội mổ nội soi cắt lọc, rửa khớp hay cắt sụn chêm; trước hết giảm cân, tập cơ đùi | …), đau gối do thoái hoá thì đừng nội soi khớp (… |
| đầu chương | mục 8 | Đừng trông vào vòng đeo tay, đồng hồ đếm bước để giảm cân | …vòng đeo tay đếm bước để giảm cân (… |
| đầu chương | mục 9 | Đừng trả giá cao mua thực phẩm hữu cơ chỉ vì nghĩ nó "tốt cho sức khoẻ hơn" | …), thực phẩm hữu cơ (… |
| đầu chương | mục 12 | Đừng ép mình tắm nước lạnh để "tăng sức đề kháng" | …), tắm nước lạnh để tăng sức đề kháng (… |
| đầu chương | mục 14 | Đừng ép mình uống cho đủ "mỗi ngày 8 cốc nước" | …), uống cho đủ mỗi ngày 8 cốc nước (… |
| đầu chương | mục 16 | Đừng mua kính chống ánh sáng xanh để "bảo vệ mắt", cũng đừng tin "nhìn màn hình vài tháng là hỏng mắt"; nhưng mắt căng đau, đỏ thì phải đi cấp cứu | …), kính chống ánh sáng xanh (… |
| đầu chương | mục 17 | Đừng coi hiến máu là cách giữ sức khoẻ: chuyện "thải độc, giảm mỡ máu, phòng nhồi máu cơ tim" không có thử nghiệm ngẫu nhiên ủng hộ, còn hiến quá dày thì thật sự dễ thiếu sắt | …), coi hiến máu là cách giữ sức khoẻ (… |
| đầu chương | mục 26 | Đừng trông vào ăn sáng hay nhịn ăn gián đoạn 16:8 để giữ cân; giờ ăn thì chọn giờ bạn duy trì được lâu dài | …), ăn sáng hay nhịn ăn gián đoạn để giữ cân (… |
| đầu chương | mục 29 | Đừng trông vào «tư thế bê vác đúng» hay lớp tập huấn bê vác để chống đau lưng; thứ cần giảm là khối lượng và số lần bê, và tập thể dục đều | …), tư thế bê vác đúng để chống đau lưng (… |
| đầu chương | mục 35 | Đừng đòi truyền dịch khi bị cảm, sốt thông thường; mệt thì cũng đừng gọi người đến nhà truyền nước, truyền đạm «cho khoẻ» | …), đòi truyền dịch khi bị cảm, sốt (… |
| đầu chương | mục 37 | Khi có tin sự cố hạt nhân, đừng tranh mua muối i-ốt, đừng tự uống viên i-ốt; i-ốt trong muối không đủ chống phóng xạ, viên i-ốt chỉ uống khi cơ quan y tế yêu cầu | …), tranh mua muối i-ốt khi có tin sự cố hạt nhân (… |
| đầu chương | mục 15 | Đừng bỏ tiền xem bói, xem tarot, xem cung hoàng đạo để quyết định việc lớn | …xem bói, xem tarot (… |
| đầu chương | mục 22 | Đừng mua đá phong thuỷ, vòng tay, tỳ hưu và các vật tương tự để "đổi vận", "chiêu tài", "dưỡng người" | …), đá phong thuỷ, tỳ hưu (… |
| đầu chương | mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …), mua sắm để cải thiện tâm trạng (… |
| đầu chương | mục 24 | Đừng chi thêm tiền đổi nhà, đổi xe, đổi nhóm bạn chỉ để "nhích lên một bậc trong nhóm người xung quanh" | …), đổi nhà, đổi xe để nhích lên một bậc (… |
| đầu chương | mục 32 | Đừng vì «người ta chết lúc nào không biết, tiêu hết cho sướng» mà không để dành; người Việt Nam 30 tuổi gần chín phần mười sống đến 60 tuổi | …), tiêu hết vì «người ta chết lúc nào không biết» (… |
| đầu chương | mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …), tích trữ đồ ngày tận thế (… |
| đầu chương | mục 25 | Đừng tin "ý chí giống cơ bắp, dùng một lúc là cạn" | …ý chí giống cơ bắp (… |
| đầu chương | mục 27 | Đừng tin «thủ dâm hại sức khoẻ», «phải cai mới khá lên»; điều cần xem là việc đó có làm bạn mất ngủ, bỏ việc, hỏng quan hệ không | …), thủ dâm hại sức khoẻ (… |
| đầu chương | mục 28 | Đừng bỏ tiền «chữa đồng tính», đừng đưa người nhà đi «chữa», đi cúng để «đổi» xu hướng tính dục | …), chữa đồng tính (… |
| đầu chương | mục 31 | Đừng dựa vào chatbot AI để tự phán đoán bệnh hay chuyện pháp luật; trước khi đi khám, kiện tụng hay tiêu khoản tiền lớn, tìm văn bản gốc mà nó dựa vào để kiểm lại | …dựa vào chatbot AI để tự phán đoán bệnh (… |
| mục 1 | Chương 27, mục 1 | Định có thai thì uống mỗi ngày 0,4 mg axit folic, bắt đầu ít nhất 1 tháng trước khi có thai | …Axit folic khi chuẩn bị mang thai xem… |
| mục 3 | Chương 20, mục 16 | Cho trẻ uống 400 đơn vị vitamin D mỗi ngày từ khi mới sinh, nhất là trẻ bú mẹ | …Trẻ sơ sinh bổ sung thế nào xem… |
| mục 5 | mục 33 | Người trung niên, cao tuổi đau gối do thoái hoá (thoái hoá khớp gối, rách sụn chêm do thoái hoá) thì đừng vội mổ nội soi cắt lọc, rửa khớp hay cắt sụn chêm; trước hết giảm cân, tập cơ đùi | … chứng cho thoái hoá khớp gối là giảm cân và tập cơ đùi, xem… |
| mục 7 | Chương 1, mục 17 | Phụ nữ 40 đến 70 tuổi đi sàng lọc ung thư vú; chụp X-quang tuyến vú 1 đến 2 năm một lần | …ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 7 | Chương 1, mục 18 | Phụ nữ từ 30 tuổi đi sàng lọc ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 7 | Chương 1, mục 19 | Từ 45 đến 50 tuổi, sàng lọc ung thư đại trực tràng bằng xét nghiệm tìm máu ẩn trong phân hoặc nội soi đại tràng | …ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 7 | Chương 1, mục 24 | Người hút thuốc nặng chụp CT ngực liều thấp mỗi năm một lần | …Người hút thuốc nặng chụp CT ngực liều thấp xem… |
| mục 8 | Chương 2, mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …Bản thân vận động thì có hiệu quả, xem… |
| mục 9 | Chương 2, mục 27 | Mỗi ngày ăn đủ 5 phần (khoảng 400 g) rau và trái cây | …thì có lợi, hữu cơ hay không không làm thay đổi điều đó, xem… |
| mục 10 | mục 1 | Đừng uống vitamin tổng hợp để sống lâu hay để phòng bệnh tim mạch | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 2 | Đừng uống dầu cá loại thường để phòng bệnh tim mạch | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 3 | Người không thiếu vitamin D thì đừng uống bổ sung vitamin D để sống lâu | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 4 | Đừng uống viên chống oxy hoá (beta-caroten, vitamin E, vitamin A) để phòng ung thư | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 5 | Đừng trông vào glucosamine hay chondroitin để chữa thoái hoá khớp gối | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 6 | Đừng uống vitamin C để phòng cảm lạnh | …ư vitamin tổng hợp, dầu cá, vitamin D đã được xét từng thứ ở… |
| mục 10 | mục 1 | Đừng uống vitamin tổng hợp để sống lâu hay để phòng bệnh tim mạch | …Lý do nằm ở… |
| mục 10 | mục 2 | Đừng uống dầu cá loại thường để phòng bệnh tim mạch | …Lý do nằm ở… |
| mục 10 | mục 3 | Người không thiếu vitamin D thì đừng uống bổ sung vitamin D để sống lâu | …Lý do nằm ở… |
| mục 10 | mục 4 | Đừng uống viên chống oxy hoá (beta-caroten, vitamin E, vitamin A) để phòng ung thư | …Lý do nằm ở… |
| mục 10 | mục 5 | Đừng trông vào glucosamine hay chondroitin để chữa thoái hoá khớp gối | …Lý do nằm ở… |
| mục 10 | mục 6 | Đừng uống vitamin C để phòng cảm lạnh | …Lý do nằm ở… |
| mục 10 | Chương 1, mục 20 | Người có bệnh tim mạch và người cao tuổi tiêm vắc xin cúm mỗi năm | …vắc xin cúm xem… |
| mục 10 | Chương 1, mục 21 | Từ 50 tuổi, tiêm vắc xin zona (giời leo) loại tái tổ hợp | …, zona xem… |
| mục 10 | Chương 1, mục 22 | Từ 65 tuổi, tiêm vắc xin phế cầu | …, phế cầu xem… |
| mục 10 | Chương 1, mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …Mua máy đo huyết áp và nhắc uống thuốc đều xem… |
| mục 10 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …Sửa nhà tắm, cầu thang và tập thăng bằng xem… |
| mục 10 | Chương 1, mục 17 | Phụ nữ 40 đến 70 tuổi đi sàng lọc ung thư vú; chụp X-quang tuyến vú 1 đến 2 năm một lần | …Sàng lọc ung thư đúng tuổi xem… |
| mục 10 | Chương 1, mục 18 | Phụ nữ từ 30 tuổi đi sàng lọc ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …Sàng lọc ung thư đúng tuổi xem… |
| mục 10 | Chương 1, mục 19 | Từ 45 đến 50 tuổi, sàng lọc ung thư đại trực tràng bằng xét nghiệm tìm máu ẩn trong phân hoặc nội soi đại tràng | …Sàng lọc ung thư đúng tuổi xem… |
| mục 10 | Chương 17, mục 7 | Nhà có người nằm liệt giường lâu ngày, coi loét do tì đè là kẻ thù số một: dùng đệm hơi chống loét chạy điện, trở mình định giờ, mỗi ngày xem một lượt các chỗ xương nhô | …Người già nằm liệt lâu ngày xem… |
| mục 10 | Chương 17, mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …i thứ cần chặn là "đầu tư dưỡng lão" bắt nộp tiền trước, xem… |
| mục 14 | Chương 16, mục 8 | Đã từng bị sỏi thận thì uống nước để mỗi ngày đạt 2,5–3 lít, ăn muối dưới 6 gam | …Người từng bị sỏi thận cần uống nhiều, xem… |
| mục 16 | Chương 19, mục 10 | Bụi phổi, điếc do tiếng ồn không chữa khỏi được: đòi công ty cấp đủ khẩu trang chống bụi, nút tai, kính bảo hộ miễn phí; thấy rõ nguy cơ tai nạn đe doạ tính mạng thì được dừng việc, báo ngay quản lý, mà vẫn được trả lương | …àn, mặt nạ hàn chứ không phải tròng chống ánh sáng xanh, xem… |
| mục 16 | Chương 13, mục 6 | Một mắt căng đau, đỏ, nhìn đèn thấy quầng cầu vồng, kèm đau đầu buồn nôn: đi cấp cứu mắt ngay trong ngày | …thần kinh thị giác, phải đi cấp cứu mắt ngay trong ngày, xem… |
| mục 16 | Chương 30, mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …Trẻ em phòng cận thị xem… |
| mục 16 | Chương 30, mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …,… |
| mục 16 | Chương 30, mục 9 | Không mua sản phẩm, dịch vụ quảng cáo «chữa khỏi cận thị», «giảm độ cận», «phục hồi thị lực» | …và… |
| mục 18 | Chương 1, mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …huyết áp, đường huyết, viêm gan B xem… |
| mục 18 | Chương 1, mục 8 | Từ 45 tuổi, hoặc thừa cân (BMI từ 23) kèm một yếu tố nguy cơ, đi xét nghiệm đường huyết; bình thường thì 1 đến 3 năm làm lại | …,… |
| mục 18 | Chương 1, mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …và… |
| mục 18 | Chương 1, mục 17 | Phụ nữ 40 đến 70 tuổi đi sàng lọc ung thư vú; chụp X-quang tuyến vú 1 đến 2 năm một lần | …Ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 18 | Chương 1, mục 18 | Phụ nữ từ 30 tuổi đi sàng lọc ung thư cổ tử cung, ưu tiên xét nghiệm HPV | …Ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 18 | Chương 1, mục 19 | Từ 45 đến 50 tuổi, sàng lọc ung thư đại trực tràng bằng xét nghiệm tìm máu ẩn trong phân hoặc nội soi đại tràng | …Ung thư vú, cổ tử cung, đại trực tràng xem… |
| mục 18 | Chương 1, mục 23 | Xét nghiệm vi khuẩn Helicobacter pylori (HP), dương tính thì điều trị diệt khuẩn | …Vi khuẩn HP và CT ngực liều thấp xem… |
| mục 18 | Chương 1, mục 24 | Người hút thuốc nặng chụp CT ngực liều thấp mỗi năm một lần | …và… |
| mục 18 | Chương 1, mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …Phụ nữ từ 65 tuổi đo mật độ xương xem… |
| mục 18 | Chương 1, mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …Từng có hành vi nguy cơ cao thì xem… |
| mục 18 | mục 7 | Không có triệu chứng thì đừng chụp PET-CT toàn thân hay làm gói xét nghiệm chất chỉ điểm ung thư | …rong các gói là chất chỉ điểm ung thư và chụp toàn thân, xem… |
| mục 18 | mục 19 | Đi khám thấy axit uric cao nhưng chưa từng bị gút, chưa từng đau thì đừng bắt đầu uống thuốc hạ axit uric | …cao mà chưa từng đau, hoặc sỏi túi mật mà chưa từng đau, xem… |
| mục 18 | mục 20 | Đi khám thấy sỏi túi mật nhưng chưa từng đau thì đừng mổ cắt túi mật để phòng trước | …và… |
| mục 19 | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Chi tiết xem… |
| mục 19 | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Nếu thật sự phải bắt đầu, xét nghiệm gen này trước, xem… |
| mục 21 | Chương 16, mục 8 | Đã từng bị sỏi thận thì uống nước để mỗi ngày đạt 2,5–3 lít, ăn muối dưới 6 gam | …Uống nhiều nước xem… |
| mục 22 | Chương 5, mục 31 | Mua vòng tay đá, ngọc, đồng hồ hàng hiệu, đồ sưu tầm thì tính là tiền đã tiêu, đừng tính là tiền để dành | …i đồ trang sức, đá quý là khoản đầu tư vì sao không lời, xem… |
| mục 22 | mục 15 | Đừng bỏ tiền xem bói, xem tarot, xem cung hoàng đạo để quyết định việc lớn | …Bỏ tiền xem bói xem… |
| mục 23 | mục 24 | Đừng chi thêm tiền đổi nhà, đổi xe, đổi nhóm bạn chỉ để "nhích lên một bậc trong nhóm người xung quanh" | …Khoản chi thêm để "hơn người khác một bậc" xem… |
| mục 24 | Chương 4, mục 18 | Khi chọn chỗ ở, đặt thời gian đi làm lên hàng đầu, rút ngắn thời gian đi một chiều | …Chọn chỗ ở nên ưu tiên gì xem… |
| mục 24 | Chương 3, mục 20 | Đừng coi chuyện «người khác sống thế nào» là thứ phải đọc mỗi ngày: đặt giới hạn hoặc tắt ứng dụng hay lướt đời sống bạn bè đồng trang lứa | …Hay so mình với người khác trên mạng xem… |
| mục 24 | mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …Lợi ích ghi mức "trung bình", theo cùng cách tính với… |
| mục 24 | mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …Mua sắm để điều chỉnh cảm xúc xem… |
| mục 25 | Chương 4, mục 10 | Để thứ cần dùng ngay trong tầm tay, dời thứ không muốn đụng ra xa; đừng trông vào việc cố nhịn lúc đó | …hiên ủng hộ là sửa môi trường và sửa cách viết kế hoạch, xem… |
| mục 25 | Chương 4, mục 1 | Đổi câu "tôi định làm việc này" thành "mấy giờ, ở đâu, gặp tình huống gì thì làm gì" | …và… |
| mục 26 | Chương 1, mục 23 | Xét nghiệm vi khuẩn Helicobacter pylori (HP), dương tính thì điều trị diệt khuẩn | …Xét nghiệm cần làm xem… |
| mục 26 | Chương 2, mục 27 | Mỗi ngày ăn đủ 5 phần (khoảng 400 g) rau và trái cây | …uốn giữ cân, thứ có bằng chứng là ăn gì và ăn bao nhiêu, xem… |
| mục 26 | Chương 2, mục 28 | Ăn ít thực phẩm siêu chế biến (snack đóng gói, mì gói, bánh ngọt công nghiệp, đồ ăn nhanh) | …,… |
| mục 26 | Chương 2, mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …và… |
| mục 26 | Chương 28, mục 1 | Đừng nhịn ăn cực đoan, nhịn đói hay tự gây nôn để giữ cân; muốn giảm cân thì tăng vận động | …Nhịn ăn cực đoan và tự gây nôn là chuyện khác, xem… |
| mục 26 | mục 20 | Đi khám thấy sỏi túi mật nhưng chưa từng đau thì đừng mổ cắt túi mật để phòng trước | …Sỏi túi mật chưa từng đau xem… |
| mục 27 | Chương 3, mục 9 | Đến giờ thì đi ngủ, đừng thức khuya vì game, video ngắn hay phim khiêu dâm | …Thức khuya xem… |
| mục 27 | Chương 1, mục 28 | Gặp vấn đề về cương dương thì đi kiểm tra tim mạch trước, đừng coi đó chỉ là "chuyện phòng the" | …Lo xem phim làm giảm cương dương thì làm theo… |
| mục 27 | Chương 9, mục 4 | Không gửi phim khiêu dâm vào nhóm chat, không bán «tài nguyên», không lập nhóm chia sẻ, không gửi cho người dưới 18 tuổi | …Gửi phim vào nhóm, bán «tài nguyên» thì xem… |
| mục 28 | Chương 30, mục 15 | Con nói mình thích người cùng giới thì đừng mắng, đừng đuổi khỏi nhà, đừng đưa đi «chữa»: thái độ của gia đình liên quan đến chuyện con có tự tử hay không | …Con nói ra rồi gia đình nên làm gì xem… |
| mục 29 | Chương 2, mục 16 | Mỗi tuần tập sức mạnh cơ bắp 30–60 phút | …Tập thế nào xem… |
| mục 29 | Chương 2, mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …và… |
| mục 30 | Chương 1, mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …viên canxi không thay được, xem… |
| mục 30 | Chương 13, mục 41 | Nghi gãy xương thì đừng cử động chỗ đó nữa: đỡ giữ nguyên, chườm lạnh mỗi lần không quá 20 phút, đừng tự nắn | …Vừa ngã nghi gãy xương thì xem… |
| mục 30 | mục 3 | Người không thiếu vitamin D thì đừng uống bổ sung vitamin D để sống lâu | …Không thiếu vitamin D thì uống lâu không có lợi, xem… |
| mục 30 | mục 21 | Đừng kiêng canxi để phòng sỏi thận | …ba bữa vẫn ăn đủ canxi, xem… |
| mục 31 | Chương 13, mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …chân yếu, ngực bị đè nặng thì đừng hỏi AI, gọi ngay 115, xem… |
| mục 31 | Chương 13, mục 7 | Ngực đau như bị đè, tức, thắt quá 15 phút không đỡ, hoặc đau kèm vã mồ hôi lạnh, buồn nôn, khó thở: gọi 115, đừng cố chịu, đừng tự lái xe | …và… |
| mục 31 | Chương 7, mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Không có tiền thuê luật sư thì xem… |
| mục 32 | Chương 5, mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …bệnh nặng thì thứ dùng được là quỹ dự phòng và bảo hiểm, xem… |
| mục 32 | Chương 5, mục 34 | Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi; tổn thất nhỏ thì để quỹ dự phòng lo | …và… |
| mục 32 | Chương 5, mục 35 | Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm tử kỳ cho người kiếm tiền trước, đừng mua cho con trước | …Nhà có người sống nhờ thu nhập của bạn thì xem… |
| mục 32 | mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …Lợi ích ghi «trung bình», theo cách tính của… |
| mục 32 | mục 23 | Đừng trông vào việc mua sắm để cải thiện tâm trạng hay địa vị | …Buồn là mua thì xem… |
| mục 33 | Chương 34, mục 3 | Người từ 60 tuổi, từng xuất huyết dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau nhóm ibuprofen | …Khi đau thì uống thuốc giảm đau gì, xem… |
| mục 33 | Chương 2, mục 16 | Mỗi tuần tập sức mạnh cơ bắp 30–60 phút | …Tập gì xem… |
| mục 33 | Chương 2, mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …giảm cân xem… |
| mục 33 | mục 5 | Đừng trông vào glucosamine hay chondroitin để chữa thoái hoá khớp gối | …Đừng trông vào uống glucosamine, xem… |
| mục 34 | Chương 3, mục 26 | Mất ngủ kéo dài (từ ba đêm mỗi tuần, quá ba tháng) thì làm liệu pháp nhận thức hành vi cho mất ngủ trước, đừng vội uống thuốc ngủ dài ngày | …t ngủ kéo dài thì làm liệu pháp nhận thức hành vi trước, xem… |
| mục 34 | Chương 3, mục 27 | Ngáy to, có người thấy bạn ngừng thở khi ngủ, ban ngày buồn ngủ cả khi lái xe: đi bệnh viện đo giấc ngủ để tìm ngưng thở khi ngủ; mức vừa và nặng thì đeo máy thở | …i ngủ, ban ngày buồn ngủ nhiều thì đi đo giấc ngủ trước, xem… |
| mục 35 | Chương 34, mục 7 | Bị cảm lạnh thông thường thì đừng xin bác sĩ kê kháng sinh, cũng đừng tự ra nhà thuốc mua kháng sinh khi không có đơn | …Bị cảm đòi bác sĩ kê kháng sinh cũng vô ích, xem… |
| mục 35 | Chương 34, mục 8 | Bị tiêu chảy thì uống oresol để bù nước trước; trẻ dưới 5 tuổi không cho uống thuốc cầm tiêu chảy | …Tiêu chảy thì uống oresol trước, xem… |
| mục 35 | Chương 1, mục 51 | Bị sốt xuất huyết thì từ ngày thứ 3 đến ngày thứ 6 của bệnh, dù đã hết sốt vẫn theo dõi dấu hiệu cảnh báo, có dấu hiệu là vào viện ngay; chỉ hạ sốt bằng paracetamol, không dùng aspirin, ibuprofen | …Sốt xuất huyết thì theo dõi dấu hiệu cảnh báo, xem… |
| mục 36 | Chương 1, mục 26 | Trong nhà có sẵn bình chữa cháy, chăn chữa cháy, mặt nạ thoát hiểm và túi sơ cứu, mỗi năm kiểm tra một lần | …úi đồ khẩn cấp, cộng bình chữa cháy, mặt nạ, túi sơ cứu, xem… |
| mục 36 | Chương 35, mục 10 | Có tin bão thì sơ tán sớm khỏi nhà yếu, vùng ven biển, cửa sông, bãi sông; trong bão ở yên trong nhà chắc chắn, tránh xa cửa kính, gió lặng giữa chừng cũng đừng ra ngoài; bão tan rồi vẫn phải đề phòng lũ quét, sạt lở | …g, lương thực, thuốc men «đủ dùng ít nhất trong 7 ngày», xem… |
| mục 36 | Chương 13, mục 24 | Khi cháy nhà, cúi thấp hoặc bò dưới khói, che mũi miệng bằng khăn ướt, sờ cửa trước khi mở, cửa nóng thì không mở; đi thang bộ, không đi thang máy, ra được rồi thì không quay lại | …Cháy nhà thì thoát thế nào, xem… |
| mục 36 | Chương 13, mục 30 | Khi động đất, xem mình đang ở loại nhà nào: nhà kiên cố xây theo thiết kế chịu động đất thì nấp tại chỗ; nhà cũ yếu, cửa chỉ cách vài bước thì ra chỗ trống | …Động đất trốn thế nào, xem… |
| mục 36 | Chương 5, mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Tiền tiết kiệm được thì cho vào quỹ dự phòng, xem… |
| mục 36 | Chương 5, mục 22 | Đừng tích trữ hàng vì «giá gạch» và các đợt sale lớn | …Trữ đồ quá nhiều tốn thế nào, xem… |
| mục 37 | Chương 35, mục 8 | Nhận được cảnh báo nổ hạt nhân hoặc sự cố nhà máy điện hạt nhân thì vào ngay tầng hầm hoặc phần giữa của toà nhà chắc chắn gần nhất, đóng cửa ở trong đó từ một ngày trở lên, nghe tin chính thức; đừng lái xe bỏ chạy, đừng ra ngoài đón con | …ận được cảnh báo sự cố hạt nhân thì trốn ở đâu, bao lâu, xem… |
| mục 37 | Chương 1, mục 36 | Không nhặt, không tháo, không bán những khối kim loại lạ không rõ nguồn gốc; thấy biển cảnh báo phóng xạ hình ba cánh quạt thì tránh xa | …Nhặt được khối kim loại lạ thì xem… |

## 07-khi-khong-co-tien

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …trợ cấp thất nghiệp (… |
| đầu chương | mục 6 | Gặp thiên tai, cháy nhà, tai nạn nặng hay người nhà chết đột ngột, báo UBND xã để được xét trợ giúp khẩn cấp | …), trợ giúp khẩn cấp (… |
| đầu chương | mục 7 | Thu nhập bình quân không quá 1,5 triệu đồng/người/tháng ở nông thôn hoặc 2 triệu đồng ở thành thị thì đề nghị UBND xã rà soát công nhận hộ nghèo, hộ cận nghèo | …), hộ nghèo, hộ cận nghèo (… |
| đầu chương | mục 8 | Người khuyết tật nặng hoặc đặc biệt nặng làm tờ khai xin trợ cấp xã hội hằng tháng, nộp online hoặc ở bất kỳ Bộ phận Một cửa nào | …), trợ cấp xã hội hằng tháng cho người khuyết tật (… |
| đầu chương | mục 12 | Muốn tự làm ăn để có việc làm thì hỏi vay vốn giải quyết việc làm của Ngân hàng Chính sách xã hội qua các hội, đoàn thể ở xã; đừng vay qua app | …), vay vốn giải quyết việc làm (… |
| đầu chương | mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …hoà giải viên lao động (… |
| đầu chương | mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …), trợ giúp pháp lý miễn phí (… |
| đầu chương | mục 21 | Bị nợ lương thì xác định ai là người thuê mình: chủ cơ sở không đăng ký kinh doanh, chủ chính khi cai thầu không trả, hay gia đình thuê giúp việc, rồi đòi đúng người | …), xác định ai là người thuê mình (… |
| đầu chương | mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …bảo hiểm y tế hộ gia đình (… |
| đầu chương | mục 10 | Ốm nặng thì dùng thẻ bảo hiểm y tế, đang đi làm thì xin nghỉ ốm hưởng bảo hiểm xã hội; đừng vay qua app để trả viện phí | …), ốm nặng thì dùng thẻ bảo hiểm y tế (… |
| đầu chương | mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …), đừng vội rút một lần (… |
| đầu chương | mục 19 | Trước khi đổ bệnh nặng, giữ bảo hiểm y tế rồi mới tính mua thêm bảo hiểm sức khỏe thương mại; đọc kỹ điều khoản tái tục và khai thật bệnh đang có | …), bảo hiểm sức khỏe thương mại (… |
| đầu chương | mục 5 | Tìm việc thì hỏi Trung tâm Dịch vụ việc làm của tỉnh trước; trả tiền cho môi giới thì chỉ trả cho nơi có giấy phép và niêm yết giá | …Trung tâm Dịch vụ việc làm (… |
| đầu chương | mục 13 | Đi tìm việc thì đừng chỉ rải hồ sơ: học cách xin việc, đặt mục tiêu rõ và nhờ người quen giới thiệu | …), học cách xin việc (… |
| đầu chương | mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …), không nộp tiền cọc (… |
| đầu chương | mục 4 | Bị bạo lực, bị xâm hại, bị mua bán, bị ép làm việc, hay lang thang xin ăn, thì báo công an hoặc UBND xã để được đưa vào cơ sở trợ giúp xã hội tạm lánh | …cơ sở trợ giúp xã hội tạm lánh (… |
| đầu chương | mục 15 | Thiếu chỗ ở thì nộp đơn thuê nhà ở xã hội trước | …), nhà ở xã hội (… |
| đầu chương | mục 16 | Ép tiền ở và tiền ăn xuống thấp nhất: thuê ghép theo tháng thay vì thuê theo ngày, tự nấu thay vì gọi đồ ăn | …), thuê ghép theo tháng (… |
| đầu chương | mục 20 | Thật sự không có chỗ ngủ thì quán mở 24 giờ chỉ dùng tạm một đêm; báo công an hoặc UBND xã, phường nơi đang ở để được hỗ trợ | …), quán mở 24 giờ (… |
| đầu chương | mục 11 | Mất thẻ căn cước thì xin cấp lại ngay, làm trên VNeID cũng được; trong lúc chờ, dùng căn cước điện tử trên VNeID để làm thủ tục | …cấp lại thẻ căn cước (… |
| đầu chương | mục 18 | Từng đi tù hay từng có nợ xấu thì luật vẫn có đường làm lại; làm xong thủ tục xoá án tích và trả xong nợ trước | …), xoá án tích (… |
| đầu chương | mục 22 | Thẻ tín dụng, khoản vay qua app đã không trả nổi thì tự gọi tổng đài chính thức xin cơ cấu lại thời hạn trả nợ; đừng vay mới trả cũ, đừng trả tiền cho dịch vụ «xoá nợ xấu», «làm đẹp CIC» | …), cơ cấu lại thời hạn trả nợ (… |
| mục 1 | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Nghỉ việc nên ký giấy tờ gì, xem… |
| mục 1 | Chương 19, mục 16 | Nghỉ việc thì đòi đủ ba thứ: giấy xác nhận nghỉ việc (thông báo chấm dứt hợp đồng bằng văn bản), sổ bảo hiểm xã hội đã chốt thời gian đóng, và tiền thanh toán trong 14 ngày làm việc | …Giấy xác nhận nghỉ việc, xem… |
| mục 2 | mục 21 | Bị nợ lương thì xác định ai là người thuê mình: chủ cơ sở không đăng ký kinh doanh, chủ chính khi cai thầu không trả, hay gia đình thuê giúp việc, rồi đòi đúng người | …hộ gia đình, một cá nhân hay một chủ không có giấy phép, xem… |
| mục 2 | mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Không đủ tiền thuê luật sư, xem… |
| mục 3 | mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Khi đó kiện đòi lương vẫn được miễn án phí, xem… |
| mục 4 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …i thì gọi Tổng đài quốc gia bảo vệ trẻ em 111, miễn phí, xem… |
| mục 4 | mục 20 | Thật sự không có chỗ ngủ thì quán mở 24 giờ chỉ dùng tạm một đêm; báo công an hoặc UBND xã, phường nơi đang ở để được hỗ trợ | …huộc các diện trên mà chỉ là hết tiền, không có chỗ ngủ, xem… |
| mục 5 | Chương 9, mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …ảo bạn dùng tài khoản ngân hàng để nhận, chuyển tiền hộ, xem… |
| mục 5 | mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …Môi giới đòi đặt cọc, giữ giấy tờ, xem… |
| mục 7 | mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Bảo hiểm y tế, xem… |
| mục 7 | mục 10 | Ốm nặng thì dùng thẻ bảo hiểm y tế, đang đi làm thì xin nghỉ ốm hưởng bảo hiểm xã hội; đừng vay qua app để trả viện phí | …Ốm nặng, xem… |
| mục 7 | mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Luật sư miễn phí, xem… |
| mục 7 | mục 12 | Muốn tự làm ăn để có việc làm thì hỏi vay vốn giải quyết việc làm của Ngân hàng Chính sách xã hội qua các hội, đoàn thể ở xã; đừng vay qua app | …Vay vốn, xem… |
| mục 8 | Chương 33, mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …Cách làm giấy xác nhận khuyết tật, xem… |
| mục 9 | mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | … trợ cấp thất nghiệp thì quỹ đóng bảo hiểm y tế cho bạn, xem… |
| mục 10 | Chương 24, mục 6 | Không mang tiền, không mang giấy tờ, hay không biết người bệnh là ai, bệnh viện vẫn phải cấp cứu trước | …Không mang tiền, không mang giấy tờ khi cấp cứu, xem… |
| mục 10 | mục 22 | Thẻ tín dụng, khoản vay qua app đã không trả nổi thì tự gọi tổng đài chính thức xin cơ cấu lại thời hạn trả nợ; đừng vay mới trả cũ, đừng trả tiền cho dịch vụ «xoá nợ xấu», «làm đẹp CIC» | …Đã vay qua app hoặc thẻ tín dụng mà không trả nổi, xem… |
| mục 10 | mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …Vay nặng lãi, xem… |
| mục 10 | mục 7 | Thu nhập bình quân không quá 1,5 triệu đồng/người/tháng ở nông thôn hoặc 2 triệu đồng ở thành thị thì đề nghị UBND xã rà soát công nhận hộ nghèo, hộ cận nghèo | …Hộ nghèo, cận nghèo được hưởng 100%, xem… |
| mục 11 | Chương 9, mục 16 | Không cho thuê, cầm cố hay đưa thẻ căn cước, tài khoản VNeID cho người khác dùng, và không dùng thẻ của người khác để làm thủ tục | …Không cho thuê, cầm cố thẻ, xem… |
| mục 12 | mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …Vay qua app, vay nặng lãi, xem… |
| mục 12 | mục 22 | Thẻ tín dụng, khoản vay qua app đã không trả nổi thì tự gọi tổng đài chính thức xin cơ cấu lại thời hạn trả nợ; đừng vay mới trả cũ, đừng trả tiền cho dịch vụ «xoá nợ xấu», «làm đẹp CIC» | …và… |
| mục 13 | mục 5 | Tìm việc thì hỏi Trung tâm Dịch vụ việc làm của tỉnh trước; trả tiền cho môi giới thì chỉ trả cho nơi có giấy phép và niêm yết giá | …có thể hỏi tư vấn ở trung tâm dịch vụ việc làm công, xem… |
| mục 14 | Chương 5, mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …Trước khi vay, đổi mọi khoản phí ra lãi suất năm, xem… |
| mục 14 | Chương 9, mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …Bị đòi nợ bằng cách giữ người, đe doạ thì xem… |
| mục 14 | Chương 9, mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …bạn dùng tài khoản ngân hàng để nhận, chuyển tiền hộ thì xem… |
| mục 17 | Chương 5, mục 41 | Không có nơi làm việc đóng bảo hiểm xã hội thì tự đóng bảo hiểm xã hội tự nguyện, ưu tiên đóng đủ 15 năm; đóng mức thấp nhất thì hưởng lương hưu khoảng 6 đến 8 năm là gỡ lại số tiền đã đóng | … có thể tự đóng bảo hiểm xã hội tự nguyện cho đủ 15 năm, xem… |
| mục 17 | Chương 19, mục 18 | Đổi chỗ làm, chuyển sang tỉnh khác thì báo nơi làm mới số sổ bảo hiểm xã hội cũ để đóng tiếp, không cần làm thủ tục chuyển bảo hiểm xã hội; xem lại quá trình đóng trên VssID | …Đổi nơi làm sang tỉnh khác thì xem… |
| mục 17 | mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Bảo hiểm y tế tính riêng, đừng để đứt, xem… |
| mục 18 | Chương 8, mục 19 | Bị thi hành án thì khai thật tài sản và thu nhập; không tẩu tán, không sang tên tài sản cho người thân để né nợ | …Bị kiện và bị thi hành án thì xem… |
| mục 18 | Chương 8, mục 8 | Mỗi năm tra cứu miễn phí một lần báo cáo tín dụng của mình ở Trung tâm Thông tin tín dụng Quốc gia (CIC), xem có khoản vay, thẻ nào không phải mình mở | …Tự tra thông tin tín dụng của mình thì xem… |
| mục 19 | Chương 5, mục 34 | Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi; tổn thất nhỏ thì để quỹ dự phòng lo | …Những tổn thất nào đáng mua bảo hiểm thì xem… |
| mục 19 | mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Bảo hiểm y tế thì xem… |
| mục 20 | mục 4 | Bị bạo lực, bị xâm hại, bị mua bán, bị ép làm việc, hay lang thang xin ăn, thì báo công an hoặc UBND xã để được đưa vào cơ sở trợ giúp xã hội tạm lánh | …Cơ sở trợ giúp xã hội lo gì thì xem… |
| mục 20 | mục 6 | Gặp thiên tai, cháy nhà, tai nạn nặng hay người nhà chết đột ngột, báo UBND xã để được xét trợ giúp khẩn cấp | …, hỗ trợ đột xuất xem… |
| mục 21 | mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Cách khiếu nại khi bị nợ lương xem… |
| mục 21 | mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …, xin luật sư miễn phí xem… |
| mục 22 | Chương 5, mục 6 | Không trả tối thiểu thẻ tín dụng, không trả góp hay vay tiêu dùng để mua sắm; buộc phải vay thì đổi lãi ra lãi suất theo năm rồi mới so | …Vay mới trả cũ làm lãi chồng lãi, xem… |
| mục 22 | Chương 9, mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …Bị đe doạ, kéo người đến nhà đòi nợ thì xem… |
| mục 22 | Chương 8, mục 8 | Mỗi năm tra cứu miễn phí một lần báo cáo tín dụng của mình ở Trung tâm Thông tin tín dụng Quốc gia (CIC), xem có khoản vay, thẻ nào không phải mình mở | …Tự tra thông tin tín dụng xem… |

## 08-dung-tu-hai-minh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Khi gây tai nạn giao thông, dừng xe, cứu người, báo công an; đừng bỏ chạy | …gây tai nạn giao thông (… |
| đầu chương | mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …), bị lừa chuyển tiền (… |
| đầu chương | mục 3 | Nhớ quy tắc «6 không» chống lừa đảo: không đưa thông tin, không bấm đường link lạ, không chuyển tiền trước; cơ quan nhà nước không điều tra qua điện thoại | …), quy tắc «6 không» (… |
| đầu chương | mục 4 | Thấy mặt trong video, nghe giọng trong điện thoại chưa phải là đã xác minh; hễ dính đến chuyển tiền thì cúp máy, gọi lại bằng số cũ đã lưu trong danh bạ | …), thấy mặt trong video (… |
| đầu chương | mục 7 | Đã uống rượu bia thì không lái xe, kể cả xe máy và «chỉ chạy vài trăm mét»; không giao xe cho người đã uống hoặc không có bằng lái | …), uống rượu bia thì không lái xe (… |
| đầu chương | mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …xảy ra xung đột (… |
| đầu chương | mục 10 | Bị tấn công không tránh được thì có thể chống trả, nhưng chỉ đánh trả người đang ra tay, và họ dừng thì bạn dừng | …), bị tấn công không tránh được (… |
| đầu chương | mục 11 | Bị nợ lương, bị đuổi việc, bị lừa tiền mà ôm hận, thì khiếu nại, hoà giải, kiện ra toà; đừng tìm người để «tính sổ» | …), bị nợ lương, bị đuổi việc, bị lừa tiền mà ôm hận (… |
| đầu chương | mục 12 | Hận đến đâu cũng đừng trút lên người không liên quan: đốt quán, lao xe vào đám đông có thể bị xử tội giết người, chưa ai chết vẫn bị xử | …), trút lên người không liên quan (… |
| đầu chương | mục 13 | Nảy ra ý nghĩ «kéo theo một người», «chết chung», hãy coi đó là cấp cứu: rời khỏi chỗ đó, đưa chìa khoá xe và dao cho người khác giữ, gọi người hỗ trợ | …), ý nghĩ «kéo theo một người» (… |
| đầu chương | mục 14 | Người thân nói «không ai được yên», «mang con theo cùng chết», đừng coi là lời nói lúc giận: gọi 113 hoặc 115, đưa đi khám tâm thần | …), người thân nói «không ai được yên» (… |
| đầu chương | mục 5 | Bị tố cáo, bị mời lên làm việc hay bị tạm giữ, mời luật sư trước; không tự đi «dàn xếp», không xoá tin nhắn và dữ liệu | …bị tố cáo, bị mời lên làm việc (… |
| đầu chương | mục 6 | Đã gây chuyện thì chủ động đến công an trình bày: tự thú, đầu thú, thành khẩn khai báo được tính giảm nhẹ; trốn chờ «hết thời hiệu» không chắc thoát | …), tự thú, đầu thú (… |
| đầu chương | mục 31 | Bị người khác bịa chuyện rồi tố cáo, bạn có thể yêu cầu xử lý: chưa đến mức hình sự thì phạt 3 đến 4 triệu đồng, đủ yếu tố thì là tội vu khống | …), bị người khác bịa chuyện rồi tố cáo (… |
| đầu chương | mục 32 | Không đủ chứng cứ thì phải kết luận vô tội, lời khai bị ép không được dùng; bị kết án rồi vẫn còn kháng cáo và giám đốc thẩm | …), không đủ chứng cứ thì phải kết luận vô tội (… |
| đầu chương | mục 33 | Bị tạm giam rồi được đình chỉ vì không có tội hoặc được tuyên vô tội: yêu cầu Nhà nước bồi thường, mỗi ngày bị giam tính 5 ngày lương cơ sở | …), bị tạm giam rồi được đình chỉ (… |
| đầu chương | mục 37 | Báo công an thì xin biên bản tiếp nhận; không khởi tố thì đòi thông báo nêu lý do, rồi khiếu nại trong 15 ngày | …), báo công an thì xin biên bản tiếp nhận (… |
| đầu chương | mục 38 | Không đưa tiền, quà cho người đang xử lý vụ việc của mình: từ 2 triệu đồng là tội đưa hối lộ; bị ép đưa mà tự khai báo trước khi bị phát giác thì được coi là không có tội | …), không đưa tiền, quà cho người đang xử lý vụ việc (… |
| đầu chương | mục 8 | Mỗi năm tra cứu miễn phí một lần báo cáo tín dụng của mình ở Trung tâm Thông tin tín dụng Quốc gia (CIC), xem có khoản vay, thẻ nào không phải mình mở | …báo cáo tín dụng (… |
| đầu chương | mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …), đọc hết nội dung rồi mới ký (… |
| đầu chương | mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …), giấy vay nợ (… |
| đầu chương | mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …), khởi kiện trong 3 năm (… |
| đầu chương | mục 19 | Bị thi hành án thì khai thật tài sản và thu nhập; không tẩu tán, không sang tên tài sản cho người thân để né nợ | …), bị thi hành án (… |
| đầu chương | mục 20 | Chưa thi hành xong bản án phải trả tiền thì có thể bị tạm hoãn xuất cảnh; trả xong hoặc làm việc với cơ quan thi hành án trước khi đặt vé ra nước ngoài | …), tạm hoãn xuất cảnh (… |
| đầu chương | mục 26 | Không đứng tên làm giám đốc, người đại diện theo pháp luật hộ cho công ty của người khác («đứng tên pháp nhân hộ»), và không đưa thẻ căn cước cho người khác đăng ký doanh nghiệp | …), đứng tên làm giám đốc (… |
| đầu chương | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …), «quét mặt giúp» (… |
| đầu chương | mục 21 | Mua online bị lừa, mua đồ cũ bị lừa: báo sàn trước, báo công an sau; mua của người kinh doanh dưới 100 triệu đồng thì kiện theo thủ tục rút gọn | …mua online bị lừa (… |
| đầu chương | mục 25 | Gọi thợ sửa điện, nước, điện lạnh đến nhà hay mang xe đi sửa: hỏi giá và linh kiện cần thay trước khi thợ làm, đứng xem khi thợ làm | …), gọi thợ sửa điện, nước (… |
| đầu chương | mục 27 | Qua cửa khẩu, sân bay, không xách hộ hành lý cho người lạ hay người mới quen; không nhận hộ bưu kiện không rõ người gửi, không rõ bên trong là gì | …), không xách hộ hành lý (… |
| đầu chương | mục 28 | Nuôi chó phải dắt dây hoặc đeo rọ mõm khi ra nơi công cộng, tiêm phòng dại đủ; chó cắn người thì chủ phải bồi thường | …), nuôi chó phải dắt dây (… |
| đầu chương | mục 22 | Đang yêu nhau hay đã cưới, chuyển tiền, mua đồ giá trị lớn cho người kia thì nói rõ là cho vay hay tặng; đã tặng thì gần như không đòi lại được | …chuyển tiền, mua đồ giá trị lớn cho người kia (… |
| đầu chương | mục 23 | Nhà gái không thách cưới quá mức để làm điều kiện cưới; nhà trai đưa tiền, vàng trước khi cưới thì ghi rõ là quà cưới có điều kiện, có người làm chứng | …), không thách cưới quá mức (… |
| đầu chương | mục 24 | Trước khi cưới, xem giấy xác nhận tình trạng hôn nhân của người kia; người hứa cưới mà liên tục vay tiền, đòi chuyển tiền thì dừng lại | …), giấy xác nhận tình trạng hôn nhân (… |
| đầu chương | mục 29 | Đối phương đang say, đang ngủ, không tỉnh táo, hoặc có thể chưa đủ 16 tuổi thì không quan hệ tình dục, kể cả khi trước đó người đó đã đồng ý đi chơi, đi uống | …), đối phương đang say, đang ngủ (… |
| đầu chương | mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …), dọa báo công an, tung ảnh (… |
| đầu chương | mục 36 | Mua bảo hiểm cho người nhà rồi hại họ để lấy tiền thì không nhận được tiền bảo hiểm, không được hưởng thừa kế, còn bị xử tội giết người | …), mua bảo hiểm cho người nhà rồi hại họ (… |
| đầu chương | mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …), bị bạo lực gia đình (… |
| đầu chương | mục 42 | Người nhà cờ bạc mắc nợ thì đừng vội trả thay: nợ do vợ hoặc chồng vi phạm pháp luật mà có là nợ riêng của người đó | …), người nhà cờ bạc mắc nợ (… |
| đầu chương | mục 15 | Trên mạng không chửi người, không bịa chuyện, không chia sẻ điều chưa kiểm chứng; bị tấn công trên mạng thì giữ chứng cứ trước rồi mới báo | …trên mạng không chửi người (… |
| đầu chương | mục 34 | Bạn là người bị hại và muốn đòi bồi thường: đi qua tòa, hòa giải hoặc luật sư, đừng gặp riêng bên kia và đừng gắn «trả tiền» với «tôi không đưa lên báo, lên mạng» | …), người bị hại và muốn đòi bồi thường (… |
| đầu chương | mục 35 | Bị tấn công, bôi nhọ trên mạng: lưu chứng cứ trước, rồi báo nền tảng, báo công an hoặc kiện dân sự | …), bị tấn công, bôi nhọ trên mạng (… |
| đầu chương | mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …), ghi âm lại (… |
| đầu chương | mục 40 | Xảy ra chuyện tại chỗ thì quay toàn cảnh trước, rồi vị trí tương quan, cuối cùng mới đến chỗ hư hỏng và vết thương; giữ nguyên ảnh, video gốc | …), quay toàn cảnh trước (… |
| đầu chương | mục 44 | Lắp khóa cửa chính, khóa cửa sổ và một đèn cảm biến ngoài cửa, ra ngoài thì khóa thật: chống trộm vào nhà dựa vào mấy thứ này, chỉ lắp chuông báo động thì không thấy tác dụng | …), khóa cửa chính, khóa cửa sổ (… |
| mục 1 | mục 7 | Đã uống rượu bia thì không lái xe, kể cả xe máy và «chỉ chạy vài trăm mét»; không giao xe cho người đã uống hoặc không có bằng lái | …Uống rượu bia rồi lái xe xem… |
| mục 2 | mục 3 | Nhớ quy tắc «6 không» chống lừa đảo: không đưa thông tin, không bấm đường link lạ, không chuyển tiền trước; cơ quan nhà nước không điều tra qua điện thoại | …Cách nhận ra các kiểu lừa phổ biến xem… |
| mục 3 | mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã chuyển tiền rồi thì làm theo… |
| mục 3 | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Người quen nhờ «quét khuôn mặt giúp» để vay tiền xem… |
| mục 4 | mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã chuyển tiền rồi xem… |
| mục 5 | mục 31 | Bị người khác bịa chuyện rồi tố cáo, bạn có thể yêu cầu xử lý: chưa đến mức hình sự thì phạt 3 đến 4 triệu đồng, đủ yếu tố thì là tội vu khống | …Muốn truy cứu người bịa chuyện tố cáo bạn xem… |
| mục 5 | mục 33 | Bị tạm giam rồi được đình chỉ vì không có tội hoặc được tuyên vô tội: yêu cầu Nhà nước bồi thường, mỗi ngày bị giam tính 5 ngày lương cơ sở | …Bị giam rồi được đình chỉ hoặc tuyên vô tội xem… |
| mục 6 | mục 1 | Khi gây tai nạn giao thông, dừng xe, cứu người, báo công an; đừng bỏ chạy | …ây tai nạn giao thông thì ở lại hiện trường là nghĩa vụ, xem… |
| mục 6 | mục 5 | Bị tố cáo, bị mời lên làm việc hay bị tạm giữ, mời luật sư trước; không tự đi «dàn xếp», không xoá tin nhắn và dữ liệu | …Mời luật sư và khai thật không mâu thuẫn, xem… |
| mục 7 | Chương 1, mục 9 | Lái xe không vượt tốc độ, không uống rượu bia, không cầm điện thoại, buồn ngủ thì dừng xe nghỉ | …Phần rủi ro về sức khoẻ và tính mạng xem… |
| mục 8 | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …n mặt», «làm chứng» khi họ vay thì càng nên tra một lần, xem… |
| mục 9 | Chương 9, mục 19 | Trước khi ra tay đánh người, tính trước cái giá: phạt tiền, bồi thường, và có thể đi tù | …c phạt khi đánh người gây thương tích và tiền bồi thường xem… |
| mục 9 | Chương 9, mục 26 | Không mua dùi cui, bình xịt hơi cay, súng điện hay dao găm để mang theo người hoặc để trên xe cho việc tự vệ | …Mang dao, dùi cui theo người để tự vệ xem… |
| mục 10 | Chương 13, mục 37 | Gặp một đám người đánh nhau thì lùi ra và đi chỗ khác; đừng xông vào can, đừng đứng xem, đừng nhặt gậy gộc dưới đất; muốn báo thì lùi ra chỗ an toàn rồi gọi 113 | …t đám đánh nhau của người lạ thì rủi ro phải tính riêng, xem… |
| mục 10 | mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Cách mặc định vẫn là lùi ra và báo công an, xem… |
| mục 10 | mục 5 | Bị tố cáo, bị mời lên làm việc hay bị tạm giữ, mời luật sư trước; không tự đi «dàn xếp», không xoá tin nhắn và dữ liệu | …mời luật sư trước khi lấy lời khai chính thức, xem… |
| mục 10 | mục 33 | Bị tạm giam rồi được đình chỉ vì không có tội hoặc được tuyên vô tội: yêu cầu Nhà nước bồi thường, mỗi ngày bị giam tính 5 ngày lương cơ sở | …Bị giam rồi được đình chỉ hoặc tuyên vô tội xem… |
| mục 11 | Chương 9, mục 19 | Trước khi ra tay đánh người, tính trước cái giá: phạt tiền, bồi thường, và có thể đi tù | …mức phạt chi tiết xem… |
| mục 11 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …lương thì khiếu nại, hoà giải, trọng tài lao động ra sao xem… |
| mục 11 | Chương 7, mục 21 | Bị nợ lương thì xác định ai là người thuê mình: chủ cơ sở không đăng ký kinh doanh, chủ chính khi cai thầu không trả, hay gia đình thuê giúp việc, rồi đòi đúng người | …Làm việc nhà, làm thuê cho hộ gia đình bị quỵt tiền thì xem… |
| mục 11 | Chương 9, mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …Đòi nợ đến đâu là phạm luật xem… |
| mục 12 | mục 13 | Nảy ra ý nghĩ «kéo theo một người», «chết chung», hãy coi đó là cấp cứu: rời khỏi chỗ đó, đưa chìa khoá xe và dao cho người khác giữ, gọi người hỗ trợ | …Ý nghĩ đã đến mức này thì xem… |
| mục 13 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Muốn làm hại chính mình xem… |
| mục 13 | Chương 1, mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …và… |
| mục 13 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Khi tâm trạng đi xuống thì làm gì trước xem… |
| mục 14 | Chương 1, mục 42 | Hỏi thẳng người thân đang có tâm trạng bất thường "Có khi nào bạn nghĩ đến chuyện tự tử không?"; hỏi như vậy không làm họ muốn tự tử hơn | …Không chắc họ có muốn tự tử không thì có thể hỏi thẳng, xem… |
| mục 14 | mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Bị chồng, vợ hay người nhà đánh, đe doạ thì xem… |
| mục 15 | Chương 9, mục 1 | Trong nhóm chat, không chuyển tiếp tin thiên tai, dịch bệnh, vụ án chưa rõ thật giả; không ghép ảnh, không dùng AI tạo ảnh hiện trường | …Đăng tin sai sự thật gây hoang mang thì xem… |
| mục 15 | mục 11 | Bị nợ lương, bị đuổi việc, bị lừa tiền mà ôm hận, thì khiếu nại, hoà giải, kiện ra toà; đừng tìm người để «tính sổ» | … tự kiện, chịu phí luật sư và chờ theo thời hạn tố tụng, xem… |
| mục 15 | mục 35 | Bị tấn công, bôi nhọ trên mạng: lưu chứng cứ trước, rồi báo nền tảng, báo công an hoặc kiện dân sự | …Bị bắt nạt trên mạng rồi xử lý thế nào xem… |
| mục 16 | Chương 19, mục 24 | Ký hợp đồng lao động xong thì giữ một bản của mình; chưa được đưa thì nhắn yêu cầu ngay hôm đó, nói rõ những ô nào còn trống lúc ký | …Ký hợp đồng lao động thì xem… |
| mục 16 | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …ời quen nhờ «ký giúp», «quét mặt giúp» một khoản vay thì xem… |
| mục 17 | Chương 9, mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …Đòi nợ thì không giữ người, xem… |
| mục 17 | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Bị nhờ đứng tên vay hộ thì xem… |
| mục 17 | mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Thời hạn được kiện xem… |
| mục 18 | Chương 19, mục 1 | Làm thêm giờ phải được bạn đồng ý và trả ít nhất 150% vào ngày thường, 200% vào ngày nghỉ hằng tuần, 300% vào ngày lễ, tết; công ty không trả thì yêu cầu hoà giải hoặc báo Sở Nội vụ | …Đòi tiền lương, trợ cấp thôi việc xem… |
| mục 18 | Chương 19, mục 19 | Làm việc từ 1 tháng trở lên mà chưa có hợp đồng lao động bằng văn bản thì đề nghị ký ngay; hợp đồng có thời hạn đã hết mà bạn vẫn làm, quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …và… |
| mục 18 | mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Giấy vay nợ xem… |
| mục 19 | Chương 7, mục 18 | Từng đi tù hay từng có nợ xấu thì luật vẫn có đường làm lại; làm xong thủ tục xoá án tích và trả xong nợ trước | …Làm lại sau khi trả xong nợ xem… |
| mục 19 | mục 20 | Chưa thi hành xong bản án phải trả tiền thì có thể bị tạm hoãn xuất cảnh; trả xong hoặc làm việc với cơ quan thi hành án trước khi đặt vé ra nước ngoài | …Bị chặn xuất cảnh xem… |
| mục 20 | mục 19 | Bị thi hành án thì khai thật tài sản và thu nhập; không tẩu tán, không sang tên tài sản cho người thân để né nợ | …Khai tài sản xem… |
| mục 21 | Chương 5, mục 27 | Mua online thì tin quy định của sàn và của luật, đừng tin lời người livestream và các «đánh giá tốt» | …Trách nhiệm của sàn và người bán xem… |
| mục 21 | mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Bị lừa chuyển khoản thì báo ngân hàng ngay, xem… |
| mục 22 | Chương 10, mục 22 | Vợ hoặc chồng lén lấy tiền chung đem cho người ngoài hay tặng quà cho người livestream số tiền lớn: chưa ly hôn vẫn có thể yêu cầu toà chia tài sản chung, ly hôn thì toà tính lỗi khi chia | …Vợ hoặc chồng đem tài sản chung cho người ngoài xem… |
| mục 22 | mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Giấy vay nợ xem… |
| mục 23 | Chương 10, mục 21 | Đã làm đám cưới cũng phải đăng ký kết hôn: chưa đăng ký thì luật không coi là vợ chồng, một người mất thì người kia không được thừa kế với tư cách vợ hoặc chồng | …Đăng ký kết hôn xem… |
| mục 24 | Chương 10, mục 13 | Đăng ký kết hôn chỉ cần một tờ khai và giấy tờ tùy thân, hai người cùng có mặt ở Uỷ ban nhân dân xã, không mất lệ phí, thường nhận giấy ngay trong ngày | …Đăng ký kết hôn xem… |
| mục 25 | mục 21 | Mua online bị lừa, mua đồ cũ bị lừa: báo sàn trước, báo công an sau; mua của người kinh doanh dưới 100 triệu đồng thì kiện theo thủ tục rút gọn | …Thủ tục kiện xem… |
| mục 26 | Chương 9, mục 16 | Không cho thuê, cầm cố hay đưa thẻ căn cước, tài khoản VNeID cho người khác dùng, và không dùng thẻ của người khác để làm thủ tục | …Thẻ căn cước xem… |
| mục 26 | Chương 12, mục 4 | Không đứng tên góp vốn, làm chủ công ty hộ người khác; cũng không nhờ người khác đứng tên phần vốn của mình | …Đứng tên phần vốn hộ người khác xem… |
| mục 26 | mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Bị nhờ vay hộ xem… |
| mục 27 | Chương 9, mục 30 | Không giữ ma túy hộ người khác, và không cho bạn bè dùng ma túy ở nhà, phòng trọ hay phòng hát của mình | …Giữ ma tuý hộ người khác xem… |
| mục 27 | Chương 21, mục 12 | Mang thuốc ra nước ngoài thì kiểm quy định của nước đến trước: thuốc cảm, thuốc ho có pseudoephedrin hay codein, thuốc ngủ, thuốc an thần, thuốc giảm đau mạnh thì mang nguyên hộp, kèm đơn hoặc giấy bác sĩ, chỉ mang đủ dùng cho mình | …Mang thuốc ra nước ngoài xem… |
| mục 28 | Chương 13, mục 13 | Bị chó, mèo cắn hay cào rách da, rửa ngay bằng xà phòng và nước chảy ít nhất 15 phút, trong ngày đi tiêm vắc xin dại, kể cả khi là chó nhà | …Bị chó, mèo cắn thì xử lý vết thương xem… |
| mục 28 | Chương 2, mục 44 | Vốn đã muốn nuôi chó thì tính việc dắt chó đi dạo hằng ngày vào lượng đi bộ; đừng nuôi chó chỉ để sống lâu | …Tính chuyện nuôi chó xem… |
| mục 29 | Chương 9, mục 18 | Từ 18 tuổi trở lên, không quan hệ tình dục với người dưới 16 tuổi, kể cả khi người đó đồng ý; với người dưới 13 tuổi thì luôn là tội hiếp dâm | …Người dưới 16 tuổi xem… |
| mục 29 | Chương 13, mục 42 | Bị xâm hại tình dục: đến chỗ an toàn rồi gọi 113; trước khi được khám đừng tắm, đừng giặt quần áo, đừng dọn phòng; trong 72 giờ đến bệnh viện | …Bị xâm hại tình dục xem… |
| mục 29 | mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …Bị đe doạ tống tiền sau quan hệ xem… |
| mục 30 | Chương 9, mục 23 | Không mua dâm: tiền phạt chỉ 1 đến 2 triệu đồng, nhưng nếu người bán dưới 18 tuổi thì bạn bị tù từ 1 năm | …ần bạn vi phạm, như mua dâm, phần đó vẫn có thể bị phạt, xem… |
| mục 30 | Chương 9, mục 18 | Từ 18 tuổi trở lên, không quan hệ tình dục với người dưới 16 tuổi, kể cả khi người đó đồng ý; với người dưới 13 tuổi thì luôn là tội hiếp dâm | …Người kia dưới 16 tuổi thì xem… |
| mục 30 | Chương 1, mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …oạn, thấy muốn chết thì nói ngay với một người bên cạnh, xem… |
| mục 30 | mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã lỡ chuyển tiền thì báo ngân hàng và công an ngay, xem… |
| mục 30 | mục 34 | Bạn là người bị hại và muốn đòi bồi thường: đi qua tòa, hòa giải hoặc luật sư, đừng gặp riêng bên kia và đừng gắn «trả tiền» với «tôi không đưa lên báo, lên mạng» | …Mình là người bị hại thật và muốn đòi bồi thường, xem… |
| mục 31 | mục 37 | Báo công an thì xin biên bản tiếp nhận; không khởi tố thì đòi thông báo nêu lý do, rồi khiếu nại trong 15 ngày | …êu cầu khởi tố nộp cho công an, cách giữ giấy tờ khi nộp xem… |
| mục 31 | mục 32 | Không đủ chứng cứ thì phải kết luận vô tội, lời khai bị ép không được dùng; bị kết án rồi vẫn còn kháng cáo và giám đốc thẩm | …Đang bị điều tra vì lời tố đó thì xem… |
| mục 32 | mục 5 | Bị tố cáo, bị mời lên làm việc hay bị tạm giữ, mời luật sư trước; không tự đi «dàn xếp», không xoá tin nhắn và dữ liệu | … thật, đọc kỹ biên bản trước khi ký, và mời luật sư sớm, xem… |
| mục 32 | mục 33 | Bị tạm giam rồi được đình chỉ vì không có tội hoặc được tuyên vô tội: yêu cầu Nhà nước bồi thường, mỗi ngày bị giam tính 5 ngày lương cơ sở | …Bị giam rồi được xác định không có tội thì xem… |
| mục 33 | mục 31 | Bị người khác bịa chuyện rồi tố cáo, bạn có thể yêu cầu xử lý: chưa đến mức hình sự thì phạt 3 đến 4 triệu đồng, đủ yếu tố thì là tội vu khống | … khác thì không được bồi thường theo điều loại trừ trên, xem… |
| mục 34 | mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …Bị người khác dọa ngược lại kiểu này, xem… |
| mục 35 | Chương 1, mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …Thấy tuyệt vọng thì xem… |
| mục 35 | mục 15 | Trên mạng không chửi người, không bịa chuyện, không chia sẻ điều chưa kiểm chứng; bị tấn công trên mạng thì giữ chứng cứ trước rồi mới báo | …Đừng chửi lại, vì chính bạn cũng có thể bị xử, xem… |
| mục 36 | Chương 9, mục 21 | Không dàn dựng tai nạn hay khai khống thiệt hại để lấy tiền bảo hiểm; người làm chứng, sửa xe, giám định giúp bạn cũng bị xử | …Dàn dựng tai nạn để lấy tiền bảo hiểm, xem… |
| mục 36 | mục 13 | Nảy ra ý nghĩ «kéo theo một người», «chết chung», hãy coi đó là cấp cứu: rời khỏi chỗ đó, đưa chìa khoá xe và dao cho người khác giữ, gọi người hỗ trợ | …n cần được nói ra với bác sĩ tâm thần hay người tin cậy, xem… |
| mục 36 | mục 14 | Người thân nói «không ai được yên», «mang con theo cùng chết», đừng coi là lời nói lúc giận: gọi 113 hoặc 115, đưa đi khám tâm thần | …và… |
| mục 37 | mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Báo xong vẫn không động tay, xem… |
| mục 37 | mục 38 | Không đưa tiền, quà cho người đang xử lý vụ việc của mình: từ 2 triệu đồng là tội đưa hối lộ; bị ép đưa mà tự khai báo trước khi bị phát giác thì được coi là không có tội | …Đừng đưa tiền để «nhờ đẩy nhanh hồ sơ», xem… |
| mục 38 | mục 37 | Báo công an thì xin biên bản tiếp nhận; không khởi tố thì đòi thông báo nêu lý do, rồi khiếu nại trong 15 ngày | …thì ghi lại lời nói, thời gian, người nói, và khiếu nại theo… |
| mục 39 | mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Ghi âm trong lúc bị bạo lực gia đình, xem… |
| mục 40 | mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …Đừng đăng ảnh người bị thương lên mạng, xem… |
| mục 40 | mục 1 | Khi gây tai nạn giao thông, dừng xe, cứu người, báo công an; đừng bỏ chạy | …Tai nạn giao thông, xem… |
| mục 41 | Chương 13, mục 37 | Gặp một đám người đánh nhau thì lùi ra và đi chỗ khác; đừng xông vào can, đừng đứng xem, đừng nhặt gậy gộc dưới đất; muốn báo thì lùi ra chỗ an toàn rồi gọi 113 | … có người đang bị đánh thì gọi 113, đừng tự lao vào can, xem… |
| mục 41 | Chương 10, mục 23 | Ly hôn khi có con chưa thành niên, ghi rõ bằng văn bản chuyện nuôi con và thăm con: ai trực tiếp nuôi, mỗi tháng cấp dưỡng bao nhiêu, gặp con lúc nào; ghi càng cụ thể, sau ly hôn càng ít phải ra toà | …Ghi chuyện nuôi con khi ly hôn, xem… |
| mục 41 | mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | … an, giấy khám thương, ảnh vết thương, tin nhắn, ghi âm, xem… |
| mục 42 | Chương 9, mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …Chủ nợ kéo đến nhà, dọa nạt thì báo công an, xem… |
| mục 42 | Chương 1, mục 37 | Khi cờ bạc đến mức vay tiền để gỡ, tâm trạng buồn chán kéo dài: nói ngay với người thân, gọi hỗ trợ, rồi giao thẻ ngân hàng và mật khẩu thanh toán cho người nhà giữ | …để gỡ thì giúp họ giao thẻ ngân hàng cho người khác giữ, xem… |
| mục 42 | Chương 9, mục 13 | Chơi bài, đánh cờ với người quen thì không ăn tiền; không làm cái, không thu tiền xâu, không cá cược qua mạng | …Bản thân cờ bạc có thể bị xử, xem… |
| mục 42 | Chương 10, mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …Quy tắc chung khi vợ hoặc chồng tự vay nợ xem… |
| mục 42 | mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …y chung hoặc ký bảo lãnh thì vẫn phải trả theo hợp đồng, xem… |
| mục 43 | Chương 9, mục 6 | Ai rủ bạn «làm đẹp hồ sơ» để vay ngân hàng, như làm giả sao kê lương, hợp đồng lao động, rồi chia phần trăm theo số tiền vay, thì từ chối | …và… |
| mục 43 | mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Muốn bảo lãnh thì ký đúng hợp đồng bảo lãnh, xem… |
| mục 43 | mục 8 | Mỗi năm tra cứu miễn phí một lần báo cáo tín dụng của mình ở Trung tâm Thông tin tín dụng Quốc gia (CIC), xem có khoản vay, thẻ nào không phải mình mở | …Kiểm tra mình đang đứng tên bao nhiêu khoản vay, xem… |
| mục 43 | mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …Ký giấy thì đọc hết, xem… |
| mục 43 | mục 26 | Không đứng tên làm giám đốc, người đại diện theo pháp luật hộ cho công ty của người khác («đứng tên pháp nhân hộ»), và không đưa thẻ căn cước cho người khác đăng ký doanh nghiệp | …Cùng kiểu mượn tên, xem… |
| mục 44 | mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Gặp kẻ lạ trong nhà thì lùi ra và gọi 113, xem… |
| mục 44 | mục 10 | Bị tấn công không tránh được thì có thể chống trả, nhưng chỉ đánh trả người đang ra tay, và họ dừng thì bạn dừng | …Không lùi được nữa, xem… |

## 09-lan-ranh-phap-luat

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Trong nhóm chat, không chuyển tiếp tin thiên tai, dịch bệnh, vụ án chưa rõ thật giả; không ghép ảnh, không dùng AI tạo ảnh hiện trường | …không chuyển tiếp tin thiên tai chưa rõ thật giả (… |
| đầu chương | mục 2 | Không đăng, không chuyển tiếp ảnh, ảnh chế, bình luận xúc phạm anh hùng dân tộc; không đem Quốc kỳ, Quốc ca ra đùa cợt | …), không xúc phạm anh hùng dân tộc (… |
| đầu chương | mục 3 | Thấy bài, video có nội dung bị pháp luật cấm trên mạng thì đọc xong là đóng; không tải về lưu, không chuyển vào nhóm, không bình luận hùa theo | …), nội dung bị pháp luật cấm thì đọc xong là đóng (… |
| đầu chương | mục 4 | Không gửi phim khiêu dâm vào nhóm chat, không bán «tài nguyên», không lập nhóm chia sẻ, không gửi cho người dưới 18 tuổi | …), không gửi phim khiêu dâm vào nhóm chat (… |
| đầu chương | mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …dùng tài khoản ngân hàng của mình để nhận tiền hộ (… |
| đầu chương | mục 6 | Ai rủ bạn «làm đẹp hồ sơ» để vay ngân hàng, như làm giả sao kê lương, hợp đồng lao động, rồi chia phần trăm theo số tiền vay, thì từ chối | …), làm đẹp hồ sơ để vay ngân hàng (… |
| đầu chương | mục 7 | Nhặt được thẻ ngân hàng thì không rút tiền; nhặt được điện thoại, ví thì trả cho chủ hoặc nộp công an xã, không giữ làm của riêng | …), nhặt được thẻ ngân hàng (… |
| đầu chương | mục 8 | Nhận khuyến mãi bằng danh tính thật của mình; không mua số điện thoại ảo để lập hàng loạt tài khoản, không lợi dụng lỗi hệ thống để nhận lặp | …), nhận khuyến mãi bằng danh tính thật (… |
| đầu chương | mục 16 | Không cho thuê, cầm cố hay đưa thẻ căn cước, tài khoản VNeID cho người khác dùng, và không dùng thẻ của người khác để làm thủ tục | …), không cho thuê thẻ căn cước (… |
| đầu chương | mục 21 | Không dàn dựng tai nạn hay khai khống thiệt hại để lấy tiền bảo hiểm; người làm chứng, sửa xe, giám định giúp bạn cũng bị xử | …), không dàn dựng tai nạn để lấy tiền bảo hiểm (… |
| đầu chương | mục 9 | Không ném bất cứ thứ gì từ ban công, cửa sổ xuống dưới, kể cả đầu thuốc lá, túi rác, chai lọ | …không ném đồ từ ban công (… |
| đầu chương | mục 10 | Không mua súng hơi, súng nén khí, súng bắn đạn chì qua mạng; không mua «súng đồ chơi» không rõ nguồn gốc | …), không mua súng hơi qua mạng (… |
| đầu chương | mục 11 | Mua flycam thì đăng ký máy và xin phép bay trước khi bay; máy từ 0,25 kg thì người điều khiển phải có giấy phép; không bay vào khu vực cấm bay | …), đăng ký flycam (… |
| đầu chương | mục 13 | Chơi bài, đánh cờ với người quen thì không ăn tiền; không làm cái, không thu tiền xâu, không cá cược qua mạng | …), chơi bài với người quen không ăn tiền (… |
| đầu chương | mục 14 | Không mua thịt thú rừng; không mua bán, nuôi động vật hoang dã làm cảnh; không đào, mua bán lan rừng và cây rừng quý hiếm | …), không mua thịt thú rừng (… |
| đầu chương | mục 27 | Khi đánh bắt hay câu cá, không dùng kích điện, chất nổ, chất độc, và không đánh bắt ở khu vực cấm | …), không dùng kích điện đánh cá (… |
| đầu chương | mục 28 | Khi đốt vàng mã, đốt rơm rạ, đốt nương hay nấu ăn gần rừng, không để lửa lan vào rừng; thấy cháy rừng thì gọi 114 | …), không để lửa lan vào rừng (… |
| đầu chương | mục 31 | Không mua, cất giữ hay đốt pháo nổ, kể cả dịp Tết, cưới hỏi | …), không đốt pháo nổ (… |
| đầu chương | mục 15 | Đòi nợ thì không giữ người, không nhốt người, không kéo đến nhà con nợ ở lì không đi; không thuê dịch vụ đòi nợ | …đòi nợ không giữ người (… |
| đầu chương | mục 17 | Khi bị công an dừng xe, kiểm tra hay đưa về trụ sở, hãy hợp tác: không xô đẩy, không đánh, không giật máy quay, kể cả khi đã uống rượu | …), hợp tác khi bị công an dừng xe (… |
| đầu chương | mục 19 | Trước khi ra tay đánh người, tính trước cái giá: phạt tiền, bồi thường, và có thể đi tù | …), trước khi ra tay đánh người (… |
| đầu chương | mục 26 | Không mua dùi cui, bình xịt hơi cay, súng điện hay dao găm để mang theo người hoặc để trên xe cho việc tự vệ | …), không mua dùi cui, bình xịt hơi cay để tự vệ (… |
| đầu chương | mục 32 | Không đua xe trái phép trên đường, cũng không tụ tập cổ vũ người khác đua | …), không đua xe trái phép (… |
| đầu chương | mục 12 | Không quay lén, chụp lén người khác; chủ nhà trọ, homestay, khách sạn không đặt camera trong phòng cho khách ở | …không quay lén, chụp lén (… |
| đầu chương | mục 18 | Từ 18 tuổi trở lên, không quan hệ tình dục với người dưới 16 tuổi, kể cả khi người đó đồng ý; với người dưới 13 tuổi thì luôn là tội hiếp dâm | …), không quan hệ tình dục với người dưới 16 tuổi (… |
| đầu chương | mục 20 | Sinh con mà không nuôi được thì làm thủ tục cho con nuôi ở UBND xã, đừng nhận tiền để giao con cho người khác hay bỏ con lại | …), không nuôi được con thì làm thủ tục cho con nuôi (… |
| đầu chương | mục 22 | Không bán thận hay bộ phận cơ thể của mình, và không giúp ai tìm người bán | …), không bán thận (… |
| đầu chương | mục 23 | Không mua dâm: tiền phạt chỉ 1 đến 2 triệu đồng, nhưng nếu người bán dưới 18 tuổi thì bạn bị tù từ 1 năm | …), không mua dâm (… |
| đầu chương | mục 30 | Không giữ ma túy hộ người khác, và không cho bạn bè dùng ma túy ở nhà, phòng trọ hay phòng hát của mình | …), không giữ ma túy hộ người khác (… |
| đầu chương | mục 24 | Không đăng lại phim, truyện, sách lậu lên web, nhóm mạng xã hội hay link chia sẻ: không thu tiền vẫn là xâm phạm quyền tác giả, gắn quảng cáo kiếm tiền có thể bị xử hình sự | …không đăng lại phim, truyện, sách lậu (… |
| đầu chương | mục 25 | Viết truyện đồng nhân (fanfic) hay làm tác phẩm dựa trên truyện, phim của người khác để xuất bản, bán, thì xin phép tác giả gốc trước, hoặc thay hết tên và quan hệ nhân vật bằng của mình | …), viết truyện đồng nhân để xuất bản thì xin phép (… |
| đầu chương | mục 29 | Khi thi tốt nghiệp, thi đại học hay thi chứng chỉ, không thi hộ, không nhờ người thi hộ, và không mua đề hay đáp án | …không thi hộ, không mua đề (… |
| mục 1 | mục 3 | Thấy bài, video có nội dung bị pháp luật cấm trên mạng thì đọc xong là đóng; không tải về lưu, không chuyển vào nhóm, không bình luận hùa theo | …Tin nhằm chống Nhà nước bị xử theo tội khác, xem… |
| mục 6 | Chương 8, mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Bị nhờ đứng tên vay hộ, xem… |
| mục 15 | Chương 8, mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Giấy vay nợ nên viết thế nào, xem… |
| mục 16 | Chương 8, mục 26 | Không đứng tên làm giám đốc, người đại diện theo pháp luật hộ cho công ty của người khác («đứng tên pháp nhân hộ»), và không đưa thẻ căn cước cho người khác đăng ký doanh nghiệp | …và… |
| mục 16 | mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …Phần đó xem… |
| mục 17 | Chương 8, mục 38 | Không đưa tiền, quà cho người đang xử lý vụ việc của mình: từ 2 triệu đồng là tội đưa hối lộ; bị ép đưa mà tự khai báo trước khi bị phát giác thì được coi là không có tội | …Phần tội đưa hối lộ xem… |
| mục 18 | Chương 8, mục 29 | Đối phương đang say, đang ngủ, không tỉnh táo, hoặc có thể chưa đủ 16 tuổi thì không quan hệ tình dục, kể cả khi trước đó người đó đã đồng ý đi chơi, đi uống | …Đối phương say, ngủ, không tỉnh táo xem… |
| mục 19 | Chương 8, mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Cách xử lý xung đột xem… |
| mục 19 | Chương 8, mục 10 | Bị tấn công không tránh được thì có thể chống trả, nhưng chỉ đánh trả người đang ra tay, và họ dừng thì bạn dừng | …và… |
| mục 22 | Chương 1, mục 35 | Đừng bán thận vì nghĩ "mất một quả không sao": quả còn lại phải làm việc của hai quả, và 86% người từng bán thận nói sức khoẻ kém đi | …Cái giá về sức khỏe khi chỉ còn một quả thận xem… |
| mục 23 | Chương 8, mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …công an hay báo gia đình để đòi tiền sau khi quan hệ thì xem… |
| mục 26 | Chương 8, mục 10 | Bị tấn công không tránh được thì có thể chống trả, nhưng chỉ đánh trả người đang ra tay, và họ dừng thì bạn dừng | …Cách chống trả trong giới hạn xem… |
| mục 26 | Chương 8, mục 44 | Lắp khóa cửa chính, khóa cửa sổ và một đèn cảm biến ngoài cửa, ra ngoài thì khóa thật: chống trộm vào nhà dựa vào mấy thứ này, chỉ lắp chuông báo động thì không thấy tác dụng | …Giữ nhà khỏi trộm xem… |
| mục 29 | Chương 23, mục 22 | Không mua bằng, chứng chỉ giả, không nhờ người thi hộ để được tuyển dụng, lên bậc hay bổ nhiệm: bị phát hiện bao nhiêu năm sau vẫn bị xử, có thể bị buộc thôi việc và phạt tù | …Mua bằng giả hay nhờ thi hộ để được tuyển dụng xem… |

## 10-yeu-va-cuoi

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Khi tìm người yêu, gặp gỡ nhiều người thay vì bám riết một người: hai người có hợp nhau hay không không đoán trước được trước khi gặp mặt | …gặp gỡ nhiều người (… |
| đầu chương | mục 2 | Dừng lại ngay khi đối phương đã từ chối rõ ràng: tiếp tục nhắn tin quấy rối, xúc phạm hay đeo bám có thể bị phạt tiền hoặc xử hình sự | …), dừng lại khi đối phương đã từ chối (… |
| đầu chương | mục 3 | Khi tìm hiểu, nhìn hành động thay vì đoán «tín hiệu» để biết đối phương có thích mình hay không: ai chủ động, ai hẹn, ai giữ liên lạc | …), nhìn hành động thay vì đoán «tín hiệu» (… |
| đầu chương | mục 4 | Đánh giá mối quan hệ bằng cảm nhận của chính bạn khi ở cạnh nhau, không phải bằng bảng điều kiện của đối phương | …), cảm nhận của chính bạn khi ở cạnh nhau (… |
| đầu chương | mục 5 | Muốn nhanh thân hơn khi mới quen thì luân phiên trả lời bộ câu hỏi từ nông đến sâu, đừng học mẹo nói chuyện | …), bộ câu hỏi từ nông đến sâu (… |
| đầu chương | mục 6 | Khi cân nhắc yêu xa, đừng ngại khoảng cách mà hãy chuẩn bị cho 3 tháng đầu sau khi chuyển về gần nhau | …), yêu xa (… |
| đầu chương | mục 7 | Đọc số liệu hôn nhân chính thức của Cục Thống kê trước khi nghe người lớn giục cưới để hiểu đúng tuổi kết hôn và tỷ lệ ly hôn | …số liệu hôn nhân chính thức (… |
| đầu chương | mục 8 | Khi cân nhắc kết hôn, tính thêm lợi ích sức khoẻ nhưng nhớ trừ hao vì đó là số liệu quan sát | …), lợi ích sức khoẻ (… |
| đầu chương | mục 9 | Trước khi đăng ký kết hôn, tính khoản thời gian bằng «lao động không được trả công» và bàn rõ việc phân chia | …), «lao động không được trả công» (… |
| đầu chương | mục 16 | Ghi riêng một khoản cho việc «cưới vì cha mẹ, ông bà», đừng gộp chung với khoản của chính mình | …), «cưới vì cha mẹ, ông bà» (… |
| đầu chương | mục 17 | Coi chất lượng mối quan hệ là một khoản tính sức khoẻ: cãi nhau thì nhắm vào việc, không nhắm vào người, không chửi, không mỉa mai | …cãi nhau thì nhắm vào việc (… |
| đầu chương | mục 20 | Mối quan hệ mắc kẹt trong cãi nhau lặp lại và chiến tranh lạnh thì hai người cùng đi trị liệu cặp đôi (trừ khi có bạo lực gia đình): ngồi chờ thì hầu như không tự khá lên | …), trị liệu cặp đôi (… |
| đầu chương | mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …tài sản vợ chồng và thoả thuận (… |
| đầu chương | mục 11 | Khi cha mẹ cho tiền hoặc cho đất để con mua nhà, làm rõ bằng giấy tờ ngay lúc giao là cho riêng, cho chung hay cho vay | …), cha mẹ cho tiền hoặc cho đất (… |
| đầu chương | mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …), khoản nợ lớn không vì nhu cầu gia đình (… |
| đầu chương | mục 13 | Đăng ký kết hôn chỉ cần một tờ khai và giấy tờ tùy thân, hai người cùng có mặt ở Uỷ ban nhân dân xã, không mất lệ phí, thường nhận giấy ngay trong ngày | …), đăng ký kết hôn chỉ cần một tờ khai (… |
| đầu chương | mục 14 | Trước khi đăng ký kết hôn, cân nhắc đi khám sức khoẻ tiền hôn nhân; có bệnh nặng thì nói thật với người kia trước khi đăng ký | …), khám sức khoẻ tiền hôn nhân (… |
| đầu chương | mục 21 | Đã làm đám cưới cũng phải đăng ký kết hôn: chưa đăng ký thì luật không coi là vợ chồng, một người mất thì người kia không được thừa kế với tư cách vợ hoặc chồng | …), làm đám cưới cũng phải đăng ký kết hôn (… |
| đầu chương | mục 22 | Vợ hoặc chồng lén lấy tiền chung đem cho người ngoài hay tặng quà cho người livestream số tiền lớn: chưa ly hôn vẫn có thể yêu cầu toà chia tài sản chung, ly hôn thì toà tính lỗi khi chia | …), tiền chung đem cho người ngoài (… |
| đầu chương | mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …chi phí rút lui (… |
| đầu chương | mục 23 | Ly hôn khi có con chưa thành niên, ghi rõ bằng văn bản chuyện nuôi con và thăm con: ai trực tiếp nuôi, mỗi tháng cấp dưỡng bao nhiêu, gặp con lúc nào; ghi càng cụ thể, sau ly hôn càng ít phải ra toà | …), nuôi con và thăm con (… |
| đầu chương | mục 18 | Cặp đôi cùng giới, khi cả hai còn minh mẫn, lập di chúc, văn bản chọn trước người giám hộ và văn bản chọn người đại diện khi chữa bệnh: luật không coi hai người là vợ chồng, không lập thì người kia không được thừa kế, không được quyết định thay | …cặp đôi cùng giới lập di chúc (… |
| đầu chương | mục 19 | Đừng kết hôn để che giấu xu hướng tính dục, cũng đừng coi «hôn nhân hình thức» là cách cho xong chuyện: nó có thể bị coi là kết hôn giả tạo, còn muốn rút ra thì phải qua Toà án | …), «hôn nhân hình thức» (… |
| mục 4 | mục 17 | Coi chất lượng mối quan hệ là một khoản tính sức khoẻ: cãi nhau thì nhắm vào việc, không nhắm vào người, không chửi, không mỉa mai | …ính về ảnh hưởng của chất lượng mối quan hệ lên sức khoẻ xem… |
| mục 9 | mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …ật coi lao động trong gia đình như lao động có thu nhập, xem… |
| mục 10 | mục 11 | Khi cha mẹ cho tiền hoặc cho đất để con mua nhà, làm rõ bằng giấy tờ ngay lúc giao là cho riêng, cho chung hay cho vay | …là của riêng thì khi tranh chấp bị coi là tài sản chung, xem… |
| mục 11 | mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …Khoản vay một bên tự ký xem… |
| mục 12 | Chương 8, mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Quy tắc chung về giấy vay nợ và bảo lãnh xem… |
| mục 12 | Chương 8, mục 42 | Người nhà cờ bạc mắc nợ thì đừng vội trả thay: nợ do vợ hoặc chồng vi phạm pháp luật mà có là nợ riêng của người đó | …Nợ cờ bạc của người nhà xem… |
| mục 12 | mục 11 | Khi cha mẹ cho tiền hoặc cho đất để con mua nhà, làm rõ bằng giấy tờ ngay lúc giao là cho riêng, cho chung hay cho vay | …Vì vậy nên làm rõ ngay từ lúc giao như… |
| mục 13 | Chương 8, mục 24 | Trước khi cưới, xem giấy xác nhận tình trạng hôn nhân của người kia; người hứa cưới mà liên tục vay tiền, đòi chuyển tiền thì dừng lại | …bạn vẫn nên tự xem giấy tờ của người kia trước khi cưới, xem… |
| mục 13 | mục 21 | Đã làm đám cưới cũng phải đăng ký kết hôn: chưa đăng ký thì luật không coi là vợ chồng, một người mất thì người kia không được thừa kế với tư cách vợ hoặc chồng | …đám cưới mà chưa đăng ký thì luật không coi là vợ chồng, xem… |
| mục 14 | mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …Không huỷ được thì vẫn còn đường ly hôn, xem… |
| mục 15 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Bị bạo lực gia đình thì xem… |
| mục 15 | mục 23 | Ly hôn khi có con chưa thành niên, ghi rõ bằng văn bản chuyện nuôi con và thăm con: ai trực tiếp nuôi, mỗi tháng cấp dưỡng bao nhiêu, gặp con lúc nào; ghi càng cụ thể, sau ly hôn càng ít phải ra toà | …Có con chưa thành niên thì xem… |
| mục 16 | mục 8 | Khi cân nhắc kết hôn, tính thêm lợi ích sức khoẻ nhưng nhớ trừ hao vì đó là số liệu quan sát | …Nhưng nó không tự chuyển thành lợi ích sức khoẻ của bạn, xem… |
| mục 16 | mục 4 | Đánh giá mối quan hệ bằng cảm nhận của chính bạn khi ở cạnh nhau, không phải bằng bảng điều kiện của đối phương | …lượng mối quan hệ, vốn được đo bằng cảm nhận của chính bạn ở… |
| mục 16 | mục 9 | Trước khi đăng ký kết hôn, tính khoản thời gian bằng «lao động không được trả công» và bàn rõ việc phân chia | …Khoản thời gian ở… |
| mục 16 | mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …, khoản tiền ở… |
| mục 16 | mục 11 | Khi cha mẹ cho tiền hoặc cho đất để con mua nhà, làm rõ bằng giấy tờ ngay lúc giao là cho riêng, cho chung hay cho vay | …, khoản tiền ở… |
| mục 16 | mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …, khoản tiền ở… |
| mục 16 | mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …đến 12 và chi phí rút lui ở… |
| mục 17 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …g tay, hay chửi bới, đe doạ kéo dài là bạo lực gia đình, xem… |
| mục 17 | mục 20 | Mối quan hệ mắc kẹt trong cãi nhau lặp lại và chiến tranh lạnh thì hai người cùng đi trị liệu cặp đôi (trừ khi có bạo lực gia đình): ngồi chờ thì hầu như không tự khá lên | …Cãi mãi không sửa được thì xem… |
| mục 18 | Chương 17, mục 1 | Khi cha mẹ còn minh mẫn, lập văn bản chọn trước người giám hộ cho mình, có công chứng hoặc chứng thực | …Cách chọn trước người giám hộ xem… |
| mục 18 | Chương 17, mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | …Hình thức di chúc xem… |
| mục 19 | Chương 8, mục 24 | Trước khi cưới, xem giấy xác nhận tình trạng hôn nhân của người kia; người hứa cưới mà liên tục vay tiền, đòi chuyển tiền thì dừng lại | …Dấu hiệu bị lừa kết hôn xem… |
| mục 19 | mục 18 | Cặp đôi cùng giới, khi cả hai còn minh mẫn, lập di chúc, văn bản chọn trước người giám hộ và văn bản chọn người đại diện khi chữa bệnh: luật không coi hai người là vợ chồng, không lập thì người kia không được thừa kế, không được quyết định thay | …ì quan hệ với người yêu không được luật hôn nhân bảo vệ, xem… |
| mục 19 | mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …Thủ tục ly hôn xem… |
| mục 20 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Bị đánh thì xem… |
| mục 20 | mục 17 | Coi chất lượng mối quan hệ là một khoản tính sức khoẻ: cãi nhau thì nhắm vào việc, không nhắm vào người, không chửi, không mỉa mai | …Cách nói khi cãi nhau xem… |
| mục 21 | Chương 17, mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | … cho người sống chung chưa đăng ký thì phải lập di chúc, xem… |
| mục 21 | Chương 8, mục 23 | Nhà gái không thách cưới quá mức để làm điều kiện cưới; nhà trai đưa tiền, vàng trước khi cưới thì ghi rõ là quà cưới có điều kiện, có người làm chứng | …Tiền, vàng đưa trước khi cưới mà không cưới được xem… |
| mục 21 | mục 13 | Đăng ký kết hôn chỉ cần một tờ khai và giấy tờ tùy thân, hai người cùng có mặt ở Uỷ ban nhân dân xã, không mất lệ phí, thường nhận giấy ngay trong ngày | …Thủ tục xem… |
| mục 22 | Chương 5, mục 7 | Không tặng quà cho người livestream, không nạp tiền game, không chốt đơn theo cảm hứng | …Chính mình thì đừng tặng quà livestream, xem… |
| mục 22 | Chương 8, mục 22 | Đang yêu nhau hay đã cưới, chuyển tiền, mua đồ giá trị lớn cho người kia thì nói rõ là cho vay hay tặng; đã tặng thì gần như không đòi lại được | …Tiền đã cho người yêu khó đòi thế nào xem… |
| mục 22 | mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …Tài sản chung, riêng xem… |
| mục 22 | mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …Nợ vợ hoặc chồng tự vay xem… |
| mục 23 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Bị bạo lực gia đình thì xem… |
| mục 23 | mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …Thủ tục ly hôn xem… |

## 11-lan-ranh-cho-dan-cong-nghe

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Trước khi làm, hỏi trước một câu: hãng, nền tảng hay công ty có đi tố giác không; nếu bị điều tra hay tạm giữ, tìm luật sư hình sự ngay | …… |
| đầu chương | mục 1 | Trước khi làm, hỏi trước một câu: hãng, nền tảng hay công ty có đi tố giác không; nếu bị điều tra hay tạm giữ, tìm luật sư hình sự ngay | …hỏi trước có ai đi tố giác không (… |
| đầu chương | mục 2 | Không làm, không bán bản hack game, công cụ gian lận kể cả AI chỉ đọc màn hình, không mở máy chủ game lậu, không bán bản độ thêm tính năng cho ứng dụng nhắn tin | …), bản hack game (… |
| đầu chương | mục 3 | Không viết, không bán tool săn vé, săn sale, cày đơn ảo hay săn khuyến mãi tự động, kể cả khi chỉ là «bấm nút hộ» | …), tool săn vé, săn sale (… |
| đầu chương | mục 4 | Viết crawler thì chỉ lấy trang công khai không cần đăng nhập, không vượt rào chống thu thập, không đụng dữ liệu cá nhân và không đem bán | …), viết crawler (… |
| đầu chương | mục 5 | Không nhận gia công app, web cờ bạc, lừa đảo, khiêu dâm; không dựng cổng thanh toán hay dịch vụ mở khoá, xác thực tài khoản hộ «khách» | …), gia công app, web cờ bạc (… |
| đầu chương | mục 11 | Không hướng dẫn, không chia sẻ cách vượt chặn để vào trang mạng, ứng dụng đã bị giới hạn truy cập; không bán tài khoản hay công cụ để né chặn nội dung bị cấm | …), cách vượt chặn (… |
| đầu chương | mục 18 | Không bán, không kinh doanh công cụ tự bỏ qua hay chặn quảng cáo của ứng dụng người khác; cố ý cản trở hoạt động kinh doanh của doanh nghiệp khác bị phạt đến hàng trăm triệu đồng | …), công cụ chặn quảng cáo (… |
| đầu chương | mục 19 | Không dựng «trạm trung chuyển AI» bán lại quyền gọi mô hình AI của hãng nước ngoài; dữ liệu khách gửi qua trạm ra máy chủ nước ngoài là trách nhiệm của bạn | …), «trạm trung chuyển AI» (… |
| đầu chương | mục 20 | Không viết, không bán, không chia sẻ bản crack, keygen hay bản vá bẻ khoá bản quyền phần mềm; bán phần mềm đã bẻ khoá với quy mô thương mại có thể bị xử hình sự | …), bản crack, keygen (… |
| đầu chương | mục 21 | Không giúp ai tấn công từ chối dịch vụ (DDoS), không bán hay cho thuê nền tảng «kiểm tra tải» để bắn lưu lượng vào máy chủ người khác; thua game cũng đừng thuê người đánh sập máy chủ của đối phương | …), tấn công từ chối dịch vụ (… |
| đầu chương | mục 6 | Nghỉ việc thì bàn giao sạch tài khoản và quyền truy cập; không xoá dữ liệu, không cài cửa hậu, không đổi mật khẩu khoá hệ thống, kể cả khi công ty nợ lương | …bàn giao sạch tài khoản (… |
| đầu chương | mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | …), không mang theo mã nguồn (… |
| đầu chương | mục 12 | Đọc kỹ điều khoản «không làm cho đối thủ sau khi nghỉ việc» trước khi ký hợp đồng lao động; luật Việt Nam chỉ ghi rõ thoả thuận bảo vệ bí mật kinh doanh, còn hiệu lực của điều khoản cấm làm cho đối thủ thì chưa có hướng dẫn thống nhất | …), «không làm cho đối thủ sau khi nghỉ việc» (… |
| đầu chương | mục 13 | Mã nguồn viết theo nhiệm vụ công ty giao thuộc về công ty; dự án cá nhân, kể cả dự án mã nguồn mở, thì làm bằng thời gian và máy của mình, không trộn mã công ty | …), mã nguồn viết theo nhiệm vụ công ty giao (… |
| đầu chương | mục 14 | Dùng mã nguồn mở có giấy phép GPL trong sản phẩm đem phân phối thì làm đúng điều kiện giấy phép, như kèm mã nguồn, hoặc đổi sang thư viện khác; đừng coi mã nguồn mở là «không ai quản» | …), giấy phép GPL (… |
| đầu chương | mục 8 | Không chạy chương trình của mình trên máy tính, máy chủ hay camera của người khác; không lấy máy công ty đi đào tiền ảo | …chạy chương trình trên máy người khác (… |
| đầu chương | mục 9 | Không có văn bản cho phép thì đừng kiểm thử hệ thống của người khác; «có ý tốt» và «báo lại sau» không có trong luật để miễn tội | …), kiểm thử hệ thống của người khác (… |
| đầu chương | mục 10 | Phát hiện lỗ hổng bảo mật thì báo cho chủ quản hệ thống hoặc cơ quan công an; không tự ý khai thác, công bố, chia sẻ hay mua bán thông tin lỗ hổng | …), phát hiện lỗ hổng bảo mật (… |
| đầu chương | mục 15 | Làm ứng dụng thì chỉ thu dữ liệu cá nhân cần cho tính năng, xin đồng ý riêng cho từng mục đích, không đặt sẵn ô «đồng ý»; dữ liệu của trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ | …thu dữ liệu cá nhân (… |
| đầu chương | mục 16 | Mở website, ứng dụng bán hàng có chức năng đặt hàng thì thông báo với cơ quan quản lý thương mại điện tử trước khi chạy; làm sàn cho người khác vào bán thì phải là pháp nhân và đăng ký | …), website bán hàng phải thông báo (… |
| đầu chương | mục 17 | Đưa hệ thống AI ra cho người khác dùng dưới tên mình thì tự phân loại rủi ro trước, thông báo nếu rủi ro trung bình hoặc cao, và đánh dấu, gắn nhãn âm thanh, hình ảnh, video do AI tạo | …), đưa hệ thống AI ra cho người khác dùng (… |
| mục 3 | Chương 9, mục 8 | Nhận khuyến mãi bằng danh tính thật của mình; không mua số điện thoại ảo để lập hàng loạt tài khoản, không lợi dụng lỗi hệ thống để nhận lặp | …Về rủi ro lập tài khoản ảo săn khuyến mãi, xem… |
| mục 5 | Chương 9, mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …Cho mượn tài khoản ngân hàng nhận tiền hộ xem… |
| mục 6 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …oặc khởi kiện, không tự tay đụng vào hệ thống (đòi lương xem… |
| mục 7 | mục 13 | Mã nguồn viết theo nhiệm vụ công ty giao thuộc về công ty; dự án cá nhân, kể cả dự án mã nguồn mở, thì làm bằng thời gian và máy của mình, không trộn mã công ty | …iết trong giờ làm việc hoặc dùng tài nguyên công ty xem thêm… |
| mục 9 | mục 10 | Phát hiện lỗ hổng bảo mật thì báo cho chủ quản hệ thống hoặc cơ quan công an; không tự ý khai thác, công bố, chia sẻ hay mua bán thông tin lỗ hổng | …Phát hiện lỗ hổng xong phải báo và giữ kín thế nào, xem… |
| mục 10 | mục 9 | Không có văn bản cho phép thì đừng kiểm thử hệ thống của người khác; «có ý tốt» và «báo lại sau» không có trong luật để miễn tội | …Quyền được phép kiểm thử ban đầu là chuyện riêng, xem… |
| mục 11 | Chương 9, mục 3 | Thấy bài, video có nội dung bị pháp luật cấm trên mạng thì đọc xong là đóng; không tải về lưu, không chuyển vào nhóm, không bình luận hùa theo | …Về nội dung bị cấm trên mạng và văn hoá phẩm đồi truỵ, xem… |
| mục 11 | Chương 9, mục 4 | Không gửi phim khiêu dâm vào nhóm chat, không bán «tài nguyên», không lập nhóm chia sẻ, không gửi cho người dưới 18 tuổi | …và… |
| mục 12 | Chương 19, mục 21 | Nghỉ việc mà công ty đòi «phạt hợp đồng», giữ lương hay trừ lương: hỏi khoản đó dựa vào văn bản nào; luật chỉ cho đòi lại chi phí đào tạo có hợp đồng đào tạo, và đòi bồi thường khi bạn tự nghỉ trái luật | …đồng» khi bạn nghỉ thì hỏi khoản đó dựa vào văn bản nào, xem… |
| mục 12 | mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | …t kinh doanh của công ty cũ sang chỗ mới vẫn là vi phạm, xem… |
| mục 13 | mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | …Mang mã công ty đi khi nghỉ việc, xem… |
| mục 14 | mục 20 | Không viết, không bán, không chia sẻ bản crack, keygen hay bản vá bẻ khoá bản quyền phần mềm; bán phần mềm đã bẻ khoá với quy mô thương mại có thể bị xử hình sự | …Bẻ khoá phần mềm có bản quyền thì xem… |
| mục 15 | Chương 26, mục 9 | Đưa dữ liệu cá nhân của người dùng ra nước ngoài, kể cả lưu trên máy chủ hay đám mây ở nước ngoài, thì lập hồ sơ đánh giá tác động và gửi cơ quan chuyên trách trong 60 ngày | …Gửi dữ liệu người dùng ra máy chủ nước ngoài, xem… |
| mục 15 | mục 4 | Viết crawler thì chỉ lấy trang công khai không cần đăng nhập, không vượt rào chống thu thập, không đụng dữ liệu cá nhân và không đem bán | …Đem bán hay đưa dữ liệu người dùng cho bên khác, xem… |
| mục 16 | Chương 26, mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | …Muốn mở trang thu phí, sàn hay mạng xã hội, xem… |
| mục 16 | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | …và… |
| mục 17 | mục 19 | Không dựng «trạm trung chuyển AI» bán lại quyền gọi mô hình AI của hãng nước ngoài; dữ liệu khách gửi qua trạm ra máy chủ nước ngoài là trách nhiệm của bạn | …Bán lại quyền gọi mô hình AI của hãng nước ngoài, xem… |
| mục 18 | mục 3 | Không viết, không bán tool săn vé, săn sale, cày đơn ảo hay săn khuyến mãi tự động, kể cả khi chỉ là «bấm nút hộ» | …Viết, bán tool săn vé, săn sale xem… |
| mục 19 | Chương 14, mục 10 | Đừng đưa mã nguồn, khoá API và tài liệu riêng tư qua «trạm trung chuyển AI» không rõ nguồn gốc, nhất là khi để AI tự chạy lệnh | …Người dùng trạm trung chuyển có rủi ro riêng, xem… |
| mục 19 | mục 17 | Đưa hệ thống AI ra cho người khác dùng dưới tên mình thì tự phân loại rủi ro trước, thông báo nếu rủi ro trung bình hoặc cao, và đánh dấu, gắn nhãn âm thanh, hình ảnh, video do AI tạo | …Cung cấp dịch vụ AI dưới tên mình, xem… |
| mục 20 | Chương 9, mục 24 | Không đăng lại phim, truyện, sách lậu lên web, nhóm mạng xã hội hay link chia sẻ: không thu tiền vẫn là xâm phạm quyền tác giả, gắn quảng cáo kiếm tiền có thể bị xử hình sự | …Đăng lại phim, truyện, sách lậu xem… |
| mục 20 | mục 2 | Không làm, không bán bản hack game, công cụ gian lận kể cả AI chỉ đọc màn hình, không mở máy chủ game lậu, không bán bản độ thêm tính năng cho ứng dụng nhắn tin | …Hack game, máy chủ game lậu xem… |
| mục 21 | mục 9 | Không có văn bản cho phép thì đừng kiểm thử hệ thống của người khác; «có ý tốt» và «báo lại sau» không có trong luật để miễn tội | …bạn, hoặc hệ thống mà chủ quản đã cho phép bằng văn bản, xem… |
| mục 21 | mục 8 | Không chạy chương trình của mình trên máy tính, máy chủ hay camera của người khác; không lấy máy công ty đi đào tiền ảo | …ma (botnet) còn vướng tội phát tán chương trình gây hại, xem… |

## 12-khoi-nghiep-kinh-doanh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Chỉ đem số tiền mất trắng vẫn chịu được ra khởi nghiệp; không đụng vào tiền của cả nhà, không vay tiền để mở hàng | …số tiền mất trắng vẫn chịu được (… |
| đầu chương | mục 2 | Không ký bảo lãnh cá nhân cho khoản vay của công ty mình; vợ hoặc chồng càng không ký theo | …), bảo lãnh cá nhân (… |
| đầu chương | mục 25 | Gọi vốn làm ăn thì chỉ nói chuyện trực tiếp với người quen; không đăng lên mạng xã hội, lên nhóm để rủ người lạ góp tiền và hứa trả gốc cộng lãi | …), gọi vốn làm ăn (… |
| đầu chương | mục 27 | Mấy người góp vốn mở quán chung thì trước khi khai trương viết hợp đồng hợp tác: ai góp bao nhiêu, chia lời thế nào, ai quyết định, ai nhận lương, rút ra thế nào | …), hợp đồng hợp tác (… |
| đầu chương | mục 22 | Kinh doanh thua lỗ thì đóng cửa đúng thủ tục: trả hết nợ thì giải thể, không trả nổi thì làm thủ tục phá sản, đừng bỏ mặc doanh nghiệp | …), đóng cửa đúng thủ tục (… |
| đầu chương | mục 3 | Trước khi mở hàng, chọn đúng loại hình chủ thể: hộ kinh doanh, doanh nghiệp tư nhân trả nợ bằng toàn bộ tài sản của chủ, công ty trách nhiệm hữu hạn trả nợ trong phạm vi vốn góp nếu góp đủ vốn và tách tiền công ty khỏi tiền nhà | …loại hình chủ thể (… |
| đầu chương | mục 4 | Không đứng tên góp vốn, làm chủ công ty hộ người khác; cũng không nhờ người khác đứng tên phần vốn của mình | …), đứng tên góp vốn (… |
| đầu chương | mục 5 | Trước khi mua nhượng quyền thương mại, đòi hợp đồng mẫu và bản giới thiệu ít nhất 15 ngày làm việc trước khi ký, hỏi hệ thống đã chạy đủ 1 năm chưa, và chỉ ký hợp đồng bằng văn bản | …), nhượng quyền thương mại (… |
| đầu chương | mục 6 | Trước khi đăng ký doanh nghiệp, chuẩn bị sẵn tên, địa chỉ trụ sở, ngành nghề và vốn điều lệ; tự nộp hồ sơ qua mạng thì miễn lệ phí và có kết quả trong 3 ngày làm việc | …), đăng ký doanh nghiệp (… |
| đầu chương | mục 7 | Ngành nghề cần giấy phép hay điều kiện kinh doanh riêng thì chưa có giấy phép, chưa đủ điều kiện chưa mở cửa | …), giấy phép hay điều kiện kinh doanh riêng (… |
| đầu chương | mục 26 | Thuê mặt bằng mở quán thì trước khi ký hỏi rõ chỗ đó có được kinh doanh ngành của bạn không: căn hộ chung cư không được dùng vào mục đích khác ngoài để ở, trong nhà chung cư cũng có ngành bị cấm | …), thuê mặt bằng mở quán (… |
| đầu chương | mục 8 | Làm thực phẩm để bán thì trước tiên xem cần giấy phép gì: cơ sở sản xuất, quán ăn phải có giấy chứng nhận đủ điều kiện an toàn thực phẩm, còn bán nhỏ lẻ, thức ăn đường phố, hàng bao gói sẵn thì không phải xin nhưng vẫn phải giữ đủ điều kiện | …làm thực phẩm để bán (… |
| đầu chương | mục 9 | Thực phẩm đóng gói sẵn để bán thì nhãn phải có đủ các mục bắt buộc bằng tiếng Việt, ngày sản xuất và hạn sử dụng ghi theo thứ tự ngày, tháng, năm | …), thực phẩm đóng gói sẵn (… |
| đầu chương | mục 10 | Bán thực phẩm thường hay thực phẩm bảo vệ sức khoẻ thì không quảng cáo là chữa bệnh, không mượn hình bác sĩ, bệnh viện hay thư cảm ơn của người bệnh | …), không quảng cáo là chữa bệnh (… |
| đầu chương | mục 11 | Không chế biến, bán thịt động vật chết vì bệnh, không cho chất cấm vào thực phẩm, không làm thực phẩm giả: các việc này là tội hình sự, không chỉ bị phạt tiền | …), thịt động vật chết vì bệnh (… |
| đầu chương | mục 12 | Hộ kinh doanh, doanh nghiệp khai thuế đúng hạn, kể cả năm không phải nộp thuế; từ năm 2026 hộ kinh doanh không còn thuế khoán mà tự thông báo, tự khai theo doanh thu thực tế | …khai thuế đúng hạn (… |
| đầu chương | mục 13 | Hoá đơn chỉ xuất theo giao dịch thật, không mua bán hoá đơn; hộ kinh doanh có doanh thu năm trên 1 tỷ đồng phải dùng hoá đơn điện tử | …), hoá đơn chỉ xuất theo giao dịch thật (… |
| đầu chương | mục 14 | Người giả danh cơ quan thuế gọi điện, nhắn tin bảo cài ứng dụng, bấm đường link hay chuyển tiền thì không làm; chỉ dùng ứng dụng eTax Mobile tải từ App Store, Google Play, có nghi ngờ thì liên hệ thẳng cơ quan thuế quản lý | …), giả danh cơ quan thuế (… |
| đầu chương | mục 23 | Trước khi trả tiền thuê người vận hành shop online, học khoá «bán hàng không vốn» hay làm dropshipping, hỏi rõ sau này còn phải nộp thêm tiền không và đơn hàng từ đâu ra | …), học khoá «bán hàng không vốn» (… |
| đầu chương | mục 24 | Doanh nghiệp, hộ kinh doanh nhận cuộc gọi tự xưng cán bộ đăng ký kinh doanh, bảo xác thực thông tin, cài ứng dụng, chuyển tiền hay mua khoá học «bắt buộc», thì cúp máy và tự tra lại | …), tự xưng cán bộ đăng ký kinh doanh (… |
| đầu chương | mục 15 | Ký hợp đồng mua bán thì khoản nhận trước ghi rõ chữ «đặt cọc» và ghi mức phạt cọc, phạt vi phạm ghi con số cụ thể, cho khách nợ tiền hàng thì tra đối tác như khi cho vay | …ghi rõ chữ «đặt cọc» (… |
| đầu chương | mục 16 | Thuê người làm từ đủ 1 tháng thì ký hợp đồng lao động bằng văn bản ngay từ đầu, và nộp hồ sơ bảo hiểm xã hội trong 30 ngày | …), hợp đồng lao động bằng văn bản (… |
| đầu chương | mục 17 | Trả lương đúng hạn, đủ theo hợp đồng; tăng lương, thưởng, ứng lương, cho nhân viên vay thì đều ghi ra giấy | …), trả lương đúng hạn (… |
| đầu chương | mục 18 | Bán trước rồi mới sản xuất: dùng đặt trước và đơn nhỏ để thử xem có người mua, rồi mới bỏ tiền sản xuất | …bán trước rồi mới sản xuất (… |
| đầu chương | mục 19 | Có mẫu rồi, trước khi sản xuất hàng loạt thì rà một lượt danh sách: tỷ lệ hàng đạt, lượng đặt tối thiểu, tiền đọng trong hàng tồn, chứng nhận hợp quy, giấy phép, nhãn hiệu | …), trước khi sản xuất hàng loạt (… |
| đầu chương | mục 20 | Mỗi lô hàng nhập đều giữ hoá đơn, hợp đồng và thông tin nhà cung cấp; hàng rẻ bất thường so với giá thị trường thì không nhập; nhân viên nhập hàng giả cho công ty thì cả công ty lẫn người làm đều có thể bị xử hình sự | …), mỗi lô hàng nhập (… |
| đầu chương | mục 21 | Hình in trên sản phẩm, bao bì, nhãn treo và ảnh quảng cáo thì tự làm hoặc mua quyền sử dụng; đổi màu, thêm logo vào hình của người khác không làm nó thành hình của bạn | …), hình in trên sản phẩm (… |
| mục 1 | mục 3 | Trước khi mở hàng, chọn đúng loại hình chủ thể: hộ kinh doanh, doanh nghiệp tư nhân trả nợ bằng toàn bộ tài sản của chủ, công ty trách nhiệm hữu hạn trả nợ trong phạm vi vốn góp nếu góp đủ vốn và tách tiền công ty khỏi tiền nhà | …đừng đăng ký vốn điều lệ cao hơn số tiền bạn thật sự có, xem… |
| mục 1 | mục 2 | Không ký bảo lãnh cá nhân cho khoản vay của công ty mình; vợ hoặc chồng càng không ký theo | …Ký bảo lãnh cho khoản vay của công ty xem… |
| mục 2 | Chương 8, mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | … kiện đòi tiền bảo lãnh, thời hạn tố tụng và phí luật sư xem… |
| mục 3 | mục 6 | Trước khi đăng ký doanh nghiệp, chuẩn bị sẵn tên, địa chỉ trụ sở, ngành nghề và vốn điều lệ; tự nộp hồ sơ qua mạng thì miễn lệ phí và có kết quả trong 3 ngày làm việc | …vài chục đến vài trăm nghìn đồng, nộp qua mạng thì miễn, xem… |
| mục 3 | Chương 8, mục 26 | Không đứng tên làm giám đốc, người đại diện theo pháp luật hộ cho công ty của người khác («đứng tên pháp nhân hộ»), và không đưa thẻ căn cước cho người khác đăng ký doanh nghiệp | …Đứng tên chủ hộ hay giám đốc hộ người khác xem… |
| mục 4 | Chương 8, mục 26 | Không đứng tên làm giám đốc, người đại diện theo pháp luật hộ cho công ty của người khác («đứng tên pháp nhân hộ»), và không đưa thẻ căn cước cho người khác đăng ký doanh nghiệp | …Đứng tên giám đốc, người đại diện hộ xem… |
| mục 5 | mục 23 | Trước khi trả tiền thuê người vận hành shop online, học khoá «bán hàng không vốn» hay làm dropshipping, hỏi rõ sau này còn phải nộp thêm tiền không và đơn hàng từ đâu ra | …Lời mời «bán hàng không vốn», «cam kết có lãi» xem… |
| mục 6 | mục 3 | Trước khi mở hàng, chọn đúng loại hình chủ thể: hộ kinh doanh, doanh nghiệp tư nhân trả nợ bằng toàn bộ tài sản của chủ, công ty trách nhiệm hữu hạn trả nợ trong phạm vi vốn góp nếu góp đủ vốn và tách tiền công ty khỏi tiền nhà | …Vốn điều lệ ghi bao nhiêu thì phải góp đủ trong 90 ngày, xem… |
| mục 6 | mục 7 | Ngành nghề cần giấy phép hay điều kiện kinh doanh riêng thì chưa có giấy phép, chưa đủ điều kiện chưa mở cửa | …Ngành nghề cần giấy phép riêng xem… |
| mục 7 | mục 8 | Làm thực phẩm để bán thì trước tiên xem cần giấy phép gì: cơ sở sản xuất, quán ăn phải có giấy chứng nhận đủ điều kiện an toàn thực phẩm, còn bán nhỏ lẻ, thức ăn đường phố, hàng bao gói sẵn thì không phải xin nhưng vẫn phải giữ đủ điều kiện | …y phép và mức phạt riêng, ví dụ dùng ở đây là thực phẩm, xem… |
| mục 7 | mục 26 | Thuê mặt bằng mở quán thì trước khi ký hỏi rõ chỗ đó có được kinh doanh ngành của bạn không: căn hộ chung cư không được dùng vào mục đích khác ngoài để ở, trong nhà chung cư cũng có ngành bị cấm | …Thuê mặt bằng trước khi biết chỗ đó được mở ngành gì xem… |
| mục 8 | Chương 5, mục 29 | Mua phải thực phẩm không an toàn: giữ lại thực phẩm, bao bì, hoá đơn trước khi khiếu nại, rồi đòi bồi thường thiệt hại thực tế | …Mua phải thực phẩm không an toàn xem… |
| mục 8 | mục 11 | Không chế biến, bán thịt động vật chết vì bệnh, không cho chất cấm vào thực phẩm, không làm thực phẩm giả: các việc này là tội hình sự, không chỉ bị phạt tiền | …Bán thịt thì thịt phải qua kiểm tra thú y, xem… |
| mục 10 | Chương 6, mục 10 | Đừng bỏ nhiều tiền mua thực phẩm chức năng, cao bổ, đồ bổ để "bồi bổ cơ thể" | …Người mua thì xem… |
| mục 11 | mục 20 | Mỗi lô hàng nhập đều giữ hoá đơn, hợp đồng và thông tin nhà cung cấp; hàng rẻ bất thường so với giá thị trường thì không nhập; nhân viên nhập hàng giả cho công ty thì cả công ty lẫn người làm đều có thể bị xử hình sự | …Nhân viên nhập hàng giả cho cơ sở xem… |
| mục 12 | mục 14 | Người giả danh cơ quan thuế gọi điện, nhắn tin bảo cài ứng dụng, bấm đường link hay chuyển tiền thì không làm; chỉ dùng ứng dụng eTax Mobile tải từ App Store, Google Play, có nghi ngờ thì liên hệ thẳng cơ quan thuế quản lý | …Kẻ giả danh cơ quan thuế gọi điện đòi tiền xem… |
| mục 14 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã chuyển tiền thì xem… |
| mục 14 | Chương 8, mục 3 | Nhớ quy tắc «6 không» chống lừa đảo: không đưa thông tin, không bấm đường link lạ, không chuyển tiền trước; cơ quan nhà nước không điều tra qua điện thoại | …, quy tắc chung xem… |
| mục 14 | mục 24 | Doanh nghiệp, hộ kinh doanh nhận cuộc gọi tự xưng cán bộ đăng ký kinh doanh, bảo xác thực thông tin, cài ứng dụng, chuyển tiền hay mua khoá học «bắt buộc», thì cúp máy và tự tra lại | …Kẻ tự xưng cán bộ đăng ký kinh doanh xem… |
| mục 15 | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Thời hiệu khởi kiện xem… |
| mục 15 | Chương 15, mục 10 | Đặt cọc mua nhà thì biết trước luật cọc: bạn bỏ thì mất cọc, bên bán bỏ thì trả cọc và thêm một khoản bằng tiền cọc; muốn lấy lại cọc khi không vay được ngân hàng thì ghi điều đó vào giấy cọc | …Đặt cọc mua nhà xem… |
| mục 16 | Chương 19, mục 19 | Làm việc từ 1 tháng trở lên mà chưa có hợp đồng lao động bằng văn bản thì đề nghị ký ngay; hợp đồng có thời hạn đã hết mà bạn vẫn làm, quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …Người lao động đòi quyền lợi xem… |
| mục 17 | Chương 8, mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Cách viết giấy vay xem… |
| mục 18 | mục 15 | Ký hợp đồng mua bán thì khoản nhận trước ghi rõ chữ «đặt cọc» và ghi mức phạt cọc, phạt vi phạm ghi con số cụ thể, cho khách nợ tiền hàng thì tra đối tác như khi cho vay | …trả trước của khách thì ghi rõ là đặt cọc hay trả trước, xem… |
| mục 19 | mục 8 | Làm thực phẩm để bán thì trước tiên xem cần giấy phép gì: cơ sở sản xuất, quán ăn phải có giấy chứng nhận đủ điều kiện an toàn thực phẩm, còn bán nhỏ lẻ, thức ăn đường phố, hàng bao gói sẵn thì không phải xin nhưng vẫn phải giữ đủ điều kiện | …Làm thực phẩm thì xem… |
| mục 19 | mục 20 | Mỗi lô hàng nhập đều giữ hoá đơn, hợp đồng và thông tin nhà cung cấp; hàng rẻ bất thường so với giá thị trường thì không nhập; nhân viên nhập hàng giả cho công ty thì cả công ty lẫn người làm đều có thể bị xử hình sự | …Dùng hình, nhãn hiệu của người khác xem… |
| mục 20 | mục 21 | Hình in trên sản phẩm, bao bì, nhãn treo và ảnh quảng cáo thì tự làm hoặc mua quyền sử dụng; đổi màu, thêm logo vào hình của người khác không làm nó thành hình của bạn | …Dùng hình của người khác xem… |
| mục 21 | mục 20 | Mỗi lô hàng nhập đều giữ hoá đơn, hợp đồng và thông tin nhà cung cấp; hàng rẻ bất thường so với giá thị trường thì không nhập; nhân viên nhập hàng giả cho công ty thì cả công ty lẫn người làm đều có thể bị xử hình sự | …Điều 226 xử hàng giả mạo nhãn hiệu, mức phạt xem… |
| mục 21 | mục 19 | Có mẫu rồi, trước khi sản xuất hàng loạt thì rà một lượt danh sách: tỷ lệ hàng đạt, lượng đặt tối thiểu, tiền đọng trong hàng tồn, chứng nhận hợp quy, giấy phép, nhãn hiệu | …Tra nhãn hiệu trước khi sản xuất xem… |
| mục 22 | mục 24 | Doanh nghiệp, hộ kinh doanh nhận cuộc gọi tự xưng cán bộ đăng ký kinh doanh, bảo xác thực thông tin, cài ứng dụng, chuyển tiền hay mua khoá học «bắt buộc», thì cúp máy và tự tra lại | …Các cuộc gọi lừa đảo nhắm vào doanh nghiệp mới lập xem… |
| mục 23 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã chuyển tiền thì xem… |
| mục 23 | mục 5 | Trước khi mua nhượng quyền thương mại, đòi hợp đồng mẫu và bản giới thiệu ít nhất 15 ngày làm việc trước khi ký, hỏi hệ thống đã chạy đủ 1 năm chưa, và chỉ ký hợp đồng bằng văn bản | …Mời gọi nhượng quyền thì tra theo… |
| mục 24 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã chuyển tiền thì xem… |
| mục 24 | mục 14 | Người giả danh cơ quan thuế gọi điện, nhắn tin bảo cài ứng dụng, bấm đường link hay chuyển tiền thì không làm; chỉ dùng ứng dụng eTax Mobile tải từ App Store, Google Play, có nghi ngờ thì liên hệ thẳng cơ quan thuế quản lý | …Kẻ tự xưng cơ quan thuế đòi tiền xem… |
| mục 24 | mục 12 | Hộ kinh doanh, doanh nghiệp khai thuế đúng hạn, kể cả năm không phải nộp thuế; từ năm 2026 hộ kinh doanh không còn thuế khoán mà tự thông báo, tự khai theo doanh thu thực tế | …, kê khai thuế xem… |
| mục 24 | mục 22 | Kinh doanh thua lỗ thì đóng cửa đúng thủ tục: trả hết nợ thì giải thể, không trả nổi thì làm thủ tục phá sản, đừng bỏ mặc doanh nghiệp | …Không định làm nữa thì giải thể theo… |
| mục 25 | Chương 5, mục 5 | Nghe «lãi cao», «cam kết giữ vốn», «chắc chắn lời» từ nơi không phải ngân hàng thì bỏ đi | …Người góp tiền tự bảo vệ xem… |
| mục 25 | Chương 17, mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …, người già xem… |
| mục 25 | mục 27 | Mấy người góp vốn mở quán chung thì trước khi khai trương viết hợp đồng hợp tác: ai góp bao nhiêu, chia lời thế nào, ai quyết định, ai nhận lương, rút ra thế nào | …hoặc chuyển tiền góp thành phần vốn và ghi vào hợp đồng, xem… |
| mục 26 | mục 7 | Ngành nghề cần giấy phép hay điều kiện kinh doanh riêng thì chưa có giấy phép, chưa đủ điều kiện chưa mở cửa | …Ngành cần giấy phép xem… |
| mục 27 | mục 3 | Trước khi mở hàng, chọn đúng loại hình chủ thể: hộ kinh doanh, doanh nghiệp tư nhân trả nợ bằng toàn bộ tài sản của chủ, công ty trách nhiệm hữu hạn trả nợ trong phạm vi vốn góp nếu góp đủ vốn và tách tiền công ty khỏi tiền nhà | …Muốn có chủ thể riêng thì xem… |
| mục 27 | mục 25 | Gọi vốn làm ăn thì chỉ nói chuyện trực tiếp với người quen; không đăng lên mạng xã hội, lên nhóm để rủ người lạ góp tiền và hứa trả gốc cộng lãi | …Rủ thêm người góp tiền xem… |

## 13-tinh-huong-khan-cap

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 8, mục 3 | Nhớ quy tắc «6 không» chống lừa đảo: không đưa thông tin, không bấm đường link lạ, không chuyển tiền trước; cơ quan nhà nước không điều tra qua điện thoại | …Quy tắc chống lừa đảo xem… |
| đầu chương | Chương 8, mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …Bị doạ tung ảnh để đòi tiền xem… |
| đầu chương | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …i ngay ngân hàng đề nghị khoá tài khoản rồi báo công an, xem… |
| đầu chương | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …có người ngã gục, không thở bình thường (… |
| đầu chương | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …), người già bị ngã (… |
| đầu chương | mục 26 | Có người bị hóc, không nói được: với người từ 1 tuổi trở lên, đứng sau lưng vỗ lưng 5 cái rồi ép bụng 5 cái; người gục xuống thì ép tim | …), bị hóc, không nói được (… |
| đầu chương | mục 43 | Trẻ dưới 1 tuổi bị hóc, không khóc ra tiếng: úp sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm xen kẽ, không ép bụng | …), trẻ dưới 1 tuổi bị hóc (… |
| đầu chương | mục 44 | Trẻ dưới 1 tuổi không phản ứng, không thở bình thường: bật loa ngoài gọi 115 và hồi sinh tim phổi cho trẻ nhũ nhi, ấn ngực 30 lần rồi thổi 2 hơi | …), trẻ dưới 1 tuổi không phản ứng, không thở bình thường (… |
| đầu chương | mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …méo miệng, một bên tay yếu (… |
| đầu chương | mục 4 | Đột nhiên chóng mặt quay cuồng, đứng không vững, nhìn một thành hai, một mắt tối sầm, hoặc chỉ tay không trúng mũi mình: cũng coi là đột quỵ, gọi 115 | …), chóng mặt quay cuồng (… |
| đầu chương | mục 5 | Một mắt đột nhiên tối sầm như bị kéo rèm, dù vài phút sau tự hết, cũng coi như đột quỵ và đi cấp cứu ngay trong ngày | …), một mắt đột nhiên tối sầm (… |
| đầu chương | mục 6 | Một mắt căng đau, đỏ, nhìn đèn thấy quầng cầu vồng, kèm đau đầu buồn nôn: đi cấp cứu mắt ngay trong ngày | …), một mắt căng đau, đỏ (… |
| đầu chương | mục 7 | Ngực đau như bị đè, tức, thắt quá 15 phút không đỡ, hoặc đau kèm vã mồ hôi lạnh, buồn nôn, khó thở: gọi 115, đừng cố chịu, đừng tự lái xe | …), ngực đau như bị đè (… |
| đầu chương | mục 8 | Đột nhiên đau dữ dội như bị xé, lan từ ngực ra sau lưng, xuống thắt lưng: gọi 115 và nói rõ «đau như bị xé» | …), đau dữ dội như bị xé (… |
| đầu chương | mục 9 | Đột nhiên đau đầu dữ dội nhất từ trước đến nay, đạt đỉnh trong vòng một giờ: đi cấp cứu ngay để chụp CT sọ não | …), đau đầu dữ dội nhất từ trước đến nay (… |
| đầu chương | mục 10 | Người già va đầu, hai ba tuần đến vài tháng sau đi đứng không vững, chậm chạp, hay buồn ngủ hoặc yếu một bên: đưa đi chụp CT sọ não | …), người già va đầu (… |
| đầu chương | mục 11 | Một bên chân đột nhiên sưng, căng, ấn đau: đi khám sớm; thêm khó thở đột ngột hoặc đau ngực thì gọi 115 ngay | …), một bên chân đột nhiên sưng (… |
| đầu chương | mục 15 | Đột nhiên nổi mẩn khắp người, kèm khó thở hoặc choáng ngất: xử lý như sốc phản vệ, gọi 115 ngay và nói rõ | …), nổi mẩn khắp người, kèm khó thở (… |
| đầu chương | mục 16 | Có người co giật ngã xuống: dọn đồ xung quanh, cho nằm nghiêng, xem đồng hồ tính giờ, không nhét gì vào miệng; trẻ sốt cao co giật cũng làm vậy | …), có người co giật (… |
| đầu chương | mục 17 | Người tiểu đường đột nhiên run, vã mồ hôi lạnh, nói lắp: nếu còn tỉnh và nuốt được thì cho ăn 15 gam đường, 15 phút sau đo lại | …), người tiểu đường đột nhiên run (… |
| đầu chương | mục 49 | Đi ngoài phân đen như hắc ín, dính bồn cầu: đi cấp cứu ngay trong ngày; choáng váng, vã mồ hôi lạnh hoặc nôn ra máu thì gọi 115 | …), đi ngoài phân đen như hắc ín (… |
| đầu chương | mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …chảy máu nhiều (… |
| đầu chương | mục 13 | Bị chó, mèo cắn hay cào rách da, rửa ngay bằng xà phòng và nước chảy ít nhất 15 phút, trong ngày đi tiêm vắc xin dại, kể cả khi là chó nhà | …), bị chó, mèo cắn (… |
| đầu chương | mục 14 | Bị bỏng nước sôi, bỏng nhiệt thì xả ngay dưới vòi nước mát 20 phút; đừng bôi kem đánh răng, nước mắm, dầu | …), bỏng nước sôi (… |
| đầu chương | mục 40 | Dao, thanh sắt, mảnh kính đâm vào người: ấn quanh vật đâm để cầm máu, đừng rút nó ra | …), dao, thanh sắt, mảnh kính đâm vào người (… |
| đầu chương | mục 41 | Nghi gãy xương thì đừng cử động chỗ đó nữa: đỡ giữ nguyên, chườm lạnh mỗi lần không quá 20 phút, đừng tự nắn | …), nghi gãy xương (… |
| đầu chương | mục 47 | Bị đứt rời ngón tay, ngón chân: ấn chặt vết thương cầm máu trước; phần bị đứt bọc gạc ẩm, cho vào túi kín, đặt túi vào nước đá; đến bệnh viện có bác sĩ phẫu thuật bàn tay | …), đứt rời ngón tay (… |
| đầu chương | mục 48 | Răng vĩnh viễn (răng mọc sau khi thay răng sữa) bị va văng cả chiếc: cầm thân răng tráng qua, đặt lại được thì đặt lại, không đặt được thì ngâm vào sữa, đi khám răng ngay; răng sữa thì đừng cắm lại | …), răng vĩnh viễn bị va văng (… |
| đầu chương | mục 18 | Thấy người bị điện giật, ngắt điện trước, hoặc gạt nguồn điện ra bằng que gỗ khô, rồi mới chạm vào người; không kéo bằng tay không | …bị điện giật (… |
| đầu chương | mục 19 | Báo khí CO kêu, hoặc cả nhà cùng đau đầu, chóng mặt, buồn nôn khi đang sưởi than, chạy máy phát điện: đưa mọi người ra ngoài trời trước, rồi mới gọi điện | …), báo khí CO kêu (… |
| đầu chương | mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …), uống nhầm chất tẩy rửa, thuốc trừ sâu (… |
| đầu chương | mục 21 | Axit, kiềm hay hoá chất khác bắn lên người: cởi ngay quần áo dính hoá chất, xả nhiều nước sạch đang chảy ít nhất 15 phút; bắn vào mắt thì banh mí mắt ra mà xả, rồi đi khám ngay | …), hoá chất bắn lên người (… |
| đầu chương | mục 22 | Trời nóng mà có người chóng mặt, buồn nôn, da nóng đỏ hay lơ mơ: đưa ngay vào chỗ mát, cởi bớt quần áo, làm mát bằng nước; người lơ mơ thì không cho uống, gọi 115 | …), trời nóng mà có người chóng mặt (… |
| đầu chương | mục 23 | Người bị say nóng mà còn tỉnh thì cho uống nước mát từng ngụm nhỏ; không uống rượu bia, nước quá ngọt, quá lạnh, không uống viên muối | …), người bị say nóng (… |
| đầu chương | mục 24 | Khi cháy nhà, cúi thấp hoặc bò dưới khói, che mũi miệng bằng khăn ướt, sờ cửa trước khi mở, cửa nóng thì không mở; đi thang bộ, không đi thang máy, ra được rồi thì không quay lại | …), khi cháy nhà (… |
| đầu chương | mục 25 | Thấy người đuối nước, hô hoán và gọi 114, 115; đưa sào, ném phao từ trên bờ, không nhảy xuống nước | …), thấy người đuối nước (… |
| đầu chương | mục 30 | Khi động đất, xem mình đang ở loại nhà nào: nhà kiên cố xây theo thiết kế chịu động đất thì nấp tại chỗ; nhà cũ yếu, cửa chỉ cách vài bước thì ra chỗ trống | …), khi động đất (… |
| đầu chương | mục 45 | Trẻ nuốt pin cúc áo, hoặc nuốt từ hai viên bi nam châm trở lên: đưa ngay đến cấp cứu ở bệnh viện có nội soi, đừng chờ trẻ tự đi ngoài ra, đừng cố gây nôn | …), trẻ nuốt pin cúc áo (… |
| đầu chương | mục 46 | Có người say rượu: cho nằm nghiêng, luôn có người ngồi canh, đừng để họ ngủ một mình; gọi không tỉnh, thở chậm hoặc không đều, co giật, người lạnh thì gọi 115 | …), có người say rượu (… |
| đầu chương | mục 27 | Đi rừng, leo núi, trekking mà bị lạc, hoặc xe hỏng ở vùng hẻo lánh: ở yên một chỗ hoặc bên cạnh xe, gọi báo vị trí, giữ ấm, che nắng mưa, tiết kiệm nước, không đi lung tung | …đi rừng bị lạc (… |
| đầu chương | mục 28 | Run lập cập, nói líu nhíu, đi loạng choạng là mất nhiệt: thay đồ ướt, quấn kín người, làm ấm phần thân trước, cho uống đồ nóng ngọt, không uống rượu | …), mất nhiệt (… |
| đầu chương | mục 29 | Bị rắn cắn: ngồi yên, giữ chi bị cắn bất động, tháo nhẫn đồng hồ, đưa ngay đến bệnh viện có huyết thanh kháng nọc rắn; không rạch, không hút, không buộc garô chặt, không đi tìm thầy lang | …), bị rắn cắn (… |
| đầu chương | mục 31 | Gặp chó lạ, chó dữ hay đàn chó thả rông: đứng yên, không chạy, đứng nghiêng người, không nhìn thẳng mắt nó, rồi lùi chậm; bị vật ngã thì cuộn người, lấy tay che tai và gáy | …), gặp chó lạ, chó dữ (… |
| đầu chương | mục 32 | Đang ở ngoài trời mà có dông sét: vào ô tô mui kín hoặc nhà kiên cố; tránh đồi cao, cây đứng một mình, mặt nước và hàng rào kim loại | …), dông sét (… |
| đầu chương | mục 33 | Đi lên vùng cao như Tây Tạng, Nepal thì lên từ từ theo độ cao chỗ ngủ (đêm đó ngủ ở độ cao bao nhiêu); triệu chứng nặng lên thì xuống thấp, đừng cố | …), đi lên vùng cao (… |
| đầu chương | mục 34 | Bị ve bám vào da, dùng nhíp đầu nhọn kẹp sát da rồi kéo thẳng ra đều tay; không bôi dầu, không hơ lửa | …), bị ve bám (… |
| đầu chương | mục 35 | Ở ngoài trời, nước suối, nước sông đều đun sôi rồi mới uống; sôi 1 phút là đủ, ở độ cao thường gặp khi du lịch không cần đun lâu hơn | …), nước suối, nước sông đều đun sôi (… |
| đầu chương | mục 36 | Ở nơi vắng vẻ bị người lạ chặn đòi tiền: đưa tiền, không đánh trả, nhớ đặc điểm của họ, thoát ra rồi gọi 113 | …bị người lạ chặn đòi tiền (… |
| đầu chương | mục 37 | Gặp một đám người đánh nhau thì lùi ra và đi chỗ khác; đừng xông vào can, đừng đứng xem, đừng nhặt gậy gộc dưới đất; muốn báo thì lùi ra chỗ an toàn rồi gọi 113 | …), gặp một đám người đánh nhau (… |
| đầu chương | mục 39 | Bị thương hay mất tiền vì cứu người: đòi người gây ra tai nạn bồi thường trước, rồi hỏi Uỷ ban nhân dân xã về việc xét công nhận theo chính sách người có công | …), bị thương hay mất tiền vì cứu người (… |
| đầu chương | mục 38 | Nghi đã phơi nhiễm HIV thì trong 72 giờ đi lấy thuốc dự phòng sau phơi nhiễm (PEP), càng sớm càng tốt | …nghi đã phơi nhiễm HIV (… |
| đầu chương | mục 42 | Bị xâm hại tình dục: đến chỗ an toàn rồi gọi 113; trước khi được khám đừng tắm, đừng giặt quần áo, đừng dọn phòng; trong 72 giờ đến bệnh viện | …), bị xâm hại tình dục (… |
| mục 1 | mục 44 | Trẻ dưới 1 tuổi không phản ứng, không thở bình thường: bật loa ngoài gọi 115 và hồi sinh tim phổi cho trẻ nhũ nhi, ấn ngực 30 lần rồi thổi 2 hơi | …Trẻ dưới 1 tuổi làm khác và phải thổi ngạt, xem… |
| mục 2 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …không trả lời, không thở bình thường thì ép tim như… |
| mục 2 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …Phòng ngã xem… |
| mục 2 | Chương 8, mục 15 | Trên mạng không chửi người, không bịa chuyện, không chia sẻ điều chưa kiểm chứng; bị tấn công trên mạng thì giữ chứng cứ trước rồi mới báo | …Bị bêu riếu trên mạng xem… |
| mục 2 | mục 10 | Người già va đầu, hai ba tuần đến vài tháng sau đi đứng không vững, chậm chạp, hay buồn ngủ hoặc yếu một bên: đưa đi chụp CT sọ não | …Người già va đầu rồi vài tuần sau lơ mơ xem… |
| mục 2 | mục 39 | Bị thương hay mất tiền vì cứu người: đòi người gây ra tai nạn bồi thường trước, rồi hỏi Uỷ ban nhân dân xã về việc xét công nhận theo chính sách người có công | …Bị thương hay mất tiền vì cứu người xem… |
| mục 4 | mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …Ngoài ba thao tác «mặt, tay, lời nói» ở… |
| mục 6 | Chương 6, mục 16 | Đừng mua kính chống ánh sáng xanh để "bảo vệ mắt", cũng đừng tin "nhìn màn hình vài tháng là hỏng mắt"; nhưng mắt căng đau, đỏ thì phải đi cấp cứu | …Kính chống ánh sáng xanh có tác dụng không, xem… |
| mục 6 | mục 5 | Một mắt đột nhiên tối sầm như bị kéo rèm, dù vài phút sau tự hết, cũng coi như đột quỵ và đi cấp cứu ngay trong ngày | …t nhiên không thấy mà không đau không đỏ là chuyện khác, xem… |
| mục 10 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …Phòng ngã xem… |
| mục 10 | Chương 17, mục 11 | Cha mẹ ngày càng hay quên đến mức ảnh hưởng sinh hoạt thì đưa đi khám chuyên khoa thần kinh hoặc lão khoa một lần, loại trừ trước các nguyên nhân sửa được như trầm cảm, thuốc đang uống, nghe kém, nhìn kém | …Trí nhớ kém dần từng năm mà không do va đầu, xem… |
| mục 13 | Chương 8, mục 28 | Nuôi chó phải dắt dây hoặc đeo rọ mõm khi ra nơi công cộng, tiêm phòng dại đủ; chó cắn người thì chủ phải bồi thường | …Nuôi chó thì tiêm phòng dại cho chó, ra ngoài dắt dây, xem… |
| mục 14 | Chương 20, mục 17 | Tắm cho trẻ thì cho nước lạnh vào chậu trước rồi mới pha nước nóng, thử bằng mặt trong cổ tay hoặc khuỷu tay rồi mới đặt trẻ vào; bình nóng lạnh trực tiếp chỉnh được nhiệt độ thì đặt dưới 50 ℃ | …Tắm cho trẻ sơ sinh thế nào để khỏi bỏng, xem… |
| mục 16 | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …giới hạn trách nhiệm khi cứu người lạ xem… |
| mục 18 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …ện giật thì ép tim và dùng máy sốc điện như bình thường, xem… |
| mục 19 | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Lắp báo khí CO và không đốt than trong phòng kín xem… |
| mục 19 | Chương 35, mục 5 | Mất điện sau bão, lũ thì đừng chạy máy phát điện trong nhà, trong ga ra, trong ki-ốt; đặt máy ở ngoài trời, xa cửa ra vào và cửa sổ ít nhất 6 m; đừng đốt than, đốt bếp ga để sưởi trong phòng kín, đừng nổ máy ô tô trong ga ra để sưởi | …Mất điện thì không chạy máy phát điện trong nhà, xem… |
| mục 20 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Không trữ thuốc trừ sâu trong nhà xem… |
| mục 20 | Chương 1, mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Uống thuốc diệt cỏ được cứu vẫn hỏng phổi, xem… |
| mục 20 | mục 19 | Báo khí CO kêu, hoặc cả nhà cùng đau đầu, chóng mặt, buồn nôn khi đang sưởi than, chạy máy phát điện: đưa mọi người ra ngoài trời trước, rồi mới gọi điện | …Khí CO xem… |
| mục 20 | mục 14 | Bị bỏng nước sôi, bỏng nhiệt thì xả ngay dưới vòi nước mát 20 phút; đừng bôi kem đánh răng, nước mắm, dầu | …Bỏng nhiệt xem… |
| mục 20 | mục 21 | Axit, kiềm hay hoá chất khác bắn lên người: cởi ngay quần áo dính hoá chất, xả nhiều nước sạch đang chảy ít nhất 15 phút; bắn vào mắt thì banh mí mắt ra mà xả, rồi đi khám ngay | …Hoá chất bắn lên người xem… |
| mục 20 | mục 45 | Trẻ nuốt pin cúc áo, hoặc nuốt từ hai viên bi nam châm trở lên: đưa ngay đến cấp cứu ở bệnh viện có nội soi, đừng chờ trẻ tự đi ngoài ra, đừng cố gây nôn | …Trẻ nuốt pin cúc áo xem… |
| mục 21 | Chương 19, mục 11 | Bị tai nạn khi làm việc hoặc trên đường đi làm, về nhà: báo ngay người phụ trách, giữ giấy tờ khám chữa; công ty phải tạm ứng tiền cấp cứu, trả đủ lương trong lúc điều trị, rồi giới thiệu bạn đi giám định | …thủ tục tai nạn lao động xem… |
| mục 21 | Chương 19, mục 10 | Bụi phổi, điếc do tiếng ồn không chữa khỏi được: đòi công ty cấp đủ khẩu trang chống bụi, nút tai, kính bảo hộ miễn phí; thấy rõ nguy cơ tai nạn đe doạ tính mạng thì được dừng việc, báo ngay quản lý, mà vẫn được trả lương | …Đồ bảo hộ trước khi vào làm xem… |
| mục 21 | mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …Uống nhầm hoá chất trong nhà xem… |
| mục 22 | Chương 35, mục 4 | Ngày nắng nóng gay gắt, mỗi ngày gọi điện hoặc ghé thăm người già và người bệnh mạn tính trong nhà ít nhất hai lần; cho họ ở phòng bật điều hoà, nhà không có điều hoà thì đưa đến trung tâm thương mại, thư viện vài tiếng; trời rất nóng thì đừng chỉ dựa vào quạt | …Chăm người già trong đợt nắng nóng xem… |
| mục 22 | mục 23 | Người bị say nóng mà còn tỉnh thì cho uống nước mát từng ngụm nhỏ; không uống rượu bia, nước quá ngọt, quá lạnh, không uống viên muối | …Uống gì khi say nóng còn tỉnh xem… |
| mục 23 | mục 22 | Trời nóng mà có người chóng mặt, buồn nôn, da nóng đỏ hay lơ mơ: đưa ngay vào chỗ mát, cởi bớt quần áo, làm mát bằng nước; người lơ mơ thì không cho uống, gọi 115 | …các cách dội nước, đắp khăn, ngâm nước ở… |
| mục 24 | Chương 1, mục 6 | Không sạc xe máy điện, xe đạp điện ở hành lang, cầu thang hay qua đêm không người trông; ở chung cư thì sạc ở khu sạc riêng | …ỗ để xe máy ở tầng trệt thường nằm ngay lối ra duy nhất, xem… |
| mục 24 | Chương 1, mục 11 | Nhà có trẻ nhỏ thì lắp chặn mở cửa sổ hoặc lưới, khung chắn ban công; khung chắn phải có cửa mở được từ bên trong để thoát khi cháy | …hung sắt, «chuồng cọp» phải có cửa mở được từ bên trong, xem… |
| mục 24 | Chương 9, mục 28 | Khi đốt vàng mã, đốt rơm rạ, đốt nương hay nấu ăn gần rừng, không để lửa lan vào rừng; thấy cháy rừng thì gọi 114 | …Cháy rừng xem… |
| mục 25 | Chương 1, mục 12 | Không rời mắt khỏi trẻ khi ở gần nước, cho trẻ học bơi; đi thuyền, tắm sông, tắm biển thì mặc áo phao | …số trẻ chết đuối ở Việt Nam và cách phòng xem… |
| mục 25 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …Cách ép tim xem… |
| mục 26 | mục 43 | Trẻ dưới 1 tuổi bị hóc, không khóc ra tiếng: úp sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm xen kẽ, không ép bụng | …Trẻ dưới 1 tuổi thì không ép bụng mà ép ngực, xem… |
| mục 27 | mục 28 | Run lập cập, nói líu nhíu, đi loạng choạng là mất nhiệt: thay đồ ướt, quấn kín người, làm ấm phần thân trước, cho uống đồ nóng ngọt, không uống rượu | …Vùng núi phía Bắc mùa đông có thể rét và ẩm, xem… |
| mục 27 | mục 35 | Ở ngoài trời, nước suối, nước sông đều đun sôi rồi mới uống; sôi 1 phút là đủ, ở độ cao thường gặp khi du lịch không cần đun lâu hơn | …Uống nước suối xem… |
| mục 28 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …Gọi không trả lời, không thở bình thường thì ép tim như… |
| mục 30 | Chương 35, mục 9 | Bị vùi trong nhà đổ sập sau động đất thì che miệng mũi, giữ sức, gõ vào ống nước, vào tường hoặc thổi còi để báo hiệu, đừng gào khóc liên tục; thoát ra rồi thì đừng quay vào nhà hư hỏng lấy đồ | …Bị vùi dưới đống đổ nát xem… |
| mục 31 | Chương 8, mục 28 | Nuôi chó phải dắt dây hoặc đeo rọ mõm khi ra nơi công cộng, tiêm phòng dại đủ; chó cắn người thì chủ phải bồi thường | …Trách nhiệm của chủ nuôi chó xem… |
| mục 31 | mục 13 | Bị chó, mèo cắn hay cào rách da, rửa ngay bằng xà phòng và nước chảy ít nhất 15 phút, trong ngày đi tiêm vắc xin dại, kể cả khi là chó nhà | …Rửa vết chó cắn và tiêm phòng dại xem… |
| mục 36 | Chương 8, mục 10 | Bị tấn công không tránh được thì có thể chống trả, nhưng chỉ đánh trả người đang ra tay, và họ dừng thì bạn dừng | …g xác minh, trong lúc đó bạn có thể bị mời lên làm việc, xem… |
| mục 36 | Chương 8, mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …n mạng để đòi tiền thì ngược lại, không chuyển đồng nào, xem… |
| mục 36 | Chương 9, mục 26 | Không mua dùi cui, bình xịt hơi cay, súng điện hay dao găm để mang theo người hoặc để trên xe cho việc tự vệ | …mang dùi cui, bình xịt hơi cay theo người để phòng thân, xem… |
| mục 37 | Chương 8, mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Tự mình bị cuốn vào xung đột xem… |
| mục 37 | mục 36 | Ở nơi vắng vẻ bị người lạ chặn đòi tiền: đưa tiền, không đánh trả, nhớ đặc điểm của họ, thoát ra rồi gọi 113 | …Bị người lạ chặn đòi tiền xem… |
| mục 37 | mục 39 | Bị thương hay mất tiền vì cứu người: đòi người gây ra tai nạn bồi thường trước, rồi hỏi Uỷ ban nhân dân xã về việc xét công nhận theo chính sách người có công | …Bị thương vì cứu người xem… |
| mục 38 | Chương 1, mục 30 | Dùng bao cao su suốt cuộc quan hệ tình dục, không dùng chung kim tiêm với người khác | …ỉ là cứu vãn, không thay được việc phòng ngừa hằng ngày, xem… |
| mục 38 | Chương 1, mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …,… |
| mục 38 | Chương 1, mục 38 | Nam quan hệ tình dục với nam có hành vi nguy cơ cao: đến phòng khám PrEP để hỏi thuốc dự phòng trước phơi nhiễm HIV, uống đều thì nguy cơ nhiễm giảm khoảng bảy phần mười | …và… |
| mục 38 | mục 42 | Bị xâm hại tình dục: đến chỗ an toàn rồi gọi 113; trước khi được khám đừng tắm, đừng giặt quần áo, đừng dọn phòng; trong 72 giờ đến bệnh viện | …Bị xâm hại tình dục xem… |
| mục 39 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …Ép tim cho người khác mà làm gãy xương sườn xem… |
| mục 39 | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …Gặp người lạ ngã gục xem… |
| mục 40 | Chương 24, mục 5 | Bệnh nặng, đột ngột thì vào thẳng khoa cấp cứu, nói ngay triệu chứng nguy hiểm nhất để được phân loại ưu tiên ở khoa cấp cứu; đừng xếp hàng ở quầy khám thường | …cách phân loại ưu tiên ở cấp cứu xem… |
| mục 40 | mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …Ấn cầm máu và buộc garô thế nào xem… |
| mục 41 | Chương 2, mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …Xương chưa liền thì đừng hút thuốc, xem… |
| mục 41 | Chương 6, mục 30 | Gãy xương rồi thì đừng trông vào uống thật nhiều canxi hay ăn nước hầm xương để xương mau liền | … thật nhiều canxi, ăn nước hầm xương cho xương mau liền, xem… |
| mục 41 | Chương 24, mục 7 | Bị người khác gây thương tích, đi giám định thương tật (giám định pháp y) thì đến tận nơi và mang đủ giấy tờ điều trị; tỷ lệ thương tật được tính theo tình trạng lúc giám định | …iám định thương tật, làm giấy xác nhận khuyết tật không, xem… |
| mục 41 | Chương 33, mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …, và… |
| mục 41 | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …hi gãy xương thì những điều không được làm khi di chuyển xem… |
| mục 41 | mục 11 | Một bên chân đột nhiên sưng, căng, ấn đau: đi khám sớm; thêm khó thở đột ngột hoặc đau ngực thì gọi 115 ngay | …m lâu mà một bên chân sưng lên thì cảnh giác huyết khối, xem… |
| mục 42 | mục 38 | Nghi đã phơi nhiễm HIV thì trong 72 giờ đi lấy thuốc dự phòng sau phơi nhiễm (PEP), càng sớm càng tốt | …đợt 28 ngày, có cần uống hay không do bác sĩ quyết định, xem… |
| mục 42 | Chương 7, mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Trẻ em được trợ giúp pháp lý miễn phí, xem… |
| mục 42 | Chương 8, mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …Ghi âm xem… |
| mục 42 | Chương 8, mục 30 | Sau khi quan hệ hoặc chat khỏa thân, người kia dọa báo công an, tung ảnh, báo cơ quan bạn để đòi tiền: không chuyển đồng nào, không xoá tin nhắn nào, báo công an ngay | …Bị doạ tung ảnh, doạ báo công an để đòi tiền xem… |
| mục 42 | Chương 30, mục 19 | Dạy con biết vùng riêng tư trên cơ thể; ai chạm vào, ai bảo giữ bí mật cũng về kể với bố mẹ; con kể thì tin con trước, đừng mắng, rồi đưa con đi báo công an và khám | …Dạy trẻ và nghe trẻ kể xem… |
| mục 42 | Chương 29, mục 14 | Bản thân gặp tai nạn giao thông, bị đánh, gặp thảm hoạ: đừng trông vào một buổi «giải toả tâm lý» làm ngay sau đó; quá một tháng mà ác mộng, hồi tưởng, lúc nào cũng thấp thỏm vẫn nặng thì đến khoa tâm thần xin liệu pháp tâm lý tập trung vào sang chấn | …Một tháng sau vẫn gặp ác mộng, hồi tưởng xem… |
| mục 42 | Chương 27, mục 20 | Sinh xong, khi quan hệ lại thì phải tránh thai, cho con bú không thay được tránh thai; muốn có con tiếp thì cách ít nhất 18 tháng rồi mới mang thai, WHO khuyên cách ít nhất hai năm | …Tránh thai sau sinh xem… |
| mục 43 | mục 26 | Có người bị hóc, không nói được: với người từ 1 tuổi trở lên, đứng sau lưng vỗ lưng 5 cái rồi ép bụng 5 cái; người gục xuống thì ép tim | …Trẻ từ 1 tuổi và người lớn thì ép bụng, xem… |
| mục 43 | mục 44 | Trẻ dưới 1 tuổi không phản ứng, không thở bình thường: bật loa ngoài gọi 115 và hồi sinh tim phổi cho trẻ nhũ nhi, ấn ngực 30 lần rồi thổi 2 hơi | …Trẻ không còn phản ứng thì làm theo… |
| mục 44 | mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …So với… |
| mục 44 | mục 43 | Trẻ dưới 1 tuổi bị hóc, không khóc ra tiếng: úp sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm xen kẽ, không ép bụng | … khi thổi nhìn vào miệng, chỉ lấy dị vật nhìn thấy được, xem… |
| mục 45 | mục 26 | Có người bị hóc, không nói được: với người từ 1 tuổi trở lên, đứng sau lưng vỗ lưng 5 cái rồi ép bụng 5 cái; người gục xuống thì ép tim | …Bị hóc ở họng, không thở được thì xử lý theo… |
| mục 45 | mục 43 | Trẻ dưới 1 tuổi bị hóc, không khóc ra tiếng: úp sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm xen kẽ, không ép bụng | …hoặc… |
| mục 45 | mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …Uống nhầm chất tẩy rửa, thuốc chữa bệnh xem… |
| mục 46 | Chương 34, mục 11 | Đang dùng kháng sinh nhóm cephalosporin hay metronidazole thì không uống rượu bia, kể cả 7 ngày sau khi ngừng thuốc; siro ho, thuốc nước có cồn cũng không dùng | …háng sinh nhóm cephalosporin, metronidazole mà uống rượu xem… |
| mục 46 | Chương 22, mục 10 | Uống rượu rồi đừng ngâm suối nước nóng, xông hơi, về nhà cũng đừng ngâm bồn nước nóng | …Đừng để người say đi tắm bồn, xông hơi, xem… |
| mục 46 | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …lại bỏ mặc để người đó chết thì có thể bị xử lý hình sự, xem… |
| mục 46 | mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …ay nằm bên đường thì gọi 115, đừng tự khiêng, lý do cũng xem… |
| mục 46 | mục 28 | Run lập cập, nói líu nhíu, đi loạng choạng là mất nhiệt: thay đồ ướt, quấn kín người, làm ấm phần thân trước, cho uống đồ nóng ngọt, không uống rượu | …Say rượu dễ mất nhiệt, cách giữ ấm xem… |
| mục 47 | Chương 1, mục 41 | Lắp chắn bảo vệ, đeo kính bảo hộ và thêm tấm che mặt rồi mới dùng máy mài cầm tay; cầm chắc bằng hai tay, đừng lắp lưỡi cưa gỗ để cắt gỗ | …Bảo hộ khi dùng máy mài xem… |
| mục 47 | mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …Ấn không cầm được máu thì buộc garô thế nào xem… |
| mục 48 | Chương 24, mục 9 | Trước khi trồng răng (cấy ghép implant), hỏi rõ giá trọn gói gồm những gì, kiểm tra phòng khám có giấy phép; bảo hiểm y tế không trả răng giả | …Hỏi giá cấy ghép răng thế nào xem… |
| mục 49 | Chương 1, mục 23 | Xét nghiệm vi khuẩn Helicobacter pylori (HP), dương tính thì điều trị diệt khuẩn | …Cầm máu xong, xét nghiệm và diệt vi khuẩn HP thế nào xem… |
| mục 49 | Chương 34, mục 6 | Ợ nóng, ợ chua mà tự mua omeprazole thì chỉ uống một đợt ngắn theo tờ hướng dẫn; nuốt khó, nôn ra máu, đi ngoài phân đen hoặc có máu, đau ngực vã mồ hôi thì đi viện, đừng tự uống | …Tự mua omeprazole uống thay vì đi khám xem… |

## 14-tai-khoan-va-bao-mat

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 8, mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Đọc mã, quét mặt hộ người khác thì phải gánh gì, xem… |
| mục 3 | mục 4 | Mất điện thoại thì làm theo thứ tự: khoá SIM, khoá máy từ xa, đổi mật khẩu, khoá thẻ và ứng dụng ngân hàng, khoá VNeID, báo công an | …Mất điện thoại thì làm gì trước, xem… |
| mục 4 | Chương 7, mục 11 | Mất thẻ căn cước thì xin cấp lại ngay, làm trên VNeID cũng được; trong lúc chờ, dùng căn cước điện tử trên VNeID để làm thủ tục | …Thẻ căn cước mất cùng điện thoại thì xin cấp lại, xem… |
| mục 5 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Bạn bị lừa rồi tự tay chuyển tiền đi là chuyện khác, xem… |
| mục 9 | Chương 8, mục 43 | Người quen nhờ bạn «quét mặt giúp», «làm chứng cho khoản vay» hay đọc mã OTP thì đừng nhận lời: đó là vay «AB», người vay là bạn chứ không phải người bảo lãnh | …Người quen nhờ quét mặt để vay tiền là chuyện khác, xem… |
| mục 9 | mục 8 | Bạn có quyền xem, sửa và yêu cầu xoá dữ liệu cá nhân của mình; bên giữ dữ liệu phải trả lời trong 2 ngày làm việc và xoá trong 20 ngày | …ược hỏi mục đích, được rút lại sự đồng ý và yêu cầu xoá, xem… |
| mục 10 | Chương 11, mục 19 | Không dựng «trạm trung chuyển AI» bán lại quyền gọi mô hình AI của hãng nước ngoài; dữ liệu khách gửi qua trạm ra máy chủ nước ngoài là trách nhiệm của bạn | …Người mở trạm trung chuyển có rủi ro pháp lý riêng, xem… |
| mục 11 | Chương 8, mục 8 | Mỗi năm tra cứu miễn phí một lần báo cáo tín dụng của mình ở Trung tâm Thông tin tín dụng Quốc gia (CIC), xem có khoản vay, thẻ nào không phải mình mở | …, thẻ tín dụng mở bằng tên bạn thì xem báo cáo tín dụng, xem… |
| mục 11 | Chương 9, mục 5 | Việc «làm thêm» bảo bạn dùng tài khoản ngân hàng của mình để nhận tiền, rút tiền, chuyển tiền hộ, hoặc bán, cho thuê tài khoản, thì không làm, dù được trả bao nhiêu | …Cho thuê, cho mượn tài khoản ngân hàng là chuyện khác, xem… |
| mục 11 | mục 12 | Đổi số hay bỏ số cũ, trước hết chuyển số điện thoại gắn với ngân hàng, ví điện tử, Zalo, Facebook sang số mới; đừng để số cũ tự bị khoá rồi bị thu hồi | … cũ còn gắn với nhiều tài khoản thì gỡ trước rồi mới bỏ, xem… |
| mục 12 | mục 11 | Mỗi năm kiểm tra một lần có bao nhiêu số điện thoại đứng tên mình; thấy số lạ thì báo «không sử dụng» trên VNeID hoặc yêu cầu nhà mạng chấm dứt | …Xem số cũ đang đứng tên ai, xem… |
| mục 12 | mục 6 | Thỉnh thoảng xem danh sách thiết bị đang đăng nhập và ứng dụng được cấp quyền trong tài khoản; thấy cái không dùng thì gỡ | …Tài khoản đã bị người khác vào thì xem… |

## 15-thue-nha-mua-nha

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 8, mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …Đọc hết rồi mới ký, xem… |
| mục 2 | Chương 8, mục 9 | Khi xảy ra xung đột, lùi ra và báo công an trước, không ra tay; người ra tay trước dễ làm cho việc đánh trả của bên kia thành phòng vệ chính đáng | …Đừng tự phá khoá hay đánh nhau với chủ nhà, xem… |
| mục 3 | mục 5 | Trước khi thuê nhà, xem căn cước và giấy chứng nhận (sổ đỏ, sổ hồng) của người cho thuê; người đứng ra cho thuê không phải chủ thì đòi giấy đồng ý của chủ; mọi khoản tiền đều chuyển khoản, ghi nội dung | …Người cho thuê không phải chủ nhà thì xem… |
| mục 4 | mục 2 | Thuê nhà mà bị chủ nhà cắt điện nước, thay khoá, doạ đuổi đi khi hợp đồng còn hạn, thì gọi công an và giữ bằng chứng; đừng tự xô xát | …Chủ mới đòi bạn dọn đi trước hạn thì làm như… |
| mục 6 | mục 10 | Đặt cọc mua nhà thì biết trước luật cọc: bạn bỏ thì mất cọc, bên bán bỏ thì trả cọc và thêm một khoản bằng tiền cọc; muốn lấy lại cọc khi không vay được ngân hàng thì ghi điều đó vào giấy cọc | …Tiền đặt cọc trước khi công chứng theo luật đặt cọc, xem… |
| mục 6 | mục 13 | Mua nhà đất đã có sổ thì trước khi trả tiền kiểm tra sổ có đang bị kê biên, thế chấp, tranh chấp không, xem quy hoạch; ký hợp đồng công chứng và đăng ký sang tên trong 30 ngày | …Kiểm tra sổ và tình trạng thế chấp trước khi trả tiền, xem… |
| mục 7 | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Báo khói, sạc xe điện và khung chắn cửa sổ xem… |
| mục 7 | Chương 1, mục 6 | Không sạc xe máy điện, xe đạp điện ở hành lang, cầu thang hay qua đêm không người trông; ở chung cư thì sạc ở khu sạc riêng | …,… |
| mục 7 | Chương 1, mục 11 | Nhà có trẻ nhỏ thì lắp chặn mở cửa sổ hoặc lưới, khung chắn ban công; khung chắn phải có cửa mở được từ bên trong để thoát khi cháy | …,… |
| mục 8 | mục 19 | Mua nhà đất thì ký hợp đồng có công chứng hoặc chứng thực và đăng ký sang tên; đừng mua bằng giấy tay hay vi bằng | …Mua bằng giấy tay, không công chứng, xem… |
| mục 10 | Chương 12, mục 15 | Ký hợp đồng mua bán thì khoản nhận trước ghi rõ chữ «đặt cọc» và ghi mức phạt cọc, phạt vi phạm ghi con số cụ thể, cho khách nợ tiền hàng thì tra đối tác như khi cho vay | …Đặt cọc trong giao dịch khác xem… |
| mục 12 | mục 9 | Mua nhà chưa xây xong (nhà hình thành trong tương lai) thì trước khi trả tiền xem văn bản của tỉnh xác nhận nhà đủ điều kiện bán, và đòi thư bảo lãnh của ngân hàng | …Bảo lãnh ngân hàng xem… |
| mục 14 | Chương 5, mục 26 | Trước khi trả trước nợ vay mua nhà, làm một phép so sánh thay vì làm theo cảm giác | …So sánh có nên trả trước hay không, xem… |
| mục 15 | Chương 7, mục 15 | Thiếu chỗ ở thì nộp đơn thuê nhà ở xã hội trước | …Chưa đủ tiền mua thì có thể thuê nhà ở xã hội, xem… |
| mục 17 | mục 18 | Mua căn hộ chung cư của chủ đầu tư thì nộp khoản 2% kinh phí bảo trì vào đúng tài khoản ghi trong hợp đồng, giữ chứng từ | …o hành thì phần chung của chung cư sửa bằng quỹ bảo trì, xem… |

## 16-song-voi-benh-man-tinh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 1, mục 48 | Ho trên 2 tuần, ho ra đờm hoặc ho ra máu: đi khám lao ở trạm y tế hoặc bệnh viện có khoa lao; nếu bị lao thì uống thuốc đủ phác đồ, đừng thấy đỡ là bỏ | …Bệnh lao mà tự ngừng thuốc thì vi khuẩn dễ kháng thuốc, xem… |
| mục 2 | Chương 24, mục 1 | Ốm thông thường thì khám ở cơ sở trước, cần lên bệnh viện lớn thì xin giấy chuyển cơ sở (chuyển tuyến), để bảo hiểm y tế trả đủ mức | …Cách khám đúng tuyến nói chung xem… |
| mục 3 | Chương 24, mục 3 | Mỗi lần khám, chữa bệnh xong, tự giữ một bản bệnh án, kết quả xét nghiệm, phim chụp | …Lưu giữ bệnh án, phim chụp xem… |
| mục 4 | Chương 6, mục 10 | Đừng bỏ nhiều tiền mua thực phẩm chức năng, cao bổ, đồ bổ để "bồi bổ cơ thể" | …Có nên bỏ tiền mua thực phẩm chức năng không, xem… |
| mục 4 | mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Bệnh tăng huyết áp, đái tháo đường mà tự ngừng thuốc, xem… |
| mục 6 | mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …Đây cũng là nơi nhận bạn về khi bệnh ổn định, xem… |
| mục 7 | mục 13 | Có đái tháo đường (típ 1 thì từ năm thứ 5 của bệnh) hoặc tăng huyết áp thì mỗi năm xét nghiệm tỷ số albumin/creatinin niệu và creatinin máu để phát hiện sớm bệnh thận mạn | …Thận cũng phải xét nghiệm hằng năm, xem… |
| mục 8 | Chương 6, mục 21 | Đừng kiêng canxi để phòng sỏi thận | …Đừng kiêng canxi để phòng sỏi, xem… |
| mục 8 | Chương 1, mục 27 | Thấy máu trong nước tiểu bằng mắt thường thì đi khám một lần, dù không đau, dù hôm sau nước tiểu đã trong lại | …Tiểu máu không đau là chuyện khác, xem… |
| mục 9 | Chương 6, mục 19 | Đi khám thấy axit uric cao nhưng chưa từng bị gút, chưa từng đau thì đừng bắt đầu uống thuốc hạ axit uric | …Axit uric cao mà chưa từng lên cơn là chuyện khác, xem… |
| mục 9 | Chương 2, mục 7 | Không uống nước ngọt có đường; đổi sang loại không đường cũng chưa phải là giải pháp | …Nước ngọt và rượu bia xem… |
| mục 9 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …và… |
| mục 9 | mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …Gút có trong danh mục được kê đơn đến 90 ngày, xem… |
| mục 9 | mục 10 | Đã từng bị gút thì khi đi nhậu, ăn nướng, ăn lẩu, đừng ăn một bữa thật nhiều thịt và hải sản, uống ít rượu bia | …t bữa nhiều thịt, hải sản, uống rượu bia dễ gây lên cơn, xem… |
| mục 10 | Chương 2, mục 18 | Ăn ít thịt chế biến sẵn (xúc xích, lạp xưởng, thịt xông khói, giăm bông, thịt hộp, pate) | …Thịt chế biến sẵn và rượu bia tính theo tỷ lệ tử vong, xem… |
| mục 10 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …và… |
| mục 10 | mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Ăn kiêng không thay được thuốc hạ axit uric, xem… |
| mục 11 | Chương 1, mục 14 | Xét nghiệm viêm gan B (HBsAg, anti-HBs, anti-HBc), xem cùng sổ tiêm chủng để biết có cần tiêm bù không | …Chưa nhiễm thì xét nghiệm và tiêm vắc xin, xem… |
| mục 11 | Chương 1, mục 44 | Người trưởng thành xét nghiệm kháng thể viêm gan C một lần; dương tính thì làm tiếp xét nghiệm HCV RNA; nếu bị bệnh, uống thuốc 12 tuần thì phần lớn khỏi hẳn | …Viêm gan C là bệnh khác, xem… |
| mục 11 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …Rượu bia hại gan, xem… |
| mục 11 | mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …Viêm gan B mạn có trong danh mục kê đơn đến 90 ngày, xem… |
| mục 12 | Chương 1, mục 20 | Người có bệnh tim mạch và người cao tuổi tiêm vắc xin cúm mỗi năm | …Vắc xin cúm xem… |
| mục 12 | Chương 1, mục 22 | Từ 65 tuổi, tiêm vắc xin phế cầu | …, vắc xin phế cầu xem… |
| mục 12 | Chương 2, mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Còn hút thuốc thì bỏ trước, xem… |
| mục 12 | mục 2 | Đã có chẩn đoán xác định gút, viêm gan B mạn, phổi tắc nghẽn mạn tính, ung thư hay đái tháo đường có biến chứng: hỏi xem bạn có được khám thẳng ở bệnh viện cấp cơ bản và được cấp phiếu chuyển dùng một năm không | …ệt Nam, COPD nằm trong danh mục khám thẳng ở cấp cơ bản, xem… |
| mục 12 | mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …nằm trong danh mục được chuyển về trạm y tế khi ổn định, xem… |
| mục 13 | Chương 34, mục 14 | Người có bệnh thận mạn hoặc chức năng thận kém thì đừng tự mua thuốc giảm đau nhóm ibuprofen uống lâu ngày, hỏi bác sĩ trước; cũng đừng ăn khế, uống nước khế | …Người bệnh thận mạn tự mua thuốc giảm đau, ăn khế, xem… |
| mục 13 | mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …ê đơn đến 90 ngày và danh mục phiếu chuyển dùng một năm, xem… |
| mục 13 | mục 7 | Mới chẩn đoán đái tháo đường thì khám đáy mắt một lần, sau đó khám theo hẹn của bác sĩ; mỗi năm khám bàn chân một lần | …Khám mắt và chân cho người đái tháo đường xem… |
| mục 14 | Chương 2, mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …Lượng đi bộ tính thế nào xem… |
| mục 14 | Chương 2, mục 16 | Mỗi tuần tập sức mạnh cơ bắp 30–60 phút | …Tập sức mạnh xem… |

## 17-nha-co-nguoi-gia

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 33, mục 16 | Muốn tuyên bố một người lớn mất năng lực hành vi dân sự hay có khó khăn trong nhận thức, làm chủ hành vi, phải yêu cầu toà án, có giám định pháp y tâm thần; gia đình tự nói không có giá trị | …Thủ tục này xem… |
| mục 2 | Chương 25, mục 9 | Làm thủ tục thừa kế: lập văn bản phân chia di sản rồi đi công chứng, chờ niêm yết 15 ngày ở xã; văn bản đã công chứng dùng để sang tên nhà đất; tiền gửi ngân hàng thì hỏi ngân hàng giấy tờ cần nộp | …Thủ tục nhận thừa kế sau khi người thân mất xem… |
| mục 3 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …Đã lỡ chuyển tiền thì báo ngân hàng và công an ngay, xem… |
| mục 3 | mục 4 | Dạy cha mẹ một câu từ chối nói được ngay: «Để tôi về bàn với con cháu đã» | …Người ta dễ bị thuyết phục hơn khi đang xúc động, xem… |
| mục 4 | mục 3 | Để tiền của cha mẹ ở một tài khoản riêng; khoản chi lớn thì phải có hai người cùng biết | …Dùng cùng… |
| mục 4 | mục 12 | Cha mẹ lỡ mua hàng ở hội thảo, hội nghị khách hàng với tổng giá trị trên 10 triệu đồng: trong 30 ngày mang hàng còn nguyên bao bì đến đòi trả lại; có hợp đồng giấy thì trong 3 ngày làm việc được huỷ | …Lỡ ký mua hàng ở hội thảo thì xem… |
| mục 5 | Chương 8, mục 2 | Phát hiện mình bị lừa chuyển tiền, gọi ngay ngân hàng đề nghị khoá tài khoản, xử lý giao dịch, rồi đến công an trình báo; đừng thuê dịch vụ «lấy lại tiền bị lừa» | …muốn chặn khoản chuyển khoản vừa gửi thì xem… |
| mục 5 | Chương 8, mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …quy tắc chung khi ký giấy tờ xem… |
| mục 5 | Chương 5, mục 45 | Đi tour theo đoàn mà bị đưa vào cửa hàng không có trong chương trình thì có quyền không mua, giữ hoá đơn và báo công ty lữ hành; công ty tự đổi chương trình khi chưa được khách đồng ý là vi phạm | …Tour giá rẻ có ghé cửa hàng xem… |
| mục 5 | mục 3 | Để tiền của cha mẹ ở một tài khoản riêng; khoản chi lớn thì phải có hai người cùng biết | …Chỗ chặn được là bước nộp tiền, dùng cùng… |
| mục 5 | mục 12 | Cha mẹ lỡ mua hàng ở hội thảo, hội nghị khách hàng với tổng giá trị trên 10 triệu đồng: trong 30 ngày mang hàng còn nguyên bao bì đến đòi trả lại; có hợp đồng giấy thì trong 3 ngày làm việc được huỷ | …Đã lỡ mua hàng ở hội thảo thì xem… |
| mục 6 | Chương 7, mục 8 | Người khuyết tật nặng hoặc đặc biệt nặng làm tờ khai xin trợ cấp xã hội hằng tháng, nộp online hoặc ở bất kỳ Bộ phận Một cửa nào | …Cha mẹ khuyết tật nặng thì xem… |
| mục 7 | Chương 13, mục 11 | Một bên chân đột nhiên sưng, căng, ấn đau: đi khám sớm; thêm khó thở đột ngột hoặc đau ngực thì gọi 115 ngay | … chân bỗng sưng lên thì xử như huyết khối tĩnh mạch sâu, xem… |
| mục 7 | Chương 1, mục 34 | Đừng đánh cược "nằm vài hôm là khỏi" với ngã từ trên cao: phần lớn người vào ICU chấn thương sống sót, nhưng cái giá tính bằng năm | …Giai đoạn nằm lâu sau ngã từ trên cao xem… |
| mục 8 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …muốn bớt ngã còn cần tập luyện, xem… |
| mục 8 | Chương 1, mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …Xương có chịu được cú ngã không, xem… |
| mục 8 | Chương 1, mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …và… |
| mục 9 | Chương 1, mục 39 | Phụ nữ từ 65 tuổi đi đo mật độ xương một lần bằng máy DXA; phụ nữ đã mãn kinh có yếu tố nguy cơ loãng xương thì không cần đợi đến 65 tuổi | …Xương có chịu được cú ngã không, xem… |
| mục 9 | Chương 1, mục 40 | Đã được chẩn đoán loãng xương, hoặc từng gãy xương chỉ sau một cú ngã nhẹ: nhờ bác sĩ kê thuốc chống loãng xương và dùng đều, đừng thay bằng uống canxi | …và… |
| mục 9 | Chương 1, mục 13 | Người từ 60 tuổi tập thăng bằng và sức cơ chân; sửa nhà tắm, cầu thang cho đỡ trơn trượt | …Tập thăng bằng xem… |
| mục 9 | Chương 2, mục 44 | Vốn đã muốn nuôi chó thì tính việc dắt chó đi dạo hằng ngày vào lượng đi bộ; đừng nuôi chó chỉ để sống lâu | …Dắt chó có tính là vận động không, xem… |
| mục 10 | mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …ạn nộp trước tiền giữ chỗ là dấu hiệu không bình thường, xem… |
| mục 11 | Chương 13, mục 10 | Người già va đầu, hai ba tuần đến vài tháng sau đi đứng không vững, chậm chạp, hay buồn ngủ hoặc yếu một bên: đưa đi chụp CT sọ não | … sau khi va đầu mà chậm chạp, đi lảo đảo là chuyện khác, xem… |
| mục 11 | Chương 33, mục 15 | Nghe kém thì đi đeo máy trợ thính; lý do đeo là để nghe được, không phải để phòng sa sút trí tuệ | …Nghe kém thì đeo máy trợ thính, xem… |
| mục 11 | Chương 33, mục 16 | Muốn tuyên bố một người lớn mất năng lực hành vi dân sự hay có khó khăn trong nhận thức, làm chủ hành vi, phải yêu cầu toà án, có giám định pháp y tâm thần; gia đình tự nói không có giá trị | … lo được việc của mình thì phải yêu cầu Toà án tuyên bố, xem… |
| mục 11 | mục 1 | Khi cha mẹ còn minh mẫn, lập văn bản chọn trước người giám hộ cho mình, có công chứng hoặc chứng thực | …Nhân lúc còn minh mẫn, làm xong… |
| mục 11 | mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | …và… |
| mục 12 | Chương 5, mục 45 | Đi tour theo đoàn mà bị đưa vào cửa hàng không có trong chương trình thì có quyền không mua, giữ hoá đơn và báo công ty lữ hành; công ty tự đổi chương trình khi chưa được khách đồng ý là vi phạm | …Mua ở cửa hàng khi đi tour xem… |
| mục 12 | mục 4 | Dạy cha mẹ một câu từ chối nói được ngay: «Để tôi về bàn với con cháu đã» | …Phòng trước khi mua xem… |
| mục 12 | mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …và… |

## 18-nuoi-con-co-dang

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 5, mục 2 | Mỗi năm tự quyết toán thuế thu nhập cá nhân nếu bạn có khoản được giảm trừ mà nơi làm việc chưa tính | …Cách quyết toán xem… |
| mục 1 | mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …Khoản hỗ trợ tiền mặt khi sinh con xem… |
| mục 3 | Chương 19, mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | … cho nghỉ, thông báo điều chuyển, phiếu lương, tin nhắn, xem… |
| mục 3 | Chương 19, mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …và… |
| mục 4 | Chương 10, mục 9 | Trước khi đăng ký kết hôn, tính khoản thời gian bằng «lao động không được trả công» và bàn rõ việc phân chia | …Cách tính giống phần việc nhà ở… |
| mục 4 | Chương 10, mục 9 | Trước khi đăng ký kết hôn, tính khoản thời gian bằng «lao động không được trả công» và bàn rõ việc phân chia | …cách tính xem… |
| mục 4 | Chương 19, mục 22 | Công ty chuyển bạn sang việc khác, nơi khác hay giảm lương mà bạn không đồng ý thì nói rõ bằng văn bản ngay; tạm chuyển việc chỉ được tối đa 60 ngày làm việc mỗi năm | …Sinh xong đi làm lại mà bị điều chuyển, giảm lương, xem… |
| mục 5 | mục 1 | Khi tính chuyện có con, cộng trước các khoản Nhà nước hỗ trợ: giảm trừ thuế 6,2 triệu đồng mỗi tháng cho mỗi con, bảo hiểm y tế miễn phí đến 6 tuổi, miễn học phí trường công | …hiểm y tế cho trẻ dưới 6 tuổi, miễn học phí trường công, xem… |
| mục 5 | mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …và… |
| mục 7 | Chương 27, mục 1 | Định có thai thì uống mỗi ngày 0,4 mg axit folic, bắt đầu ít nhất 1 tháng trước khi có thai | …Quyết định có con rồi thì bắt đầu từ… |
| mục 7 | mục 5 | Tính khoản tiền theo ba giai đoạn: 0 đến 3 tuổi, tiểu học và trung học cơ sở, sau đó | … sớm hay sinh muộn, chỉ đặt khoản tuổi bên cạnh khoản tiền ở… |
| mục 7 | mục 4 | Tính khoản thời gian nuôi con theo «thời gian của ai bị chiếm», không theo «vất vả hay không» | …và khoản thời gian ở… |
| mục 7 | mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …đủ 2 con trước 35 tuổi được hỗ trợ ít nhất 2 triệu đồng, xem… |

## 19-di-lam-nghi-viec-tai-nan-lao-dong

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Đường đi, án phí và chi phí luật sư xem… |
| đầu chương | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Thời hạn để đòi xem… |
| đầu chương | mục 1 | Làm thêm giờ phải được bạn đồng ý và trả ít nhất 150% vào ngày thường, 200% vào ngày nghỉ hằng tuần, 300% vào ngày lễ, tết; công ty không trả thì yêu cầu hoà giải hoặc báo Sở Nội vụ | …làm thêm giờ (… |
| đầu chương | mục 2 | Làm đủ 12 tháng cho một chủ thì có ít nhất 12 ngày nghỉ hằng năm hưởng nguyên lương; nghỉ việc mà chưa nghỉ hết thì đòi tiền lương những ngày đó | …), ngày nghỉ hằng năm (… |
| đầu chương | mục 3 | Thử việc tối đa 60 ngày với việc cần trình độ cao đẳng trở lên, 30 ngày với trung cấp, công nhân kỹ thuật, 6 ngày làm việc với việc khác; lương thử việc ít nhất 85% và mỗi công việc chỉ thử một lần | …), thử việc (… |
| đầu chương | mục 19 | Làm việc từ 1 tháng trở lên mà chưa có hợp đồng lao động bằng văn bản thì đề nghị ký ngay; hợp đồng có thời hạn đã hết mà bạn vẫn làm, quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …), chưa có hợp đồng lao động bằng văn bản (… |
| đầu chương | mục 20 | Công ty không đóng hay đóng thiếu bảo hiểm xã hội thì báo cơ quan bảo hiểm xã hội hoặc thanh tra lao động để công ty đóng bù; thời gian không được đóng bảo hiểm thất nghiệp vẫn tính trợ cấp thôi việc khi nghỉ | …), công ty không đóng hay đóng thiếu bảo hiểm xã hội (… |
| đầu chương | mục 22 | Công ty chuyển bạn sang việc khác, nơi khác hay giảm lương mà bạn không đồng ý thì nói rõ bằng văn bản ngay; tạm chuyển việc chỉ được tối đa 60 ngày làm việc mỗi năm | …), chuyển bạn sang việc khác hay giảm lương (… |
| đầu chương | mục 23 | Ký hợp đồng với công ty cho thuê lại lao động rồi được đưa sang làm ở công ty khác thì lương không được thấp hơn người cùng việc ở nơi đó, và mỗi lần cho thuê lại tối đa 12 tháng | …), công ty cho thuê lại lao động (… |
| đầu chương | mục 24 | Ký hợp đồng lao động xong thì giữ một bản của mình; chưa được đưa thì nhắn yêu cầu ngay hôm đó, nói rõ những ô nào còn trống lúc ký | …), giữ một bản hợp đồng (… |
| đầu chương | mục 4 | Bị cho thôi việc vì tái cơ cấu, lý do kinh tế thì đòi trợ cấp mất việc làm, ít nhất 2 tháng lương; nghỉ vì lý do khác thì xem mình có năm nào chưa đóng bảo hiểm thất nghiệp để tính trợ cấp thôi việc | …trợ cấp mất việc làm (… |
| đầu chương | mục 5 | Công ty đơn phương cho nghỉ vì bạn thường xuyên không hoàn thành việc, ốm điều trị lâu chưa hồi phục hay vì thiên tai, dịch bệnh thì phải báo trước 45 ngày, 30 ngày hoặc 3 ngày làm việc; báo trước thiếu ngày nào phải trả lương ngày đó | …), công ty đơn phương cho nghỉ (… |
| đầu chương | mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …), cho nghỉ trái luật (… |
| đầu chương | mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …), đơn tự xin nghỉ (… |
| đầu chương | mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | …), lưu lại hợp đồng, bảng kê trả lương (… |
| đầu chương | mục 16 | Nghỉ việc thì đòi đủ ba thứ: giấy xác nhận nghỉ việc (thông báo chấm dứt hợp đồng bằng văn bản), sổ bảo hiểm xã hội đã chốt thời gian đóng, và tiền thanh toán trong 14 ngày làm việc | …), giấy xác nhận nghỉ việc (… |
| đầu chương | mục 17 | Nhận trợ cấp thôi việc, trợ cấp mất việc làm thì không phải nộp thuế thu nhập cá nhân, kể cả phần công ty trả cao hơn mức luật theo quy chế; thấy bị khấu trừ thuế thì hỏi lại | …), trợ cấp thôi việc không phải nộp thuế (… |
| đầu chương | mục 18 | Đổi chỗ làm, chuyển sang tỉnh khác thì báo nơi làm mới số sổ bảo hiểm xã hội cũ để đóng tiếp, không cần làm thủ tục chuyển bảo hiểm xã hội; xem lại quá trình đóng trên VssID | …), đổi chỗ làm, chuyển sang tỉnh khác (… |
| đầu chương | mục 21 | Nghỉ việc mà công ty đòi «phạt hợp đồng», giữ lương hay trừ lương: hỏi khoản đó dựa vào văn bản nào; luật chỉ cho đòi lại chi phí đào tạo có hợp đồng đào tạo, và đòi bồi thường khi bạn tự nghỉ trái luật | …), «phạt hợp đồng» (… |
| đầu chương | mục 9 | Làm việc có bụi, tiếng ồn, hoá chất thì công ty phải cho khám sức khỏe trước khi bố trí làm, khám định kỳ ít nhất 6 tháng một lần và khám phát hiện bệnh nghề nghiệp; công ty trả tiền, bạn giữ một bản kết quả | …khám sức khỏe khi làm việc có bụi, tiếng ồn (… |
| đầu chương | mục 10 | Bụi phổi, điếc do tiếng ồn không chữa khỏi được: đòi công ty cấp đủ khẩu trang chống bụi, nút tai, kính bảo hộ miễn phí; thấy rõ nguy cơ tai nạn đe doạ tính mạng thì được dừng việc, báo ngay quản lý, mà vẫn được trả lương | …), bụi phổi, điếc do tiếng ồn (… |
| đầu chương | mục 11 | Bị tai nạn khi làm việc hoặc trên đường đi làm, về nhà: báo ngay người phụ trách, giữ giấy tờ khám chữa; công ty phải tạm ứng tiền cấp cứu, trả đủ lương trong lúc điều trị, rồi giới thiệu bạn đi giám định | …), bị tai nạn khi làm việc hoặc trên đường đi làm (… |
| đầu chương | mục 12 | Công ty không đóng bảo hiểm tai nạn lao động cho bạn thì khi bị tai nạn, công ty phải tự trả khoản tiền bằng đúng chế độ bảo hiểm, cộng thêm khoản bồi thường của chính công ty | …), công ty không đóng bảo hiểm tai nạn lao động (… |
| đầu chương | mục 13 | Bị tai nạn lao động, điều trị ổn định rồi thì đi giám định mức suy giảm khả năng lao động; con số phần trăm quyết định bạn nhận bao nhiêu tiền từ quỹ và từ công ty | …), giám định mức suy giảm khả năng lao động (… |
| đầu chương | mục 14 | Người nhà chết vì tai nạn lao động thì có bốn khoản tiền, đòi đủ cả bốn: trợ cấp một lần 36 lần lương cơ sở, bồi thường của công ty, trợ cấp mai táng và trợ cấp tuất hằng tháng | …), người nhà chết vì tai nạn lao động (… |
| đầu chương | mục 15 | Bị cấp trên, đồng nghiệp chửi bới, làm nhục, bắt nạt hay quấy rối tình dục kéo dài thì đừng cắn răng chịu: ghi lại từng lần, rồi báo theo đúng loại hành vi | …chửi bới, làm nhục, bắt nạt hay quấy rối tình dục (… |
| mục 1 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …h chấp tiền lương phải qua hoà giải viên lao động trước, xem… |
| mục 4 | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …đó khoản tiền chính khi mất việc là trợ cấp thất nghiệp, xem… |
| mục 4 | mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …khi đó bạn chỉ còn trợ cấp thôi việc, xem… |
| mục 5 | mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …báo trước làm việc cho nghỉ thành trái luật, nên các khoản ở… |
| mục 6 | Chương 7, mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Không đủ tiền thuê luật sư, xem… |
| mục 6 | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Thời hạn 1 năm tính từ ngày phát hiện vi phạm, xem… |
| mục 7 | mục 16 | Nghỉ việc thì đòi đủ ba thứ: giấy xác nhận nghỉ việc (thông báo chấm dứt hợp đồng bằng văn bản), sổ bảo hiểm xã hội đã chốt thời gian đóng, và tiền thanh toán trong 14 ngày làm việc | … ty xác nhận thời gian đóng bảo hiểm và trả lại giấy tờ, xem… |
| mục 8 | Chương 11, mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | … theo mã nguồn, danh sách khách hàng, tài liệu kỹ thuật, xem… |
| mục 8 | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Thời hạn để đòi tiền xem… |
| mục 9 | mục 11 | Bị tai nạn khi làm việc hoặc trên đường đi làm, về nhà: báo ngay người phụ trách, giữ giấy tờ khám chữa; công ty phải tạm ứng tiền cấp cứu, trả đủ lương trong lúc điều trị, rồi giới thiệu bạn đi giám định | …Bệnh nghề nghiệp được hưởng chế độ như tai nạn lao động, xem… |
| mục 10 | Chương 13, mục 21 | Axit, kiềm hay hoá chất khác bắn lên người: cởi ngay quần áo dính hoá chất, xả nhiều nước sạch đang chảy ít nhất 15 phút; bắn vào mắt thì banh mí mắt ra mà xả, rồi đi khám ngay | …Hoá chất bắn lên người thì xử lý tại chỗ như… |
| mục 11 | mục 13 | Bị tai nạn lao động, điều trị ổn định rồi thì đi giám định mức suy giảm khả năng lao động; con số phần trăm quyết định bạn nhận bao nhiêu tiền từ quỹ và từ công ty | …Mức giám định và cách tính tiền xem… |
| mục 11 | mục 14 | Người nhà chết vì tai nạn lao động thì có bốn khoản tiền, đòi đủ cả bốn: trợ cấp một lần 36 lần lương cơ sở, bồi thường của công ty, trợ cấp mai táng và trợ cấp tuất hằng tháng | …Người chết vì tai nạn lao động xem… |
| mục 12 | mục 20 | Công ty không đóng hay đóng thiếu bảo hiểm xã hội thì báo cơ quan bảo hiểm xã hội hoặc thanh tra lao động để công ty đóng bù; thời gian không được đóng bảo hiểm thất nghiệp vẫn tính trợ cấp thôi việc khi nghỉ | …Công ty không đóng bảo hiểm xã hội nói chung, xem… |
| mục 13 | mục 12 | Công ty không đóng bảo hiểm tai nạn lao động cho bạn thì khi bị tai nạn, công ty phải tự trả khoản tiền bằng đúng chế độ bảo hiểm, cộng thêm khoản bồi thường của chính công ty | …iểm tai nạn lao động thì công ty tự trả cả phần của quỹ, xem… |
| mục 14 | Chương 25, mục 1 | Người thân mất ở nhà hay ở ngoài, trước hết phân biệt chết bình thường hay bất thường; chết vì tai nạn, chết đột ngột, không rõ vì sao, hay sống một mình lâu mới phát hiện thì gọi công an ngay, đừng động vào thi thể và hiện trường | …Việc phải làm khi người nhà mất, xem… |
| mục 15 | Chương 8, mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …ghi lại từ hôm nay (ghi âm, xem… |
| mục 15 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …bị nợ lương thì xem… |
| mục 15 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Thấy không chịu nổi nữa thì xem… |
| mục 16 | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …p thất nghiệp cần giấy tờ xác nhận đã chấm dứt hợp đồng, xem… |
| mục 16 | mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Văn bản ghi lý do nghỉ sai sự thật thì nói ngay, xem… |
| mục 17 | mục 4 | Bị cho thôi việc vì tái cơ cấu, lý do kinh tế thì đòi trợ cấp mất việc làm, ít nhất 2 tháng lương; nghỉ vì lý do khác thì xem mình có năm nào chưa đóng bảo hiểm thất nghiệp để tính trợ cấp thôi việc | …Trợ cấp thôi việc tính thế nào, xem… |
| mục 17 | mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …bị cho nghỉ trái luật, xem… |
| mục 18 | Chương 7, mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …Rút một lần và các điều kiện, xem… |
| mục 19 | Chương 12, mục 16 | Thuê người làm từ đủ 1 tháng thì ký hợp đồng lao động bằng văn bản ngay từ đầu, và nộp hồ sơ bảo hiểm xã hội trong 30 ngày | …Phía người thuê, xem… |
| mục 19 | mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | …vì vậy giữ bằng chứng, xem… |
| mục 20 | Chương 12, mục 16 | Thuê người làm từ đủ 1 tháng thì ký hợp đồng lao động bằng văn bản ngay từ đầu, và nộp hồ sơ bảo hiểm xã hội trong 30 ngày | …Phía chủ, xem… |
| mục 20 | mục 12 | Công ty không đóng bảo hiểm tai nạn lao động cho bạn thì khi bị tai nạn, công ty phải tự trả khoản tiền bằng đúng chế độ bảo hiểm, cộng thêm khoản bồi thường của chính công ty | … không đóng bảo hiểm tai nạn lao động mà bạn bị tai nạn, xem… |
| mục 21 | Chương 11, mục 12 | Đọc kỹ điều khoản «không làm cho đối thủ sau khi nghỉ việc» trước khi ký hợp đồng lao động; luật Việt Nam chỉ ghi rõ thoả thuận bảo vệ bí mật kinh doanh, còn hiệu lực của điều khoản cấm làm cho đối thủ thì chưa có hướng dẫn thống nhất | …chỉ có thoả thuận bảo vệ bí mật nói trên, chi tiết xem… |
| mục 21 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Bị nợ lương, xem… |
| mục 21 | mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Báo trước bao nhiêu ngày, xem… |
| mục 22 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Bị trả thiếu lương, xem… |
| mục 22 | mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …Bị cho nghỉ vì phản đối, xem… |
| mục 23 | mục 11 | Bị tai nạn khi làm việc hoặc trên đường đi làm, về nhà: báo ngay người phụ trách, giữ giấy tờ khám chữa; công ty phải tạm ứng tiền cấp cứu, trả đủ lương trong lúc điều trị, rồi giới thiệu bạn đi giám định | …Bị tai nạn ở nơi thuê lại, xem… |
| mục 24 | Chương 8, mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …Nguyên tắc không ký giấy trắng, xem… |
| mục 24 | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Tranh chấp thì thời hiệu kiện ra toà là 1 năm, xem… |
| mục 24 | mục 19 | Làm việc từ 1 tháng trở lên mà chưa có hợp đồng lao động bằng văn bản thì đề nghị ký ngay; hợp đồng có thời hạn đã hết mà bạn vẫn làm, quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …Chưa có hợp đồng bằng văn bản, xem… |
| mục 24 | mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | … thì dùng sao kê, bảng chấm công, tin nhắn làm chứng cứ, xem… |

## 20-cham-tre-so-sinh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 2 | Chương 27, mục 3 | Ngay lần khám thai đầu tiên, xét nghiệm HIV, giang mai và viêm gan B; mẹ dương tính vẫn có cách chặn lây sang con | …Xét nghiệm viêm gan B khi khám thai xem… |
| mục 3 | mục 2 | Tiêm mũi vắc xin viêm gan B đầu tiên cho trẻ trong vòng 24 giờ sau sinh; mẹ có HBsAg dương tính thì con được tiêm thêm huyết thanh kháng viêm gan B | …Mũi viêm gan B sơ sinh xem… |
| mục 4 | mục 1 | Cho trẻ dưới 1 tuổi nằm ngửa khi ngủ, trên mặt phẳng cứng, ngủ chung phòng nhưng không chung giường với bố mẹ, trên giường không để đồ mềm | …ữa bú mẹ và sữa công thức nhỏ hơn nhiều so với ngủ an toàn ở… |
| mục 4 | mục 12 | Trẻ bị chàm nặng hoặc dị ứng trứng: đừng tránh đậu phộng, cho ăn sớm theo hướng dẫn của bác sĩ, nhưng tuyệt đối không cho ăn hạt nguyên | … nặng hoặc dị ứng trứng, đậu phộng nên tránh hay ăn sớm, xem… |
| mục 4 | mục 14 | Đang mang thai hoặc cho con bú mà ăn chay thì bổ sung vitamin B12 hoặc dùng thực phẩm bổ sung B12; đồ ăn dặm của con phải có thức ăn động vật, muốn cho con ăn chay hoàn toàn thì hỏi bác sĩ trước | …Mẹ ăn chay, muốn cho con ăn chay, xem… |
| mục 8 | Chương 18, mục 1 | Khi tính chuyện có con, cộng trước các khoản Nhà nước hỗ trợ: giảm trừ thuế 6,2 triệu đồng mỗi tháng cho mỗi con, bảo hiểm y tế miễn phí đến 6 tuổi, miễn học phí trường công | …Trẻ dưới 6 tuổi có thẻ bảo hiểm y tế do Nhà nước đóng, xem… |
| mục 9 | Chương 3, mục 17 | Khi nổi giận thì rời chỗ đó trước; coi việc người kia làm như trời đổ mưa, đừng coi là kẻ thù | …Cách xử lý cơn giận của chính mình xem… |
| mục 11 | Chương 1, mục 10 | Đi ô tô cùng trẻ dưới 10 tuổi thì cho trẻ ngồi ghế an toàn ở hàng sau, không bế trên tay | …Vì sao đi ô tô phải dùng ghế cho trẻ xem… |
| mục 11 | Chương 5, mục 21 | Chờ 24 giờ trước khi mua món đắt không cần gấp; mua online thì đọc chính sách đổi trả của sàn trước khi đặt | …Món lớn mua hay không xem… |
| mục 11 | mục 1 | Cho trẻ dưới 1 tuổi nằm ngửa khi ngủ, trên mặt phẳng cứng, ngủ chung phòng nhưng không chung giường với bố mẹ, trên giường không để đồ mềm | …Trẻ ngủ thế nào, trên giường để gì xem… |
| mục 12 | Chương 13, mục 43 | Trẻ dưới 1 tuổi bị hóc, không khóc ra tiếng: úp sấp vỗ lưng 5 cái, lật ngửa ấn ngực 5 cái, làm xen kẽ, không ép bụng | …Trẻ dưới 1 tuổi bị hóc xem… |
| mục 12 | Chương 13, mục 26 | Có người bị hóc, không nói được: với người từ 1 tuổi trở lên, đứng sau lưng vỗ lưng 5 cái rồi ép bụng 5 cái; người gục xuống thì ép tim | …trẻ từ 1 tuổi xem… |
| mục 12 | mục 4 | Cho con bú mẹ trong giờ đầu sau sinh, chỉ bú mẹ hoàn toàn trong 6 tháng đầu, không cho uống cả nước; đủ 6 tháng thì cho ăn dặm và tiếp tục cho bú | …, còn Việt Nam khuyến khích bú mẹ hoàn toàn 6 tháng đầu, xem… |
| mục 13 | Chương 27, mục 13 | Đồng ý cho con lấy máu gót chân và đo thính lực để sàng lọc sơ sinh; từ 1/1/2027, mọi trẻ sơ sinh được Nhà nước hỗ trợ gói 5 bệnh cơ bản | …Sàng lọc sơ sinh xem… |
| mục 13 | mục 3 | Đưa con tiêm đủ các vắc xin miễn phí trong Chương trình tiêm chủng mở rộng; lỡ lịch thì chỉ tiêm bù các mũi còn thiếu, không tiêm lại từ đầu | …Vàng da không cản trở tiêm chủng, xem… |
| mục 14 | Chương 16, mục 4 | Đừng bỏ điều trị chính thống để thử bài thuốc truyền miệng hay thực phẩm chức năng | …n bài thuốc truyền miệng mà từ chối điều trị của bác sĩ, xem… |
| mục 14 | Chương 27, mục 1 | Định có thai thì uống mỗi ngày 0,4 mg axit folic, bắt đầu ít nhất 1 tháng trước khi có thai | …Axit folic khi mang thai xem… |
| mục 14 | mục 4 | Cho con bú mẹ trong giờ đầu sau sinh, chỉ bú mẹ hoàn toàn trong 6 tháng đầu, không cho uống cả nước; đủ 6 tháng thì cho ăn dặm và tiếp tục cho bú | …Cách cho ăn dặm xem… |
| mục 15 | mục 11 | Đồ lớn cho trẻ xét theo thứ tự «mượn, mua lại đồ cũ, mua mới», đừng sắm đủ một lần; nệm thì mua mới, ghế ô tô trẻ em cũ phải kiểm tra kỹ rồi mới dùng | …Thứ tự sắm đồ lớn xem… |
| mục 16 | Chương 6, mục 3 | Người không thiếu vitamin D thì đừng uống bổ sung vitamin D để sống lâu | …ười lớn không thiếu vitamin D thì đừng uống để sống lâu, xem… |
| mục 17 | Chương 1, mục 12 | Không rời mắt khỏi trẻ khi ở gần nước, cho trẻ học bơi; đi thuyền, tắm sông, tắm biển thì mặc áo phao | …n một nửa số trẻ chết đuối trong bồn tắm chưa đủ 1 tuổi, xem… |
| mục 17 | Chương 13, mục 14 | Bị bỏng nước sôi, bỏng nhiệt thì xả ngay dưới vòi nước mát 20 phút; đừng bôi kem đánh răng, nước mắm, dầu | …Bị bỏng thì xả nước mát trước, xem… |

## 21-ra-nuoc-ngoai-du-lich

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 35, mục 7 | Ở bờ biển mà thấy động đất rung mạnh hoặc rung lâu, thấy nước biển rút đột ngột, nghe tiếng gầm từ ngoài biển thì đừng chờ cảnh báo, chạy ngay lên chỗ cao hoặc vào sâu trong đất liền | …Đi biển mà thấy động đất thì chạy thế nào, xem… |
| mục 3 | mục 4 | Đi nước ngoài thì mua bảo hiểm du lịch có chi phí y tế và vận chuyển cấp cứu, đừng chỉ mua bảo hiểm trễ chuyến bay | …Mua bảo hiểm y tế khi đi nước ngoài, xem… |
| mục 4 | Chương 5, mục 34 | Chỉ mua bảo hiểm cho những tổn thất mình không gánh nổi; tổn thất nhỏ thì để quỹ dự phòng lo | …Mua bảo hiểm cho tổn thất không gánh nổi, xem… |
| mục 5 | Chương 31, mục 13 | Muốn đi xuất khẩu lao động thì chỉ đi qua doanh nghiệp có giấy phép đưa người lao động đi làm việc ở nước ngoài; tiền dịch vụ không quá 1 tháng lương cho mỗi 12 tháng làm việc, không nộp tiền môi giới | …Muốn đi làm việc ở nước ngoài đúng luật, xem… |
| mục 5 | mục 2 | Trước khi ra nước ngoài, kể cả khi đi du học, lưu số tổng đài bảo hộ công dân +84 981 84 84 84 và số đường dây nóng của Đại sứ quán Việt Nam ở nước đến; chép ra giấy và gửi gia đình một bản | …òng, chống mua bán người 111 hoặc tổng đài bảo hộ công dân ở… |
| mục 6 | Chương 14, mục 5 | Tài khoản thẻ bị trừ tiền lạ: khoá thẻ ngay qua ứng dụng hoặc tổng đài rồi mới gửi yêu cầu tra soát; thiệt hại phát sinh sau lúc bạn yêu cầu khoá do ngân hàng chịu | …Thẻ bị trừ tiền lạ khi ở nước ngoài, xem… |
| mục 7 | Chương 14, mục 4 | Mất điện thoại thì làm theo thứ tự: khoá SIM, khoá máy từ xa, đổi mật khẩu, khoá thẻ và ứng dụng ngân hàng, khoá VNeID, báo công an | …Mất điện thoại, xem… |
| mục 9 | Chương 32, mục 9 | Không mua bằng nước ngoài, không làm giả giấy tờ trong hồ sơ, và không trả tiền cho dịch vụ hứa «lo công nhận bằng» | …Hồ sơ du học, xem thêm… |
| mục 10 | Chương 8, mục 27 | Qua cửa khẩu, sân bay, không xách hộ hành lý cho người lạ hay người mới quen; không nhận hộ bưu kiện không rõ người gửi, không rõ bên trong là gì | …Đây cùng loại rủi ro với việc xách hộ hành lý, xem… |
| mục 11 | mục 2 | Trước khi ra nước ngoài, kể cả khi đi du học, lưu số tổng đài bảo hộ công dân +84 981 84 84 84 và số đường dây nóng của Đại sứ quán Việt Nam ở nước đến; chép ra giấy và gửi gia đình một bản | …u thì báo cho tổng đài bảo hộ công dân hoặc Đại sứ quán, xem… |
| mục 11 | mục 7 | Chụp hộ chiếu, thị thực, căn cước, lưu ở hai nơi khác nhau; mất hộ chiếu ở nước ngoài thì báo công an sở tại, rồi trong 2 ngày làm việc nộp đơn báo mất cho Đại sứ quán | …Gửi kèm ảnh hộ chiếu như ở… |
| mục 12 | Chương 8, mục 27 | Qua cửa khẩu, sân bay, không xách hộ hành lý cho người lạ hay người mới quen; không nhận hộ bưu kiện không rõ người gửi, không rõ bên trong là gì | …Không nhận mang hộ thuốc cho người lạ, xem… |
| mục 12 | mục 7 | Chụp hộ chiếu, thị thực, căn cước, lưu ở hai nơi khác nhau; mất hộ chiếu ở nước ngoài thì báo công an sở tại, rồi trong 2 ngày làm việc nộp đơn báo mất cho Đại sứ quán | …Chụp đơn thuốc và hộp thuốc lưu lại như ở… |

## 22-thu-gian

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Khi tâm trạng sa sút thì làm gì trước, xem… |
| đầu chương | mục 10 | Uống rượu rồi đừng ngâm suối nước nóng, xông hơi, về nhà cũng đừng ngâm bồn nước nóng | …… |
| đầu chương | mục 11 | Đội mũ khi trượt tuyết, trượt ván, trượt patin, đi xe đạp địa hình; đi xe đạp điện thì luật bắt đội mũ bảo hiểm | …và… |
| mục 1 | Chương 15, mục 7 | Thuê phòng ở chung cư mini, nhà trọ nhiều tầng thì xem trước lối thoát khi cháy: có lối ra thứ hai không, khung sắt cửa sổ có mở được không, xe máy có để chắn lối ra không | …Nhà trọ, chung cư mini nhiều tầng xem… |
| mục 3 | Chương 9, mục 30 | Không giữ ma túy hộ người khác, và không cho bạn bè dùng ma túy ở nhà, phòng trọ hay phòng hát của mình | …hà, phòng trọ, phòng hát do mình thuê, và cầm hộ ma tuý, xem… |
| mục 3 | mục 4 | Không ăn kẹo, không uống nước người lạ đưa, không nhận ống tinh dầu người khác đưa; ly nước đã rời khỏi tầm mắt thì gọi ly mới | …Đồ uống, kẹo người lạ đưa xem… |
| mục 4 | Chương 2, mục 6 | Đừng chuyển sang thuốc lá điện tử hay thuốc lá nung nóng để cai thuốc: ở Việt Nam đã cấm dùng từ năm 2025, người dùng bị phạt 3 đến 5 triệu đồng | …Thuốc lá điện tử xem… |
| mục 4 | Chương 8, mục 27 | Qua cửa khẩu, sân bay, không xách hộ hành lý cho người lạ hay người mới quen; không nhận hộ bưu kiện không rõ người gửi, không rõ bên trong là gì | …Xách hộ hành lý cho người lạ xem… |
| mục 4 | mục 3 | Trong phòng karaoke, quán bar, homestay mà có người lấy ma tuý ra mời thì đứng dậy về ngay; người rủ, người tổ chức và người dùng đều bị xử | …Có người lấy ma tuý ra mời ngay tại bàn thì xem… |
| mục 5 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Đây là phần nói kỹ hơn của… |
| mục 5 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử xem… |
| mục 8 | Chương 3, mục 16 | Bớt những mối quan hệ làm bạn hao mòn, tập từ chối những việc mình không muốn nhận | …Mục này không trái với… |
| mục 10 | Chương 2, mục 36 | Có điều kiện thì ngâm bồn nước ấm, đừng chỉ tắm vòi sen; người già và người có bệnh tim mạch không ngâm nước quá nóng, quá lâu | …i không uống rượu, và lưu ý về nhiệt độ, thời gian ngâm, xem… |
| mục 10 | Chương 13, mục 46 | Có người say rượu: cho nằm nghiêng, luôn có người ngồi canh, đừng để họ ngủ một mình; gọi không tỉnh, thở chậm hoặc không đều, co giật, người lạnh thì gọi 115 | …Trông người say rượu thế nào xem… |
| mục 11 | Chương 1, mục 2 | Đi xe máy, xe máy điện thì đội mũ bảo hiểm và cài quai chặt, cho cả trẻ em ngồi sau | …Đi xe máy, xe máy điện xem… |
| mục 12 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …và… |
| mục 12 | mục 8 | Coi việc gặp gỡ mọi người đều đặn là một khoản chi cho sức khoẻ, đừng chỉ tìm người khi buồn: người ít giao tiếp có nguy cơ tử vong cao hơn, dù chưa tách được cái nào là nguyên nhân | …Chọn món làm cùng người khác thì được tính thêm vào… |
| mục 12 | mục 5 | Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy; tập càng gắng sức, hiệu quả chống trầm cảm càng lớn | …chọn món phải vận động thì tính thêm vào… |
| mục 12 | mục 5 | Tâm trạng tệ đến mức trầm cảm thì đi bộ hoặc chạy; tập càng gắng sức, hiệu quả chống trầm cảm càng lớn | …Việc tự làm được xem… |
| mục 12 | mục 6 | Lo âu đến mức ảnh hưởng cuộc sống thì có thể học lớp giảm căng thẳng dựa trên chánh niệm 8 tuần; hiệu quả không kém thuốc chống lo âu thường dùng | …,… |
| mục 13 | mục 4 | Không ăn kẹo, không uống nước người lạ đưa, không nhận ống tinh dầu người khác đưa; ly nước đã rời khỏi tầm mắt thì gọi ly mới | … đông người, nên đây cũng là chỗ dễ gặp ma tuý trá hình, xem… |

## 23-hoc-ky-nang-gi

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 2 | Đặt cả chuyện «học có ích gì» vào khoản tuổi thọ: mỗi năm đi học thêm, nguy cơ tử vong khi trưởng thành giảm khoảng 1.9% | …Riêng… |
| đầu chương | mục 1 | Chưa đủ 15 tuổi thì luật gần như không cho «nghỉ học đi làm»: chỉ được làm việc nhẹ trong danh mục, tối đa 4 giờ một ngày; nơi nhận làm việc khác bị phạt 50 đến 75 triệu đồng | …… |
| đầu chương | mục 2 | Đặt cả chuyện «học có ích gì» vào khoản tuổi thọ: mỗi năm đi học thêm, nguy cơ tử vong khi trưởng thành giảm khoảng 1.9% | …… |
| đầu chương | mục 3 | Trước khi kết luận «bằng cấp mất giá», xem lực lượng lao động Việt Nam: năm 2024 chỉ 28.4% đã qua đào tạo có bằng, chứng chỉ, có bằng đại học trở lên là 13.6% | …… |
| đầu chương | mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …… |
| đầu chương | mục 5 | Không vào được lớp 10 không có nghĩa là hết đường: học trung học nghề ngang cấp với cấp 3, học xong vẫn thi được đại học | …… |
| đầu chương | mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | …… |
| đầu chương | mục 1 | Chưa đủ 15 tuổi thì luật gần như không cho «nghỉ học đi làm»: chỉ được làm việc nhẹ trong danh mục, tối đa 4 giờ một ngày; nơi nhận làm việc khác bị phạt 50 đến 75 triệu đồng | …chưa đủ 15 tuổi (… |
| đầu chương | mục 2 | Đặt cả chuyện «học có ích gì» vào khoản tuổi thọ: mỗi năm đi học thêm, nguy cơ tử vong khi trưởng thành giảm khoảng 1.9% | …), «học có ích gì» tính vào tuổi thọ (… |
| đầu chương | mục 3 | Trước khi kết luận «bằng cấp mất giá», xem lực lượng lao động Việt Nam: năm 2024 chỉ 28.4% đã qua đào tạo có bằng, chứng chỉ, có bằng đại học trở lên là 13.6% | …), lực lượng lao động Việt Nam (… |
| đầu chương | mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …), «không đủ tiền học» (… |
| đầu chương | mục 5 | Không vào được lớp 10 không có nghĩa là hết đường: học trung học nghề ngang cấp với cấp 3, học xong vẫn thi được đại học | …), không vào được lớp 10 (… |
| đầu chương | mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | …), «học tiếp hay đi làm» thành một bài toán (… |
| đầu chương | mục 7 | Nhớ trước một mốc so sánh: trung bình trên thế giới, học thêm một năm thì thu nhập của chính người học cao hơn khoảng 9% mỗi năm | …học thêm một năm thì thu nhập (… |
| đầu chương | mục 8 | Trước khi bỏ tiền học lấy chứng chỉ, kiểm ba việc: chứng chỉ đó có thuộc hệ thống giáo dục quốc dân hoặc là chứng chỉ kỹ năng nghề quốc gia không, nơi cấp có thẩm quyền không, và có tra được trên cơ sở dữ liệu văn bằng không | …), trước khi bỏ tiền học lấy chứng chỉ (… |
| đầu chương | mục 9 | Muốn học nghề thì đi đường có tiền Nhà nước hỗ trợ trước, đừng vội tự bỏ tiền đăng ký lớp thương mại | …), học nghề có tiền Nhà nước hỗ trợ (… |
| đầu chương | mục 10 | Khi chọn kỹ năng, ưu tiên việc phải dùng tay và phải phán đoán tại chỗ: loại việc này khó bị tự động hoá thay thế nhất | …), việc phải dùng tay và phải phán đoán tại chỗ (… |
| đầu chương | mục 11 | Trước khi học, xem kỹ năng đó có tiêu chuẩn kỹ năng nghề quốc gia và có được đánh giá, cấp chứng chỉ theo bậc không | …), tiêu chuẩn kỹ năng nghề quốc gia (… |
| đầu chương | mục 12 | Đừng coi «trên mạng nói lương cao» là nghề đang thiếu người; xem thống kê thu nhập chính thức và hỏi trung tâm dịch vụ việc làm của tỉnh | …), «trên mạng nói lương cao» (… |
| đầu chương | mục 13 | Cùng số tiền và thời gian, ưu tiên khoá ngắn học xong làm được việc ngay | …), khoá ngắn học xong làm được việc ngay (… |
| đầu chương | mục 14 | Học xong một phần thì gấp sách lại tự kiểm tra một lượt, đừng quay lại đọc lại | …gấp sách lại tự kiểm tra (… |
| đầu chương | mục 15 | Chia cùng một lượng thời gian học ra nhiều ngày, đừng học dồn một lần | …), chia thời gian học ra nhiều ngày (… |
| đầu chương | mục 16 | Đừng lấy tô đậm, gạch chân, đọc đi đọc lại, viết tóm tắt làm cách học chính | …), tô đậm, gạch chân, đọc đi đọc lại (… |
| đầu chương | mục 17 | Luyện nhiều dạng bài xen kẽ nhau, đừng làm liền hai mươi câu cùng một dạng | …), luyện nhiều dạng bài xen kẽ (… |
| đầu chương | mục 18 | Đừng chọn cách học theo kiểu «tôi thuộc nhóm học bằng mắt, người kia thuộc nhóm học bằng tai» | …), «tôi thuộc nhóm học bằng mắt» (… |
| đầu chương | mục 19 | Thứ cần nhớ thì tự ra đề theo cách sau này sẽ dùng để kiểm tra mình, đừng chỉ học thuộc nguyên văn một lượt là xong | …), tự ra đề theo cách sau này sẽ dùng (… |
| đầu chương | mục 20 | Là viên chức muốn lên bậc nghề nghiệp (trước đây gọi là thăng hạng chức danh nghề nghiệp), trước hết hỏi vị trí việc làm của mình có mấy bậc, rồi đối chiếu năm điều kiện xét lên bậc | …viên chức muốn lên bậc nghề nghiệp (… |
| đầu chương | mục 21 | Muốn làm nghề kế toán, kiểm toán thì biết rằng từ 1/7/2026 không còn thi chứng chỉ kế toán viên; muốn có chứng chỉ của Bộ Tài chính thì thi kiểm toán viên, muốn làm kế toán trưởng thì học lớp bồi dưỡng kế toán trưởng | …), nghề kế toán, kiểm toán (… |
| đầu chương | mục 22 | Không mua bằng, chứng chỉ giả, không nhờ người thi hộ để được tuyển dụng, lên bậc hay bổ nhiệm: bị phát hiện bao nhiêu năm sau vẫn bị xử, có thể bị buộc thôi việc và phạt tù | …), không mua bằng, chứng chỉ giả (… |
| đầu chương | mục 23 | Đủ điều kiện hay có thêm bằng cấp chưa chắc được tăng lương: ở đơn vị công lập mỗi bậc có trần tỷ lệ; ở doanh nghiệp tư nhân không có bậc do Nhà nước đặt, nên hỏi chủ trước khi bỏ tiền đi học | …), chưa chắc được tăng lương (… |
| đầu chương | mục 24 | Tốt nghiệp đại học rồi có nên học tiếp thạc sĩ: tính học phí và thu nhập mất đi trong những năm đi học trước, rồi xem ngành mình học có làm thu nhập tăng không; đang đi làm thì có thể học ngoài giờ, văn bằng có giá trị pháp lý như nhau | …học tiếp thạc sĩ (… |
| đầu chương | mục 25 | Có bằng thạc sĩ rồi có nên học tiếp tiến sĩ: chỉ học khi công việc mình nhắm tới bắt buộc có bằng tiến sĩ, và tính cả gánh nặng tinh thần trước khi bắt đầu | …), học tiếp tiến sĩ (… |
| mục 1 | Chương 31, mục 1 | Trước khi chọn đường sau 18 tuổi, đối chiếu tuổi và điều kiện của từng đường: phần lớn đã ghi sẵn trong luật | …i chiếu tuổi và điều kiện của các đường khác sau 18 tuổi xem… |
| mục 1 | mục 10 | Khi chọn kỹ năng, ưu tiên việc phải dùng tay và phải phán đoán tại chỗ: loại việc này khó bị tự động hoá thay thế nhất | …Trước khi đi làm mà muốn học một nghề, có thể xem… |
| mục 2 | mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …Không tốn tiền học phí ở phần này, khoản học phí xem… |
| mục 3 | mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | … người cụ thể học tiếp có đáng không thì tự tính theo cách ở… |
| mục 4 | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Hỗ trợ khi mất việc xem… |
| mục 4 | Chương 31, mục 12 | Học sư phạm thì được Nhà nước trả học phí và 3,63 triệu đồng mỗi tháng; đổi lại, trong 2 năm sau tốt nghiệp phải vào làm ngành giáo dục và làm đủ gấp đôi thời gian đào tạo, không thì phải hoàn trả | …Học sư phạm được trả học phí và sinh hoạt phí xem… |
| mục 5 | Chương 31, mục 9 | Lỡ dở việc học thì sau 18 tuổi vẫn học lấy bằng cấp 3, cao đẳng, đại học theo kiểu vừa làm vừa học hoặc học từ xa; bằng thật tra được trên cơ sở dữ liệu văn bằng và VNeID, ai bán bằng thì đừng trả tiền | …Học lại bằng cấp 3 sau 18 tuổi xem… |
| mục 5 | mục 10 | Khi chọn kỹ năng, ưu tiên việc phải dùng tay và phải phán đoán tại chỗ: loại việc này khó bị tự động hoá thay thế nhất | …Chọn ngành ở trường nghề thì lọc theo… |
| mục 5 | mục 8 | Trước khi bỏ tiền học lấy chứng chỉ, kiểm ba việc: chứng chỉ đó có thuộc hệ thống giáo dục quốc dân hoặc là chứng chỉ kỹ năng nghề quốc gia không, nơi cấp có thẩm quyền không, và có tra được trên cơ sở dữ liệu văn bằng không | …Chứng chỉ trường cấp thì kiểm theo… |
| mục 6 | mục 7 | Nhớ trước một mốc so sánh: trung bình trên thế giới, học thêm một năm thì thu nhập của chính người học cao hơn khoảng 9% mỗi năm | …Mức trung bình chung của cả thế giới xem… |
| mục 6 | mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …Trước khi tính, trừ đi các khoản miễn học phí và tiền vay ở… |
| mục 6 | mục 2 | Đặt cả chuyện «học có ích gì» vào khoản tuổi thọ: mỗi năm đi học thêm, nguy cơ tử vong khi trưởng thành giảm khoảng 1.9% | …Còn khoản tuổi thọ ở… |
| mục 6 | mục 5 | Không vào được lớp 10 không có nghĩa là hết đường: học trung học nghề ngang cấp với cấp 3, học xong vẫn thi được đại học | …Một là điều kiện bằng cấp do luật đặt ra, xem… |
| mục 6 | mục 10 | Khi chọn kỹ năng, ưu tiên việc phải dùng tay và phải phán đoán tại chỗ: loại việc này khó bị tự động hoá thay thế nhất | …Hai là khả năng khó bị máy thay, xem… |
| mục 7 | mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | …Số Việt Nam theo bằng cấp xem… |
| mục 8 | Chương 31, mục 9 | Lỡ dở việc học thì sau 18 tuổi vẫn học lấy bằng cấp 3, cao đẳng, đại học theo kiểu vừa làm vừa học hoặc học từ xa; bằng thật tra được trên cơ sở dữ liệu văn bằng và VNeID, ai bán bằng thì đừng trả tiền | …Mua bằng đại học, cao đẳng xem… |
| mục 9 | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Trợ cấp thất nghiệp xem… |
| mục 9 | Chương 31, mục 6 | Xuất ngũ đúng hạn nhận trợ cấp xuất ngũ và trợ cấp tạo việc làm, khoảng 25,3 triệu đồng cho 2 năm; trong 5 năm sau đó còn được Nhà nước trả tiền học nghề ngắn hạn | …Người xuất ngũ xem… |
| mục 12 | Chương 7, mục 5 | Tìm việc thì hỏi Trung tâm Dịch vụ việc làm của tỉnh trước; trả tiền cho môi giới thì chỉ trả cho nơi có giấy phép và niêm yết giá | … việc làm của tỉnh xem nghề nào đang có nhiều chỗ tuyển (xem… |
| mục 12 | mục 9 | Muốn học nghề thì đi đường có tiền Nhà nước hỗ trợ trước, đừng vội tự bỏ tiền đăng ký lớp thương mại | …Xem danh mục nghề được hỗ trợ học ở… |
| mục 13 | Chương 4, mục 2 | Trước khi bắt đầu một việc, viết sẵn điều kiện dừng | …Điều kiện dừng viết sẵn trước khi bắt đầu xem… |
| mục 13 | mục 8 | Trước khi bỏ tiền học lấy chứng chỉ, kiểm ba việc: chứng chỉ đó có thuộc hệ thống giáo dục quốc dân hoặc là chứng chỉ kỹ năng nghề quốc gia không, nơi cấp có thẩm quyền không, và có tra được trên cơ sở dữ liệu văn bằng không | …Kiểm nơi dạy và chứng chỉ theo… |
| mục 14 | mục 15 | Chia cùng một lượng thời gian học ra nhiều ngày, đừng học dồn một lần | …p cao nhất trong cùng một tổng quan, nên dùng cùng nhau, xem… |
| mục 15 | mục 14 | Học xong một phần thì gấp sách lại tự kiểm tra một lượt, đừng quay lại đọc lại | …Dùng chung với… |
| mục 16 | mục 14 | Học xong một phần thì gấp sách lại tự kiểm tra một lượt, đừng quay lại đọc lại | …Việc nên làm thay, xem… |
| mục 16 | mục 15 | Chia cùng một lượng thời gian học ra nhiều ngày, đừng học dồn một lần | …và… |
| mục 17 | mục 16 | Đừng lấy tô đậm, gạch chân, đọc đi đọc lại, viết tóm tắt làm cách học chính | …Tổng quan được dẫn ở… |
| mục 18 | mục 9 | Muốn học nghề thì đi đường có tiền Nhà nước hỗ trợ trước, đừng vội tự bỏ tiền đăng ký lớp thương mại | …Cách chọn khoá học, xem… |
| mục 18 | mục 13 | Cùng số tiền và thời gian, ưu tiên khoá ngắn học xong làm được việc ngay | …và… |
| mục 19 | mục 16 | Đừng lấy tô đậm, gạch chân, đọc đi đọc lại, viết tóm tắt làm cách học chính | …bị xếp thấp nhất trong tổng quan xếp hạng mười cách học, xem… |
| mục 19 | mục 14 | Học xong một phần thì gấp sách lại tự kiểm tra một lượt, đừng quay lại đọc lại | …Việc nên làm là việc thứ hai, xem… |
| mục 19 | mục 15 | Chia cùng một lượng thời gian học ra nhiều ngày, đừng học dồn một lần | …, và chia ra nhiều ngày, xem… |
| mục 20 | mục 23 | Đủ điều kiện hay có thêm bằng cấp chưa chắc được tăng lương: ở đơn vị công lập mỗi bậc có trần tỷ lệ; ở doanh nghiệp tư nhân không có bậc do Nhà nước đặt, nên hỏi chủ trước khi bỏ tiền đi học | …của từng bậc và việc tạm ngừng xét lên bậc đến 1/7/2027, xem… |
| mục 22 | Chương 9, mục 29 | Khi thi tốt nghiệp, thi đại học hay thi chứng chỉ, không thi hộ, không nhờ người thi hộ, và không mua đề hay đáp án | …Nhờ người thi hộ, mua đề hay đáp án trong kỳ thi, xem… |
| mục 22 | Chương 31, mục 9 | Lỡ dở việc học thì sau 18 tuổi vẫn học lấy bằng cấp 3, cao đẳng, đại học theo kiểu vừa làm vừa học hoặc học từ xa; bằng thật tra được trên cơ sở dữ liệu văn bằng và VNeID, ai bán bằng thì đừng trả tiền | …Học lại để có bằng thật và cách tra bằng, xem… |
| mục 23 | mục 21 | Muốn làm nghề kế toán, kiểm toán thì biết rằng từ 1/7/2026 không còn thi chứng chỉ kế toán viên; muốn có chứng chỉ của Bộ Tài chính thì thi kiểm toán viên, muốn làm kế toán trưởng thì học lớp bồi dưỡng kế toán trưởng | …trí luật bắt buộc phải có chứng chỉ, như kế toán trưởng, xem… |
| mục 23 | mục 20 | Là viên chức muốn lên bậc nghề nghiệp (trước đây gọi là thăng hạng chức danh nghề nghiệp), trước hết hỏi vị trí việc làm của mình có mấy bậc, rồi đối chiếu năm điều kiện xét lên bậc | …Năm điều kiện xét lên bậc, xem… |
| mục 24 | mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | …Cách tính giống… |
| mục 25 | mục 24 | Tốt nghiệp đại học rồi có nên học tiếp thạc sĩ: tính học phí và thu nhập mất đi trong những năm đi học trước, rồi xem ngành mình học có làm thu nhập tăng không; đang đi làm thì có thể học ngoài giờ, văn bằng có giá trị pháp lý như nhau | …Nghiên cứu năm 2020 của Bộ Giáo dục Anh được dẫn ở… |
| mục 25 | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …tâm trạng sa sút kéo dài trên hai tuần, làm trước mấy việc ở… |
| mục 25 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử thì gọi người hỗ trợ ngay, xem… |
| mục 25 | mục 24 | Tốt nghiệp đại học rồi có nên học tiếp thạc sĩ: tính học phí và thu nhập mất đi trong những năm đi học trước, rồi xem ngành mình học có làm thu nhập tăng không; đang đi làm thì có thể học ngoài giờ, văn bằng có giá trị pháp lý như nhau | …Giới hạn của số liệu thu nhập giống… |

## 24-di-kham-benh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 16, mục 6 | Đăng ký nơi khám chữa bệnh ban đầu gần nhà, là nơi sẽ theo dõi bệnh mạn tính cho bạn; chuyển chỗ ở thì khai báo tạm trú để khám ở nơi mới vẫn được hưởng đủ bảo hiểm | …Chọn và đổi nơi đăng ký ban đầu xem… |
| mục 1 | Chương 16, mục 2 | Đã có chẩn đoán xác định gút, viêm gan B mạn, phổi tắc nghẽn mạn tính, ung thư hay đái tháo đường có biến chứng: hỏi xem bạn có được khám thẳng ở bệnh viện cấp cơ bản và được cấp phiếu chuyển dùng một năm không | …hẳng ở bệnh viện cấp cơ bản và dùng giấy chuyển một năm, xem… |
| mục 1 | mục 6 | Không mang tiền, không mang giấy tờ, hay không biết người bệnh là ai, bệnh viện vẫn phải cấp cứu trước | …cứu thì vào bất kỳ bệnh viện nào, không cần giấy chuyển, xem… |
| mục 1 | mục 2 | Định tự lên bệnh viện lớn ở tỉnh khác, ở Hà Nội hay TP.HCM mà không có giấy chuyển: hỏi trước bảo hiểm y tế trả bao nhiêu phần | …n bệnh viện lớn không có giấy chuyển được trả bao nhiêu, xem… |
| mục 2 | Chương 16, mục 2 | Đã có chẩn đoán xác định gút, viêm gan B mạn, phổi tắc nghẽn mạn tính, ung thư hay đái tháo đường có biến chứng: hỏi xem bạn có được khám thẳng ở bệnh viện cấp cơ bản và được cấp phiếu chuyển dùng một năm không | …anh mục của Bộ Y tế thì tự đến cũng được 100% mức hưởng, xem… |
| mục 2 | Chương 16, mục 6 | Đăng ký nơi khám chữa bệnh ban đầu gần nhà, là nơi sẽ theo dõi bệnh mạn tính cho bạn; chuyển chỗ ở thì khai báo tạm trú để khám ở nơi mới vẫn được hưởng đủ bảo hiểm | …hì khám ở bệnh viện cấp cơ bản nơi đó vẫn được hưởng đủ, xem… |
| mục 3 | Chương 16, mục 3 | Tái khám đúng khoảng cách bác sĩ hẹn, ghi kết quả mỗi lần vào cùng một cuốn sổ, mang kết quả cũ khi đi khám nơi khác | …Ghi chỉ số bệnh mạn tính vào một cuốn sổ xem… |
| mục 4 | Chương 8, mục 34 | Bạn là người bị hại và muốn đòi bồi thường: đi qua tòa, hòa giải hoặc luật sư, đừng gặp riêng bên kia và đừng gắn «trả tiền» với «tôi không đưa lên báo, lên mạng» | …gắn chuyện «trả tiền» với lời dọa đưa lên báo, lên mạng, xem… |
| mục 5 | Chương 13, mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …Nguy kịch thì gọi 115, các dấu hiệu phải gọi ngay xem… |
| mục 5 | Chương 13, mục 7 | Ngực đau như bị đè, tức, thắt quá 15 phút không đỡ, hoặc đau kèm vã mồ hôi lạnh, buồn nôn, khó thở: gọi 115, đừng cố chịu, đừng tự lái xe | …và… |
| mục 6 | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Người chưa có bảo hiểm y tế xem… |
| mục 7 | Chương 33, mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …m ở Uỷ ban nhân dân xã để hưởng chế độ người khuyết tật, xem… |
| mục 7 | Chương 9, mục 19 | Trước khi ra tay đánh người, tính trước cái giá: phạt tiền, bồi thường, và có thể đi tù | …chi phí chữa trị, thu nhập bị mất và tổn thất tinh thần, xem… |
| mục 8 | Chương 8, mục 38 | Không đưa tiền, quà cho người đang xử lý vụ việc của mình: từ 2 triệu đồng là tội đưa hối lộ; bị ép đưa mà tự khai báo trước khi bị phát giác thì được coi là không có tội | …h là chuyện nặng hơn nhiều, có thể thành tội đưa hối lộ, xem… |
| mục 9 | Chương 2, mục 10 | Đánh răng kỹ, mỗi ngày làm sạch kẽ răng một lần; mất răng thì đi khám nha khoa | …Răng bị đau, sâu thì khám sớm, xem… |
| mục 11 | Chương 16, mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | … đơn thuốc dài ngày hoặc chuyển về trạm y tế lĩnh thuốc, xem… |
| mục 12 | mục 3 | Mỗi lần khám, chữa bệnh xong, tự giữ một bản bệnh án, kết quả xét nghiệm, phim chụp | …Ra viện thì giữ bảng kê cuối cùng chung với bệnh án, xem… |

## 25-khi-nguoi-than-qua-doi

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Người thân mất ở nhà hay ở ngoài, trước hết phân biệt chết bình thường hay bất thường; chết vì tai nạn, chết đột ngột, không rõ vì sao, hay sống một mình lâu mới phát hiện thì gọi công an ngay, đừng động vào thi thể và hiện trường | …… |
| đầu chương | mục 7 | Có người bịa đặt, bôi nhọ người đã mất trên mạng hay báo chí: vợ, chồng hoặc con đã thành niên có quyền yêu cầu gỡ bỏ, cải chính; không có những người này thì cha mẹ người mất yêu cầu | …và… |
| đầu chương | mục 2 | Giấy báo tử là chìa khoá cho mọi việc sau: chết ở bệnh viện thì bệnh viện cấp; trong 15 ngày đi khai tử, làm trực tuyến một lần là xong khai tử, xoá thường trú và hồ sơ mai táng phí, tiền tuất | …tính theo trách nhiệm pháp lý,… |
| mục 1 | mục 2 | Giấy báo tử là chìa khoá cho mọi việc sau: chết ở bệnh viện thì bệnh viện cấp; trong 15 ngày đi khai tử, làm trực tuyến một lần là xong khai tử, xoá thường trú và hồ sơ mai táng phí, tiền tuất | …Mất ở bệnh viện thì bệnh viện cấp giấy, xem… |
| mục 1 | mục 4 | Nghi ngờ nguyên nhân chết, nhất là nghi bệnh viện có sai sót: quyết trước khi hoả táng; gửi văn bản xin sao bệnh án, đề nghị lập Hội đồng chuyên môn, hoặc báo công an để giám định pháp y | …Nghi bệnh viện có sai sót thì xem… |
| mục 2 | mục 6 | Tiền của người mất nằm ở nhiều nơi thì lần lượt đi nhận tiền: trợ cấp mai táng 25,3 triệu đồng và tiền tuất của bảo hiểm xã hội, hỗ trợ mai táng nếu người mất hưởng trợ cấp xã hội; nộp hồ sơ trong 90 ngày | …Các khoản tiền nhận sau khi khai tử, xem… |
| mục 3 | mục 5 | Trước khi đặt dịch vụ hoả táng hay chỗ chôn ở nghĩa trang, xem bảng giá niêm yết và đòi hợp đồng ghi giá; bị thu thêm ngoài giá niêm yết thì giữ hợp đồng, hoá đơn để khiếu nại | …Giá dịch vụ và hợp đồng, xem… |
| mục 4 | Chương 24, mục 4 | Nghi bác sĩ, bệnh viện có sai sót gây hại: xin sao bệnh án, gửi văn bản đề nghị bệnh viện lập Hội đồng chuyên môn; chưa có kết luận thì đừng đăng bài quy kết lên mạng | … và đề nghị Hội đồng chuyên môn khi người bệnh còn sống, xem… |
| mục 6 | Chương 19, mục 14 | Người nhà chết vì tai nạn lao động thì có bốn khoản tiền, đòi đủ cả bốn: trợ cấp một lần 36 lần lương cơ sở, bồi thường của công ty, trợ cấp mai táng và trợ cấp tuất hằng tháng | …Người mất chết vì tai nạn lao động thì còn khoản khác, xem… |
| mục 6 | Chương 7, mục 6 | Gặp thiên tai, cháy nhà, tai nạn nặng hay người nhà chết đột ngột, báo UBND xã để được xét trợ giúp khẩn cấp | …Chết vì thiên tai, tai nạn thì xem… |
| mục 6 | Chương 17, mục 6 | Cha mẹ từ đủ 75 tuổi mà không có lương hưu (hộ nghèo, cận nghèo thì từ đủ 70 tuổi): nộp tờ khai xin trợ cấp hưu trí xã hội ngay khi đủ tuổi, vì tiền chỉ tính từ tháng xã ký quyết định | …Người mất hưởng trợ cấp hưu trí xã hội, xem… |
| mục 6 | mục 9 | Làm thủ tục thừa kế: lập văn bản phân chia di sản rồi đi công chứng, chờ niêm yết 15 ngày ở xã; văn bản đã công chứng dùng để sang tên nhà đất; tiền gửi ngân hàng thì hỏi ngân hàng giấy tờ cần nộp | …Tiền gửi ngân hàng của người mất, xem… |
| mục 7 | Chương 14, mục 8 | Bạn có quyền xem, sửa và yêu cầu xoá dữ liệu cá nhân của mình; bên giữ dữ liệu phải trả lời trong 2 ngày làm việc và xoá trong 20 ngày | … là quyền của người còn sống với dữ liệu của chính mình, xem… |
| mục 8 | Chương 29, mục 13 | Đừng coi cái chết là cách trả nợ: tự tử trong 2 năm đầu thì bảo hiểm nhân thọ không trả, không được tính là tai nạn lao động, nợ vẫn trừ vào di sản trước | …Cái chết không xoá được nợ, xem… |
| mục 8 | mục 9 | Làm thủ tục thừa kế: lập văn bản phân chia di sản rồi đi công chứng, chờ niêm yết 15 ngày ở xã; văn bản đã công chứng dùng để sang tên nhà đất; tiền gửi ngân hàng thì hỏi ngân hàng giấy tờ cần nộp | …Cách chia di sản, xem… |
| mục 9 | Chương 17, mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | …Có di chúc thì chia theo di chúc, xem… |
| mục 9 | mục 8 | Người thân mất để lại nợ: người thừa kế chỉ trả nợ trong phạm vi di sản được hưởng; không muốn nhận thì lập văn bản từ chối nhận di sản trước khi chia, nhưng vợ hoặc chồng vẫn phải trả nợ chung | …Không muốn nhận phần của mình, xem… |

## 26-lam-website-nen-tang

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 11, mục 16 | Mở website, ứng dụng bán hàng có chức năng đặt hàng thì thông báo với cơ quan quản lý thương mại điện tử trước khi chạy; làm sàn cho người khác vào bán thì phải là pháp nhân và đăng ký | …h phải thông báo với cơ quan quản lý thương mại điện tử, xem… |
| đầu chương | Chương 12, mục 6 | Trước khi đăng ký doanh nghiệp, chuẩn bị sẵn tên, địa chỉ trụ sở, ngành nghề và vốn điều lệ; tự nộp hồ sơ qua mạng thì miễn lệ phí và có kết quả trong 3 ngày làm việc | …Lập doanh nghiệp và khai thuế, xem… |
| đầu chương | Chương 12, mục 12 | Hộ kinh doanh, doanh nghiệp khai thuế đúng hạn, kể cả năm không phải nộp thuế; từ năm 2026 hộ kinh doanh không còn thuế khoán mà tự thông báo, tự khai theo doanh thu thực tế | …và… |
| mục 1 | Chương 11, mục 5 | Không nhận gia công app, web cờ bạc, lừa đảo, khiêu dâm; không dựng cổng thanh toán hay dịch vụ mở khoá, xác thực tài khoản hộ «khách» | …Viết mã dựng kênh thanh toán cho khách lạ, xem… |
| mục 2 | mục 10 | Chọn máy chủ: trước hết hỏi ngừng chạy bao lâu thì chịu được và có ai vận hành không, rồi mới so giá; mạng xã hội, trang tổng hợp thì phải có máy chủ đặt tại Việt Nam | …Máy chủ đặt tại Việt Nam, xem… |
| mục 3 | mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | …Mở livestream trên nền tảng tự lập thì xem… |
| mục 3 | mục 7 | Người dùng dưới 16 tuổi thì để cha mẹ đăng ký tài khoản bằng thông tin của cha mẹ; game phải giới hạn giờ chơi của người dưới 18 tuổi | …ủa người dưới 18 tuổi và tài khoản của trẻ dưới 16 tuổi, xem… |
| mục 4 | mục 1 | Nền tảng đừng tự nhận tiền của người mua rồi chuyển lại cho người bán; để tiền đi qua ngân hàng hoặc tổ chức trung gian thanh toán có giấy phép | …Tiền hàng của người bán đi qua đâu, xem… |
| mục 4 | mục 8 | Người dùng đăng nội dung xâm phạm bản quyền thì nền tảng nhanh chóng gỡ hoặc chặn khi biết; làm vậy thì được miễn trách nhiệm | …Người dùng đăng lại phim, sách lậu lên sàn, xem… |
| mục 5 | Chương 9, mục 3 | Thấy bài, video có nội dung bị pháp luật cấm trên mạng thì đọc xong là đóng; không tải về lưu, không chuyển vào nhóm, không bình luận hùa theo | …Nội dung bị cấm trên mạng là gì, xem… |
| mục 6 | Chương 11, mục 15 | Làm ứng dụng thì chỉ thu dữ liệu cá nhân cần cho tính năng, xin đồng ý riêng cho từng mục đích, không đặt sẵn ô «đồng ý»; dữ liệu của trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ | …là dữ liệu cá nhân, thu bao nhiêu và xin đồng ý thế nào, xem… |
| mục 7 | Chương 11, mục 15 | Làm ứng dụng thì chỉ thu dữ liệu cá nhân cần cho tính năng, xin đồng ý riêng cho từng mục đích, không đặt sẵn ô «đồng ý»; dữ liệu của trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ | …ủa trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ, xem… |
| mục 8 | Chương 9, mục 24 | Không đăng lại phim, truyện, sách lậu lên web, nhóm mạng xã hội hay link chia sẻ: không thu tiền vẫn là xâm phạm quyền tác giả, gắn quảng cáo kiếm tiền có thể bị xử hình sự | …Phía người đăng lại, xem… |
| mục 8 | mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | …điện tử còn phải duyệt tin đăng hàng trước khi hiển thị, xem… |
| mục 10 | mục 9 | Đưa dữ liệu cá nhân của người dùng ra nước ngoài, kể cả lưu trên máy chủ hay đám mây ở nước ngoài, thì lập hồ sơ đánh giá tác động và gửi cơ quan chuyên trách trong 60 ngày | …ng đám mây ở nước ngoài cho dữ liệu người dùng Việt Nam, xem… |
| mục 11 | Chương 14, mục 2 | Đặt cho email một mật khẩu riêng, không trùng với bất kỳ trang web nào khác | …Người dùng tự bảo vệ thế nào, xem… |
| mục 11 | Chương 14, mục 1 | Bật xác thực hai bước cho email, mạng xã hội và ví điện tử; ưu tiên bấm xác nhận trên điện thoại, sau đó mới đến mã gửi qua tin nhắn | …và… |
| mục 12 | Chương 5, mục 1 | Tắt hết các khoản gia hạn tự động không còn dùng, chuyển sang tự gia hạn khi đến hạn | …Phía người dùng tắt gia hạn tự động, xem… |

## 27-mang-thai-va-sinh-con

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …Trợ cấp thai sản, nghỉ sinh và khoản tiền nuôi con xem… |
| đầu chương | mục 1 | Định có thai thì uống mỗi ngày 0,4 mg axit folic, bắt đầu ít nhất 1 tháng trước khi có thai | …axit folic (… |
| đầu chương | mục 2 | Biết có thai thì đi khám thai lần đầu trong 12 tuần đầu, xin sổ theo dõi sức khoẻ bà mẹ và trẻ em, rồi khám thai định kỳ bằng thẻ bảo hiểm y tế | …), khám thai lần đầu trong 12 tuần (… |
| đầu chương | mục 3 | Ngay lần khám thai đầu tiên, xét nghiệm HIV, giang mai và viêm gan B; mẹ dương tính vẫn có cách chặn lây sang con | …), xét nghiệm HIV, giang mai và viêm gan B (… |
| đầu chương | mục 11 | Trước khi có thai thì kiểm tra thẻ bảo hiểm y tế còn hạn; chưa có thì mua sớm, vì người mua theo hộ gia đình lần đầu phải chờ 30 ngày thẻ mới dùng được | …), thẻ bảo hiểm y tế còn hạn (… |
| đầu chương | mục 4 | Suốt thai kỳ không hút một điếu thuốc, không uống một ngụm rượu bia; người nhà cũng không hút thuốc trong nhà | …không hút thuốc, không uống rượu bia (… |
| đầu chương | mục 5 | Có yếu tố nguy cơ cao bị tiền sản giật thì từ sau tuần thai thứ 12 uống aspirin liều thấp mỗi ngày theo đơn bác sĩ | …), aspirin liều thấp (… |
| đầu chương | mục 6 | Từ tuần thai thứ 24 trở đi làm một lần xét nghiệm sàng lọc đái tháo đường thai kỳ, đừng ngại uống nước đường | …), sàng lọc đái tháo đường thai kỳ (… |
| đầu chương | mục 17 | Có thai không cần cho mèo đi; nhờ người khác xúc cát vệ sinh cho mèo mỗi ngày, ăn thịt chín kỹ, làm vườn thì đeo găng tay | …), không cần cho mèo đi (… |
| đầu chương | mục 18 | Mang thai thì tiêm một mũi vắc xin cúm bất hoạt (loại tiêm), giai đoạn nào của thai kỳ cũng tiêm được; không dùng vắc xin cúm xịt mũi | …), vắc xin cúm bất hoạt (… |
| đầu chương | mục 19 | Từ tuần 28 của thai kỳ, nằm nghiêng khi bắt đầu ngủ, bên trái hay bên phải đều được, đừng nằm ngửa đi vào giấc ngủ | …), nằm nghiêng khi bắt đầu ngủ (… |
| đầu chương | mục 21 | Khi mang thai, không ăn sữa và phô mai mềm chưa tiệt trùng, đồ nguội, thịt nguội, cá xông khói lạnh; đồ ăn chín và đồ ăn thừa lấy từ tủ lạnh ra thì hâm nóng kỹ rồi mới ăn | …), phô mai mềm chưa tiệt trùng (… |
| đầu chương | mục 7 | Thuộc lòng danh sách các dấu hiệu «phải đến viện ngay», áp dụng cả khi mang thai và trong 1 năm sau sinh | …dấu hiệu «phải đến viện ngay» (… |
| đầu chương | mục 8 | Vỡ ối thì nằm xuống tại chỗ, kê cao mông, gọi 115; đừng đi lại, đừng tắm | …), vỡ ối (… |
| đầu chương | mục 9 | Muốn đẻ không đau thì nói thẳng với bác sĩ; gây tê ngoài màng cứng không làm tăng nguy cơ phải mổ | …), gây tê ngoài màng cứng (… |
| đầu chương | mục 10 | Không có chỉ định y khoa thì đừng tự xin mổ lấy thai, cũng đừng mổ để chọn ngày giờ đẹp | …), mổ lấy thai (… |
| đầu chương | mục 12 | Trước khi ra viện, nhận giấy chứng sinh của con và đọc lại từng chữ; nghĩ sẵn tên con, tên phải bằng tiếng Việt, không dùng số hay ký hiệu | …giấy chứng sinh (… |
| đầu chương | mục 13 | Đồng ý cho con lấy máu gót chân và đo thính lực để sàng lọc sơ sinh; từ 1/1/2027, mọi trẻ sơ sinh được Nhà nước hỗ trợ gói 5 bệnh cơ bản | …), sàng lọc sơ sinh (… |
| đầu chương | mục 14 | Con sơ sinh phải khám hay nằm viện khi chưa có thẻ bảo hiểm y tế: đưa giấy chứng sinh (bản gốc hoặc bản chụp) để được hưởng bảo hiểm y tế, không cần đợi làm xong khai sinh | …), con chưa có thẻ bảo hiểm y tế (… |
| đầu chương | mục 15 | Trong 60 ngày kể từ ngày sinh, đăng ký khai sinh cho con; làm trực tuyến trên VNeID hoặc Cổng Dịch vụ công quốc gia thì cùng lúc được đăng ký thường trú và cấp thẻ bảo hiểm y tế | …), đăng ký khai sinh (… |
| đầu chương | mục 16 | Đừng bỏ các lần khám sau sinh trong 42 ngày đầu; mẹ buồn chán kéo dài, có ý nghĩ làm hại mình hay hại con thì nói ngay với nhân viên y tế | …khám sau sinh trong 42 ngày đầu (… |
| đầu chương | mục 20 | Sinh xong, khi quan hệ lại thì phải tránh thai, cho con bú không thay được tránh thai; muốn có con tiếp thì cách ít nhất 18 tháng rồi mới mang thai, WHO khuyên cách ít nhất hai năm | …), quan hệ lại thì phải tránh thai (… |
| mục 1 | Chương 20, mục 14 | Đang mang thai hoặc cho con bú mà ăn chay thì bổ sung vitamin B12 hoặc dùng thực phẩm bổ sung B12; đồ ăn dặm của con phải có thức ăn động vật, muốn cho con ăn chay hoàn toàn thì hỏi bác sĩ trước | …Người ăn chay hoàn toàn còn cần bổ sung vitamin B12, xem… |
| mục 1 | Chương 18, mục 7 | Ai định vài năm nữa mới sinh con thì tính trước khoản tuổi của người phụ nữ: quanh 40 tuổi, khả năng có thai tự nhiên và tỷ lệ thành công khi làm thụ tinh trong ống nghiệm đều giảm rõ | …Còn đang cân nhắc sinh lúc nào thì khoản tuổi xem… |
| mục 2 | mục 11 | Trước khi có thai thì kiểm tra thẻ bảo hiểm y tế còn hạn; chưa có thì mua sớm, vì người mua theo hộ gia đình lần đầu phải chờ 30 ngày thẻ mới dùng được | …Tự đi khám ở nơi khác thì có thể bị trả thấp hơn, xem… |
| mục 3 | Chương 20, mục 2 | Tiêm mũi vắc xin viêm gan B đầu tiên cho trẻ trong vòng 24 giờ sau sinh; mẹ có HBsAg dương tính thì con được tiêm thêm huyết thanh kháng viêm gan B | …Mũi viêm gan B cho con xem… |
| mục 3 | Chương 1, mục 31 | Đã có hành vi nguy cơ cao thì đi xét nghiệm HIV một lần; nhiều nơi xét nghiệm miễn phí và kết quả được giữ bí mật | …Xét nghiệm HIV ngoài lúc mang thai xem… |
| mục 3 | Chương 13, mục 38 | Nghi đã phơi nhiễm HIV thì trong 72 giờ đi lấy thuốc dự phòng sau phơi nhiễm (PEP), càng sớm càng tốt | …Thuốc dự phòng sau phơi nhiễm xem… |
| mục 4 | Chương 2, mục 1 | Bỏ thuốc lá, kể cả thuốc lào, càng sớm càng tốt | …Thuốc lá và rượu bia với người lớn xem… |
| mục 4 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …và… |
| mục 7 | Chương 13, mục 11 | Một bên chân đột nhiên sưng, căng, ấn đau: đi khám sớm; thêm khó thở đột ngột hoặc đau ngực thì gọi 115 ngay | …ột bên bắp chân sưng đau gợi ý huyết khối tĩnh mạch sâu, xem… |
| mục 7 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ làm hại bản thân thì xem thêm… |
| mục 11 | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …người thứ hai trở đi đóng ít hơn, xem… |
| mục 11 | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …ội mà chồng đủ điều kiện thì chồng nhận trợ cấp một lần, xem… |
| mục 13 | Chương 20, mục 13 | Theo dõi các dấu hiệu vàng da ở trẻ sơ sinh: vàng trong 24 giờ đầu, hoặc li bì khó đánh thức, bỏ bú thì đi cấp cứu ngay trong ngày; vàng ngày càng đậm, phân bạc màu thì đi khám sớm | …Vàng da sơ sinh không nằm trong gói này, xem… |
| mục 13 | mục 14 | Con sơ sinh phải khám hay nằm viện khi chưa có thẻ bảo hiểm y tế: đưa giấy chứng sinh (bản gốc hoặc bản chụp) để được hưởng bảo hiểm y tế, không cần đợi làm xong khai sinh | …chẩn đoán và điều trị theo bảo hiểm y tế, xem… |
| mục 14 | Chương 18, mục 1 | Khi tính chuyện có con, cộng trước các khoản Nhà nước hỗ trợ: giảm trừ thuế 6,2 triệu đồng mỗi tháng cho mỗi con, bảo hiểm y tế miễn phí đến 6 tuổi, miễn học phí trường công | …iễn phí đến 6 tuổi đã tính trong các khoản Nhà nước hỗ trợ ở… |
| mục 14 | mục 15 | Trong 60 ngày kể từ ngày sinh, đăng ký khai sinh cho con; làm trực tuyến trên VNeID hoặc Cổng Dịch vụ công quốc gia thì cùng lúc được đăng ký thường trú và cấp thẻ bảo hiểm y tế | …Thẻ chính thức cấp cùng lúc với khai sinh, xem… |
| mục 15 | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …h và nhóm phụ nữ được xã chi cùng lúc đăng ký khai sinh, xem… |
| mục 15 | Chương 20, mục 3 | Đưa con tiêm đủ các vắc xin miễn phí trong Chương trình tiêm chủng mở rộng; lỡ lịch thì chỉ tiêm bù các mũi còn thiếu, không tiêm lại từ đầu | …Lịch tiêm chủng miễn phí của con xem… |
| mục 16 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Khi có ý nghĩ tự tử, xem… |
| mục 16 | Chương 9, mục 20 | Sinh con mà không nuôi được thì làm thủ tục cho con nuôi ở UBND xã, đừng nhận tiền để giao con cho người khác hay bỏ con lại | …nh con mà thật sự không nuôi được thì có đường hợp pháp, xem… |
| mục 16 | mục 7 | Thuộc lòng danh sách các dấu hiệu «phải đến viện ngay», áp dụng cả khi mang thai và trong 1 năm sau sinh | …Danh sách dấu hiệu sau sinh phải đi viện ngay xem… |
| mục 16 | mục 20 | Sinh xong, khi quan hệ lại thì phải tránh thai, cho con bú không thay được tránh thai; muốn có con tiếp thì cách ít nhất 18 tháng rồi mới mang thai, WHO khuyên cách ít nhất hai năm | … tra vết khâu, tử cung, sàn chậu và bàn cách tránh thai, xem… |
| mục 18 | Chương 1, mục 20 | Người có bệnh tim mạch và người cao tuổi tiêm vắc xin cúm mỗi năm | …Người lớn tự tiêm vắc xin cúm xem… |
| mục 20 | mục 16 | Đừng bỏ các lần khám sau sinh trong 42 ngày đầu; mẹ buồn chán kéo dài, có ý nghĩ làm hại mình hay hại con thì nói ngay với nhân viên y tế | …ào thì bàn với bác sĩ ở lần khám khoảng 6 tuần sau sinh, xem… |
| mục 21 | Chương 1, mục 49 | Ở nhà, cất đồ ăn đã nấu vào tủ lạnh trong vòng 2 giờ, nồi lớn thì chia hộp nông cho nhanh nguội; đồ ăn thừa trong tủ lạnh ăn hết trong 3 ngày và hâm thật nóng; rã đông thịt trong ngăn mát hoặc bằng lò vi sóng | …n vào tủ lạnh lúc nào, để mấy ngày, rã đông thịt thế nào xem… |
| mục 21 | mục 17 | Có thai không cần cho mèo đi; nhờ người khác xúc cát vệ sinh cho mèo mỗi ngày, ăn thịt chín kỹ, làm vườn thì đeo găng tay | …Phòng toxoplasma xem… |

## 28-dung-vi-ngoai-hinh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử thì xem… |
| mục 1 | Chương 2, mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …Cân nặng dài hạn và tử vong xem… |
| mục 2 | mục 3 | Tiêm chất làm đầy (filler) trên mặt thì tránh sống mũi và cả vùng mũi, vùng giữa hai lông mày, trán, rãnh mũi má; càng đừng ham rẻ tìm chỗ tiêm chui | …Bị tai biến khi làm ở cơ sở chui, xem… |
| mục 3 | mục 2 | Trước khi tiêm, cấy chỉ hay phẫu thuật thẩm mỹ, kiểm tra hai thứ: cơ sở có giấy phép hoạt động khám bệnh, chữa bệnh đúng phạm vi thẩm mỹ không, người làm có giấy phép hành nghề không | …Trước khi tiêm, kiểm tra cơ sở theo… |
| mục 4 | mục 6 | Thuốc giảm cân thì đến bệnh viện lấy đơn, kể cả bút tiêm giảm cân như semaglutide; tăng liều và tái khám theo hẹn của bác sĩ, đừng mua ở shop online giao hàng không cần đơn, cũng đừng tiêm ở spa | …Dùng thuốc giảm cân đúng đường, xem… |
| mục 5 | mục 4 | Đừng mua thuốc giảm cân hứa "giảm nhanh", cà phê, trà, kẹo giảm cân bán trôi nổi | …Cách nhận biết giống… |
| mục 6 | Chương 2, mục 32 | Giữ BMI trong khoảng 20–25, thừa cân thì giảm cân | …Cân nặng nên giữ ở khoảng nào, xem… |
| mục 6 | mục 5 | Đừng dùng steroid đồng hoá («thuốc tăng cơ» dạng tiêm hoặc uống) để lên cơ | …Steroid và hormone sinh dục ở… |
| mục 6 | mục 7 | Thuốc hormone sinh dục chỉ dùng khi bác sĩ kê đơn và tái khám định kỳ; đừng mua trên mạng, đừng tự tăng liều | …và… |
| mục 7 | Chương 2, mục 43 | Phụ nữ quanh tuổi mãn kinh bị bốc hoả, đổ mồ hôi đêm ảnh hưởng cuộc sống thì đi khám phụ khoa để được đánh giá liệu pháp hormone; đừng cố chịu, đừng tự mua thuốc, càng đừng dùng nó để phòng bệnh tim | …Hormone quanh tuổi mãn kinh xem… |
| mục 9 | Chương 24, mục 9 | Trước khi trồng răng (cấy ghép implant), hỏi rõ giá trọn gói gồm những gì, kiểm tra phòng khám có giấy phép; bảo hiểm y tế không trả răng giả | …Giá trồng răng và bảo hiểm y tế không trả răng giả, xem… |
| mục 9 | mục 2 | Trước khi tiêm, cấy chỉ hay phẫu thuật thẩm mỹ, kiểm tra hai thứ: cơ sở có giấy phép hoạt động khám bệnh, chữa bệnh đúng phạm vi thẩm mỹ không, người làm có giấy phép hành nghề không | …Kiểm tra giấy phép phòng khám nha khoa làm giống… |

## 29-sau-cu-soc-lon

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 9 | Đừng vội trả tiền tư vấn tang thương; trước hết xem nỗi đau của mình có thật sự mắc kẹt không (theo các dấu hiệu ở mục 8) | …đừng vội trả tiền tư vấn tang thương (… |
| đầu chương | mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | …), gọi đường dây hỗ trợ và đi khám tâm thần (… |
| đầu chương | mục 12 | Ba tháng đầu sau biến cố, hoãn mọi quyết định lớn không đảo ngược được | …), hoãn các quyết định lớn không đảo ngược được (… |
| đầu chương | mục 13 | Đừng coi cái chết là cách trả nợ: tự tử trong 2 năm đầu thì bảo hiểm nhân thọ không trả, không được tính là tai nạn lao động, nợ vẫn trừ vào di sản trước | …), đừng coi cái chết là cách trả nợ (… |
| đầu chương | mục 6 | Không có người thân, bạn bè thì thay «người trông chừng bạn» bằng ba thứ: một người hàng xóm vào được nhà bạn, tổ dân phố hoặc thôn biết bạn ở một mình, và số liên lạc khẩn cấp trong điện thoại | …Không có người thân, bạn bè để nhờ trông chừng thì xem… |
| đầu chương | mục 14 | Bản thân gặp tai nạn giao thông, bị đánh, gặp thảm hoạ: đừng trông vào một buổi «giải toả tâm lý» làm ngay sau đó; quá một tháng mà ác mộng, hồi tưởng, lúc nào cũng thấp thỏm vẫn nặng thì đến khoa tâm thần xin liệu pháp tâm lý tập trung vào sang chấn | … bị đánh, gặp thảm hoạ rồi cứ gặp ác mộng, hồi tưởng thì xem… |
| đầu chương | Chương 17, mục 1 | Khi cha mẹ còn minh mẫn, lập văn bản chọn trước người giám hộ cho mình, có công chứng hoặc chứng thực | …Chọn trước người giám hộ và lập di chúc cho cha mẹ xem… |
| đầu chương | Chương 17, mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | …và… |
| đầu chương | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Mất việc được nhận gì xem… |
| đầu chương | Chương 3, mục 18 | Khi tâm trạng sa sút, làm trước mấy việc rẻ mà hiệu quả: vận động, ra chỗ có ánh sáng, ngủ đúng giờ, tìm người để nói, có ý nghĩ tự tử thì gọi người hỗ trợ | …Khi tâm trạng sa sút nên làm gì trước xem… |
| đầu chương | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Có ý nghĩ tự tử thì xem… |
| đầu chương | Chương 1, mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …và… |
| đầu chương | Chương 1, mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Di chứng sau khi được cứu sống xem… |
| mục 1 | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …Đừng uống rượu để gắng gượng, xem… |
| mục 1 | Chương 13, mục 3 | Đột nhiên méo miệng, một bên tay yếu, nói không rõ: gọi 115 ngay, đừng chờ, đừng tự lái xe đi | …Cách nhận ra đột quỵ và nhồi máu cơ tim xem… |
| mục 1 | Chương 13, mục 7 | Ngực đau như bị đè, tức, thắt quá 15 phút không đỡ, hoặc đau kèm vã mồ hôi lạnh, buồn nôn, khó thở: gọi 115, đừng cố chịu, đừng tự lái xe | …và… |
| mục 1 | mục 6 | Không có người thân, bạn bè thì thay «người trông chừng bạn» bằng ba thứ: một người hàng xóm vào được nhà bạn, tổ dân phố hoặc thôn biết bạn ở một mình, và số liên lạc khẩn cấp trong điện thoại | …Không có ai để giao hộp thuốc thì xem… |
| mục 2 | mục 6 | Không có người thân, bạn bè thì thay «người trông chừng bạn» bằng ba thứ: một người hàng xóm vào được nhà bạn, tổ dân phố hoặc thôn biết bạn ở một mình, và số liên lạc khẩn cấp trong điện thoại | …Không có ai đi cùng thì xem… |
| mục 3 | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …cấp thất nghiệp và bảo hiểm y tế trong lúc hưởng trợ cấp xem… |
| mục 3 | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Bị công ty ép nghỉ thì xem… |
| mục 4 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Chính mình có ý nghĩ tự tử thì xem… |
| mục 4 | mục 14 | Bản thân gặp tai nạn giao thông, bị đánh, gặp thảm hoạ: đừng trông vào một buổi «giải toả tâm lý» làm ngay sau đó; quá một tháng mà ác mộng, hồi tưởng, lúc nào cũng thấp thỏm vẫn nặng thì đến khoa tâm thần xin liệu pháp tâm lý tập trung vào sang chấn | …n gặp ác mộng, hồi tưởng, né tránh mọi thứ liên quan thì xem… |
| mục 4 | mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | …Đường dây hỗ trợ và nơi đi khám xem… |
| mục 5 | Chương 17, mục 1 | Khi cha mẹ còn minh mẫn, lập văn bản chọn trước người giám hộ cho mình, có công chứng hoặc chứng thực | …Nhà có cha mẹ vừa goá thì xem thêm… |
| mục 5 | Chương 17, mục 2 | Lập di chúc cho đúng hình thức; nhớ rằng bản lập sau cùng mới có hiệu lực, kể cả khi bản trước đã công chứng | …,… |
| mục 5 | Chương 17, mục 3 | Để tiền của cha mẹ ở một tài khoản riêng; khoản chi lớn thì phải có hai người cùng biết | …và… |
| mục 5 | mục 6 | Không có người thân, bạn bè thì thay «người trông chừng bạn» bằng ba thứ: một người hàng xóm vào được nhà bạn, tổ dân phố hoặc thôn biết bạn ở một mình, và số liên lạc khẩn cấp trong điện thoại | …Sống một mình, không có con cháu thì xem… |
| mục 6 | Chương 13, mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …m hai phần ba ca ngừng tim ngoài bệnh viện xảy ra ở nhà, xem… |
| mục 6 | Chương 22, mục 8 | Coi việc gặp gỡ mọi người đều đặn là một khoản chi cho sức khoẻ, đừng chỉ tìm người khi buồn: người ít giao tiếp có nguy cơ tử vong cao hơn, dù chưa tách được cái nào là nguyên nhân | …Sống một mình còn là yếu tố nguy cơ lâu dài, xem… |
| mục 7 | Chương 23, mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …Học phí, hỗ trợ chi phí học tập cho trẻ mồ côi xem… |
| mục 7 | mục 15 | Trẻ dưới 16 tuổi mà cả cha lẫn mẹ đều mất (hoặc một người mất, người kia không xác định được): đăng ký người giám hộ ở Uỷ ban nhân dân xã và nộp tờ khai trợ cấp xã hội hằng tháng cho trẻ | …Việc ai nuôi, ai giám hộ cần đăng ký đúng thủ tục, xem… |
| mục 9 | mục 8 | Đau buồn hơn nửa năm vẫn đứng yên một chỗ, sống không nổi qua ngày, thì đi khám khoa tâm thần hoặc khoa tâm lý lâm sàng | …Vì vậy trước hết đối chiếu với… |
| mục 9 | mục 4 | Người thân chết vì tự tử, tai nạn hay bị giết hại thì đừng cố gồng một mình; chủ động tìm người hỗ trợ chuyên môn | …Người mất thân nhân vì tự tử, tai nạn, bị giết hại ở… |
| mục 9 | mục 8 | Đau buồn hơn nửa năm vẫn đứng yên một chỗ, sống không nổi qua ngày, thì đi khám khoa tâm thần hoặc khoa tâm lý lâm sàng | …Người đã mắc kẹt ở… |
| mục 10 | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Thẻ bảo hiểm y tế đóng theo hộ gia đình xem… |
| mục 10 | Chương 10, mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …Tài sản trước khi cưới và thoả thuận tài sản xem… |
| mục 10 | Chương 10, mục 23 | Ly hôn khi có con chưa thành niên, ghi rõ bằng văn bản chuyện nuôi con và thăm con: ai trực tiếp nuôi, mỗi tháng cấp dưỡng bao nhiêu, gặp con lúc nào; ghi càng cụ thể, sau ly hôn càng ít phải ra toà | …Con ở với ai, tiền cấp dưỡng, quyền thăm con xem… |
| mục 10 | Chương 2, mục 21 | Muốn bớt rượu bia thì trước hết đếm xem mỗi tuần uống bao nhiêu, rồi nói chuyện với bác sĩ vài phút | …Muốn bớt rượu xem… |
| mục 11 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Số điện thoại và giờ mở có thể đổi, xem lại… |
| mục 12 | Chương 17, mục 5 | Không để cha mẹ nộp tiền trước cho bất kỳ ai hứa «sinh lời», «tặng quà», «ưu đãi chỉ hôm nay»; đi hội thảo tặng quà thì không mang tiền, không ký gì | …Các chiêu lừa nhắm vào người già xem… |
| mục 12 | Chương 6, mục 15 | Đừng bỏ tiền xem bói, xem tarot, xem cung hoàng đạo để quyết định việc lớn | …xem bói để quyết việc lớn xem… |
| mục 12 | Chương 8, mục 17 | Cho vay thì viết giấy vay nợ ghi rõ ai vay, bao nhiêu, lãi bao nhiêu, bao giờ trả, và chuyển khoản; ký bảo lãnh cho người khác thì phải biết đến hạn họ không trả là bạn trả thay | …Ký bảo lãnh xem… |
| mục 12 | Chương 25, mục 6 | Tiền của người mất nằm ở nhiều nơi thì lần lượt đi nhận tiền: trợ cấp mai táng 25,3 triệu đồng và tiền tuất của bảo hiểm xã hội, hỗ trợ mai táng nếu người mất hưởng trợ cấp xã hội; nộp hồ sơ trong 90 ngày | …chế độ tử tuất, tiền tai nạn lao động, xem… |
| mục 12 | Chương 19, mục 14 | Người nhà chết vì tai nạn lao động thì có bốn khoản tiền, đòi đủ cả bốn: trợ cấp một lần 36 lần lương cơ sở, bồi thường của công ty, trợ cấp mai táng và trợ cấp tuất hằng tháng | …và… |
| mục 12 | mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | … quyền lợi để kể thì gọi đường dây Ngày Mai kể một lượt, xem… |
| mục 13 | mục 4 | Người thân chết vì tự tử, tai nạn hay bị giết hại thì đừng cố gồng một mình; chủ động tìm người hỗ trợ chuyên môn | …Gia đình còn chịu cái giá sức khoẻ nói ở… |
| mục 13 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Khi ý nghĩ tự tử xuất hiện xem… |
| mục 13 | Chương 1, mục 32 | Khi ý nghĩ tự tử vừa xuất hiện, nói ngay với một người bên cạnh và đừng ở một mình trong mấy chục phút đó | …và… |
| mục 13 | Chương 1, mục 33 | Đừng coi việc được cứu sống là đường lui: sau khi uống thuốc diệt cỏ hay ngộ độc khí CO, cấp cứu có thể giữ được mạng nhưng không giữ được phổi và não | …Di chứng sau khi được cứu sống xem… |
| mục 13 | Chương 19, mục 14 | Người nhà chết vì tai nạn lao động thì có bốn khoản tiền, đòi đủ cả bốn: trợ cấp một lần 36 lần lương cơ sở, bồi thường của công ty, trợ cấp mai táng và trợ cấp tuất hằng tháng | …hoản tiền khi người nhà chết vì tai nạn lao động thật sự xem… |
| mục 13 | Chương 25, mục 8 | Người thân mất để lại nợ: người thừa kế chỉ trả nợ trong phạm vi di sản được hưởng; không muốn nhận thì lập văn bản từ chối nhận di sản trước khi chia, nhưng vợ hoặc chồng vẫn phải trả nợ chung | …Nợ của người mất và di sản xem… |
| mục 13 | mục 4 | Người thân chết vì tự tử, tai nạn hay bị giết hại thì đừng cố gồng một mình; chủ động tìm người hỗ trợ chuyên môn | …Cái giá sức khoẻ của gia đình xem… |
| mục 14 | Chương 13, mục 42 | Bị xâm hại tình dục: đến chỗ an toàn rồi gọi 113; trước khi được khám đừng tắm, đừng giặt quần áo, đừng dọn phòng; trong 72 giờ đến bệnh viện | …Bị xâm hại tình dục thì trước hết làm gì, xem… |
| mục 14 | mục 9 | Đừng vội trả tiền tư vấn tang thương; trước hết xem nỗi đau của mình có thật sự mắc kẹt không (theo các dấu hiệu ở mục 8) | …Lý lẽ giống… |
| mục 14 | mục 4 | Người thân chết vì tự tử, tai nạn hay bị giết hại thì đừng cố gồng một mình; chủ động tìm người hỗ trợ chuyên môn | …tai nạn hay bị giết hại cũng hay có các triệu chứng này, xem… |
| mục 15 | Chương 23, mục 4 | Thấy «không đủ tiền học» thì tính lại theo chính sách trước: trường công từ mầm non đến hết cấp 3 miễn học phí, học trung cấp ngay sau lớp 9 cũng miễn, sinh viên nhà khó khăn vay được 4 triệu đồng mỗi tháng | …Học phí và chi phí học tập cho trẻ mồ côi xem… |

## 30-con-di-hoc

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | mục 1 | Con kêu đau dữ dội đột ngột và ngày càng nặng thì đưa con đi viện ngay, đừng bắt con chịu đến giờ tan học | …đau dữ dội đột ngột (… |
| đầu chương | mục 2 | Đừng hoãn việc điều trị cần làm để «chờ con thi xong»; có những việc phải làm khi xương con còn đang lớn, không đợi được lịch thi | …), «chờ con thi xong» (… |
| đầu chương | mục 21 | Con va đầu khi chơi thể thao, sau đó đau đầu, chóng mặt hoặc ngơ ngác thì cho nghỉ hẳn hôm đó; nôn nhiều lần, ngày càng lơ mơ, đau đầu ngày càng nặng thì đi cấp cứu ngay | …), va đầu khi chơi thể thao (… |
| đầu chương | mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …ở ngoài trời mỗi ngày (… |
| đầu chương | mục 6 | Coi cận thị là tổn thương lâu dài: độ cận càng sâu, sau này càng dễ bong võng mạc, bệnh hoàng điểm, glôcôm | …), cận thị là tổn thương lâu dài (… |
| đầu chương | mục 9 | Không mua sản phẩm, dịch vụ quảng cáo «chữa khỏi cận thị», «giảm độ cận», «phục hồi thị lực» | …), quảng cáo «chữa khỏi cận thị» (… |
| đầu chương | mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …), đo khúc xạ ở bệnh viện (… |
| đầu chương | mục 13 | Khi răng hàm vĩnh viễn của con vừa mọc, đưa con đi trám bít hố rãnh | …), trám bít hố rãnh (… |
| đầu chương | mục 7 | Đọc kỹ phiếu kiểm tra sức khoẻ đầu năm học của con; mục nào bất thường hoặc ghi «cần chuyển khám chuyên khoa» thì đưa con đi khám ngay trong năm | …phiếu kiểm tra sức khoẻ đầu năm học (… |
| đầu chương | mục 8 | Theo khuyến nghị phòng bệnh của Mỹ, cho con từ 12 đến 18 tuổi làm sàng lọc trầm cảm; câu hỏi tâm lý trong phiếu khám ở trường không phải là chẩn đoán | …), sàng lọc trầm cảm (… |
| đầu chương | mục 11 | Con kiệt sức hoặc phải điều trị dài ngày thì có thể cho con nghỉ học, nhưng bàn với trường từ sớm: ở cấp 2, cấp 3, nghỉ quá 45 buổi trong một năm học thì không được lên lớp | …), cho con nghỉ học (… |
| đầu chương | mục 5 | Trẻ dưới 2 tuổi không ngồi xem màn hình, trẻ 2 đến 4 tuổi xem không quá 1 giờ mỗi ngày, trẻ đi học thì hạn chế giờ xem màn hình để giải trí | …xem màn hình theo tuổi (… |
| đầu chương | mục 10 | Ngủ, vận động, học thêm và chơi game đều có chuẩn hoặc quy định; con thiếu ngủ kéo dài thì đối chiếu với các mốc này trước khi trách con lề mề | …), ngủ, vận động, học thêm (… |
| đầu chương | mục 14 | Con mê chơi game thì trước hết xem giấc ngủ, bài tập, thời gian ra ngoài có bị lấn mất không, đừng chỉ đếm số phút chơi | …), con mê chơi game (… |
| đầu chương | mục 3 | Con bị bắt nạt thì báo nhà trường ngay trong ngày và đề nghị trường xử lý; con bị đánh, bị lấy tiền, bị tung tin xấu thì báo thêm công an | …con bị bắt nạt (… |
| đầu chương | mục 19 | Dạy con biết vùng riêng tư trên cơ thể; ai chạm vào, ai bảo giữ bí mật cũng về kể với bố mẹ; con kể thì tin con trước, đừng mắng, rồi đưa con đi báo công an và khám | …), vùng riêng tư trên cơ thể (… |
| đầu chương | mục 20 | Đừng để con dưới 16 tuổi đi xe máy, xe máy điện ra đường; con đi xe đạp điện thì phải đội mũ bảo hiểm: con đâm người thì bố mẹ bồi thường, con bị đâm cũng có thể phải tự chịu một phần | …), xe máy, xe máy điện (… |
| đầu chương | mục 15 | Con nói mình thích người cùng giới thì đừng mắng, đừng đuổi khỏi nhà, đừng đưa đi «chữa»: thái độ của gia đình liên quan đến chuyện con có tự tử hay không | …con thích người cùng giới (… |
| đầu chương | mục 16 | Dạy con thì đừng đánh, cũng đừng quát mắng, chửi con ngu: trẻ hay bị đánh, bị mắng có nhiều vấn đề hành vi và cảm xúc hơn | …), đừng đánh, cũng đừng quát mắng (… |
| đầu chương | mục 17 | Con khó bảo, bản thân hay không nhịn được mà đánh mắng con, thì đi một khoá lớp dạy cha mẹ cách làm cụ thể | …), lớp dạy cha mẹ cách làm cụ thể (… |
| đầu chương | mục 18 | Đừng gửi con vào trung tâm khép kín nhận «uốn nắn», «cai nghiện game», «rèn kỹ năng» bằng roi vọt: luật cấm bạo lực với trẻ, và đã có học viên bị đánh chết sau hai ngày nhập học | …), trung tâm khép kín (… |
| mục 2 | mục 7 | Đọc kỹ phiếu kiểm tra sức khoẻ đầu năm học của con; mục nào bất thường hoặc ghi «cần chuyển khám chuyên khoa» thì đưa con đi khám ngay trong năm | …sống cũng nằm trong phiếu kiểm tra sức khoẻ đầu năm học, xem… |
| mục 2 | mục 11 | Con kiệt sức hoặc phải điều trị dài ngày thì có thể cho con nghỉ học, nhưng bàn với trường từ sớm: ở cấp 2, cấp 3, nghỉ quá 45 buổi trong một năm học thì không được lên lớp | …Sợ con lỡ việc học thì xem… |
| mục 5 | mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …Cái có thử nghiệm bốc thăm ủng hộ là… |
| mục 5 | mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …Mắt trẻ cũng cần kiểm tra định kỳ, cách đo xem… |
| mục 6 | mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …Bản thân mục này không đòi làm gì, việc cần làm nằm ở… |
| mục 6 | mục 5 | Trẻ dưới 2 tuổi không ngồi xem màn hình, trẻ 2 đến 4 tuổi xem không quá 1 giờ mỗi ngày, trẻ đi học thì hạn chế giờ xem màn hình để giải trí | …và… |
| mục 6 | mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …Sau khi con bị cận, cách tái khám xem… |
| mục 6 | mục 9 | Không mua sản phẩm, dịch vụ quảng cáo «chữa khỏi cận thị», «giảm độ cận», «phục hồi thị lực» | …Đừng mua sản phẩm quảng cáo chữa khỏi cận, xem… |
| mục 7 | mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …Thị lực kém thì đi khám mắt và đo khúc xạ, xem… |
| mục 7 | mục 2 | Đừng hoãn việc điều trị cần làm để «chờ con thi xong»; có những việc phải làm khi xương con còn đang lớn, không đợi được lịch thi | …Lưng, cột sống bất thường thì khám chuyên khoa cột sống, xem… |
| mục 7 | mục 8 | Theo khuyến nghị phòng bệnh của Mỹ, cho con từ 12 đến 18 tuổi làm sàng lọc trầm cảm; câu hỏi tâm lý trong phiếu khám ở trường không phải là chẩn đoán | …Câu hỏi về buồn bã, tự gây hại có dấu tích thì xem… |
| mục 8 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Khi con có ý nghĩ tự tử, xem… |
| mục 9 | Chương 6, mục 16 | Đừng mua kính chống ánh sáng xanh để "bảo vệ mắt", cũng đừng tin "nhìn màn hình vài tháng là hỏng mắt"; nhưng mắt căng đau, đỏ thì phải đi cấp cứu | …Kính chống ánh sáng xanh xem… |
| mục 9 | mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …Hai việc thật sự có bằng chứng là… |
| mục 9 | mục 12 | Con khám mắt ở trường bị báo thị lực kém thì đưa đến bệnh viện đo khúc xạ có tra thuốc liệt điều tiết, sau đó tái khám theo lịch bác sĩ hẹn | …và… |
| mục 10 | mục 14 | Con mê chơi game thì trước hết xem giấc ngủ, bài tập, thời gian ra ngoài có bị lấn mất không, đừng chỉ đếm số phút chơi | …Con mê chơi game xem… |
| mục 12 | mục 7 | Đọc kỹ phiếu kiểm tra sức khoẻ đầu năm học của con; mục nào bất thường hoặc ghi «cần chuyển khám chuyên khoa» thì đưa con đi khám ngay trong năm | …c sinh chỉ là sàng lọc, cần khám mắt đầy đủ ở bệnh viện, xem… |
| mục 13 | mục 7 | Đọc kỹ phiếu kiểm tra sức khoẻ đầu năm học của con; mục nào bất thường hoặc ghi «cần chuyển khám chuyên khoa» thì đưa con đi khám ngay trong năm | …ăng cũng là mục được lưu ý trong khám sức khoẻ học sinh, xem… |
| mục 14 | Chương 5, mục 8 | Con dưới 15 tuổi tự nạp tiền game, tặng quà livestream mà bố mẹ không đồng ý thì có thể yêu cầu toà tuyên vô hiệu để đòi lại tiền; con từ 15 tuổi thì luật cho tự giao dịch | …Nạp tiền và đòi lại tiền xem… |
| mục 14 | mục 10 | Ngủ, vận động, học thêm và chơi game đều có chuẩn hoặc quy định; con thiếu ngủ kéo dài thì đối chiếu với các mốc này trước khi trách con lề mề | …Giờ ngủ, bài tập xem… |
| mục 14 | mục 4 | Cho con ở ngoài trời mỗi ngày, cố gắng được khoảng 2 giờ; trong các cách không tốn tiền, không dùng thuốc để phòng cận thị, đây là cách duy nhất có thử nghiệm ngẫu nhiên ủng hộ | …ra ngoài trời xem… |
| mục 14 | mục 5 | Trẻ dưới 2 tuổi không ngồi xem màn hình, trẻ 2 đến 4 tuổi xem không quá 1 giờ mỗi ngày, trẻ đi học thì hạn chế giờ xem màn hình để giải trí | …thời gian màn hình xem… |
| mục 14 | mục 18 | Đừng gửi con vào trung tâm khép kín nhận «uốn nắn», «cai nghiện game», «rèn kỹ năng» bằng roi vọt: luật cấm bạo lực với trẻ, và đã có học viên bị đánh chết sau hai ngày nhập học | …Đừng gửi con vào trung tâm khép kín, xem… |
| mục 15 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …Con buồn bã kéo dài, nói không muốn sống thì xem… |
| mục 15 | Chương 6, mục 28 | Đừng bỏ tiền «chữa đồng tính», đừng đưa người nhà đi «chữa», đi cúng để «đổi» xu hướng tính dục | …Vì sao đừng đi «chữa» xem… |
| mục 15 | mục 8 | Theo khuyến nghị phòng bệnh của Mỹ, cho con từ 12 đến 18 tuổi làm sàng lọc trầm cảm; câu hỏi tâm lý trong phiếu khám ở trường không phải là chẩn đoán | …Có thể đưa con đi khám tâm thần theo… |
| mục 16 | mục 17 | Con khó bảo, bản thân hay không nhịn được mà đánh mắng con, thì đi một khoá lớp dạy cha mẹ cách làm cụ thể | …Học cách nào thì xem… |
| mục 16 | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Người khác trong nhà đánh con, xem… |
| mục 17 | mục 8 | Theo khuyến nghị phòng bệnh của Mỹ, cho con từ 12 đến 18 tuổi làm sàng lọc trầm cảm; câu hỏi tâm lý trong phiếu khám ở trường không phải là chẩn đoán | …ề cảm xúc nặng thì đưa đi khám tâm thần hoặc tâm lý nhi, xem… |
| mục 18 | mục 14 | Con mê chơi game thì trước hết xem giấc ngủ, bài tập, thời gian ra ngoài có bị lấn mất không, đừng chỉ đếm số phút chơi | …Con mê game thì trước hết làm theo… |
| mục 19 | Chương 13, mục 42 | Bị xâm hại tình dục: đến chỗ an toàn rồi gọi 113; trước khi được khám đừng tắm, đừng giặt quần áo, đừng dọn phòng; trong 72 giờ đến bệnh viện | …rước khi được khám, đừng tắm cho con, đừng giặt quần áo, xem… |
| mục 19 | Chương 9, mục 18 | Từ 18 tuổi trở lên, không quan hệ tình dục với người dưới 16 tuổi, kể cả khi người đó đồng ý; với người dưới 13 tuổi thì luôn là tội hiếp dâm | …Hậu quả pháp lý với người làm xem… |
| mục 20 | Chương 1, mục 2 | Đi xe máy, xe máy điện thì đội mũ bảo hiểm và cài quai chặt, cho cả trẻ em ngồi sau | …Đội mũ xem… |
| mục 20 | Chương 22, mục 11 | Đội mũ khi trượt tuyết, trượt ván, trượt patin, đi xe đạp địa hình; đi xe đạp điện thì luật bắt đội mũ bảo hiểm | …và… |
| mục 21 | Chương 22, mục 11 | Đội mũ khi trượt tuyết, trượt ván, trượt patin, đi xe đạp địa hình; đi xe đạp điện thì luật bắt đội mũ bảo hiểm | …Đi xe đạp, trượt patin thì đội mũ, xem… |
| mục 21 | Chương 13, mục 10 | Người già va đầu, hai ba tuần đến vài tháng sau đi đứng không vững, chậm chạp, hay buồn ngủ hoặc yếu một bên: đưa đi chụp CT sọ não | …Người già va đầu vài tuần sau mới có biểu hiện thì xem… |

## 31-sau-18-tuoi

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | mục 9 | Lỡ dở việc học thì sau 18 tuổi vẫn học lấy bằng cấp 3, cao đẳng, đại học theo kiểu vừa làm vừa học hoặc học từ xa; bằng thật tra được trên cơ sở dữ liệu văn bằng và VNeID, ai bán bằng thì đừng trả tiền | …a giáo dục thường xuyên, đại học từ xa, vừa làm vừa học, xem… |
| mục 1 | mục 12 | Học sư phạm thì được Nhà nước trả học phí và 3,63 triệu đồng mỗi tháng; đổi lại, trong 2 năm sau tốt nghiệp phải vào làm ngành giáo dục và làm đủ gấp đôi thời gian đào tạo, không thì phải hoàn trả | …c sư phạm được Nhà nước hỗ trợ học phí và sinh hoạt phí, xem… |
| mục 1 | mục 13 | Muốn đi xuất khẩu lao động thì chỉ đi qua doanh nghiệp có giấy phép đưa người lao động đi làm việc ở nước ngoài; tiền dịch vụ không quá 1 tháng lương cho mỗi 12 tháng làm việc, không nộp tiền môi giới | …Đi làm ở nước ngoài thì điều kiện nằm ở công ty đưa đi, xem… |
| mục 1 | mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Không vào cơ quan thì tự đóng bảo hiểm, xem… |
| mục 2 | mục 3 | Đã có lệnh gọi khám sức khoẻ hay gọi nhập ngũ thì đi đúng hẹn; không đi có thể bị phạt đến 75 triệu đồng, tái phạm có thể bị phạt tù | …tù là khi đã có lệnh gọi khám, gọi nhập ngũ mà không đi, xem… |
| mục 2 | mục 15 | Nếu là lao động duy nhất nuôi người nhà, có anh chị em đang tại ngũ, hay là con liệt sĩ, thương binh, thì xem mình có thuộc diện tạm hoãn hoặc miễn gọi nhập ngũ không; đừng lo lót để khám ra không đủ sức khoẻ | …Trường hợp được tạm hoãn hoặc miễn gọi nhập ngũ, xem… |
| mục 2 | mục 1 | Trước khi chọn đường sau 18 tuổi, đối chiếu tuổi và điều kiện của từng đường: phần lớn đã ghi sẵn trong luật | … trường quân đội là đường riêng, có giới hạn tuổi riêng, xem… |
| mục 3 | mục 7 | Muốn vào khu vực nhà nước thì thi công chức: luật chỉ đòi đủ 18 tuổi, vòng 1 thi trắc nghiệm trên máy tính, người đã hoàn thành nghĩa vụ quân sự được cộng 2,5 điểm | … được xoá án tích không được đăng ký dự tuyển công chức, xem… |
| mục 4 | mục 7 | Muốn vào khu vực nhà nước thì thi công chức: luật chỉ đòi đủ 18 tuổi, vòng 1 thi trắc nghiệm trên máy tính, người đã hoàn thành nghĩa vụ quân sự được cộng 2,5 điểm | …Xuất ngũ còn được cộng điểm khi thi công chức, xem… |
| mục 5 | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Muốn đòi quyền lợi lao động qua hoà giải hay toà án, xem… |
| mục 5 | mục 6 | Xuất ngũ đúng hạn nhận trợ cấp xuất ngũ và trợ cấp tạo việc làm, khoảng 25,3 triệu đồng cho 2 năm; trong 5 năm sau đó còn được Nhà nước trả tiền học nghề ngắn hạn | …a đi làm thì có trợ cấp tạo việc làm và hỗ trợ học nghề, xem… |
| mục 6 | mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Muốn tự đóng bảo hiểm xã hội tiếp sau khi xuất ngũ, xem… |
| mục 8 | mục 3 | Đã có lệnh gọi khám sức khoẻ hay gọi nhập ngũ thì đi đúng hẹn; không đi có thể bị phạt đến 75 triệu đồng, tái phạm có thể bị phạt tù | …Mức phạt khi không đi theo lệnh gọi nghĩa vụ công an, xem… |
| mục 9 | Chương 23, mục 8 | Trước khi bỏ tiền học lấy chứng chỉ, kiểm ba việc: chứng chỉ đó có thuộc hệ thống giáo dục quốc dân hoặc là chứng chỉ kỹ năng nghề quốc gia không, nơi cấp có thẩm quyền không, và có tra được trên cơ sở dữ liệu văn bằng không | …Chứng chỉ nghề, xem… |
| mục 9 | Chương 32, mục 9 | Không mua bằng nước ngoài, không làm giả giấy tờ trong hồ sơ, và không trả tiền cho dịch vụ hứa «lo công nhận bằng» | …Bằng nước ngoài, xem… |
| mục 9 | mục 7 | Muốn vào khu vực nhà nước thì thi công chức: luật chỉ đòi đủ 18 tuổi, vòng 1 thi trắc nghiệm trên máy tính, người đã hoàn thành nghĩa vụ quân sự được cộng 2,5 điểm | …oại hình đào tạo nói ở trên là của tuyển dụng công chức, xem… |
| mục 10 | Chương 5, mục 41 | Không có nơi làm việc đóng bảo hiểm xã hội thì tự đóng bảo hiểm xã hội tự nguyện, ưu tiên đóng đủ 15 năm; đóng mức thấp nhất thì hưởng lương hưu khoảng 6 đến 8 năm là gỡ lại số tiền đã đóng | …Đóng tự nguyện bao lâu thì gỡ lại tiền, xem… |
| mục 10 | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Bảo hiểm y tế, xem… |
| mục 10 | Chương 7, mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …Đóng ngắt quãng, xem… |
| mục 11 | mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Nếu thực chất bạn làm thuê có người quản lý, xem… |
| mục 13 | Chương 21, mục 5 | Lời mời ra nước ngoài làm «việc nhẹ lương cao», không cần bằng cấp, không hợp đồng, không qua doanh nghiệp có giấy phép thì từ chối; tự vượt biên không làm thủ tục là vi phạm pháp luật | …Lời mời việc lương cao ở nước ngoài, xem… |
| mục 14 | Chương 5, mục 2 | Mỗi năm tự quyết toán thuế thu nhập cá nhân nếu bạn có khoản được giảm trừ mà nơi làm việc chưa tính | …Quyết toán thuế, xem… |
| mục 14 | mục 13 | Muốn đi xuất khẩu lao động thì chỉ đi qua doanh nghiệp có giấy phép đưa người lao động đi làm việc ở nước ngoài; tiền dịch vụ không quá 1 tháng lương cho mỗi 12 tháng làm việc, không nộp tiền môi giới | …Ra nước ngoài làm việc, xem… |

## 32-du-hoc

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| mục 1 | mục 8 | Về nước cần dùng bằng thì nộp hồ sơ công nhận sớm trên Cổng Dịch vụ công quốc gia: thường 20 ngày làm việc, cần xác minh thì đến 30 ngày làm việc | …Thủ tục và thời gian xin công nhận khi về nước, xem… |
| mục 2 | mục 4 | Trước khi giảm xuống học bán thời gian, xin nghỉ học, bỏ học hay chuyển trường khi du học, hỏi trường xem còn được làm thêm không | … chừng thì thời hạn phải rời Mỹ khác với người học xong, xem… |
| mục 3 | mục 12 | Du học Nhật: xin giấy phép hoạt động ngoài tư cách lưu trú trước khi đi làm thêm, và không làm quá 28 giờ mỗi tuần | …Du học Nhật, xem… |
| mục 8 | mục 1 | Trước khi đóng học phí du học, kiểm trường và chương trình có đủ điều kiện để bằng được công nhận ở Việt Nam | …Trường hợp được miễn thủ tục công nhận, xem… |
| mục 9 | mục 1 | Trước khi đóng học phí du học, kiểm trường và chương trình có đủ điều kiện để bằng được công nhận ở Việt Nam | …Bằng thật nhưng chương trình không đủ điều kiện ở… |
| mục 10 | mục 2 | Du học Mỹ: quy định giới hạn thị thực F-1 tối đa bốn năm đã bị toà án huỷ ngày 16/11/2026, hiện vẫn là «học đến khi xong»; theo dõi xem chính phủ có kháng cáo không | …p» thành 30 ngày, và trang eCFR vẫn hiển thị câu chữ đó, xem… |
| mục 11 | mục 3 | Du học Mỹ, Canada, Anh, Úc: kiểm giới hạn giờ làm thêm của từng nước, tính riêng trong kỳ học, kỳ nghỉ và theo loại việc | …Giới hạn giờ làm thêm khi học ở Canada, xem… |
| mục 12 | mục 3 | Du học Mỹ, Canada, Anh, Úc: kiểm giới hạn giờ làm thêm của từng nước, tính riêng trong kỳ học, kỳ nghỉ và theo loại việc | …Giờ làm thêm ở Mỹ, Canada, Anh, Úc, xem… |

## 33-song-sau-khi-khuyet-tat

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 7, mục 8 | Người khuyết tật nặng hoặc đặc biệt nặng làm tờ khai xin trợ cấp xã hội hằng tháng, nộp online hoặc ở bất kỳ Bộ phận Một cửa nào | …xem… |
| đầu chương | Chương 24, mục 7 | Bị người khác gây thương tích, đi giám định thương tật (giám định pháp y) thì đến tận nơi và mang đủ giấy tờ điều trị; tỷ lệ thương tật được tính theo tình trạng lúc giám định | …xem… |
| đầu chương | Chương 19, mục 13 | Bị tai nạn lao động, điều trị ổn định rồi thì đi giám định mức suy giảm khả năng lao động; con số phần trăm quyết định bạn nhận bao nhiêu tiền từ quỹ và từ công ty | …xem… |
| mục 2 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …rợ và việc không trữ thuốc ngủ, thuốc trừ sâu trong nhà, xem… |
| mục 2 | Chương 29, mục 8 | Đau buồn hơn nửa năm vẫn đứng yên một chỗ, sống không nổi qua ngày, thì đi khám khoa tâm thần hoặc khoa tâm lý lâm sàng | … năm vẫn không khá lên thì đi khám chuyên khoa tâm thần, xem… |
| mục 3 | Chương 8, mục 14 | Người thân nói «không ai được yên», «mang con theo cùng chết», đừng coi là lời nói lúc giận: gọi 113 hoặc 115, đưa đi khám tâm thần | …u hiệu nguy hiểm thật thì gia đình nên đưa đi khám ngay, xem… |
| mục 3 | mục 16 | Muốn tuyên bố một người lớn mất năng lực hành vi dân sự hay có khó khăn trong nhận thức, làm chủ hành vi, phải yêu cầu toà án, có giám định pháp y tâm thần; gia đình tự nói không có giá trị | … một người mất năng lực hành vi dân sự thì phải qua toà, xem… |
| mục 4 | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Người chăm sóc có bệnh mạn tính thì đừng bỏ thuốc, xem… |
| mục 4 | mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …c hằng tháng hệ số 1,0, tức 540.000 đồng, xin ở UBND xã, xem… |
| mục 5 | Chương 17, mục 7 | Nhà có người nằm liệt giường lâu ngày, coi loét do tì đè là kẻ thù số một: dùng đệm hơi chống loét chạy điện, trở mình định giờ, mỗi ngày xem một lượt các chỗ xương nhô | …u ngày thì phòng loét bằng đệm hơi và trở mình định giờ, xem… |
| mục 6 | Chương 6, mục 10 | Đừng bỏ nhiều tiền mua thực phẩm chức năng, cao bổ, đồ bổ để "bồi bổ cơ thể" | …hực phẩm chức năng quảng cáo như thuốc là cùng một kiểu, xem… |
| mục 6 | Chương 5, mục 27 | Mua online thì tin quy định của sàn và của luật, đừng tin lời người livestream và các «đánh giá tốt» | …Đã mua online mà muốn đòi tiền, xem… |
| mục 7 | Chương 7, mục 8 | Người khuyết tật nặng hoặc đặc biệt nặng làm tờ khai xin trợ cấp xã hội hằng tháng, nộp online hoặc ở bất kỳ Bộ phận Một cửa nào | …Mức trợ cấp từng loại và cách nộp tờ khai, xem… |
| mục 7 | mục 10 | Người khuyết tật nặng và đặc biệt nặng được miễn vé xe buýt, giảm vé tàu, xe khách, máy bay; người khuyết tật mang xe lăn, nạng lên xe công cộng không phải trả thêm tiền | …Miễn, giảm vé xe buýt, tàu, xe khách, máy bay, xem… |
| mục 7 | mục 9 | Nuôi con từ 18 tuổi có giấy xác nhận khuyết tật, hoặc người thân mất từ 81% khả năng lao động: đăng ký người phụ thuộc để giảm thuế thu nhập cá nhân | … hằng tháng, nhưng giấy xác nhận vẫn dùng cho giảm thuế, xem… |
| mục 7 | mục 18 | Bị từ chối tuyển dụng, trả lương thấp hơn hay bị đối xử khác vì khuyết tật thì báo cơ quan nhà nước trước; muốn kiện thì tính trước thời gian, tiền luật sư | …, và cho quyền khi đi làm, xem… |
| mục 8 | mục 6 | Đừng mua liệu pháp hay thiết bị quảng cáo «chữa khỏi liệt, mù, điếc»; cơ sở chữa bệnh làm vậy là vi phạm luật | …Nơi hứa «chữa khỏi tự kỷ», xem… |
| mục 8 | mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …Các chế độ khác đi kèm giấy xác nhận, xem… |
| mục 11 | mục 12 | Trẻ khuyết tật đi học: trường không được từ chối nhận trái quy định; cha mẹ được chọn cho con học hoà nhập, và con có thể được miễn, giảm một số môn, học phí | …Việc trường không được từ chối nhận trẻ khuyết tật xem… |
| mục 12 | Chương 30, mục 3 | Con bị bắt nạt thì báo nhà trường ngay trong ngày và đề nghị trường xử lý; con bị đánh, bị lấy tiền, bị tung tin xấu thì báo thêm công an | …Con bị bắt nạt ở trường thì cách giữ bằng chứng xem… |
| mục 12 | mục 11 | Học sinh khuyết tật nặng, đặc biệt nặng học hết chương trình phổ thông có thể được miễn tất cả các bài thi tốt nghiệp THPT; hồ sơ cần Giấy xác nhận khuyết tật | …Miễn thi tốt nghiệp THPT xem… |
| mục 14 | Chương 24, mục 1 | Ốm thông thường thì khám ở cơ sở trước, cần lên bệnh viện lớn thì xin giấy chuyển cơ sở (chuyển tuyến), để bảo hiểm y tế trả đủ mức | …Chuyển tuyến để bảo hiểm y tế chi trả xem… |
| mục 14 | mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | …Hỏi đủ các quyền lợi sau khi có giấy xác nhận khuyết tật xem… |
| mục 15 | mục 7 | Nhà có người khuyết tật thì nộp đơn ở UBND xã để xác định mức độ khuyết tật, rồi hỏi một lần cho đủ các chế độ đi kèm giấy xác nhận | … xã hội của xã, phường xem có chương trình hỗ trợ không, xem… |
| mục 16 | mục 17 | Người giám hộ của người lớn mất năng lực hành vi dân sự được xác định theo thứ tự luật định; người được giám hộ gây thiệt hại cho người khác thì lấy tài sản của họ bồi thường trước, thiếu thì người giám hộ bù | …Người giám hộ được xác định thế nào xem… |
| mục 17 | Chương 17, mục 1 | Khi cha mẹ còn minh mẫn, lập văn bản chọn trước người giám hộ cho mình, có công chứng hoặc chứng thực | …cách viết xem… |
| mục 18 | Chương 19, mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | …Đã đi làm rồi thì cách giữ bằng chứng trước khi nghỉ xem… |
| mục 19 | mục 1 | Người bị tổn thương tuỷ sống đột nhiên đau đầu dữ dội, vã mồ hôi: đỡ ngồi thẳng dậy, nới quần áo chật, đồng thời gọi 115 | …uang căng quá đầy có thể gây phản xạ tự động bất thường, xem… |

## 34-thuoc-trong-nha

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 13, mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …Lỡ uống nhầm thuốc hoặc nước tẩy rửa, xem… |
| đầu chương | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Thuốc bệnh mạn tính phải uống đủ theo chỉ định, xem… |
| đầu chương | Chương 28, mục 6 | Thuốc giảm cân thì đến bệnh viện lấy đơn, kể cả bút tiêm giảm cân như semaglutide; tăng liều và tái khám theo hẹn của bác sĩ, đừng mua ở shop online giao hàng không cần đơn, cũng đừng tiêm ở spa | …Mua thuốc kê đơn trên mạng, xem… |
| mục 2 | Chương 20, mục 8 | Trẻ dưới 3 tháng tuổi sốt từ 38 ℃ thì đưa đi viện ngay, không theo dõi ở nhà | …Trẻ dưới 3 tháng tuổi bị sốt thì đưa đi viện ngay, xem… |
| mục 3 | Chương 3, mục 25 | Đau bụng kinh thì uống thuốc giảm đau nhóm ibuprofen, đừng cố chịu; đau đến mức phải nghỉ làm, nghỉ học, hoặc uống thuốc ba tháng vẫn không đỡ thì đi khám phụ khoa | …ng nhóm thuốc này thế nào, khi nào nên đi khám phụ khoa, xem… |
| mục 3 | mục 14 | Người có bệnh thận mạn hoặc chức năng thận kém thì đừng tự mua thuốc giảm đau nhóm ibuprofen uống lâu ngày, hỏi bác sĩ trước; cũng đừng ăn khế, uống nước khế | …Người có bệnh thận dùng nhóm thuốc này, xem… |
| mục 4 | Chương 20, mục 6 | Không cho trẻ dưới 1 tuổi ăn mật ong, kể cả rơ lưỡi bằng mật ong | …n giả dược, nhưng trẻ dưới 1 tuổi không được ăn mật ong, xem… |
| mục 4 | mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …ó cả paracetamol, uống thêm thuốc hạ sốt là trùng thuốc, xem… |
| mục 5 | Chương 27, mục 5 | Có yếu tố nguy cơ cao bị tiền sản giật thì từ sau tuần thai thứ 12 uống aspirin liều thấp mỗi ngày theo đơn bác sĩ | …Aspirin liều thấp để phòng tiền sản giật, xem… |
| mục 6 | Chương 13, mục 49 | Đi ngoài phân đen như hắc ín, dính bồn cầu: đi cấp cứu ngay trong ngày; choáng váng, vã mồ hôi lạnh hoặc nôn ra máu thì gọi 115 | …hư bã cà phê, nôn ra máu thì đi cấp cứu ngay trong ngày, xem… |
| mục 7 | Chương 6, mục 35 | Đừng đòi truyền dịch khi bị cảm, sốt thông thường; mệt thì cũng đừng gọi người đến nhà truyền nước, truyền đạm «cho khoẻ» | …Bị cảm cũng đừng đòi truyền dịch, xem… |
| mục 10 | Chương 13, mục 20 | Uống nhầm chất tẩy rửa, thuốc trừ sâu hay thuốc chữa bệnh: đừng cố gây nôn, mang theo chai lọ và đến viện ngay; bị bắn vào mắt, vào da thì xả nước sạch ít nhất 15 phút | …ộp chia thuốc hay lọ khác, và cất chỗ trẻ không với tới, xem… |
| mục 10 | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …trầm cảm hay có ý nghĩ tự tử thì đừng trữ sẵn thuốc ngủ, xem… |
| mục 10 | mục 7 | Bị cảm lạnh thông thường thì đừng xin bác sĩ kê kháng sinh, cũng đừng tự ra nhà thuốc mua kháng sinh khi không có đơn | …Kháng sinh thừa cũng đừng tự lấy ra uống, xem… |
| mục 11 | Chương 13, mục 46 | Có người say rượu: cho nằm nghiêng, luôn có người ngồi canh, đừng để họ ngủ một mình; gọi không tỉnh, thở chậm hoặc không đều, co giật, người lạnh thì gọi 115 | …Chăm người say rượu thế nào, xem… |
| mục 11 | mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …Đang uống paracetamol cũng đừng uống rượu, xem… |
| mục 12 | Chương 1, mục 9 | Lái xe không vượt tốc độ, không uống rượu bia, không cầm điện thoại, buồn ngủ thì dừng xe nghỉ | …Buồn ngủ khi lái xe nói chung, xem… |
| mục 12 | mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …Nhiều thuốc cảm này cũng có paracetamol, xem… |
| mục 14 | Chương 16, mục 13 | Có đái tháo đường (típ 1 thì từ năm thứ 5 của bệnh) hoặc tăng huyết áp thì mỗi năm xét nghiệm tỷ số albumin/creatinin niệu và creatinin máu để phát hiện sớm bệnh thận mạn | …g bị bệnh thận mà không biết, chưa đi xét nghiệm thì đi, xem… |
| mục 14 | mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …Paracetamol uống tối đa bao nhiêu, xem… |
| mục 14 | mục 3 | Người từ 60 tuổi, từng xuất huyết dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau nhóm ibuprofen | …Những người dễ bị nhóm thuốc này làm hại dạ dày, xem… |

## 35-tham-hoa-lon

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| đầu chương | Chương 6, mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …Mua đồ «ngày tận thế» tính thế nào, xem… |
| đầu chương | Chương 6, mục 37 | Khi có tin sự cố hạt nhân, đừng tranh mua muối i-ốt, đừng tự uống viên i-ốt; i-ốt trong muối không đủ chống phóng xạ, viên i-ốt chỉ uống khi cơ quan y tế yêu cầu | …Có tin sự cố hạt nhân mà đi tranh mua muối i-ốt, xem… |
| đầu chương | Chương 1, mục 26 | Trong nhà có sẵn bình chữa cháy, chăn chữa cháy, mặt nạ thoát hiểm và túi sơ cứu, mỗi năm kiểm tra một lần | …Túi đồ khẩn cấp và bình chữa cháy, xem… |
| đầu chương | Chương 9, mục 1 | Trong nhóm chat, không chuyển tiếp tin thiên tai, dịch bệnh, vụ án chưa rõ thật giả; không ghép ảnh, không dùng AI tạo ảnh hiện trường | …Đừng chuyển tiếp tin thiên tai chưa rõ thật giả, xem… |
| đầu chương | Chương 13, mục 30 | Khi động đất, xem mình đang ở loại nhà nào: nhà kiên cố xây theo thiết kế chịu động đất thì nấp tại chỗ; nhà cũ yếu, cửa chỉ cách vài bước thì ra chỗ trống | …Đang động đất thì trốn hay chạy, xem… |
| đầu chương | Chương 13, mục 24 | Khi cháy nhà, cúi thấp hoặc bò dưới khói, che mũi miệng bằng khăn ướt, sờ cửa trước khi mở, cửa nóng thì không mở; đi thang bộ, không đi thang máy, ra được rồi thì không quay lại | …Cháy thì thoát thế nào, xem… |
| đầu chương | Chương 13, mục 22 | Trời nóng mà có người chóng mặt, buồn nôn, da nóng đỏ hay lơ mơ: đưa ngay vào chỗ mát, cởi bớt quần áo, làm mát bằng nước; người lơ mơ thì không cho uống, gọi 115 | …Say nắng, say nóng thì hạ nhiệt thế nào, xem… |
| đầu chương | Chương 13, mục 27 | Đi rừng, leo núi, trekking mà bị lạc, hoặc xe hỏng ở vùng hẻo lánh: ở yên một chỗ hoặc bên cạnh xe, gọi báo vị trí, giữ ấm, che nắng mưa, tiết kiệm nước, không đi lung tung | …Lạc ở nơi hoang vắng, xem… |
| đầu chương | Chương 13, mục 32 | Đang ở ngoài trời mà có dông sét: vào ô tô mui kín hoặc nhà kiên cố; tránh đồi cao, cây đứng một mình, mặt nước và hàng rào kim loại | …Gặp dông sét ngoài trời, xem… |
| mục 1 | Chương 13, mục 25 | Thấy người đuối nước, hô hoán và gọi 114, 115; đưa sào, ném phao từ trên bờ, không nhảy xuống nước | …Thấy người bị nước cuốn, trên bờ cứu thế nào, xem… |
| mục 2 | mục 1 | Mưa lớn thì dù đi ô tô, xe máy hay đi bộ cũng đừng vào hầm chui, gầm cầu, ngầm, tràn, đoạn đường đang ngập; không thấy rõ nước sâu bao nhiêu thì đi đường vòng; xe chết máy trong nước thì xuống xe ngay, đi lên chỗ cao, đừng ngồi trong xe chờ | …Trên đường gặp nước ngập, xem… |
| mục 4 | Chương 13, mục 22 | Trời nóng mà có người chóng mặt, buồn nôn, da nóng đỏ hay lơ mơ: đưa ngay vào chỗ mát, cởi bớt quần áo, làm mát bằng nước; người lơ mơ thì không cho uống, gọi 115 | … mặt, buồn nôn, không ra mồ hôi thì xử trí như say nóng, xem… |
| mục 4 | Chương 13, mục 23 | Người bị say nóng mà còn tỉnh thì cho uống nước mát từng ngụm nhỏ; không uống rượu bia, nước quá ngọt, quá lạnh, không uống viên muối | …Bù nước thế nào, xem… |
| mục 5 | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Máy báo khí CO lắp thế nào, xem… |
| mục 5 | Chương 13, mục 19 | Báo khí CO kêu, hoặc cả nhà cùng đau đầu, chóng mặt, buồn nôn khi đang sưởi than, chạy máy phát điện: đưa mọi người ra ngoài trời trước, rồi mới gọi điện | …Máy báo kêu thì làm gì, xem… |
| mục 5 | Chương 6, mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …Trữ nước, đồ ăn, đèn pin bao nhiêu, xem… |
| mục 6 | Chương 13, mục 24 | Khi cháy nhà, cúi thấp hoặc bò dưới khói, che mũi miệng bằng khăn ướt, sờ cửa trước khi mở, cửa nóng thì không mở; đi thang bộ, không đi thang máy, ra được rồi thì không quay lại | …Thoát qua khói thế nào, xem… |
| mục 7 | Chương 21, mục 1 | Trước khi ra nước ngoài, xem Bộ Ngoại giao có khuyến cáo gì về nơi mình đến; nơi được khuyên cân nhắc hay rời đi thì đừng đến | …ở nước ngoài thì xem cảnh báo an toàn của nơi đến trước, xem… |
| mục 7 | Chương 13, mục 30 | Khi động đất, xem mình đang ở loại nhà nào: nhà kiên cố xây theo thiết kế chịu động đất thì nấp tại chỗ; nhà cũ yếu, cửa chỉ cách vài bước thì ra chỗ trống | …Đang động đất thì bảo vệ mình trước, xem… |
| mục 8 | Chương 6, mục 37 | Khi có tin sự cố hạt nhân, đừng tranh mua muối i-ốt, đừng tự uống viên i-ốt; i-ốt trong muối không đủ chống phóng xạ, viên i-ốt chỉ uống khi cơ quan y tế yêu cầu | …n y tế yêu cầu, muối i-ốt không chặn được i-ốt phóng xạ, xem… |
| mục 8 | Chương 1, mục 36 | Không nhặt, không tháo, không bán những khối kim loại lạ không rõ nguồn gốc; thấy biển cảnh báo phóng xạ hình ba cánh quạt thì tránh xa | …Nhặt được khối kim loại lạ là chuyện khác, xem… |
| mục 9 | Chương 13, mục 30 | Khi động đất, xem mình đang ở loại nhà nào: nhà kiên cố xây theo thiết kế chịu động đất thì nấp tại chỗ; nhà cũ yếu, cửa chỉ cách vài bước thì ra chỗ trống | …Đang động đất thì trốn hay chạy, xem… |
| mục 9 | Chương 6, mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …Còi cứu hộ nằm trong túi đồ khẩn cấp, xem… |
| mục 10 | Chương 6, mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …Trữ đồ ăn, nước uống, thuốc bao nhiêu, xem… |
| mục 10 | mục 5 | Mất điện sau bão, lũ thì đừng chạy máy phát điện trong nhà, trong ga ra, trong ki-ốt; đặt máy ở ngoài trời, xa cửa ra vào và cửa sổ ít nhất 6 m; đừng đốt than, đốt bếp ga để sưởi trong phòng kín, đừng nổ máy ô tô trong ga ra để sưởi | …Sau bão mất điện, dùng máy phát điện thế nào, xem… |
| mục 10 | mục 3 | Ở vùng núi, mưa lớn kéo dài hoặc có tin cảnh báo lũ quét, sạt lở thì rời nhà sát suối, chân dốc, lên chỗ cao theo hướng dẫn của chính quyền, kể cả ban đêm; thấy nước suối đục, nghe tiếng động lạ trong núi thì chạy lên cao ngay; đã đi rồi thì đừng quay lại lấy đồ; đi chơi núi thì không cắm trại ven suối | …Ở vùng núi sau bão, xem… |

## docs/bi-cho-nghi-viec-lam-gi-truoc

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Bị cho nghỉ việc thì làm gì tr | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Chỉ bị nợ lương mà vẫn đang làm thì đọc thẳng… |
| Ngay hôm đó: trước khi ký giấy | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Xem… |
| Ngay hôm đó: trước khi ký giấy | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Xem… |
| Ngay hôm đó: trước khi ký giấy | Chương 8, mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …Xem… |
| Ngay hôm đó: trước khi ký giấy | Chương 19, mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | …Xem… |
| Ngay hôm đó: trước khi ký giấy | Chương 11, mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | …Xem… |
| Ngay hôm đó: trước khi ký giấy | Chương 11, mục 6 | Nghỉ việc thì bàn giao sạch tài khoản và quyền truy cập; không xoá dữ liệu, không cài cửa hậu, không đổi mật khẩu khoá hệ thống, kể cả khi công ty nợ lương | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 4 | Bị cho thôi việc vì tái cơ cấu, lý do kinh tế thì đòi trợ cấp mất việc làm, ít nhất 2 tháng lương; nghỉ vì lý do khác thì xem mình có năm nào chưa đóng bảo hiểm thất nghiệp để tính trợ cấp thôi việc | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 4 | Bị cho thôi việc vì tái cơ cấu, lý do kinh tế thì đòi trợ cấp mất việc làm, ít nhất 2 tháng lương; nghỉ vì lý do khác thì xem mình có năm nào chưa đóng bảo hiểm thất nghiệp để tính trợ cấp thôi việc | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 5 | Công ty đơn phương cho nghỉ vì bạn thường xuyên không hoàn thành việc, ốm điều trị lâu chưa hồi phục hay vì thiên tai, dịch bệnh thì phải báo trước 45 ngày, 30 ngày hoặc 3 ngày làm việc; báo trước thiếu ngày nào phải trả lương ngày đó | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 5 | Công ty đơn phương cho nghỉ vì bạn thường xuyên không hoàn thành việc, ốm điều trị lâu chưa hồi phục hay vì thiên tai, dịch bệnh thì phải báo trước 45 ngày, 30 ngày hoặc 3 ngày làm việc; báo trước thiếu ngày nào phải trả lương ngày đó | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 2 | Làm đủ 12 tháng cho một chủ thì có ít nhất 12 ngày nghỉ hằng năm hưởng nguyên lương; nghỉ việc mà chưa nghỉ hết thì đòi tiền lương những ngày đó | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 1 | Làm thêm giờ phải được bạn đồng ý và trả ít nhất 150% vào ngày thường, 200% vào ngày nghỉ hằng tuần, 300% vào ngày lễ, tết; công ty không trả thì yêu cầu hoà giải hoặc báo Sở Nội vụ | …Xem… |
| Từ hôm đó đến vài ngày sau: tí | Chương 19, mục 17 | Nhận trợ cấp thôi việc, trợ cấp mất việc làm thì không phải nộp thuế thu nhập cá nhân, kể cả phần công ty trả cao hơn mức luật theo quy chế; thấy bị khấu trừ thuế thì hỏi lại | …Xem… |
| Tuần đầu | Chương 19, mục 16 | Nghỉ việc thì đòi đủ ba thứ: giấy xác nhận nghỉ việc (thông báo chấm dứt hợp đồng bằng văn bản), sổ bảo hiểm xã hội đã chốt thời gian đóng, và tiền thanh toán trong 14 ngày làm việc | …Xem… |
| Tuần đầu | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Xem… |
| Tuần đầu | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Xem… |
| Tuần đầu | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Xem… |
| Tuần đầu | Chương 7, mục 3 | Không có tiền thuê luật sư mà thuộc hộ nghèo hoặc diện chính sách, xin trợ giúp pháp lý miễn phí của Nhà nước | …Xem… |
| Tuần đầu | Chương 11, mục 12 | Đọc kỹ điều khoản «không làm cho đối thủ sau khi nghỉ việc» trước khi ký hợp đồng lao động; luật Việt Nam chỉ ghi rõ thoả thuận bảo vệ bí mật kinh doanh, còn hiệu lực của điều khoản cấm làm cho đối thủ thì chưa có hướng dẫn thống nhất | …Xem… |
| Tuần đầu | Chương 19, mục 21 | Nghỉ việc mà công ty đòi «phạt hợp đồng», giữ lương hay trừ lương: hỏi khoản đó dựa vào văn bản nào; luật chỉ cho đòi lại chi phí đào tạo có hợp đồng đào tạo, và đòi bồi thường khi bạn tự nghỉ trái luật | …Xem… |
| Tuần đầu | Chương 29, mục 3 | Mất việc rồi thì trước hết giữ giờ giấc, giữ thẻ bảo hiểm y tế và xếp lịch tìm việc cố định; đừng ở lì trong nhà cả ngày | …Xem… |
| Tháng đầu | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Xem… |
| Tháng đầu | Chương 7, mục 21 | Bị nợ lương thì xác định ai là người thuê mình: chủ cơ sở không đăng ký kinh doanh, chủ chính khi cai thầu không trả, hay gia đình thuê giúp việc, rồi đòi đúng người | …Xem… |
| Tháng đầu | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Xem… |
| Tháng đầu | Chương 7, mục 5 | Tìm việc thì hỏi Trung tâm Dịch vụ việc làm của tỉnh trước; trả tiền cho môi giới thì chỉ trả cho nơi có giấy phép và niêm yết giá | …Xem… |
| Tháng đầu | Chương 7, mục 13 | Đi tìm việc thì đừng chỉ rải hồ sơ: học cách xin việc, đặt mục tiêu rõ và nhờ người quen giới thiệu | …Xem… |
| Tháng đầu | Chương 7, mục 14 | Đi xin việc thì không nộp tiền cọc, không giao bản gốc giấy tờ, không ký khoản vay học phí do nơi tuyển dụng sắp đặt, không vào đa cấp, không vay nặng lãi | …Xem… |
| Tháng đầu | Chương 23, mục 9 | Muốn học nghề thì đi đường có tiền Nhà nước hỗ trợ trước, đừng vội tự bỏ tiền đăng ký lớp thương mại | …Xem… |
| Tháng đầu | Chương 7, mục 12 | Muốn tự làm ăn để có việc làm thì hỏi vay vốn giải quyết việc làm của Ngân hàng Chính sách xã hội qua các hội, đoàn thể ở xã; đừng vay qua app | …Xem… |
| Mấy tháng sau đó | Chương 5, mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Xem… |
| Mấy tháng sau đó | Chương 29, mục 12 | Ba tháng đầu sau biến cố, hoãn mọi quyết định lớn không đảo ngược được | …Xem… |
| Mấy tháng sau đó | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Xem… |
| Mấy tháng sau đó | Chương 7, mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …Xem… |
| Mấy tháng sau đó | Chương 7, mục 7 | Thu nhập bình quân không quá 1,5 triệu đồng/người/tháng ở nông thôn hoặc 2 triệu đồng ở thành thị thì đề nghị UBND xã rà soát công nhận hộ nghèo, hộ cận nghèo | …Xem… |
| Mấy tháng sau đó | Chương 29, mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | …Xem… |
| Mấy tháng sau đó | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …Xem… |

## docs/do-du-phong-trong-nha

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Đồ dự phòng trong nhà: mua gì, | Chương 1, mục 26 | Trong nhà có sẵn bình chữa cháy, chăn chữa cháy, mặt nạ thoát hiểm và túi sơ cứu, mỗi năm kiểm tra một lần | …Bài này đi kèm… |
| Đồ dự phòng trong nhà: mua gì, | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Chọn và lắp đầu báo khói, báo khí CO, xem… |
| Đồ dự phòng trong nhà: mua gì, | Chương 1, mục 4 | Mua gas ở cửa hàng đủ điều kiện, đặt bình cách bếp ít nhất 1,5 m; ngửi thấy mùi gas thì khoá van, mở cửa, không bật tắt điện | …Bình gas, dây dẫn gas, xem… |
| 2. Ba món chữa cháy | Chương 13, mục 24 | Khi cháy nhà, cúi thấp hoặc bò dưới khói, che mũi miệng bằng khăn ướt, sờ cửa trước khi mở, cửa nóng thì không mở; đi thang bộ, không đi thang máy, ra được rồi thì không quay lại | …ch thoát ra (cúi thấp, sờ cửa trước khi mở, đi thang bộ) xem… |
| 2. Ba món chữa cháy | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Đầu báo khói xem… |
| 3. Túi sơ cứu có gì | Chương 13, mục 12 | Chảy máu nhiều thì lấy tay ấn chặt vào vết thương; chảy ở tay chân mà ấn không cầm được thì buộc garô; đồng thời gọi 115 | …arô, khi nào không buộc, vì sao buộc rồi đừng tự nới ra, xem… |
| 3. Túi sơ cứu có gì | Chương 13, mục 14 | Bị bỏng nước sôi, bỏng nhiệt thì xả ngay dưới vòi nước mát 20 phút; đừng bôi kem đánh răng, nước mắm, dầu | …ại chỗ chỉ làm một việc là xả dưới vòi nước mát 20 phút, xem… |
| 3. Túi sơ cứu có gì | Chương 13, mục 15 | Đột nhiên nổi mẩn khắp người, kèm khó thở hoặc choáng ngất: xử lý như sốc phản vệ, gọi 115 ngay và nói rõ | …Adrenalin là thuốc kê đơn, xem… |
| 4. Đèn, liên lạc và kêu cứu | Chương 35, mục 9 | Bị vùi trong nhà đổ sập sau động đất thì che miệng mũi, giữ sức, gõ vào ống nước, vào tường hoặc thổi còi để báo hiệu, đừng gào khóc liên tục; thoát ra rồi thì đừng quay vào nhà hư hỏng lấy đồ | …ào ống nước, vào tường hoặc thổi còi đỡ mất sức hơn gào, xem… |
| 5. Mỗi năm kiểm tra một lần, m | Chương 1, mục 3 | Lắp đầu báo khói trong nhà; ai sưởi bằng than, củi hoặc chạy máy phát điện thì lắp thêm báo khí CO và không đốt than trong phòng kín | …Mỗi năm thay pin một lần, xem… |
| 6. Những thứ không cần mua | Chương 13, mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …Xem… |
| 6. Những thứ không cần mua | Chương 5, mục 22 | Đừng tích trữ hàng vì «giá gạch» và các đợt sale lớn | … nhiều hơn thế thì phần dư thường để đến hết hạn rồi bỏ, xem… |
| 6. Những thứ không cần mua | Chương 6, mục 36 | Đừng bỏ nhiều tiền tích trữ đồ «ngày tận thế» (đèn pin đắt tiền, ba lô chiến thuật, bộ đồ cứu sinh trọn gói, thực phẩm dự trữ dài hạn) để phòng thảm hoạ lớn; chuẩn bị một túi đồ khẩn cấp gồm nước, đồ ăn khô, thuốc, đèn pin cho vài ngày là đủ | …ền, ba lô chiến thuật và các thứ đồ «ngày tận thế» khác, xem… |

## docs/dong-ho-sinh-hoc-va-ca-dem

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Cơ thể biết giờ bằng cách nào, | Chương 2, mục 39 | Làm ca đêm càng nhiều năm, nguy cơ tim mạch càng cao; đổi được vị trí thì đổi sớm | …Đây là bản dài của… |
| 2. Đồng hồ chỉnh giờ theo ánh  | Chương 3, mục 2 | Dậy vào một giờ cố định mỗi sáng, cả cuối tuần cũng vậy | …Đây cũng là lý do… |
| 9. Bài này không nói đến | Chương 2, mục 39 | Làm ca đêm càng nhiều năm, nguy cơ tim mạch càng cao; đổi được vị trí thì đổi sớm | …xem… |
| 9. Bài này không nói đến | Chương 2, mục 38 | Thức khuya thì ngủ bù ngay tối hôm sau, đừng dồn đến cuối tuần | …xem… |
| 9. Bài này không nói đến | Chương 2, mục 13 | Mỗi đêm ngủ khoảng 7 tiếng, giờ ngủ giờ dậy cố định | …xem… |
| 9. Bài này không nói đến | Chương 3, mục 2 | Dậy vào một giờ cố định mỗi sáng, cả cuối tuần cũng vậy | …xem… |

## docs/gap-nguoi-la-gap-nan

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Trên đường gặp người lạ gặp nạ | Chương 13, mục 2 | Người già bị ngã, có người ngã gục: ngồi xuống gọi họ, gọi 115, đừng vội nhấc người dậy; gặp người lạ thì ít nhất gọi 115 và chờ, vì bỏ đi khi người đó nguy đến tính mạng có thể bị xử tội | …Bài này là bản dài của… |
| Dừng lại rồi thì có thể tốn nh | Chương 8, mục 15 | Trên mạng không chửi người, không bịa chuyện, không chia sẻ điều chưa kiểm chứng; bị tấn công trên mạng thì giữ chứng cứ trước rồi mới báo | …Bị chửi bới, lăng mạ thì xem… |
| Dừng lại rồi thì có thể tốn nh | Chương 13, mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …… |
| Dừng lại rồi thì có thể tốn nh | Chương 19, mục 6 | Bị công ty cho nghỉ trái luật thì đòi được nhận lại làm, đòi lương những ngày không được làm cộng ít nhất 2 tháng lương; không muốn quay lại thì đòi thêm trợ cấp thôi việc | …Nếu công ty cho bạn nghỉ vì chuyện này, xem… |
| Dừng lại rồi thì có thể tốn nh | Chương 8, mục 35 | Bị tấn công, bôi nhọ trên mạng: lưu chứng cứ trước, rồi báo nền tảng, báo công an hoặc kiện dân sự | …Sau đó báo nền tảng, báo công an hoặc kiện dân sự, xem… |
| Dừng lại rồi thì có thể tốn nh | Chương 26, mục 5 | Có chỗ cho người dùng đăng bài thì dựng sẵn cách kiểm duyệt và nút khiếu nại; gỡ nội dung vi phạm chậm nhất 24 giờ khi cơ quan có thẩm quyền yêu cầu | … nội dung vi phạm trong 48 giờ khi người dùng khiếu nại, xem… |
| Dừng lại rồi thì có thể tốn nh | Chương 29, mục 11 | Muốn có người nghe mình nói thì gọi đường dây Ngày Mai; nguy hiểm trước mắt gọi 115; trẻ em và người lo cho trẻ gọi 111; cần khám thì đến khoa tâm thần hoặc khoa tâm lý lâm sàng | …nguy hiểm trước mắt thì gọi 115, xem… |
| Dừng lại rồi thì có thể tốn nh | Chương 1, mục 25 | Khi trầm cảm hoặc có ý nghĩ tự tử, gọi ngay cho người hỗ trợ; trong nhà không trữ sẵn thuốc ngủ và thuốc trừ sâu | …và… |
| Khi nào «đi tiếp» càng đắt hơn | Chương 8, mục 1 | Khi gây tai nạn giao thông, dừng xe, cứu người, báo công an; đừng bỏ chạy | …gười lạ hay không, mà là xử lý tai nạn và không bỏ chạy, xem… |
| Đã quyết dừng lại thì làm thế  | Chương 13, mục 1 | Có người ngã gục, gọi không trả lời, không thở bình thường: ép tim ngay, ấn mạnh, nhờ người khác gọi 115 và tìm máy sốc điện AED | …** Không trả lời, không thở bình thường thì ép tim ngay, xem… |
| Đã quyết dừng lại thì làm thế  | Chương 8, mục 40 | Xảy ra chuyện tại chỗ thì quay toàn cảnh trước, rồi vị trí tương quan, cuối cùng mới đến chỗ hư hỏng và vết thương; giữ nguyên ảnh, video gốc | …Cách quay để làm chứng cứ, xem… |
| Đã quyết dừng lại thì làm thế  | Chương 13, mục 39 | Bị thương hay mất tiền vì cứu người: đòi người gây ra tai nạn bồi thường trước, rồi hỏi Uỷ ban nhân dân xã về việc xét công nhận theo chính sách người có công | … bị thương hay mất tiền vì cứu người**, muốn đòi lại thì xem… |

## docs/ket-hon-co-dang-khong

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Số liệu hôn nhân: đọc đúng con | Chương 10, mục 7 | Đọc số liệu hôn nhân chính thức của Cục Thống kê trước khi nghe người lớn giục cưới để hiểu đúng tuổi kết hôn và tỷ lệ ly hôn | …Chi tiết theo vùng xem… |
| Khoản sức khoẻ: người đã kết h | Chương 10, mục 8 | Khi cân nhắc kết hôn, tính thêm lợi ích sức khoẻ nhưng nhớ trừ hao vì đó là số liệu quan sát | …Xem… |
| Khoản thời gian: khoảng cách n | Chương 10, mục 9 | Trước khi đăng ký kết hôn, tính khoản thời gian bằng «lao động không được trả công» và bàn rõ việc phân chia | …Xem… |
| Khoản tiền: quy tắc mặc định,  | Chương 10, mục 10 | Trước khi kết hôn, đọc quy tắc mặc định của luật về tài sản vợ chồng rồi hãy quyết định có lập thoả thuận tài sản công chứng hay không; giữ giấy tờ chứng minh tài sản có trước khi cưới | …Chi tiết xem… |
| Khoản tiền: quy tắc mặc định,  | Chương 10, mục 11 | Khi cha mẹ cho tiền hoặc cho đất để con mua nhà, làm rõ bằng giấy tờ ngay lúc giao là cho riêng, cho chung hay cho vay | …Tiền cha mẹ cho để mua nhà xem… |
| Khoản tiền: quy tắc mặc định,  | Chương 10, mục 12 | Khi vợ hoặc chồng tự vay khoản nợ lớn không vì nhu cầu gia đình, đừng ký tên hay nhắn tin nhận trả thay: khoản đó không tự động thành nợ chung | …Khoản nợ một bên tự vay xem… |
| Chi phí rút lui: ly hôn đều ph | Chương 10, mục 15 | Tính chi phí rút lui trước khi cưới: ly hôn ở Việt Nam đều phải qua Toà án, thuận tình thì Toà vẫn hoà giải, một bên không đồng ý thì phải có căn cứ luật định | …Xem… |
| Chi phí rút lui: ly hôn đều ph | Chương 10, mục 23 | Ly hôn khi có con chưa thành niên, ghi rõ bằng văn bản chuyện nuôi con và thăm con: ai trực tiếp nuôi, mỗi tháng cấp dưỡng bao nhiêu, gặp con lúc nào; ghi càng cụ thể, sau ly hôn càng ít phải ra toà | …Có con chưa thành niên thì xem… |
| Chi phí rút lui: ly hôn đều ph | Chương 8, mục 41 | Bị bạo lực gia đình: gọi 113 để công an đến, giữ chứng cứ, rồi xin quyết định cấm người gây bạo lực tiếp xúc với bạn; gọi tổng đài 117 để được hỗ trợ | …Bị bạo lực thì xem… |
| Tư cách pháp lý: vợ chồng là n | Chương 10, mục 18 | Cặp đôi cùng giới, khi cả hai còn minh mẫn, lập di chúc, văn bản chọn trước người giám hộ và văn bản chọn người đại diện khi chữa bệnh: luật không coi hai người là vợ chồng, không lập thì người kia không được thừa kế, không được quyết định thay | …Xem… |
| Tư cách pháp lý: vợ chồng là n | Chương 10, mục 21 | Đã làm đám cưới cũng phải đăng ký kết hôn: chưa đăng ký thì luật không coi là vợ chồng, một người mất thì người kia không được thừa kế với tư cách vợ hoặc chồng | …đám cưới mà chưa đăng ký thì luật không coi là vợ chồng, xem… |
| Chất lượng mối quan hệ: khoản  | Chương 10, mục 17 | Coi chất lượng mối quan hệ là một khoản tính sức khoẻ: cãi nhau thì nhắm vào việc, không nhắm vào người, không chửi, không mỉa mai | …Xem… |
| Chất lượng mối quan hệ: khoản  | Chương 10, mục 20 | Mối quan hệ mắc kẹt trong cãi nhau lặp lại và chiến tranh lạnh thì hai người cùng đi trị liệu cặp đôi (trừ khi có bạo lực gia đình): ngồi chờ thì hầu như không tự khá lên | …Cãi nhau lặp lại mãi thì xem… |
| 3. Tự tính cho mình: bảng điền | Chương 10, mục 16 | Ghi riêng một khoản cho việc «cưới vì cha mẹ, ông bà», đừng gộp chung với khoản của chính mình | …Xem… |
| 4. Những hiểu lầm hay gặp | Chương 10, mục 13 | Đăng ký kết hôn chỉ cần một tờ khai và giấy tờ tùy thân, hai người cùng có mặt ở Uỷ ban nhân dân xã, không mất lệ phí, thường nhận giấy ngay trong ngày | …Xem… |
| 4. Những hiểu lầm hay gặp | Chương 10, mục 21 | Đã làm đám cưới cũng phải đăng ký kết hôn: chưa đăng ký thì luật không coi là vợ chồng, một người mất thì người kia không được thừa kế với tư cách vợ hoặc chồng | …và… |

## docs/lam-nen-tang-can-giay-phep-gi

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Làm nền tảng cần giấy phép gì: | Chương 12, mục 6 | Trước khi đăng ký doanh nghiệp, chuẩn bị sẵn tên, địa chỉ trụ sở, ngành nghề và vốn điều lệ; tự nộp hồ sơ qua mạng thì miễn lệ phí và có kết quả trong 3 ngày làm việc | …Lập doanh nghiệp, xem… |
| Làm nền tảng cần giấy phép gì: | Chương 12, mục 12 | Hộ kinh doanh, doanh nghiệp khai thuế đúng hạn, kể cả năm không phải nộp thuế; từ năm 2026 hộ kinh doanh không còn thuế khoán mà tự thông báo, tự khai theo doanh thu thực tế | …Khai thuế, xem… |
| Làm nền tảng cần giấy phép gì: | Chương 11, mục 5 | Không nhận gia công app, web cờ bạc, lừa đảo, khiêu dâm; không dựng cổng thanh toán hay dịch vụ mở khoá, xác thực tài khoản hộ «khách» | …Người làm thuê viết mã có lằn ranh riêng, xem… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | … phép ｜ Nghị định 147/2024/NĐ-CP, Điều 24 khoản 2, khoản 3 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 11, mục 16 | Mở website, ứng dụng bán hàng có chức năng đặt hàng thì thông báo với cơ quan quản lý thương mại điện tử trước khi chạy; làm sàn cho người khác vào bán thì phải là pháp nhân và đăng ký | …trực tuyến ｜ Luật Thương mại điện tử 2025, Điều 14 khoản 1 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | …i vận hành ｜ Luật Thương mại điện tử 2025, Điều 14 khoản 2 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | … phép ｜ Nghị định 147/2024/NĐ-CP, Điều 24 khoản 1, khoản 6 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | …ược làm ｜ Nghị định 147/2024/NĐ-CP, Điều 24 khoản 6 điểm d ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 2 | Mở mạng xã hội hay trang thông tin tổng hợp thì phải lập doanh nghiệp và có giấy phép hoặc giấy xác nhận thông báo; trang cá nhân, trang nội bộ, trang chuyên ngành thì không phải xin | …ợp ｜ Giấy phép ｜ Nghị định 147/2024/NĐ-CP, Điều 24 khoản 1 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 3 | Làm game online cho người ở Việt Nam chơi thì lập doanh nghiệp và có giấy phép hoặc giấy chứng nhận đúng loại game trước khi phát hành | …ận thông báo phát hành ｜ Nghị định 147/2024/NĐ-CP, Điều 37 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 26, mục 1 | Nền tảng đừng tự nhận tiền của người mua rồi chuyển lại cho người bán; để tiền đi qua ngân hàng hoặc tổ chức trung gian thanh toán có giấy phép | …24/NĐ-CP, Điều 3 khoản 17, Điều 8 khoản 7, Điều 22 khoản 2 ｜… |
| 1. Trước hết xem bạn đang làm  | Chương 11, mục 17 | Đưa hệ thống AI ra cho người khác dùng dưới tên mình thì tự phân loại rủi ro trước, thông báo nếu rủi ro trung bình hoặc cao, và đánh dấu, gắn nhãn âm thanh, hình ảnh, video do AI tạo | …ải được đánh dấu ｜ Luật Trí tuệ nhân tạo 2025, Điều 10, 11 ｜… |
| Bốn chỗ hay nhầm | Chương 12, mục 6 | Trước khi đăng ký doanh nghiệp, chuẩn bị sẵn tên, địa chỉ trụ sở, ngành nghề và vốn điều lệ; tự nộp hồ sơ qua mạng thì miễn lệ phí và có kết quả trong 3 ngày làm việc | …Muốn làm mấy việc này thì lập doanh nghiệp trước, xem… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 5 | Có chỗ cho người dùng đăng bài thì dựng sẵn cách kiểm duyệt và nút khiếu nại; gỡ nội dung vi phạm chậm nhất 24 giờ khi cơ quan có thẩm quyền yêu cầu | …à trang nội bộ ｜ Nghị định 147/2024/NĐ-CP, Điều 24 khoản 4 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 5 | Có chỗ cho người dùng đăng bài thì dựng sẵn cách kiểm duyệt và nút khiếu nại; gỡ nội dung vi phạm chậm nhất 24 giờ khi cơ quan có thẩm quyền yêu cầu | … ｜ Mạng xã hội ｜ Nghị định 147/2024/NĐ-CP, Điều 35 khoản 5 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 5 | Có chỗ cho người dùng đăng bài thì dựng sẵn cách kiểm duyệt và nút khiếu nại; gỡ nội dung vi phạm chậm nhất 24 giờ khi cơ quan có thẩm quyền yêu cầu | … ｜ Mạng xã hội ｜ Nghị định 147/2024/NĐ-CP, Điều 35 khoản 8 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 5 | Có chỗ cho người dùng đăng bài thì dựng sẵn cách kiểm duyệt và nút khiếu nại; gỡ nội dung vi phạm chậm nhất 24 giờ khi cơ quan có thẩm quyền yêu cầu | … ｜ Mạng xã hội ｜ Nghị định 147/2024/NĐ-CP, Điều 35 khoản 7 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 6 | Mạng xã hội chỉ cho tài khoản đã xác thực bằng số điện thoại di động Việt Nam đăng bài, bình luận, livestream; không bắt người dùng gửi ảnh giấy tờ tuỳ thân để xác thực | … ｜ Mạng xã hội ｜ Nghị định 147/2024/NĐ-CP, Điều 27 khoản 3 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 6 | Mạng xã hội chỉ cho tài khoản đã xác thực bằng số điện thoại di động Việt Nam đăng bài, bình luận, livestream; không bắt người dùng gửi ảnh giấy tờ tuỳ thân để xác thực | … tuyến ｜ Luật Bảo vệ dữ liệu cá nhân 2025, Điều 29 khoản 2 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 7 | Người dùng dưới 16 tuổi thì để cha mẹ đăng ký tài khoản bằng thông tin của cha mẹ; game phải giới hạn giờ chơi của người dưới 18 tuổi | …g xã hội, game ｜ Nghị định 147/2024/NĐ-CP, Điều 27, 39, 48 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 7 | Người dùng dưới 16 tuổi thì để cha mẹ đăng ký tài khoản bằng thông tin của cha mẹ; game phải giới hạn giờ chơi của người dưới 18 tuổi | …út mỗi ngày ｜ Game ｜ Nghị định 147/2024/NĐ-CP, Điều 39, 48 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 10 | Chọn máy chủ: trước hết hỏi ngừng chạy bao lâu thì chịu được và có ai vận hành không, rồi mới so giá; mạng xã hội, trang tổng hợp thì phải có máy chủ đặt tại Việt Nam | … ｜ Mạng xã hội ｜ Nghị định 147/2024/NĐ-CP, Điều 27 khoản 2 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | … thị ｜ Sàn ｜ Luật Thương mại điện tử 2025, Điều 17 khoản 1 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | …Sàn ｜ Luật Thương mại điện tử 2025, Điều 17 khoản 1 điểm e ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | …àng ｜ Luật Thương mại điện tử 2025, Điều 17 khoản 2 điểm i ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 4 | Làm sàn cho người khác vào bán thì xác thực danh tính người bán trước khi cho bán, duyệt tin đăng hàng và giữ dữ liệu hợp đồng ít nhất 3 năm | … ｜ Luật Thương mại điện tử 2025, Điều 17 khoản 2 điểm e, g ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 8 | Người dùng đăng nội dung xâm phạm bản quyền thì nền tảng nhanh chóng gỡ hoặc chặn khi biết; làm vậy thì được miễn trách nhiệm | …i dung do người dùng đăng ｜ Luật Sở hữu trí tuệ, Điều 198b ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 11 | Dữ liệu cá nhân của người dùng bị lộ, bị sửa hay bị mất thì khắc phục ngay, báo cơ quan chuyên trách bảo vệ dữ liệu cá nhân chậm nhất 72 giờ và lập biên bản | …m soát dữ liệu ｜ Luật Bảo vệ dữ liệu cá nhân 2025, Điều 23 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 9 | Đưa dữ liệu cá nhân của người dùng ra nước ngoài, kể cả lưu trên máy chủ hay đám mây ở nước ngoài, thì lập hồ sơ đánh giá tác động và gửi cơ quan chuyên trách trong 60 ngày | …chuyển dữ liệu ｜ Luật Bảo vệ dữ liệu cá nhân 2025, Điều 20 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 11, mục 15 | Làm ứng dụng thì chỉ thu dữ liệu cá nhân cần cho tính năng, xin đồng ý riêng cho từng mục đích, không đặt sẵn ô «đồng ý»; dữ liệu của trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ | …dữ liệu cá nhân ｜ Luật Bảo vệ dữ liệu cá nhân 2025, Điều 9 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 26, mục 12 | Bán gói hội viên tự gia hạn thì báo người dùng ít nhất 7 ngày làm việc trước mỗi lần hết hạn và để người dùng huỷ bất kỳ lúc nào | … hạn ｜ Luật Bảo vệ quyền lợi người tiêu dùng 2023, Điều 42 ｜… |
| 2. Mở ra rồi thì ngày nào cũng | Chương 11, mục 15 | Làm ứng dụng thì chỉ thu dữ liệu cá nhân cần cho tính năng, xin đồng ý riêng cho từng mục đích, không đặt sẵn ô «đồng ý»; dữ liệu của trẻ từ đủ 7 tuổi phải có đồng ý của cả trẻ và cha mẹ | …tổ chức bị phạt 20 đến 40 triệu đồng, xem… |
| 3. Chọn máy chủ | Chương 26, mục 9 | Đưa dữ liệu cá nhân của người dùng ra nước ngoài, kể cả lưu trên máy chủ hay đám mây ở nước ngoài, thì lập hồ sơ đánh giá tác động và gửi cơ quan chuyên trách trong 60 ngày | …Chi tiết xem… |

## docs/moi-biet-mac-benh-man-tinh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Tuần nhận chẩn đoán | Chương 29, mục 2 | Tuần nhận chẩn đoán bệnh nặng, đừng đi lấy kết quả một mình; mọi quyết định ngoài việc chữa bệnh để lại vài hôm | …Xem… |
| Tuần nhận chẩn đoán | Chương 16, mục 1 | Uống thuốc đủ theo chỉ định của bác sĩ, đừng thấy đỡ là tự ngừng | …Xem… |
| Tuần nhận chẩn đoán | Chương 2, mục 12 | Định kỳ xét nghiệm mỡ máu; đã được bác sĩ kê thuốc huyết áp, thuốc mỡ máu thì uống đều mỗi ngày, đừng tự ngừng | …Xem… |
| Tuần nhận chẩn đoán | Chương 1, mục 7 | Đo huyết áp; nếu cao thì uống thuốc cho đến khi đạt mục tiêu | …Xem… |
| Tuần nhận chẩn đoán | Chương 5, mục 11 | Khi được kê đơn hoặc đi mua thuốc, hỏi có thuốc khác hãng cùng hoạt chất, cùng hàm lượng, giá rẻ hơn không | …Xem… |
| Tuần nhận chẩn đoán | Chương 16, mục 7 | Mới chẩn đoán đái tháo đường thì khám đáy mắt một lần, sau đó khám theo hẹn của bác sĩ; mỗi năm khám bàn chân một lần | …Xem… |
| Tuần nhận chẩn đoán | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Xem… |
| Tuần nhận chẩn đoán | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Xem… |
| Tuần nhận chẩn đoán | Chương 6, mục 19 | Đi khám thấy axit uric cao nhưng chưa từng bị gút, chưa từng đau thì đừng bắt đầu uống thuốc hạ axit uric | …Xem… |
| Tuần nhận chẩn đoán | Chương 2, mục 4 | Chọn một ngày bỏ thuốc lá; có thể bỏ hẳn một lần, cũng có thể giảm dần rồi bỏ hẳn | …Xem… |
| Tuần nhận chẩn đoán | Chương 2, mục 3 | Muốn cai thuốc lá thì đừng chỉ dựa vào chịu đựng: hỏi bác sĩ về thuốc hỗ trợ cai; ở Việt Nam hiện có kẹo cao su, viên ngậm nicotin và bupropion | …Xem… |
| Tuần nhận chẩn đoán | Chương 2, mục 5 | Gọi tổng đài tư vấn cai thuốc lá miễn phí 1800 6606, hoặc đến phòng tư vấn cai thuốc lá ở bệnh viện, để có người theo dõi trong lúc cai | …Xem… |
| Ba tháng đầu | Chương 16, mục 3 | Tái khám đúng khoảng cách bác sĩ hẹn, ghi kết quả mỗi lần vào cùng một cuốn sổ, mang kết quả cũ khi đi khám nơi khác | …Xem… |
| Ba tháng đầu | Chương 24, mục 3 | Mỗi lần khám, chữa bệnh xong, tự giữ một bản bệnh án, kết quả xét nghiệm, phim chụp | …Xem… |
| Ba tháng đầu | Chương 16, mục 6 | Đăng ký nơi khám chữa bệnh ban đầu gần nhà, là nơi sẽ theo dõi bệnh mạn tính cho bạn; chuyển chỗ ở thì khai báo tạm trú để khám ở nơi mới vẫn được hưởng đủ bảo hiểm | …Xem… |
| Ba tháng đầu | Chương 16, mục 6 | Đăng ký nơi khám chữa bệnh ban đầu gần nhà, là nơi sẽ theo dõi bệnh mạn tính cho bạn; chuyển chỗ ở thì khai báo tạm trú để khám ở nơi mới vẫn được hưởng đủ bảo hiểm | …Xem… |
| Ba tháng đầu | Chương 16, mục 2 | Đã có chẩn đoán xác định gút, viêm gan B mạn, phổi tắc nghẽn mạn tính, ung thư hay đái tháo đường có biến chứng: hỏi xem bạn có được khám thẳng ở bệnh viện cấp cơ bản và được cấp phiếu chuyển dùng một năm không | …Xem… |
| Ba tháng đầu | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Xem… |
| Ba tháng đầu | Chương 2, mục 9 | Đổi muối ăn trong nhà sang muối ít natri (muối có kali), nhất là nhà có người từng đột quỵ hoặc người từ 60 tuổi bị tăng huyết áp | …Xem… |
| Ba tháng đầu | Chương 2, mục 11 | Mỗi ngày đi bộ đủ 7.000–8.000 bước, hoặc mỗi tuần đi bộ nhanh tổng cộng 150–300 phút | …Xem… |
| Ba tháng đầu | Chương 2, mục 19 | Uống ít hoặc không uống rượu bia | …Xem… |
| Ba tháng đầu | Chương 2, mục 20 | Người ngày nào cũng uống rượu, hễ ngừng là run tay, tim đập nhanh thì đừng tự cai ở nhà | …Xem… |
| Ba tháng đầu | Chương 16, mục 4 | Đừng bỏ điều trị chính thống để thử bài thuốc truyền miệng hay thực phẩm chức năng | …Xem… |
| Ba tháng đầu | Chương 6, mục 10 | Đừng bỏ nhiều tiền mua thực phẩm chức năng, cao bổ, đồ bổ để "bồi bổ cơ thể" | …Xem… |
| Ba tháng đầu | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Xem… |
| Ba tháng đầu | Chương 34, mục 1 | Trước khi uống cùng lúc hai loại thuốc cảm hoặc thuốc giảm đau, đọc bảng thành phần: chỉ một loại được có paracetamol; lỡ uống quá liều thì đi viện ngay trong ngày, kể cả khi chưa thấy khó chịu | …Xem… |
| Ba tháng đầu | Chương 34, mục 3 | Người từ 60 tuổi, từng xuất huyết dạ dày, đang uống thuốc chống đông hoặc corticoid thì hỏi bác sĩ trước khi uống thuốc giảm đau nhóm ibuprofen | …Xem… |
| Ba tháng đầu | Chương 16, mục 10 | Đã từng bị gút thì khi đi nhậu, ăn nướng, ăn lẩu, đừng ăn một bữa thật nhiều thịt và hải sản, uống ít rượu bia | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 5 | Bệnh mạn tính đã ổn định: hỏi bác sĩ kê đơn dài ngày (tối đa 90 ngày với bệnh trong danh mục) và xin chuyển về trạm y tế nơi bạn đăng ký ban đầu để lĩnh thuốc | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 3 | Tái khám đúng khoảng cách bác sĩ hẹn, ghi kết quả mỗi lần vào cùng một cuốn sổ, mang kết quả cũ khi đi khám nơi khác | …Xem… |
| Khi bệnh đã ổn định | Chương 5, mục 11 | Khi được kê đơn hoặc đi mua thuốc, hỏi có thuốc khác hãng cùng hoạt chất, cùng hàm lượng, giá rẻ hơn không | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 7 | Mới chẩn đoán đái tháo đường thì khám đáy mắt một lần, sau đó khám theo hẹn của bác sĩ; mỗi năm khám bàn chân một lần | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 13 | Có đái tháo đường (típ 1 thì từ năm thứ 5 của bệnh) hoặc tăng huyết áp thì mỗi năm xét nghiệm tỷ số albumin/creatinin niệu và creatinin máu để phát hiện sớm bệnh thận mạn | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 9 | Đã chẩn đoán gút, có hạt tophi, phim chụp thấy xương bị bào mòn hoặc mỗi năm lên cơn từ 2 lần trở lên thì uống thuốc hạ axit uric lâu dài, giữ axit uric máu dưới 360 µmol/L | …Xem… |
| Khi bệnh đã ổn định | Chương 16, mục 8 | Đã từng bị sỏi thận thì uống nước để mỗi ngày đạt 2,5–3 lít, ăn muối dưới 6 gam | …Xem… |
| Khi bệnh đã ổn định | Chương 1, mục 20 | Người có bệnh tim mạch và người cao tuổi tiêm vắc xin cúm mỗi năm | …Xem… |
| Khi bệnh đã ổn định | Chương 24, mục 1 | Ốm thông thường thì khám ở cơ sở trước, cần lên bệnh viện lớn thì xin giấy chuyển cơ sở (chuyển tuyến), để bảo hiểm y tế trả đủ mức | …Xem… |
| Khi bệnh đã ổn định | Chương 24, mục 2 | Định tự lên bệnh viện lớn ở tỉnh khác, ở Hà Nội hay TP.HCM mà không có giấy chuyển: hỏi trước bảo hiểm y tế trả bao nhiêu phần | …Xem… |

## docs/truoc-khi-doi-viec-doi-thanh-pho

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| Trước khi quyết định: khoản sứ | Chương 2, mục 39 | Làm ca đêm càng nhiều năm, nguy cơ tim mạch càng cao; đổi được vị trí thì đổi sớm | …Xem… |
| Trước khi quyết định: khoản sứ | Chương 3, mục 13 | Đừng cứ tăng mãi giờ làm mỗi tuần: quá khoảng 49 giờ, làm thêm một giờ ra thêm càng ít việc | …Xem… |
| Trước khi quyết định: khoản sứ | Chương 19, mục 9 | Làm việc có bụi, tiếng ồn, hoá chất thì công ty phải cho khám sức khỏe trước khi bố trí làm, khám định kỳ ít nhất 6 tháng một lần và khám phát hiện bệnh nghề nghiệp; công ty trả tiền, bạn giữ một bản kết quả | …Xem… |
| Trước khi quyết định: con ngườ | Chương 19, mục 15 | Bị cấp trên, đồng nghiệp chửi bới, làm nhục, bắt nạt hay quấy rối tình dục kéo dài thì đừng cắn răng chịu: ghi lại từng lần, rồi báo theo đúng loại hành vi | …Xem… |
| Trước khi quyết định: con ngườ | Chương 22, mục 8 | Coi việc gặp gỡ mọi người đều đặn là một khoản chi cho sức khoẻ, đừng chỉ tìm người khi buồn: người ít giao tiếp có nguy cơ tử vong cao hơn, dù chưa tách được cái nào là nguyên nhân | …Xem… |
| Trước khi quyết định: con ngườ | Chương 10, mục 6 | Khi cân nhắc yêu xa, đừng ngại khoảng cách mà hãy chuẩn bị cho 3 tháng đầu sau khi chuyển về gần nhau | …Xem… |
| Trước khi quyết định: con ngườ | Chương 29, mục 12 | Ba tháng đầu sau biến cố, hoãn mọi quyết định lớn không đảo ngược được | …Xem… |
| Trước khi quyết định: con ngườ | Chương 3, mục 10 | Khuya rồi thì đừng ra quyết định lớn, đừng gửi tin nhắn quan trọng | …Xem… |
| Trước khi quyết định: khoản th | Chương 4, mục 18 | Khi chọn chỗ ở, đặt thời gian đi làm lên hàng đầu, rút ngắn thời gian đi một chiều | …Xem… |
| Trước khi quyết định: khoản th | Chương 4, mục 18 | Khi chọn chỗ ở, đặt thời gian đi làm lên hàng đầu, rút ngắn thời gian đi một chiều | …Xem… |
| Trước khi quyết định: khoản th | Chương 4, mục 3 | Khi quyết định có làm tiếp không, chỉ xem phần sẽ phải bỏ thêm và phần sẽ thu về, không xem đã bỏ vào bao nhiêu | …Xem… |
| Trước khi quyết định: khoản th | Chương 4, mục 2 | Trước khi bắt đầu một việc, viết sẵn điều kiện dừng | …Xem… |
| Trước khi quyết định: khoản ti | Chương 5, mục 25 | Để dành quỹ dự phòng bằng 3 đến 6 tháng chi tiêu, gửi ở nơi rút ra được ngay | …Xem… |
| Trước khi quyết định: khoản ti | Chương 23, mục 12 | Đừng coi «trên mạng nói lương cao» là nghề đang thiếu người; xem thống kê thu nhập chính thức và hỏi trung tâm dịch vụ việc làm của tỉnh | …Xem… |
| Trước khi quyết định: khoản ti | Chương 7, mục 16 | Ép tiền ở và tiền ăn xuống thấp nhất: thuê ghép theo tháng thay vì thuê theo ngày, tự nấu thay vì gọi đồ ăn | …Xem… |
| Trước khi quyết định: khoản ti | Chương 31, mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Xem… |
| Trước khi quyết định: khoản ti | Chương 31, mục 10 | Làm tự do thì tự đóng bảo hiểm xã hội tự nguyện và bảo hiểm y tế; nhưng làm thuê có lương, có người quản lý từ 1 tháng trở lên thì nơi làm việc phải đóng bảo hiểm xã hội bắt buộc, dù hợp đồng gọi tên gì | …Xem… |
| Trước khi quyết định: khoản ti | Chương 23, mục 6 | Tự tính «học tiếp hay đi làm» thành một bài toán: tiền lương mấy năm đi làm sớm, so với phần chênh thu nhập mỗi năm trong mấy chục năm sau | …Xem… |
| Trước khi quyết định: khoản ti | Chương 7, mục 2 | Bị nợ lương thì trong 6 tháng yêu cầu hoà giải viên lao động qua UBND xã hoặc Sở Nội vụ; hoà giải không xong thì kiện ra toà, người lao động đòi lương được miễn án phí | …Muốn nghỉ vì công ty nợ lương thì đọc trước… |
| Trước khi quyết định: khoản ti | Chương 19, mục 20 | Công ty không đóng hay đóng thiếu bảo hiểm xã hội thì báo cơ quan bảo hiểm xã hội hoặc thanh tra lao động để công ty đóng bù; thời gian không được đóng bảo hiểm thất nghiệp vẫn tính trợ cấp thôi việc khi nghỉ | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 7 | Bị công ty ép nghỉ thì đừng ký ngay đơn tự xin nghỉ hay biên bản thoả thuận nghỉ việc; tự muốn nghỉ thì báo trước bằng văn bản đủ 45 ngày, 30 ngày hoặc 3 ngày làm việc | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 11, mục 12 | Đọc kỹ điều khoản «không làm cho đối thủ sau khi nghỉ việc» trước khi ký hợp đồng lao động; luật Việt Nam chỉ ghi rõ thoả thuận bảo vệ bí mật kinh doanh, còn hiệu lực của điều khoản cấm làm cho đối thủ thì chưa có hướng dẫn thống nhất | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 21 | Nghỉ việc mà công ty đòi «phạt hợp đồng», giữ lương hay trừ lương: hỏi khoản đó dựa vào văn bản nào; luật chỉ cho đòi lại chi phí đào tạo có hợp đồng đào tạo, và đòi bồi thường khi bạn tự nghỉ trái luật | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 2 | Làm đủ 12 tháng cho một chủ thì có ít nhất 12 ngày nghỉ hằng năm hưởng nguyên lương; nghỉ việc mà chưa nghỉ hết thì đòi tiền lương những ngày đó | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 1 | Làm thêm giờ phải được bạn đồng ý và trả ít nhất 150% vào ngày thường, 200% vào ngày nghỉ hằng tuần, 300% vào ngày lễ, tết; công ty không trả thì yêu cầu hoà giải hoặc báo Sở Nội vụ | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 8, mục 18 | Bị nợ tiền thì khởi kiện trong 3 năm; thời hiệu khởi kiện chỉ tính lại khi người nợ nhận nợ hoặc trả một phần; tranh chấp lao động có mốc 6 tháng, 1 năm | …và… |
| Trước khi nộp đơn nghỉ | Chương 19, mục 8 | Trước khi nghỉ việc, lưu lại hợp đồng, bảng kê trả lương, bảng chấm công, quá trình đóng bảo hiểm và tin nhắn công việc | …Xem… |
| Trước khi nộp đơn nghỉ | Chương 8, mục 39 | Cuộc gọi, buổi nói chuyện có thể dẫn tới tranh chấp thì ghi âm lại; giữ file gốc, ghi rõ ghi lúc nào, ở đâu, với ai, và không tung lên mạng | …Xem… |
| Những ngày rời chỗ cũ | Chương 19, mục 16 | Nghỉ việc thì đòi đủ ba thứ: giấy xác nhận nghỉ việc (thông báo chấm dứt hợp đồng bằng văn bản), sổ bảo hiểm xã hội đã chốt thời gian đóng, và tiền thanh toán trong 14 ngày làm việc | …Xem… |
| Những ngày rời chỗ cũ | Chương 11, mục 6 | Nghỉ việc thì bàn giao sạch tài khoản và quyền truy cập; không xoá dữ liệu, không cài cửa hậu, không đổi mật khẩu khoá hệ thống, kể cả khi công ty nợ lương | …Xem… |
| Những ngày rời chỗ cũ | Chương 11, mục 7 | Nghỉ việc không mang theo mã nguồn, danh sách khách hàng hay tài liệu kỹ thuật; không tải lên đám mây cá nhân và không dùng lại ở công ty mới | …Xem… |
| Những ngày rời chỗ cũ | Chương 19, mục 9 | Làm việc có bụi, tiếng ồn, hoá chất thì công ty phải cho khám sức khỏe trước khi bố trí làm, khám định kỳ ít nhất 6 tháng một lần và khám phát hiện bệnh nghề nghiệp; công ty trả tiền, bạn giữ một bản kết quả | …Xem… |
| Những ngày rời chỗ cũ | Chương 19, mục 17 | Nhận trợ cấp thôi việc, trợ cấp mất việc làm thì không phải nộp thuế thu nhập cá nhân, kể cả phần công ty trả cao hơn mức luật theo quy chế; thấy bị khấu trừ thuế thì hỏi lại | …Xem… |
| Những ngày rời chỗ cũ | Chương 7, mục 1 | Mất việc thì trong 3 tháng nộp hồ sơ hưởng trợ cấp thất nghiệp, nộp online được | …Xem… |
| Những ngày rời chỗ cũ | Chương 29, mục 3 | Mất việc rồi thì trước hết giữ giờ giấc, giữ thẻ bảo hiểm y tế và xếp lịch tìm việc cố định; đừng ở lì trong nhà cả ngày | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 8, mục 16 | Đọc hết nội dung rồi mới ký; không ký vào giấy trắng hay văn bản còn chỗ trống, và giữ lại một bản đã ký | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 19, mục 24 | Ký hợp đồng lao động xong thì giữ một bản của mình; chưa được đưa thì nhắn yêu cầu ngay hôm đó, nói rõ những ô nào còn trống lúc ký | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 19, mục 3 | Thử việc tối đa 60 ngày với việc cần trình độ cao đẳng trở lên, 30 ngày với trung cấp, công nhân kỹ thuật, 6 ngày làm việc với việc khác; lương thử việc ít nhất 85% và mỗi công việc chỉ thử một lần | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 19, mục 19 | Làm việc từ 1 tháng trở lên mà chưa có hợp đồng lao động bằng văn bản thì đề nghị ký ngay; hợp đồng có thời hạn đã hết mà bạn vẫn làm, quá 30 ngày không ký mới thì thành hợp đồng không xác định thời hạn | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 11, mục 13 | Mã nguồn viết theo nhiệm vụ công ty giao thuộc về công ty; dự án cá nhân, kể cả dự án mã nguồn mở, thì làm bằng thời gian và máy của mình, không trộn mã công ty | …Xem… |
| Khi ký hợp đồng ở chỗ mới | Chương 11, mục 12 | Đọc kỹ điều khoản «không làm cho đối thủ sau khi nghỉ việc» trước khi ký hợp đồng lao động; luật Việt Nam chỉ ghi rõ thoả thuận bảo vệ bí mật kinh doanh, còn hiệu lực của điều khoản cấm làm cho đối thủ thì chưa có hướng dẫn thống nhất | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 22, mục 9 | Chọn chỗ ở thì tính cả cây xanh xung quanh, nhưng đừng trông vào chuyện «năng ra công viên» để sống lâu | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 1 | Thuê nhà thì ghi vào hợp đồng số tiền cọc, ngày trả cọc và những trường hợp bị trừ cọc; chụp ảnh tình trạng phòng lúc nhận | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 5 | Trước khi thuê nhà, xem căn cước và giấy chứng nhận (sổ đỏ, sổ hồng) của người cho thuê; người đứng ra cho thuê không phải chủ thì đòi giấy đồng ý của chủ; mọi khoản tiền đều chuyển khoản, ghi nội dung | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 3 | Thuê nhà qua môi giới thì chuyển tiền cọc, tiền thuê thẳng vào tài khoản của chủ nhà; đừng đưa tiền cho người môi giới cầm hộ | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 7 | Thuê phòng ở chung cư mini, nhà trọ nhiều tầng thì xem trước lối thoát khi cháy: có lối ra thứ hai không, khung sắt cửa sổ có mở được không, xe máy có để chắn lối ra không | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 4 | Nhà đang thuê bị chủ bán, chủ mất, hay bị ngân hàng xử lý tài sản thế chấp, bạn vẫn được thuê đến hết hạn hợp đồng | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 2 | Thuê nhà mà bị chủ nhà cắt điện nước, thay khoá, doạ đuổi đi khi hợp đồng còn hạn, thì gọi công an và giữ bằng chứng; đừng tự xô xát | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 7, mục 15 | Thiếu chỗ ở thì nộp đơn thuê nhà ở xã hội trước | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 6 | Mua nhà cũ qua môi giới thì trả tiền vào tài khoản đứng tên người bán, trả phần lớn khi ký hợp đồng công chứng; phí môi giới trả cho doanh nghiệp môi giới qua tài khoản | …Xem… |
| Tìm chỗ ở ở thành phố mới | Chương 15, mục 8 | Mua đất ở quê để làm nhà thì chỉ mua đất đã có giấy chứng nhận ghi là đất ở; mua đất nông nghiệp về tự xây nhà là bị phạt và buộc trả lại đất như cũ | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 19, mục 18 | Đổi chỗ làm, chuyển sang tỉnh khác thì báo nơi làm mới số sổ bảo hiểm xã hội cũ để đóng tiếp, không cần làm thủ tục chuyển bảo hiểm xã hội; xem lại quá trình đóng trên VssID | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 7, mục 17 | Bị gián đoạn đóng bảo hiểm xã hội thì đừng vội rút một lần: thời gian đã đóng được bảo lưu và cộng dồn | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 19, mục 18 | Đổi chỗ làm, chuyển sang tỉnh khác thì báo nơi làm mới số sổ bảo hiểm xã hội cũ để đóng tiếp, không cần làm thủ tục chuyển bảo hiểm xã hội; xem lại quá trình đóng trên VssID | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 16, mục 6 | Đăng ký nơi khám chữa bệnh ban đầu gần nhà, là nơi sẽ theo dõi bệnh mạn tính cho bạn; chuyển chỗ ở thì khai báo tạm trú để khám ở nơi mới vẫn được hưởng đủ bảo hiểm | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 7, mục 9 | Không có bảo hiểm y tế qua nơi làm việc thì mua bảo hiểm y tế hộ gia đình và đóng liên tục; hộ cận nghèo được Nhà nước hỗ trợ tiền đóng; cả nhà mua cùng năm thì từ người thứ hai trở đi được giảm | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 16, mục 2 | Đã có chẩn đoán xác định gút, viêm gan B mạn, phổi tắc nghẽn mạn tính, ung thư hay đái tháo đường có biến chứng: hỏi xem bạn có được khám thẳng ở bệnh viện cấp cơ bản và được cấp phiếu chuyển dùng một năm không | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 24, mục 2 | Định tự lên bệnh viện lớn ở tỉnh khác, ở Hà Nội hay TP.HCM mà không có giấy chuyển: hỏi trước bảo hiểm y tế trả bao nhiêu phần | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 24, mục 3 | Mỗi lần khám, chữa bệnh xong, tự giữ một bản bệnh án, kết quả xét nghiệm, phim chụp | …Xem… |
| Sau khi chuyển đến: bảo hiểm v | Chương 5, mục 2 | Mỗi năm tự quyết toán thuế thu nhập cá nhân nếu bạn có khoản được giảm trừ mà nơi làm việc chưa tính | …Xem… |

## docs/viec-can-lam-truoc-sau-khi-sinh

| Ở đâu | Tham chiếu | Trỏ tới mục | Ngữ cảnh |
| --- | --- | --- | --- |
| 1. Khi chuẩn bị có thai | Chương 27, mục 1 | Định có thai thì uống mỗi ngày 0,4 mg axit folic, bắt đầu ít nhất 1 tháng trước khi có thai | …Xem… |
| 1. Khi chuẩn bị có thai | Chương 27, mục 11 | Trước khi có thai thì kiểm tra thẻ bảo hiểm y tế còn hạn; chưa có thì mua sớm, vì người mua theo hộ gia đình lần đầu phải chờ 30 ngày thẻ mới dùng được | …Xem… |
| 1. Khi chuẩn bị có thai | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …Xem… |
| 1. Khi chuẩn bị có thai | Chương 2, mục 2 | Không hút thuốc trong nhà và trên xe ô tô, cũng đừng để khách hút trong nhà | …Xem… |
| 1. Khi chuẩn bị có thai | Chương 5, mục 35 | Nhà có người sống nhờ thu nhập của bạn thì mua bảo hiểm tử kỳ cho người kiếm tiền trước, đừng mua cho con trước | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 2 | Biết có thai thì đi khám thai lần đầu trong 12 tuần đầu, xin sổ theo dõi sức khoẻ bà mẹ và trẻ em, rồi khám thai định kỳ bằng thẻ bảo hiểm y tế | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 3 | Ngay lần khám thai đầu tiên, xét nghiệm HIV, giang mai và viêm gan B; mẹ dương tính vẫn có cách chặn lây sang con | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 4 | Suốt thai kỳ không hút một điếu thuốc, không uống một ngụm rượu bia; người nhà cũng không hút thuốc trong nhà | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 5 | Có yếu tố nguy cơ cao bị tiền sản giật thì từ sau tuần thai thứ 12 uống aspirin liều thấp mỗi ngày theo đơn bác sĩ | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 6 | Từ tuần thai thứ 24 trở đi làm một lần xét nghiệm sàng lọc đái tháo đường thai kỳ, đừng ngại uống nước đường | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 34, mục 5 | Mang thai từ tuần 20 trở đi thì đừng tự uống thuốc giảm đau nhóm ibuprofen | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 7 | Thuộc lòng danh sách các dấu hiệu «phải đến viện ngay», áp dụng cả khi mang thai và trong 1 năm sau sinh | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 9 | Muốn đẻ không đau thì nói thẳng với bác sĩ; gây tê ngoài màng cứng không làm tăng nguy cơ phải mổ | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 10 | Không có chỉ định y khoa thì đừng tự xin mổ lấy thai, cũng đừng mổ để chọn ngày giờ đẹp | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 11 | Trước khi có thai thì kiểm tra thẻ bảo hiểm y tế còn hạn; chưa có thì mua sớm, vì người mua theo hộ gia đình lần đầu phải chờ 30 ngày thẻ mới dùng được | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 18, mục 3 | Biết điều này: chủ sử dụng lao động không được sa thải hay đơn phương chấm dứt hợp đồng vì bạn kết hôn, mang thai, nghỉ sinh hoặc đang nuôi con dưới 12 tháng | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 20, mục 11 | Đồ lớn cho trẻ xét theo thứ tự «mượn, mua lại đồ cũ, mua mới», đừng sắm đủ một lần; nệm thì mua mới, ghế ô tô trẻ em cũ phải kiểm tra kỹ rồi mới dùng | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 20, mục 10 | Mua bỉm (tã) không theo nhãn hiệu mà theo ba việc: vừa người con, thay đủ thường xuyên, mua thử gói nhỏ trước | …Xem… |
| 2. Sau khi có thai, trước khi  | Chương 27, mục 12 | Trước khi ra viện, nhận giấy chứng sinh của con và đọc lại từng chữ; nghĩ sẵn tên con, tên phải bằng tiếng Việt, không dùng số hay ký hiệu | …Xem… |
| 3. Khi nằm viện sinh | Chương 27, mục 8 | Vỡ ối thì nằm xuống tại chỗ, kê cao mông, gọi 115; đừng đi lại, đừng tắm | …Xem… |
| 3. Khi nằm viện sinh | Chương 20, mục 4 | Cho con bú mẹ trong giờ đầu sau sinh, chỉ bú mẹ hoàn toàn trong 6 tháng đầu, không cho uống cả nước; đủ 6 tháng thì cho ăn dặm và tiếp tục cho bú | …Xem… |
| 3. Khi nằm viện sinh | Chương 20, mục 2 | Tiêm mũi vắc xin viêm gan B đầu tiên cho trẻ trong vòng 24 giờ sau sinh; mẹ có HBsAg dương tính thì con được tiêm thêm huyết thanh kháng viêm gan B | …Xem… |
| 3. Khi nằm viện sinh | Chương 20, mục 7 | Đồng ý cho con tiêm vitamin K lúc mới sinh, trước khi ra viện hỏi lại xem đã tiêm chưa | …Xem… |
| 3. Khi nằm viện sinh | Chương 27, mục 13 | Đồng ý cho con lấy máu gót chân và đo thính lực để sàng lọc sơ sinh; từ 1/1/2027, mọi trẻ sơ sinh được Nhà nước hỗ trợ gói 5 bệnh cơ bản | …Xem… |
| 4. Trước khi ra viện | Chương 27, mục 12 | Trước khi ra viện, nhận giấy chứng sinh của con và đọc lại từng chữ; nghĩ sẵn tên con, tên phải bằng tiếng Việt, không dùng số hay ký hiệu | …Xem… |
| 4. Trước khi ra viện | Chương 27, mục 14 | Con sơ sinh phải khám hay nằm viện khi chưa có thẻ bảo hiểm y tế: đưa giấy chứng sinh (bản gốc hoặc bản chụp) để được hưởng bảo hiểm y tế, không cần đợi làm xong khai sinh | …Xem… |
| 4. Trước khi ra viện | Chương 1, mục 10 | Đi ô tô cùng trẻ dưới 10 tuổi thì cho trẻ ngồi ghế an toàn ở hàng sau, không bế trên tay | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 27, mục 15 | Trong 60 ngày kể từ ngày sinh, đăng ký khai sinh cho con; làm trực tuyến trên VNeID hoặc Cổng Dịch vụ công quốc gia thì cùng lúc được đăng ký thường trú và cấp thẻ bảo hiểm y tế | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 18, mục 2 | Đóng bảo hiểm xã hội bắt buộc đủ 6 tháng trước khi sinh thì mẹ được nghỉ sinh 6 tháng (con thứ hai 7 tháng) hưởng bằng mức lương bình quân đóng bảo hiểm; bố được nghỉ 5 đến 14 ngày làm việc | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 18, mục 1 | Khi tính chuyện có con, cộng trước các khoản Nhà nước hỗ trợ: giảm trừ thuế 6,2 triệu đồng mỗi tháng cho mỗi con, bảo hiểm y tế miễn phí đến 6 tuổi, miễn học phí trường công | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 20, mục 1 | Cho trẻ dưới 1 tuổi nằm ngửa khi ngủ, trên mặt phẳng cứng, ngủ chung phòng nhưng không chung giường với bố mẹ, trên giường không để đồ mềm | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 20, mục 5 | Pha sữa bột bằng nước từ 70 ℃ trở lên, nhất là cho trẻ sinh non, nhẹ cân và dưới 2 tháng tuổi; pha xong để nguội mới cho bú, bú thừa thì đổ đi | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 20, mục 8 | Trẻ dưới 3 tháng tuổi sốt từ 38 ℃ thì đưa đi viện ngay, không theo dõi ở nhà | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 20, mục 9 | Mệt đến đâu, tức đến đâu cũng không lắc mạnh trẻ nhỏ | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 27, mục 16 | Đừng bỏ các lần khám sau sinh trong 42 ngày đầu; mẹ buồn chán kéo dài, có ý nghĩ làm hại mình hay hại con thì nói ngay với nhân viên y tế | …Xem… |
| 5. Hai tháng đầu sau sinh | Chương 27, mục 7 | Thuộc lòng danh sách các dấu hiệu «phải đến viện ngay», áp dụng cả khi mang thai và trong 1 năm sau sinh | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 20, mục 3 | Đưa con tiêm đủ các vắc xin miễn phí trong Chương trình tiêm chủng mở rộng; lỡ lịch thì chỉ tiêm bù các mũi còn thiếu, không tiêm lại từ đầu | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 20, mục 4 | Cho con bú mẹ trong giờ đầu sau sinh, chỉ bú mẹ hoàn toàn trong 6 tháng đầu, không cho uống cả nước; đủ 6 tháng thì cho ăn dặm và tiếp tục cho bú | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 20, mục 6 | Không cho trẻ dưới 1 tuổi ăn mật ong, kể cả rơ lưỡi bằng mật ong | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 20, mục 12 | Trẻ bị chàm nặng hoặc dị ứng trứng: đừng tránh đậu phộng, cho ăn sớm theo hướng dẫn của bác sĩ, nhưng tuyệt đối không cho ăn hạt nguyên | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 34, mục 4 | Trẻ dưới 2 tuổi bị cảm thì đừng tự cho uống thuốc cảm phối hợp và thuốc ho | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 1, mục 11 | Nhà có trẻ nhỏ thì lắp chặn mở cửa sổ hoặc lưới, khung chắn ban công; khung chắn phải có cửa mở được từ bên trong để thoát khi cháy | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 30, mục 5 | Trẻ dưới 2 tuổi không ngồi xem màn hình, trẻ 2 đến 4 tuổi xem không quá 1 giờ mỗi ngày, trẻ đi học thì hạn chế giờ xem màn hình để giải trí | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 18, mục 3 | Biết điều này: chủ sử dụng lao động không được sa thải hay đơn phương chấm dứt hợp đồng vì bạn kết hôn, mang thai, nghỉ sinh hoặc đang nuôi con dưới 12 tháng | …Xem… |
| 6. Từ hai tháng đến khi con tr | Chương 5, mục 2 | Mỗi năm tự quyết toán thuế thu nhập cá nhân nếu bạn có khoản được giảm trừ mà nơi làm việc chưa tính | …Xem… |
