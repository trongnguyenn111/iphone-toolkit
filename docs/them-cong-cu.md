# Hướng dẫn thêm công cụ vào danh mục

Tài liệu này quy định cấu trúc dữ liệu chuẩn theo `data/schema.json` và quy tắc kiểm chứng bắt buộc khi bổ sung công cụ mới cho dự án **iPhone Toolkit Việt Nam**.

## Vị trí và cấu trúc tệp dữ liệu

- **Tệp lược đồ chuẩn (`data/schema.json`):** Định nghĩa JSON Schema (Draft 2020-12) ràng buộc chặt chẽ cấu trúc cấp gốc và toàn bộ trường dữ liệu của từng công cụ (`additionalProperties: false`).
- **Tệp dữ liệu chính thức (`data/tools.json`):** Cấp gốc của tệp là một đối tượng JSON gồm **3 trường bắt buộc**:
  - `version`: số nguyên (`integer`, tối thiểu `1`) thể hiện phiên bản cấu trúc dữ liệu.
  - `updated_at`: chuỗi ngày cập nhật danh mục theo định dạng `YYYY-MM-DD`.
  - `tools`: mảng chứa các đối tượng công cụ (tối thiểu 40 mục theo schema), trong đó **mỗi công cụ phải có đúng 14 trường bắt buộc**, không thừa và không thiếu trường nào.
  - Ngoài 3 trường bắt buộc trên, cấp gốc của `data/tools.json` có thể khai báo thêm trường tùy chọn `"$schema": "./schema.json"` để trỏ tới tệp lược đồ.
- **Tệp dữ liệu mẫu dự phòng (`data/tools.sample.json`):** Đây là tệp dữ liệu mẫu dự phòng cũ có cấu trúc `{ "is_sample": true, "notice_vi": "...", "tools": [ ... ] }` với mọi mục đặt `verified: false`, chỉ dùng làm nguồn dự phòng (fallback) để giao diện minh họa khi không nạp được `data/tools.json`. Lưu ý tệp mẫu này vẫn giữ định dạng cũ, **không tuân thủ schema 14 trường hiện hành và tuyệt đối không dùng làm mẫu để sao chép** khi đóng góp vào `data/tools.json`.

## Bảng cấu trúc 14 trường dữ liệu của mỗi công cụ (Schema)

Mỗi đối tượng công cụ nằm trong mảng `tools` của `data/tools.json` bắt buộc có **đúng 14 trường** dưới đây (`additionalProperties: false`):

