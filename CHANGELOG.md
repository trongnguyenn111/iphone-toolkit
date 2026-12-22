# Lịch sử thay đổi (CHANGELOG)

Mọi thay đổi đáng chú ý của dự án **iPhone Toolkit Việt Nam** được ghi nhận tại đây cùng số liệu kiểm chứng thực tế.

## 2026-12-22 — Cải tiến dữ liệu `ios_min`, tìm kiếm không dấu, lọc iOS tối thiểu & kiểm thử 390px

### Dữ liệu (`data/tools.json`)
- Bổ sung `ios_min` **có nguồn chính thức** cho **11 mục** mới (nâng tổng số mục có nguồn từ **31/51** lên **42/51**, mọi mục đều ghi rõ URL nguồn và ngày kiểm chứng trong `source_note`):
  - `altstore` (`17.4` — Release `AltStore Classic 2.3`), `feather` (`16.0` — `project.pbxproj`), `erosion-cn` (`26.0` — README & `apps.json`), `etos-llm-studio` (`17.0` — `project.pbxproj`), `kazumi` (`13.0` — README & `project.pbxproj`), `animeko` (`16.0` — `Podfile` & `project.pbxproj`), `aidoku` (`15.0` — `altstore/apps.json` & `project.pbxproj`), `gopeed` (`14.0` — `Podfile` & `project.pbxproj`), `opengym` (`15.5` — App Store chính thức gắn trong README & Release `v1.4.3`), `pakeplus-ios` (`15.6` — `project.pbxproj`), `misaka` (`15.0` — README `Versions Supported` & Release `8.2.0`).
- Giữ nguyên `ios_min: null` (không đoán) cho **9/51 mục** còn lại (`iloader`, `altgallery`, `sideload-sources`, `dolphin`, `stirling-pdf`, `xtool`, `fastlane`, `awesome-ios`, `open-source-ios-apps`) vì là công cụ máy tính/CLI, ứng dụng web, nguồn dữ liệu hoặc danh sách tham khảo không có `ios_min` chính thức.
- Validate lại theo `data/schema.json` (Draft 2020-12): **0 lỗi**; kiểm tra HTTP `200` cho **11/11** mục vừa sửa và toàn bộ **51/51** liên kết GitHub.

### Giao diện & tính năng (`index.html`, `assets/app.js`, `assets/style.css`, `sw.js`)
- Cải thiện tìm kiếm tiếng Việt không dấu và chuẩn hóa dấu câu/gạch nối (ví dụ gõ `gia lap` cho kết quả trùng khớp với `giả lập` = `9/51`, gõ `a shell` tìm ra `a-Shell`).
- Bổ sung bộ lọc **iOS của máy bạn** (`#filter-ios`, `data-feature="filter-ios"`): chỉ giữ lại các công cụ đạt `ios_min <= iOS đang chọn` kèm nhãn `✓ Chạy được iOS x.y`, đồng thời vẫn hiển thị các công cụ chưa rõ `ios_min` kèm nhãn `? iOS chưa xác minh`.
- Bổ sung thanh đếm kết quả hiển thị (`#results-bar`, `data-feature="results-count"`) ngay phía trên lưới công cụ, tách rõ số mục có nguồn `ios_min` và số mục chưa xác minh.
- Tinh chỉnh giao diện 390px (rút gọn placeholder ô tìm kiếm không bị cắt cụt, cân chỉnh 4 nút điều hướng nhanh đều 1 dòng cao `44px`) và lưới bộ lọc responsive (1 cột trên 390px, 2×2 trên tablet, 4 cột trên desktop).
- Nâng bộ nhớ đệm Service Worker (`sw.js`) lên `v3`.

### Kiểm thử & tài liệu (`README.md`, `README-FE.md`, `VERDICT.md`, `docs/demo/`)
- Kiểm thử render trực tiếp trên trình duyệt **Chromium 140.0.7339.16** headless ở khung nhìn `390×844` (DPR 2): `scrollWidth = 390px`, `0` phần tử tràn ngang, `72/72` vùng chạm `>= 44px`, `7/7` ô nhập/chọn cỡ chữ `16px`, `0` lỗi console, `0` request mạng ngoài/CDN.
- Bổ sung 2 ảnh chụp giao diện render thật từ `index.html` + `data/tools.json` cho `README.md`: `docs/demo/desktop-1200-demo.png` và `docs/demo/mobile-390-demo.png`.
- Cập nhật `README.md`, `README-FE.md`, `VERDICT.md` và khởi tạo `CHANGELOG.md`.

## 2026-12-22 — Khởi tạo & hoàn thiện bản đầu tiên (`e6fc9b2`)

- Xây dựng danh mục 51 công cụ iPhone mã nguồn mở thuộc 8 nhóm trong `data/tools.json` theo lược đồ `data/schema.json` (ban đầu có `31/51` mục `ios_min` có nguồn chính thức).
- Xây dựng ứng dụng web tĩnh PWA không CDN (`index.html`, `assets/`, `manifest.webmanifest`, `sw.js`, bộ icon SVG & PNG `192/512/maskable/apple-touch-180`).
- Hoàn thiện bộ tài liệu tiếng Việt (`README.md`, `CONTRIBUTING.md`, `docs/sideload-an-toan.md`, `docs/an-toan-icloud.md`, `docs/them-cong-cu.md`, `VERDICT.md`).
