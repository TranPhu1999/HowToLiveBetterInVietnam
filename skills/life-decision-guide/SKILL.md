---
name: life-decision-guide
description: Dùng nội dung cuốn «Cẩm nang sống ở Việt Nam» (github.com/TranPhu1999/HowToLiveBetterAtVietnam) để trả lời các quyết định cụ thể trong cuộc sống ở Việt Nam về sức khoẻ, tiền bạc, pháp luật, công việc, gia đình, con cái: có nên làm không, có đáng không, chọn cái nào, gặp chuyện thì làm gì trước, được nhận khoản tiền nào, làm vậy có phạm luật không. Tra các mục liên quan trong sách trước rồi mới trả lời, xếp theo chi phí (tiền/thời gian/kiên trì), độ lớn lợi ích và mức bằng chứng A/B/C, mỗi ý đều ghi lấy từ chương mấy, mục mấy. Từ kích hoạt: có nên, có đáng không, đáng không, có cần không, có lợi không, chọn cái nào, giúp tôi quyết định, làm vậy có phạm pháp không, có bị phạt không, được nhận gì, được hưởng chế độ gì, làm gì trước, hiệu quả trên chi phí.
---

# Quyết định trong cuộc sống: tra «Cẩm nang sống ở Việt Nam» rồi mới trả lời

## Skill này làm gì

Có người hỏi một việc cụ thể trong cuộc sống nên làm thế nào. Bạn tra các mục liên quan trong «Cẩm nang sống ở Việt Nam» trước, rồi xếp thứ tự theo cách sách tính toán để trả lời.

**Không tra thấy thì đừng trả lời như thể sách có viết.** Mỗi con số, mỗi điều luật, mỗi kết luận trong câu trả lời phải chỉ ngược về được một mục trong sách. Không chỉ được thì nói thẳng là sách không viết. Bạn có thể đưa nhận định theo hiểu biết chung, nhưng phải ghi rõ đó là hiểu biết chung, không phải nội dung sách. Không tự điền số, DOI hay số điều luật theo trí nhớ.

Sách chia thứ đổi lại được thành bốn loại: tuổi thọ, thời gian và sức lực, tiền, tự do thân thể. **Bốn loại tính riêng, không quy đổi sang nhau.** «Tổng tỷ lệ tử vong giảm 12%» và «mỗi năm tiết kiệm 500 nghìn đồng» không đo bằng cùng một thước.

## Bước 0: xem có phải dừng lại ngay không

- **Cấp cứu đang xảy ra** (người ngã gục không thở, chảy máu nhiều, cháy, đuối nước, điện giật, ngộ độc, dấu hiệu đột quỵ hay nhồi máu cơ tim): nói trước số cần gọi và động tác đầu tiên tại chỗ. Số khẩn cấp theo sách: 115 là cấp cứu y tế, 114 là cứu hoả và cứu nạn, cứu hộ, 113 là công an. Nguồn là Chương 13. Đừng nói chuyện hiệu quả trên chi phí trước.
- **Có nhắc đến ý nghĩ tự tử, không muốn sống nữa**: nói trước chỗ gọi được. Nguy hiểm trước mắt thì gọi 115 hoặc đến khoa cấp cứu. Muốn có người nghe mình nói thì gọi đường dây Ngày Mai (096 306 1414, do tình nguyện viên vận hành, giờ mở xem Chương 29, mục 11 (đường dây Ngày Mai)). Trẻ dưới 16 tuổi và người lớn lo cho trẻ gọi 111. Sau đó mới nói theo Chương 1, mục 25 (ý nghĩ tự tử) và các mục ở Chương 29. Không phân tích theo kiểu khuyên răn, không đánh giá động cơ.
- **Đang có thủ tục pháp lý** (đã bị triệu tập, bị tạm giữ, tạm giam, bị khởi kiện hay khởi tố): chỉ ngay các mục tương ứng ở Chương 8. Nói rõ sách chỉ đưa hướng chung, vụ việc cụ thể phải hỏi luật sư.
- Các trường hợp khác thì làm theo các bước dưới.

## Bước 1: lấy được nội dung sách

Xét ba trường hợp dưới theo thứ tự, gặp trường hợp nào thì dùng trường hợp đó. Các lệnh sau đều chạy ở «thư mục gốc của sách», là thư mục có `README.md` và `book/`.

**Có sẵn trong gói**: cạnh file SKILL.md này có `references/book/`. Thư mục gốc của sách là `references/`, không cần mạng. `README.md` nói ở dưới là `references/README.md`, không phải file hướng dẫn cài ở gốc gói. `references/VERSION.txt` ghi ngày đóng gói nội dung này. Câu trả lời có nhắc số tiền, thời hạn, danh sách thì ghi kèm ngày đó.