| Tên trường | Kiểu dữ liệu | Bắt buộc | Ý nghĩa | Quy tắc điền và kiểm chứng |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Có | Chuỗi định danh (slug) duy nhất của công cụ trong danh mục. | Phải khớp biểu thức `^[a-z0-9]+(-[a-z0-9]+)*$` (chỉ dùng chữ thường không dấu `a-z`, chữ số `0-9` và dấu gạch ngang đơn `-`, không khoảng trắng). Không trùng với bất kỳ `id` nào đã có trong `tools`. |
| `name` | `string` | Có | Tên gọi chính thức của công cụ. | Chuỗi không rỗng; ghi đúng tên gốc do tác giả hoặc nhóm phát triển công bố trong kho mã nguồn chính thức, không chèn thêm khẩu hiệu hay từ khóa quảng cáo. |
| `category` | `string` (enum) | Có | Mã phân nhóm chức năng (slug) của công cụ. | Bắt buộc chọn **đúng 1 trong 8 slug chuẩn**: `sideload`, `customize`, `emulator`, `media`, `files`, `productivity`, `safety`, `developer` (xem bảng ánh xạ tiếng Việt bên dưới). Tuyệt đối không ghi tên nhóm bằng tiếng Việt tự do. |
| `description_vi` | `string` | Có | Mô tả ngắn gọn bằng tiếng Việt về công dụng của công cụ. | Chuỗi không rỗng; viết tiếng Việt có dấu rõ ràng, khách quan, đúng chức năng thực tế, không phóng đại hay bịa đặt tính năng/số liệu. Nếu mục chưa xác minh thì ghi rõ trạng thái chưa xác minh. |
| `github_url` | `string` (URI) | Có | Đường dẫn tới kho mã nguồn GitHub chính thức của dự án. | Bắt buộc bắt đầu bằng `https://github.com/` (`^https://github\.com/.+`) và trỏ trực tiếp tới repo chính thức của tác giả/nhóm phát triển gốc; không dùng link rút gọn, chuyển hướng hay bản fork không chính thức. |
| `homepage` | `string \| null` | Có | Đường dẫn tới trang chủ riêng chính thức của dự án. | Điền URL đầy đủ hợp lệ (ví dụ `https://...`) nếu dự án có trang chủ riêng; bắt buộc đặt `null` khi không có hoặc chưa rõ trang chủ (tuyệt đối **không** dùng chuỗi rỗng `""`). |
| `ios_min` | `string \| null` | Có | Phiên bản iOS tối thiểu mà công cụ hỗ trợ. | Chỉ điền chuỗi dạng `"x.y"` khớp `^[0-9]+\.[0-9]+$` (ví dụ `"16.0"`, `"17.4"`) khi tài liệu, ghi chú phát hành hoặc cấu hình chính thức công bố rõ. Khi chưa rõ hoặc không công bố, bắt buộc đặt `null` (tuyệt đối **không** ghi `"Chưa xác minh"`). |
| `iphone11` | `boolean \| null` | Có | Khả năng tương thích với dòng máy iPhone 11. | Chỉ đặt `true` khi có bằng chứng xác thực hỗ trợ iPhone 11; chỉ đặt `false` khi có bằng chứng xác thực **không** hỗ trợ iPhone 11; khi chưa rõ hoặc chưa có bằng chứng kiểm chứng cụ thể, bắt buộc đặt `null` (tuyệt đối **không** mặc định đặt `false`). |
| `license` | `string \| null` | Có | Giấy phép mã nguồn của công cụ. | Kiểm tra trực tiếp tệp `LICENSE`/`COPYING` trong repo gốc và ghi mã/tên giấy phép chuẩn (ví dụ `"MIT"`, `"GPL-3.0"`, `"AGPL-3.0"`, `"Apache-2.0"`, hoặc kèm ghi chú đối chiếu ngắn trong ngoặc đơn như `"MIT (LICENSE trong repo; GitHub API trả NOASSERTION)"`). Schema cho phép `string` hoặc `null`, nhưng dự án chỉ chấp nhận công cụ xác minh được giấy phép hợp lệ. |
| `last_updated` | `string` (`date`) | Có | Ngày cập nhật hoặc ngày kiểm chứng dữ liệu gần nhất. | Bắt buộc dùng định dạng ngày chuẩn `YYYY-MM-DD` khớp `^\d{4}-\d{2}-\d{2}$` (ví dụ `"2026-12-21"`). Tuyệt đối **không** ghi chuỗi `"Chưa xác minh"`. |
| `install_method_vi` | `string` | Có | Hướng dẫn tóm tắt phương thức cài đặt/sử dụng chính thức bằng tiếng Việt. | Chuỗi không rỗng; tóm tắt ngắn gọn bằng tiếng Việt có dấu cách cài đặt hoặc sử dụng theo tài liệu chính thức (ví dụ: sideload IPA từ GitHub Releases bằng AltStore/SideStore với Apple ID của chính mình, tự biên dịch, hoặc tự host). |
| `risk_vi` | `string` | Có | Rủi ro, giới hạn thực tế và lưu ý an toàn bằng tiếng Việt. | Chuỗi không rỗng; nêu trung thực giới hạn và rủi ro thực tế (ví dụ: chữ ký Apple ID miễn phí hết hạn sau 7 ngày và giới hạn tối đa 3 ứng dụng, yêu cầu tệp pairing/JIT, trạng thái repo đã `archived`, hoặc cảnh báo sao lưu dữ liệu). |
| `verified` | `boolean` | Có | Trạng thái đánh dấu mục dữ liệu đã được kiểm chứng trực tiếp hay chưa. | Chỉ đặt `true` sau khi đã kiểm chứng trực tiếp đầy đủ thông tin từ nguồn chính thức; đặt `false` nếu chưa kiểm chứng hoàn tất. |
| `source_note` | `string` | Có | Ghi chú nguồn và cách thức kiểm chứng thực tế. | Bắt buộc là chuỗi không rỗng (`minLength: 1`) ghi rõ nguồn, phương thức và ngày kiểm chứng (ví dụ: `"Kiểm chứng qua github_repos_api ngày 2026-12-21."`, kèm nguồn trích `ios_min` từ README hoặc ghi chú đổi tên/lưu trữ repo nếu có). |

