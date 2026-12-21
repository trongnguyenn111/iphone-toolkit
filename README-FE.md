# iPhone Toolkit Việt Nam — Giao diện Web / PWA

Ứng dụng web tĩnh (Progressive Web App) ưu tiên thiết bị di động (mobile-first) bằng tiếng Việt giúp tra cứu các công cụ sideload và tiện ích iPhone mã nguồn mở, kiểm tra tương thích thiết bị, hướng dẫn tự ký IPA an toàn và bảo vệ tài khoản iCloud.

- **Công nghệ:** HTML5, CSS3 (Dark Glassmorphism), JavaScript thuần (Vanilla ES6+).
- **Độc lập hoàn toàn:** Không dùng framework, không phụ thuộc CDN, không cần API key/token, hoạt động ngoại tuyến (offline) sau lần tải đầu tiên.

## 1. Cách chạy cục bộ (Local)

Chạy máy chủ HTTP tĩnh ngay tại thư mục gốc của dự án để `fetch` dữ liệu JSON và Service Worker (`sw.js`) hoạt động đầy đủ:

```bash
cd ~/workspace/iphone-toolkit
python3 -m http.server 8080
```

Sau đó mở trình duyệt truy cập: `http://localhost:8080`

## 2. Cấu trúc tệp giao diện

```text
iphone-toolkit/
├── index.html               # Giao diện chính tiếng Việt, gắn đầy đủ thuộc tính data-feature
├── manifest.webmanifest     # Cấu hình cài đặt PWA (standalone, lang: vi, SVG icons)
├── sw.js                    # Service Worker (cache-first cho tĩnh, network-first cho tools.json)
├── README-FE.md             # Tài liệu hướng dẫn giao diện (tệp này)
├── assets/
│   ├── style.css            # Giao diện Dark Glassmorphism, safe-area-inset, chuẩn 390px
│   └── app.js               # Logic tải dữ liệu, lọc/tìm kiếm, kiểm tra máy, modal & chống XSS
├── icons/
│   ├── icon.svg             # Biểu tượng ứng dụng SVG chuẩn
│   └── icon-maskable.svg    # Biểu tượng SVG maskable cho màn hình chính di động
└── data/
    ├── tools.json           # (Tùy chọn) Dữ liệu chính thức nếu được cung cấp
    └── tools.sample.json    # 6 mục dữ liệu MẪU chưa xác minh (dùng khi chưa có tools.json)
```

## 3. Cơ chế nạp dữ liệu

1. Ứng dụng ưu tiên tải `data/tools.json` (chấp nhận cả dạng mảng `[...]` trực tiếp hoặc đối tượng `{ "tools": [...] }`).
2. Nếu chưa có hoặc lỗi khi nạp `data/tools.json`, ứng dụng tự động chuyển sang `data/tools.sample.json` và hiển thị thanh cảnh báo rõ: **"Đang dùng dữ liệu mẫu — chưa xác minh"**.

## 4. Tính năng chính (`data-feature`)

- `stats`: Thống kê số công cụ đang hiển thị / tổng số, số công cụ đã xác minh và nguồn dữ liệu (thật / mẫu).
- `search`: Tìm kiếm tức thì theo tên, mô tả hoặc nhóm công cụ (hỗ trợ cả tiếng Việt có dấu và không dấu).
- `filter-category` & `filter-license`: Lọc theo nhóm công cụ và giấy phép mã nguồn (tự động sinh từ dữ liệu).
- `filter-iphone11`: Lọc nhanh các công cụ có hỗ trợ iPhone 11 (xử lý cả kiểu `boolean` lẫn chuỗi mô tả).
- `sort`: Sắp xếp theo Tên A → Z, Cập nhật mới nhất hoặc Cập nhật cũ nhất.
- `detail`: Cửa sổ chi tiết (modal) hiển thị đầy đủ mọi trường dữ liệu, chỉ mở liên kết `http`/`https` với `rel="noopener"`, đóng bằng nút / phím `Esc` / vùng nền và hỗ trợ khóa vùng tiêu điểm (focus trap).
- `device-check`: Đối chiếu dòng máy iPhone + phiên bản iOS với `ios_min` và `iphone11` (xử lý `ios_min` trống/không rõ thành `"chưa rõ"` kèm cảnh báo chưa xác minh trên máy thật).
- `sideload-guide`: 6 nguyên tắc tự ký ứng dụng an toàn bằng Apple ID cá nhân.
- `icloud-safety`: 5 nguyên tắc bảo vệ tài khoản iCloud và nhận diện liên kết giả mạo.
- `pwa`: Đăng ký Service Worker tự động, lưu đệm tài nguyên tĩnh để chạy ngoại tuyến.
