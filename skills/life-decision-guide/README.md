# Skill quyết định trong cuộc sống (life-decision-guide)

Skill này để trợ lý AI trả lời câu hỏi cụ thể theo «Cẩm nang sống ở Việt Nam»: có nên làm không, có đáng không, chọn cái nào, gặp chuyện thì làm gì trước, được nhận khoản tiền nào, làm vậy có phạm luật không.

Nó chỉ làm một việc: **tra các mục liên quan trong sách trước, rồi xếp thứ tự theo cách sách tính toán để trả lời**, mỗi ý ghi rõ lấy từ chương mấy, mục mấy. Không tra thấy thì nói không tra thấy, không tự bịa số theo trí nhớ.

Toàn bộ quy tắc nằm trong [SKILL.md](SKILL.md). Hai công cụ dùng chung một file này, không giữ hai bản.

## Cài vào Claude Code

Mở Claude Code trong kho này thì không cần cài, `.claude/skills/life-decision-guide/` đã trỏ tới bộ quy tắc này.

Muốn dùng ở bất kỳ thư mục nào thì chép vào thư mục skill cá nhân:

```bash
mkdir -p ~/.claude/skills/life-decision-guide && curl -fsSL -o ~/.claude/skills/life-decision-guide/SKILL.md "https://raw.githubusercontent.com/TranPhu1999/HowToLiveBetterInVietnam/main/skills/life-decision-guide/SKILL.md"
```

Sau đó hỏi thẳng «mỗi ngày đi làm mất hai tiếng có đáng không», «bạn nhờ tôi ký bảo lãnh vay tiền, có nên ký không» là skill tự chạy. Bạn cũng có thể nói rõ «dùng life-decision-guide để trả lời».

## Cài vào Codex

Mở Codex trong kho này thì không cần cài, file `AGENTS.md` ở thư mục gốc đã chỉ tới skill.

Muốn dùng ở bất kỳ thư mục nào thì chép vào thư mục skill cá nhân của Codex là `~/.agents/skills`:

```bash
mkdir -p ~/.agents/skills/life-decision-guide && curl -fsSL -o ~/.agents/skills/life-decision-guide/SKILL.md "https://raw.githubusercontent.com/TranPhu1999/HowToLiveBetterInVietnam/main/skills/life-decision-guide/SKILL.md"
```

Sau đó hỏi thẳng là skill tự chạy theo phần mô tả. Bạn cũng có thể gõ `$life-decision-guide` để gọi rõ. Lưu ý là `$`, không phải `/`. Codex bản mới gõ `/life-decision-guide` sẽ báo `Unrecognized command`. Không thấy skill thì khởi động lại Codex một lần.

Codex bản cũ chưa có skill, chỉ dùng được lời nhắc tuỳ chỉnh: đặt file vào `~/.codex/prompts/life-decision-guide.md`, rồi gọi bằng `/life-decision-guide`. Codex đã thông báo bỏ cách này ([openai/codex#10848](https://github.com/openai/codex/issues/10848)), bản mới hãy cài theo cách skill ở trên.

## Nội dung sách lấy từ đâu

Trên máy có kho này thì đọc `book/` trong kho. Không có thì tải về:

```bash
git clone --depth 1 https://github.com/TranPhu1999/HowToLiveBetterInVietnam.git "${TMPDIR:-/tmp}/hltb-vn"
```

Phần chữ của các chương khoảng 3 MB, clone nông một lần mất vài giây. Không có mạng thì nói thật là không lấy được, không dùng thứ khác thay cho nội dung sách.

## Đóng thành gói dùng offline

Muốn tải skill lên nơi khác, hoặc gửi cho người không vào được GitHub, chạy ở thư mục gốc của kho:

```bash
node tools/skill/build.mjs
```

Kết quả là `dist/life-decision-guide.zip`. Ngoài SKILL.md, gói còn có toàn bộ nội dung sách và một chỉ mục các mục `references/index.tsv`, cài xong không cần mạng. Trong file nén có thêm một lớp thư mục `life-decision-guide/`. Nơi tải lên yêu cầu SKILL.md nằm ngay ở gốc file nén thì thêm `--flat`.

Nội dung trong gói dừng ở lúc đóng gói. Sách sửa thì phải đóng gói lại.

## Lưu ý khi sửa

SKILL.md không giữ danh sách hay con số nào sẽ lệch theo nội dung sách. Danh sách chương thì đọc bảng «Cuốn sách này muốn trả lời câu hỏi gì» trong README. Cách tính mức hiệu quả trên chi phí thì đọc hai dòng `COST_W` và `e.ratio` trong `index.html`. Chỉ mục trong gói offline được tính lại mỗi lần đóng gói. Vì vậy thêm bớt chương hay đổi quy tắc chia mức đều không phải sửa thư mục này. Riêng các số khẩn cấp ở Bước 0 của SKILL.md lấy từ Chương 13, Chương 1, mục 25 và Chương 29, mục 11; các mục đó đổi số thì sửa theo.