## Bảng ánh xạ `category` slug sang nhãn tiếng Việt

Trong `data/tools.json`, trường `category` luôn lưu giá trị slug tiếng Anh viết thường để đảm bảo lọc dữ liệu nhất quán. Giao diện ứng dụng (`assets/app.js`) tự động ánh xạ 8 slug này sang nhãn tiếng Việt tương ứng:

| Slug `category` (ghi trong JSON) | Nhãn hiển thị tiếng Việt | Nhóm công cụ tương ứng |
| :--- | :--- | :--- |
| `sideload` | Sideload & cài đặt | Công cụ tự ký, cài đặt IPA, nguồn kho AltStore/SideStore, gỡ lỗi và bật JIT |
| `customize` | Tùy biến | Công cụ tinh chỉnh giao diện, cấu hình hệ thống không cần jailbreak |
| `emulator` | Giả lập | Trình giả lập máy chơi game, máy ảo và môi trường dòng lệnh (terminal/shell) |
| `media` | Đa phương tiện | Ứng dụng nghe nhạc, xem anime/video, podcast, đọc tin RSS và truyện tranh |
| `files` | Tệp tin | Lưu trữ đám mây, truyền tệp nội bộ, quản lý tải xuống, điều khiển từ xa, xử lý PDF |
| `productivity` | Năng suất | Ghi chú, quản lý công việc/tri thức, theo dõi tập luyện/thói quen, ứng dụng AI cục bộ |
| `safety` | An toàn | Trình quản lý mật khẩu, nhắn tin riêng tư, chặn quảng cáo/DNS, thông báo đẩy tự host |
| `developer` | Lập trình | Công cụ biên dịch, đóng gói, tự động hóa phát hành và danh sách mã nguồn mở iOS |

## Ví dụ cấu trúc JSON minh họa

> **Lưu ý:** Đoạn JSON dưới đây **chỉ là ví dụ minh họa cấu trúc cấp gốc và đủ 14 trường của một phần tử công cụ**, hoàn toàn **không phải công cụ thật** (`"verified": false`, repo giả định trên `github.com`). Khi đóng góp thực tế vào `data/tools.json`, bạn chỉ thêm đối tượng công cụ mới vào mảng `tools` sẵn có và cập nhật trường `updated_at` ở cấp gốc.

```json
{
  "$schema": "./schema.json",
  "version": 1,
  "updated_at": "2026-12-21",
  "tools": [
    {
      "id": "cong-cu-mau-minh-hoa",
      "name": "Example Open Tool",
      "category": "sideload",
      "description_vi": "[Ví dụ minh họa - chưa xác minh] Đối tượng mẫu dùng để minh họa đầy đủ 14 trường bắt buộc trong mảng tools, hoàn toàn không phải công cụ thật.",
      "github_url": "https://github.com/example-org/example-open-tool",
      "homepage": null,
      "ios_min": null,
      "iphone11": null,
      "license": "MIT",
      "last_updated": "2026-12-21",
      "install_method_vi": "Ví dụ minh họa: tải bản phát hành chính thức từ GitHub Releases của tác giả và tự ký IPA bằng Apple ID cá nhân của chính mình.",
      "risk_vi": "Ví dụ minh họa cấu trúc schema, không phải công cụ thật và chưa xác minh. Với ứng dụng sideload bằng Apple ID miễn phí, chữ ký hết hạn sau 7 ngày và giới hạn tối đa 3 ứng dụng hoạt động cùng lúc.",
      "verified": false,
      "source_note": "Ví dụ minh họa cấu trúc dữ liệu 14 trường theo data/schema.json (không phải công cụ thật, chưa kiểm chứng)."
    }
  ]
}
```

