# iPhone Toolkit Việt Nam

**iPhone Toolkit Việt Nam** là danh mục tổng hợp các công cụ iPhone mã nguồn mở chính thức đi kèm hệ thống tài liệu hướng dẫn bằng tiếng Việt. Dự án giúp người dùng Việt Nam dễ dàng tìm kiếm phần mềm hợp pháp, minh bạch giấy phép và tìm hiểu cách sideload ứng dụng an toàn bằng chính tài khoản Apple ID cá nhân của mình.

## Tính năng và phạm vi dự án

Ở mức phạm vi nội dung và dữ liệu, dự án tập trung vào các phần sau (cách trình bày giao diện cụ thể có thể thay đổi tùy theo bản triển khai thực tế):

- **Tra cứu danh mục công cụ:** Tổng hợp danh sách các công cụ mã nguồn mở dành cho iPhone từ tệp dữ liệu `data/tools.json`.
- **Thông tin giấy phép và yêu cầu hệ thống:** Cung cấp thông tin về giấy phép mã nguồn mở, nguồn phát hành chính thức và yêu cầu hệ điều hành iOS (khi được tác giả gốc công bố).
- **Hướng dẫn sideload an toàn:** Tài liệu giải thích nguyên tắc ký và cài đặt ứng dụng bằng Apple ID chính chủ, giảm thiểu rủi ro cho thiết bị.
- **Bảo mật tài khoản iCloud / Apple ID:** Hướng dẫn nhận biết dấu hiệu đăng nhập trái phép, xử lý khi mất máy và phòng tránh liên kết lừa đảo.
- **Mở rộng bởi cộng đồng:** Quy chuẩn rõ ràng để người dùng đóng góp, kiểm chứng và bổ sung công cụ mã nguồn mở mới vào danh mục.

## Cách chạy local

Dự án được xây dựng dưới dạng trang web tĩnh, không yêu cầu cài đặt hệ quản trị cơ sở dữ liệu phức tạp:

1. **Cách mở trực tiếp:** Mở tệp HTML chính của dự án bằng trình duyệt web trên máy tính.
2. **Cách chạy qua máy chủ tĩnh (khuyên dùng):** Mở cửa sổ dòng lệnh (Terminal) tại thư mục gốc của dự án và chạy một máy chủ tĩnh đơn giản, ví dụ với Python:

```bash
python3 -m http.server 8000
```

Sau đó mở trình duyệt và truy cập địa chỉ `http://localhost:8000`.

> **Ghi chú:** Một số trình duyệt hiện đại sẽ chặn việc đọc tệp dữ liệu cục bộ (chẳng hạn chặn tải `data/tools.json` do chính sách bảo mật khi mở trực tiếp qua đường dẫn tệp trên máy). Nếu danh mục không hiển thị dữ liệu khi mở trực tiếp, hãy sử dụng cách chạy máy chủ tĩnh ở trên.

## Cấu trúc thư mục

Các tệp tài liệu và dữ liệu chính trong dự án bao gồm:

- `README.md` — Giới thiệu tổng quan dự án, hướng dẫn chạy local và cảnh báo an toàn.
- `CONTRIBUTING.md` — Quy định, tiêu chí kiểm chứng và hướng dẫn đóng góp cho dự án.
- `LICENSE` — Toàn văn giấy phép MIT của dự án.
- `docs/` — Thư mục chứa tài liệu hướng dẫn tiếng Việt:
  - `docs/sideload-an-toan.md` — Hướng dẫn nguyên tắc và các hướng sideload an toàn.
  - `docs/an-toan-icloud.md` — Hướng dẫn bảo vệ tài khoản Apple ID và an toàn iCloud.
  - `docs/them-cong-cu.md` — Cấu trúc dữ liệu (schema) và quy tắc thêm công cụ mới.
- `data/tools.json` — Tệp dữ liệu lưu trữ danh mục công cụ mã nguồn mở.

## Tài liệu

- [Hướng dẫn Sideload an toàn trên iPhone](docs/sideload-an-toan.md)
- [Bảo vệ tài khoản Apple ID và an toàn iCloud](docs/an-toan-icloud.md)
- [Hướng dẫn thêm công cụ vào danh mục](docs/them-cong-cu.md)
- [Hướng dẫn đóng góp cho dự án](CONTRIBUTING.md)

## Đóng góp

Dự án hoan nghênh mọi đóng góp từ cộng đồng nhằm cải thiện tài liệu tiếng Việt hoặc bổ sung thêm các công cụ iPhone mã nguồn mở chính thức, có giấy phép rõ ràng. Trước khi gửi thay đổi, vui lòng đọc kỹ quy định chung tại [CONTRIBUTING.md](CONTRIBUTING.md) và cấu trúc dữ liệu danh mục tại [docs/them-cong-cu.md](docs/them-cong-cu.md).

## Cảnh báo an toàn khi sideload