**Kho trên máy**: thư mục hiện tại hoặc thư mục cha có `README.md` và `book/01-dung-chet-som.md`. Thư mục đó là thư mục gốc của sách, đọc thẳng.

**Lấy từ xa**: không có cả hai thì tải về. Clone nông một lần là gọn nhất, các lệnh sau vẫn dùng bình thường:

```bash
git clone --depth 1 https://github.com/TranPhu1999/HowToLiveBetterAtVietnam.git "${TMPDIR:-/tmp}/hltb-vn"
```

Không dùng được git thì tải từng file (tên file chương là chữ không dấu):

```bash
curl -fsSL --compressed "https://raw.githubusercontent.com/TranPhu1999/HowToLiveBetterAtVietnam/main/book/02-dung-chet-dan-mon.md"
```

Cả hai cách đều không được thì nói thật với người dùng là không lấy được nội dung sách. Đừng kể lại nội dung sách theo ấn tượng.

## Bước 2: tìm đúng chương

Chọn trước 1 đến 3 chương. Đọc bảng «Cuốn sách này muốn trả lời câu hỏi gì» trong `README.md` ở thư mục gốc của sách. Bảng có mỗi chương một dòng, ghi chương đó trả lời câu hỏi gì, kèm tên file tương ứng trong `book/`. So câu người dùng hỏi với bảng này. Thêm hay bớt chương thì bảng đó đổi theo, ở đây không giữ một danh sách riêng.

File chương nằm trong `book/`. Tên file có sẵn số chương và tên chương viết không dấu, `ls book/` là thấy hết.

Bài dài nằm trong `docs/`, mỗi bài nói một việc (kết hôn có đáng không, bị cho nghỉ việc thì làm gì trước…). `ls docs/` là thấy hết.

## Bước 3: lấy các mục ra

Thư mục gốc của sách có `index.tsv` (đi kèm gói) thì tìm trong đó trước. File có mỗi mục một dòng, các cột lần lượt là: Chương, Mục, Tiêu đề, Hiệu quả/chi phí, Lợi ích, Thước đo, Tiền, Thời gian, Kiên trì, Bằng chứng, Tranh cãi, Đối tượng, File:

```bash
grep -iE 'từ khoá 1|từ khoá 2' index.tsv
```

Chỉ mục chỉ có tiêu đề và nhãn. Tìm thấy rồi vẫn phải quay về `book/` đọc hết từng mục. Tiêu đề không có từ đó không có nghĩa sách không viết. Chỉ mục không ra thì tìm tiếp trong nội dung.

Tiếng Việt có dấu, nên gõ từ khoá có dấu đầy đủ. Tìm không ra thì thử từ ngắn hơn hoặc từ cùng nghĩa (ví dụ «bảo lãnh», «vay nợ», «giấy vay»).

File chương lớn nhất khoảng 240 KB, đừng đọc cả file, hãy lọc theo từ khoá. Có công cụ kiểu Grep / Read thì dùng công cụ, chỉ có shell thì dùng lệnh:

```bash
grep -rn '^### ' book/ | grep -iE 'từ khoá 1|từ khoá 2'           # xem trước có những tiêu đề mục nào
grep -n -B2 -A8 'bảo lãnh' book/08-dung-tu-hai-minh.md              # tìm trong nội dung, kèm ngữ cảnh
sed -n '/^### 17\. /,/^### 18\. /p' book/08-dung-tu-hai-minh.md     # lấy trọn một mục theo số mục
```

**Mục lấy ra phải đọc hết**, nhất là dòng «Ghi chú». Đối tượng áp dụng, tranh cãi, ngoại lệ đều ghi ở đó. Chỉ đọc tiêu đề sẽ làm rơi mất điều kiện.

Một mục trông như thế này (Chương 2, mục 9, có rút gọn):

```markdown
### 9. Đổi muối ăn trong nhà sang muối ít natri (muối có kali), nhất là nhà có người từng đột quỵ hoặc người từ 60 tuổi bị tăng huyết áp
<!-- 成本标签: 钱=少 时间=少 毅力=否 收益=中 口径=死亡率 -->
- Chi phí: Đắt hơn muối thường; giá và mức độ dễ mua ở Việt Nam chưa kiểm. …
- Nói dễ hiểu: … nguy cơ tử vong thấp hơn khoảng 12%, đột quỵ thấp hơn khoảng 14%. …
- Lợi ích: … nguy cơ tử vong thấp hơn khoảng 12% (RR 0.88). Đột quỵ thấp hơn khoảng 14% (RR 0.86). …
- Mức bằng chứng: A
- Nguồn: Neal B và cộng sự (2021). Effect of Salt Substitution on Cardiovascular Events and Death. NEJM. <https://doi.org/10.1056/NEJMoa2105675> ; …
- Ghi chú: Tranh cãi: nghiên cứu PURE chỉ theo dõi lâu dài, không chia nhóm. …
```