## Quy tắc kiểm chứng trước khi thêm

Trước khi mở Pull Request cập nhật `data/tools.json`, người đóng góp cần thực hiện đầy đủ các bước kiểm chứng sau:

1. **Mở kho mã nguồn GitHub chính thức:** Truy cập trực tiếp `github_url` (bắt buộc dạng `https://github.com/...`) để xác nhận mã nguồn công khai minh bạch và thuộc quản lý của tác giả hoặc nhóm phát triển gốc.
2. **Đọc tệp `LICENSE` trong repo gốc:** Mở trực tiếp tệp `LICENSE` (hoặc `COPYING`) để đối chiếu và ghi chính xác thông tin giấy phép vào `license` (có thể ghi chú ngắn trong ngoặc đơn nếu GitHub API trả `NOASSERTION` khác với tệp giấy phép thực tế trong repo).
3. **Điền đúng quy ước `null` và định dạng ngày/phiên bản:**
   - Đặt `homepage` là `null` nếu không có hoặc chưa rõ trang chủ riêng (không dùng `""`).
   - Chỉ điền `ios_min` dạng `"x.y"` (ví dụ `"17.4"`) khi nguồn chính thức nêu rõ; nếu chưa rõ phải đặt `null` (không ghi `"Chưa xác minh"`).
   - Chỉ đặt `iphone11` là `true` (có bằng chứng hỗ trợ) hoặc `false` (có bằng chứng không hỗ trợ); nếu chưa rõ/chưa có bằng chứng phải đặt `null` (không mặc định `false`).
   - Điền `last_updated` và `updated_at` đúng định dạng ngày `YYYY-MM-DD` (không ghi `"Chưa xác minh"`).
4. **Ghi rõ `source_note` và `verified`:** Điền chuỗi không rỗng vào `source_note` nêu rõ nguồn, cách kiểm chứng và ngày thực hiện (kèm nguồn trích `ios_min` hoặc tình trạng repo nếu có). Chỉ đặt `verified: true` khi đã trực tiếp kiểm chứng đầy đủ từ nguồn chính thức.
5. **Kiểm tra toàn bộ đường dẫn và lược đồ JSON:** Mở thử `github_url` và `homepage` (khi khác `null`) để đảm bảo đường dẫn hoạt động trực tiếp, không qua trang rút gọn. Đối chiếu tệp `data/tools.json` với `data/schema.json` để đảm bảo cấp gốc đủ `{ "version", "updated_at", "tools" }`, mỗi công cụ có đúng 14 trường bắt buộc và `category` nằm trong 8 slug hợp lệ.
6. **Kiểm tra trùng lặp:** Rà soát mảng `tools` hiện có để đảm bảo không trùng `id` hay `github_url` với công cụ đã tồn tại.

Xem quy trình đóng góp chi tiết tại [CONTRIBUTING.md](../CONTRIBUTING.md).

## Nhắc lại các nội dung bị cấm

Tuyệt đối **không thêm** vào `data/tools.json` bất kỳ mục nào thuộc các nhóm sau:

- Tệp IPA bẻ khóa (cracked), bản chỉnh sửa trái phép (mod), công cụ bẻ khóa bản quyền.
- Dịch vụ ký lậu, cấu hình hoặc chứng chỉ doanh nghiệp dùng chung.
- Bản ROM lậu, dữ liệu trò chơi/phần mềm vi phạm bản quyền, tài khoản dùng chung hoặc phần mềm độc hại.

Xem đầy đủ danh sách các nội dung bị cấm và tiêu chí xét duyệt tại [CONTRIBUTING.md](../CONTRIBUTING.md).

---

**Liên kết liên quan:**
- Quy định đóng góp chung: [CONTRIBUTING.md](../CONTRIBUTING.md)
- Trang tổng quan dự án: [README.md](../README.md)
- Nguyên tắc cài đặt an toàn: [Hướng dẫn Sideload an toàn trên iPhone](sideload-an-toan.md)