Khi cài đặt ứng dụng ngoài App Store (sideload), hãy luôn tuân thủ các nguyên tắc an toàn cơ bản sau:

- **Chỉ dùng Apple ID của chính mình:** Tự ký ứng dụng bằng tài khoản cá nhân; tuyệt đối không đăng nhập Apple ID dùng chung của người lạ lên thiết bị.
- **Bảo vệ mật khẩu:** Chỉ nhập mật khẩu Apple ID trực tiếp trong ứng dụng chính thức của công cụ hỗ trợ ký hoặc kênh chính thức của Apple; không gửi mật khẩu hay mã xác thực cho bất kỳ ai.
- **Nói không với nguồn không chính thống:** Không sử dụng chứng chỉ doanh nghiệp dùng chung, không cài đặt tệp IPA bẻ khóa (cracked/mod) hoặc tải từ nguồn không rõ xuất xứ.
- **Giới hạn ký miễn phí:** Khi ký bằng Apple ID miễn phí, ứng dụng thường cần được ký lại sau khoảng 7 ngày và giới hạn tối đa 3 ứng dụng hoạt động cùng lúc trên thiết bị (các giới hạn này có thể thay đổi theo chính sách của Apple, hãy kiểm tra tài liệu chính thức).
- **Trách nhiệm sử dụng:** Luôn kiểm tra kỹ kho mã nguồn và trang phát hành chính thức của từng công cụ trước khi cài đặt. Người dùng tự chịu trách nhiệm với mọi thao tác thực hiện trên thiết bị của mình.

Xem hướng dẫn chi tiết tại [docs/sideload-an-toan.md](docs/sideload-an-toan.md).

## Giấy phép

Dự án được phát hành theo giấy phép **MIT**. Xem chi tiết tại tệp [LICENSE](LICENSE).

---

## English summary

- **About:** **iPhone Toolkit Việt Nam** is a curated directory of official open-source iPhone tools accompanied by Vietnamese documentation. It helps Vietnamese users find legitimate software with transparent licenses and learn how to sideload safely using their own personal Apple ID.
- **Running locally:** This is a static web project. You can open the main HTML file directly in a browser, or run a simple static file server from the project root (for example, `python3 -m http.server 8000` and open `http://localhost:8000`) if your browser blocks local data requests to `data/tools.json`.
- **Contributing:** Community contributions for verified, official open-source tools and documentation improvements are welcome. Cracked IPAs, pirated ROMs, and shared enterprise certificates are strictly prohibited. Please review [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/them-cong-cu.md](docs/them-cong-cu.md) before opening a Pull Request.
- **Safety notice:** Always sign apps with your own Apple ID, enter your password only inside official channels/apps, and never use shared certificates or modified IPAs. Free Apple ID signing typically requires re-signing approximately every 7 days and allows up to 3 active apps at a time (subject to change according to Apple policies; always check official documentation). Use all third-party tools at your own responsibility after verifying official sources. Details (in Vietnamese) are available in [docs/sideload-an-toan.md](docs/sideload-an-toan.md).
- **License:** Distributed under the MIT License. See [LICENSE](LICENSE) for full text.

## Trạng thái dữ liệu & PWA (kiểm chứng 2026-12-22)

- Danh mục: **51 công cụ / 8 nhóm** trong `data/tools.json`, validate theo `data/schema.json`: **0 lỗi**.
- `ios_min` có nguồn chính thức: **31/51 mục** (README/mô tả repo gốc hoặc `minimumOsVersion` của bản App Store chính thức hiện tại; nguồn cụ thể + ngày kiểm ghi trong `source_note` từng mục). **20/51 mục giữ `null`** vì nguồn chính thức không ghi rõ yêu cầu iOS tối thiểu — không đoán.
- `iphone11`: vẫn `null` **51/51** — chưa test trên iPhone thật (chưa đo).
- Liên kết kiểm ngày 2026-12-22: GitHub **51/51 trả 200**; homepage **33/34 trả 200** sau khi sửa 2 URL sang https (`super-productivity.com`, `awesomeios.dev`); `https://iloader.app` không truy cập được từ mạng kiểm tra hôm đó (chưa kết luận link chết, URL vẫn là homepage chính thức trong repo).
- Icon PWA PNG đã tạo từ SVG gốc: `icons/icon-192.png` (192×192), `icons/icon-512.png` (512×512), `icons/icon-maskable-512.png` (512×512 maskable), `icons/apple-touch-icon.png` (180×180); manifest + service worker (cache v2) đã khớp các file này. Chưa đo render/cài đặt trên iPhone thật.
- Chỉ liệt kê công cụ/đường chính thức: không IPA bẻ khóa, không chứng chỉ ESign dùng chung, không script hack/key. `AltLoad` là source-available (không phải open source); `Impactor` và `PojavLauncher` đã archived và có cảnh báo trong dữ liệu.