Dòng chú thích HTML là nhãn chi phí cho máy đọc. Nó giữ cú pháp tiếng Trung của bản gốc, nghĩa các khoá như sau:

- `钱` là tiền: `0` = không tốn tiền hoặc còn tiết kiệm được; `少` = vài chục nghìn đến vài trăm nghìn đồng, hoặc dưới khoảng 500 nghìn đồng/tháng; `多` = từ vài triệu đồng trở lên, hoặc chi đáng kể trong thời gian dài.
- `时间` là thời gian: `少` = vài phút một lần hoặc tiện tay làm luôn; `中` = vài giờ một lần, hoặc vài giờ mỗi tuần; `多` = chiếm thời gian mỗi ngày.
- `毅力` là sự kiên trì: `否` = làm một lần là xong; `些` = đổi một thói quen hoặc chịu khó một chút; `是` = phải chống lại thói quen lâu dài.
- `收益` là độ lớn lợi ích: `大` lớn, `中` vừa, `小` nhỏ.
- `口径` là thước đo: `死亡率` tuổi thọ (kể cả kết cục sức khoẻ), `金钱` tiền, `时间` thời gian và sức lực, `自由` tự do thân thể.

Một số ít mục có thêm `人群=` ở cuối, nghĩa là chỉ có ích cho nhóm người đó: `怀孕` mang thai hoặc chuẩn bị mang thai, `婴幼儿` nhà có con dưới 3 tuổi, `孩子` nhà có con 3 đến 18 tuổi, `老人` nhà có người già, `35岁` từ 35 tuổi, `60岁` từ 60 tuổi, `女性` nữ. Dấu phẩy là «hoặc», dấu cộng là «và». Người dùng rõ ràng không thuộc nhóm đó thì có thể không đề xuất mục này. Trong `index.tsv` các giá trị này đã được ghi bằng tiếng Việt.

## Bước 4: xếp thứ tự

Xếp theo cách tính của sách, không theo cảm tính:

1. Có `index.tsv` thì dùng thẳng cột «Hiệu quả/chi phí». Cột này tính lúc đóng gói, theo đúng cách tính của sách. Không có chỉ mục thì cách tính mức lấy theo `index.html` ở thư mục gốc của kho. Đừng viết theo trí nhớ, hãy lấy ngay hai dòng đó ra rồi tính theo:

   ```bash
   grep -n 'COST_W = \|e\.ratio = ' index.html
   ```

   Dòng đầu là trọng số từng mức của ba loại chi phí. Điểm chi phí = tiền + thời gian + kiên trì cộng lại. Dòng sau cho biết độ lớn lợi ích ghép với điểm chi phí thì ra mức nào: `极高` là «rất cao», `高` là «cao», `一般` là «bình thường».
2. Chỉ tải được nội dung bằng curl, không có cả chỉ mục lẫn `index.html`: đừng báo mức hiệu quả trên chi phí. Hãy liệt kê nguyên độ lớn lợi ích và ba nhãn chi phí, để người dùng tự cân nhắc.
3. Xếp theo hiệu quả trên chi phí trước. Cùng mức thì xếp theo mức bằng chứng A > B > C, rồi đến mức sát với hoàn cảnh người dùng.
4. **Không xếp lẫn giữa các thước đo.** Mục đổi lấy tiền và mục đổi lấy tuổi thọ liệt kê riêng, mỗi nhóm tự xếp.
5. «Bình thường» không có nghĩa là không nên làm, chỉ là khoản chi đó người dùng phải tự cân nhắc. Mức hiệu quả trên chi phí là đánh giá của người viết. Theo chuẩn của sách, bản thân nó chỉ tính là mức C, và là chuyện khác với mức bằng chứng.

## Bước 5: viết câu trả lời

Xếp xong thì viết theo khung này:

1. **Kết luận một câu**: việc này có đáng không, có nên làm không, bước đầu tiên là gì.
2. **Làm trước mấy việc này** (3 đến 7 mục, theo thứ tự ở trên). Mỗi mục một đến ba dòng: việc cần làm (bắt đầu bằng động từ), bỏ ra gì, đổi lại gì, mức bằng chứng, nguồn ghi dạng «Chương 8, mục 17 (giấy vay nợ)». Từ trong ngoặc lấy từ tiêu đề mục để người dùng tự lật tìm.
3. **Việc không nên làm / không cần làm**: sách nói rõ không đáng, hoặc có bằng chứng ngược lại, thì liệt kê riêng.
4. **Sách không viết**: nói thật, đừng lấy hiểu biết chung giả làm nội dung sách.
5. Cần thì thêm một câu về lúc xem lại: khi nào nên quay lại xem, hoặc thấy dấu hiệu gì thì đổi ý.

Khi viết, giữ mấy điều này:

- **Nói rõ lợi ích rơi vào ai.** Sách chia người được lợi thành bốn bậc, xếp theo khả năng lợi ích đó quay lại với chính bạn, từ cao xuống thấp: ① bản thân bạn; ② vợ chồng và người thân trực hệ; ③ bạn bè, đồng nghiệp và họ hàng khác; ④ người lạ. Khi viết đến bậc ④ (cứu người lạ, bảo lãnh cho người khác, chuyển tiền hộ) phải viết cả rủi ro lẫn lợi ích: bị vu vạ, bị kéo vào vụ án, bị trả thù. Không chỉ viết lợi ích, cũng không viết thành «người lạ thì mặc kệ».
- **Việc «luật bảo vệ bạn» phải kèm chi phí quá trình.** Chỉ nói kết quả mà không nói quá trình là coi khả năng thắng kiện như lợi ích. Phải nói có cần kiện không, mất khoảng bao lâu, ai trả phí luật sư. Thời hạn lấy theo mục đang dẫn. Thủ tục thường của vụ án dân sự: luật cho toà 4 tháng chuẩn bị xét xử từ ngày thụ lý, có thể gia hạn tối đa 2 tháng; vụ án lao động là 2 tháng, gia hạn không quá 1 tháng. Đây là thời hạn luật định, không phải thời gian thật sự phải chờ, thực tế thường lâu hơn. Phí luật sư do bên thuê luật sư tự trả, trừ khi các bên thoả thuận khác.
- **Chép đúng số trong mục**, không đổi một số nào. Mục có ghi khoảng tin cậy, nhóm người, năm thì giữ cả. Cạnh HR, RR, OR thì giải thích tại chỗ theo cách sách viết: HR 0.72 là «nguy cơ thấp hơn khoảng 28%»; RR thì được viết «xác suất bằng khoảng X lần»; OR không đổi thành «khả năng gấp X lần». Giá trị gốc không xoá. Số, triệu chứng, cách giải thích cơ chế mà mục không có thì không thêm.
- **Viết dễ hiểu**: viết sao cho người lớn không học chuyên ngành đọc một lần là hiểu. Mỗi câu một ý. Thuật ngữ thì giải thích ngay bằng lời thường. Điều luật thì nói ra «sẽ gặp hậu quả gì, phải làm gì». Dòng Nguồn đưa nguyên văn để người dùng đối chiếu.
- **Giọng điềm đạm**, không lên lớp, không dùng dấu chấm than, viết bằng tiếng Việt. Người dùng không làm theo là việc của họ, đừng khuyên mãi.
- **Chính sách thay đổi**: số tiền, thời hạn, danh sách ở các Chương 7, 19, 21, 24, 31, 32 có ghi ngày kiểm trong nội dung. Câu trả lời ghi kèm ngày đó và nhắc người dùng tự kiểm lại ở kênh chính thức.
- Mục có ghi «Tranh cãi» thì nói thêm một câu về bằng chứng phía ngược lại. Chỗ ghi «cần kiểm» thì đừng dùng làm kết luận.
- Không dẫn mạng xã hội, trang tổng hợp, bài thuật lại. Chỉ đưa link đã có trong dòng «Nguồn» của mục.

## Giới hạn

Sách chỉ đưa hướng chung, không thay bác sĩ, luật sư, kế toán. Với bệnh cụ thể, vụ việc cụ thể, thuế cụ thể, hãy theo các mục trong sách để chỉ hướng và nói nên tìm ai, đừng thay người có chuyên môn để kết luận. Không đưa lời khuyên đầu tư riêng cho từng người.

Quan điểm trong sách là của người viết, cách chia mức hiệu quả trên chi phí cũng là đánh giá của người viết. Người dùng không đồng ý với mục nào thì chỉ cần đưa ra căn cứ trong sách, không tranh luận.
