# cam-nang-song-vn-mcp

Máy chủ MCP cho «Cẩm nang sống ở Việt Nam». Nó cho Claude, Hermes và mọi agent hỗ trợ MCP tra 771 lời khuyên của sách. Mỗi lời khuyên ghi rõ phải bỏ ra gì, đổi lại được gì, mức bằng chứng và nguồn.

Máy chủ chạy trên máy bạn qua stdio và chỉ đọc. Nó không cần khoá API và không gửi câu hỏi của bạn đi đâu. Việc duy nhất nó làm trên mạng là tải file dữ liệu của sách.

## Cài

Cần Node.js 20 trở lên.

```bash
npx -y cam-nang-song-vn-mcp
```

Gói có trên npm: [cam-nang-song-vn-mcp](https://www.npmjs.com/package/cam-nang-song-vn-mcp). Lệnh trên tự tải bản mới nhất. Muốn chạy bản đang sửa trong kho thì cài từ file nén:

```bash
cd mcp && npm pack                     # tạo cam-nang-song-vn-mcp-<phiên bản>.tgz, kèm bản dữ liệu mới nhất
npm install -g ./cam-nang-song-vn-mcp-0.1.0.tgz
```

## Cấu hình

Claude Code:

```bash
claude mcp add cam-nang-song-vn -- npx -y cam-nang-song-vn-mcp
```

Claude Desktop, Cursor và các ứng dụng dùng file JSON:

```json
{
  "mcpServers": {
    "cam-nang-song-vn": { "command": "npx", "args": ["-y", "cam-nang-song-vn-mcp"] }
  }
}
```

Hermes Agent:

```bash
hermes mcp add cam_nang_song_vn --command npx --args -y cam-nang-song-vn-mcp
hermes mcp test cam_nang_song_vn       # in ra 5 công cụ là được
```

Lệnh trên ghi vào `~/.hermes/config.yaml` mục `mcp_servers`. Sau đó gõ `/reload-mcp` trong phiên chat, hoặc khởi động lại gateway.

## Công cụ

| Công cụ | Dùng khi | Tham số |
|---|---|---|
| `search_entries` | Tìm lời khuyên theo từ khoá, gõ có dấu hay không dấu đều được | `query`, `chapter`, `grade` (A, B, C), `metric` (longevity, money, time, freedom), `value_tier` (very_high, high, normal), `audience` (pregnancy, infant, child, elderly_care, age_35, age_60, female), `exclude_disputed`, `limit` |
| `get_entry` | Lấy đủ một mục: chi phí, lợi ích, nguồn, ghi chú | `ref`: mã mục (`zb3u4t`), «Chương 4, mục 4», «4.4» hoặc link `#m-…` |
| `list_chapters` | Xem 35 chương và số mục của từng chương | không có |
| `get_updates` | Xem mục mới thêm hoặc mới sửa | `since` (YYYY-MM-DD), `limit` |
| `emergency` | Gặp tình huống khẩn cấp: trả các số 115, 113, 114, 111 và các mục sơ cứu liên quan | `situation` |

Tìm kiếm khớp theo chữ, không hiểu từ đồng nghĩa. Không ra kết quả thì đổi cách nói, ví dụ «đau ngực» thay cho «nhồi máu cơ tim».

Máy chủ gửi kèm hướng dẫn cho agent. Gặp tình huống khẩn cấp thì đưa số điện thoại trước. Khi trả lời thì ghi chương, mục, mã và link. Nói rõ mức bằng chứng và các tranh cãi. Sách không có thì nói không có, không tự bịa.

## Dữ liệu lấy từ đâu

Máy chủ thử lần lượt:

1. Tải `https://meotomo.com/howtolivebetterinvietnam/data/entries.json`. Nó gửi kèm ETag, nên khi sách chưa đổi thì không phải tải lại cả file.
2. Bản đã lưu trong `~/.cache/cam-nang-song-vn-mcp/`, nếu chưa quá 12 giờ.
3. Bản đã lưu cũ hơn, khi không có mạng.
4. Bản dữ liệu đóng sẵn trong gói, chụp lúc đóng gói.

Biến môi trường:

| Biến | Ý nghĩa | Mặc định |
|---|---|---|
| `CAM_NANG_DATA_URL` | Nơi lấy dữ liệu, link http(s) hoặc đường dẫn file trên máy | link ở bước 1 |
| `CAM_NANG_TTL_HOURS` | Sau bao nhiêu giờ thì tải lại | 12 |
| `CAM_NANG_CACHE_DIR` | Thư mục lưu bản tải về | `~/.cache/cam-nang-song-vn-mcp` |
| `CAM_NANG_OFFLINE` | Đặt `1` để không bao giờ lên mạng | trống |

## Mã mục

Mỗi mục có một mã 6 ký tự, ví dụ `zb3u4t`. Mã này không đổi khi sách thêm hay xoá mục. Còn «Chương 4, mục 4» thì có thể bị dồn số. Agent nên lưu mã. Link cố định có dạng `https://meotomo.com/howtolivebetterinvietnam/#m-zb3u4t`.

## Phát triển

```bash
cd mcp
npm ci
node ../tools/agent/build.mjs --snapshot   # tạo data/entries.json từ book/
npm test                                   # chạy máy chủ thật qua stdio, gọi đủ 5 công cụ
```

## Giấy phép

Mã nguồn dùng giấy phép MIT. Nội dung sách dùng giấy phép CC BY 4.0. Khi trích lại, ghi nguồn «Cẩm nang sống ở Việt Nam» kèm link tới mục.

Sách chỉ để tham khảo, không thay cho bác sĩ, luật sư hay cơ quan nhà nước. Gặp nguy hiểm thì gọi 115 (cấp cứu), 113 (công an), 114 (cứu hoả).
