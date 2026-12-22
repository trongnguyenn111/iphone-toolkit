# Lịch sử thay đổi (CHANGELOG)

Mọi thay đổi đáng chú ý của dự án **iPhone Toolkit Việt Nam** được ghi nhận tại đây cùng số liệu kiểm chứng thực tế.

## 2026-12-23 — SEO/chia sẻ, ảnh demo nền đen nhẹ hơn, SW stale-while-revalidate, link đã lọc & nút quay lại bộ lọc

### Chia sẻ & SEO (`index.html`, `docs/og-image.jpg`, `robots.txt`, `sitemap.xml`)
- Bổ sung canonical, Open Graph đầy đủ (`website`, `vi_VN`, ảnh tuyệt đối kèm `width`/`height`/`alt`), Twitter `summary_large_image` và JSON-LD `WebSite` (kèm `SearchAction` trỏ tới `?q=…`, không khai rating/review) cho URL thật `https://trongnguyenn111.github.io/iphone-toolkit/`.
- Tạo ảnh OG `1200×630` chụp từ giao diện nền đen thật (`docs/og-image.jpg`, **69.165 byte**; nhẹ hơn bản PNG lượng tử hóa 78.801 byte nên chọn JPG). Thêm `robots.txt` + `sitemap.xml` trỏ đúng URL thật.

### Ảnh demo & showcase (`docs/demo/`, `index.html`, `assets/scroll.css`)
- Chụp lại từ giao diện nền đen hiện tại bằng Chromium `140.0.7339.16` headless, crop theo viewport thay vì full-page: desktop `1200×800` (**879.020 → 120.920 byte**), mobile `390×844` DPR 2 = `780×1688` (**930.071 → 161.503 byte**), PNG lượng tử hóa 256 màu. Góc ảnh mới gần đen — desktop `RGB(3,1,6)`, mobile `RGB(1,0,4)` — thay cho teal `RGB(9,50,65)` của ảnh cũ.
- Showcase trong trang chuyển sang WebP riêng (`desktop-showcase.webp` 960×640, 35.936 byte; `mobile-showcase.webp` 480×1039, 37.294 byte) có `width`/`height` + `loading="lazy"` + `decoding="async"` và khung `aspect-ratio: 4/3` chống CLS: tổng byte ảnh showcase **1.809.091 → 73.230 byte (-96,0%)**. Chiều cao trang mobile đo lại **32.987 → 31.229px**.

### Service Worker (`sw.js`)
- Nâng cache lên **`v11`**. HTML/CSS/JS/manifest dùng **stale-while-revalidate** (trả cache ngay + cập nhật nền, hết kẹt bản cũ vô hạn), `data/tools.json` giữ network-first, icon/ảnh cache-first; không precache ảnh demo/OG nặng. Đã kiểm chứng trên bản sao local: sửa `index.html` sau khi SW đã cache thì bản mới xuất hiện sau tối đa 2 lần tải lại; tải lại ngoại tuyến vẫn đủ **56/56** công cụ, kể cả deep link `?q=gia+lap` ngoại tuyến cho đúng 11 kết quả.

### Link đã lọc & chia sẻ (`assets/app.js`, `index.html`, `assets/style.css`)
- Trạng thái `q`, `category`, `ios`, `license`, `ip11`, `fav`, `sort` đồng bộ lên query string bằng `history.replaceState` (debounce 300ms khi gõ), khôi phục khi tải trang với kiểm tra giá trị (tham số lạ bị bỏ qua an toàn), đặt lại bộ lọc xóa sạch query.
- Thêm nút **Chia sẻ liên kết** cạnh **Đặt lại bộ lọc**: ưu tiên `navigator.share`, dự phòng sao chép clipboard kèm thông báo `Đã sao chép liên kết` qua `aria-live`.

### Trung thực dữ liệu, a11y & điều hướng (`index.html`, `assets/app.js`)
- Đổi nhãn `Cập nhật:` trên thẻ/modal/bảng so sánh và tùy chọn sắp xếp thành **`Kiểm chứng:` / `Ngày kiểm chứng` / `Kiểm chứng mới nhất|cũ nhất`** vì `last_updated` chủ yếu là ngày kiểm chứng dữ liệu (không đổi dữ liệu ngày).
- Thêm dòng máy **iPhone 16e, iPhone 17, iPhone Air, iPhone 17 Pro / 17 Pro Max** vào kiểm tra tương thích với `isIphone11: false`, `maxIos: null` (không bịa giới hạn iOS).
- Sửa thứ tự heading showcase (thêm `h2` ẩn thị giác trước các `h3` thẻ giới thiệu, giữ nguyên giao diện).
- Thêm nút nổi **↑ Bộ lọc** hiện khi cuộn sâu hơn 1200px, ẩn ở đầu trang và khi modal mở, vùng chạm 48px, tôn trọng `prefers-reduced-motion` + `safe-area-inset-bottom`; bấm đưa về khu bộ lọc và chuyển tiêu điểm tới `#tools-section` (không mở bàn phím).

### Kiểm chứng (Chromium 140.0.7339.16 headless, mobile 390×844 DPR 2, server local)
- **53/53 kiểm tra đạt, 0 lỗi console**: 56/56 thẻ, `scrollWidth = 390` không tràn ngang, nền `rgb(0,0,0)`; tìm `gia lap`/`GIẢ LẬP` = 11, lọc iOS 14.0 = 20, chỉ iPhone 11 = 7, yêu thích, so sánh 3 + chặn mục 4, modal Esc/focus trap, kiểm tra iPhone 11 iOS 27.2.1 và iPhone 17, deep link `?q=gia+lap&ios=17.4` / `category+sort+ip11` / `fav=1` / `license=MIT` (16 kết quả), tham số lạ an toàn, nút chia sẻ sao chép đúng link, nút nổi Bộ lọc, offline 56/56, `robots.txt`/`sitemap.xml`/ảnh OG trả 200.
- Chưa test trên iPhone thật; ảnh demo/OG là ảnh render headless từ giao diện và dữ liệu thật, không phải ảnh chụp máy vật lý.

## 2026-12-22 — Rà nguồn `iphone11` (7/56), ảnh demo mới 56 công cụ, chuẩn hóa a11y/bàn phím & tối ưu hiệu năng lọc

### Dữ liệu (`data/tools.json`)
- Rà soát lại toàn bộ **52/52** mục `iphone11: null` và **9/9** mục `ios_min: null` từ nguồn chính thức (GitHub README, Releases, Wiki/tài liệu iOS chính thức & Apple Support, kiểm `22/12/2026`):
  - Bổ sung `iphone11: true` có nguồn chính thức cho **+3 mục** (nâng từ `4/56` lên **7/56**): `provenance` (Wiki chính thức `wiki.provenance-emu.com` nêu rõ `iPhone 11 and newer`), `utm` (Tài liệu iOS chính thức `docs.getutm.app/installation/ios/` nêu hỗ trợ mọi thiết bị iOS 15+ + Apple Support xác nhận iPhone 11 chạy iOS 15–27), `worktweaks` (README chính thức ghi rõ nhận diện mẫu `iPhone 11/12` + Apple Support xác nhận iPhone 11 chạy iOS 18/26/27). Cả 3 mục đều ghi đầy đủ URL nguồn, ngày kiểm `22/12/2026` và lưu ý chưa test trên iPhone 11 vật lý.
  - Giữ nguyên `iphone11: null` cho **49/56 mục** không có công bố thiết bị cụ thể từ nguồn chính thức và giữ nguyên `ios_min: null` cho **9/56 mục** (desktop/CLI/web/nguồn JSON/danh sách tham khảo) — không suy đoán.
  - Sửa mô tả ngắn của `worktweaks` cho nhất quán với `ios_min: "18.0"`.

### Ảnh demo README (`docs/demo/`, `README.md`)
- Chụp lại 2 ảnh demo thật bằng **Chromium 140.0.7339.16** headless khớp giao diện 56 công cụ kèm Yêu thích và thanh So sánh `3/3`: `docs/demo/desktop-1200-demo.png` (`1200×1772`) và `docs/demo/mobile-390-demo.png` (viewport `390px` DPR 2).

### Khả năng tiếp cận (a11y) & hiệu năng (`index.html`, `assets/app.js`, `assets/style.css`, `sw.js`)
- **Modal & tiêu điểm bàn phím:** dùng `aria-labelledby="modal-title"`, đặt `aria-hidden="true"` + `inert` cho nội dung nền khi mở modal, thêm `tabindex="0"` trên `#modal-body` để cuộn bằng bàn phím, hiển thị cảnh báo giới hạn so sánh ngay trong modal (`#modal-compare-notice`, `role="alert"`), và khôi phục tiêu điểm an toàn kể cả khi bỏ yêu thích làm ẩn thẻ kích hoạt.
- **So sánh & bộ lọc:** gắn `<caption class="sr-only">` và `id`/`headers` trên **24/24** ô `<td>` bảng so sánh; giữ tiêu điểm bàn phím đúng vị trí khi xóa chip/cột/xóa lựa chọn so sánh hoặc đặt lại bộ lọc từ trạng thái rỗng; gỡ `aria-live` khỏi lưới 56 thẻ và khung tương tác `#compare-bar`; đồng bộ `aria-pressed` cho **6/6** nút chọn nhanh iOS và `aria-label` động kèm số lượng cho bộ lọc Yêu thích; tăng tương phản viền `:focus-visible`.
- **Hiệu năng lọc/sắp xếp (đo trước/sau trên Chromium 140 `390×844` DPR 2, JS + layout đồng bộ):** dùng `Intl.Collator('vi')` tính sẵn 3 thứ tự sắp xếp, gắn sẵn 56 thẻ và bật/tắt `hidden` khi lọc (chỉ sắp xếp lại DOM khi đổi kiểu sắp xếp), và cập nhật cục bộ thẻ khi chọn so sánh:
  - Lọc `56 ↔ 11` (`gia lap`): `71.39ms` → **`33.38ms`** (**-53.2%**)
  - Đổi bộ lọc iOS: `130.67ms` → **`31.23ms`** (**-76.1%**)
  - Đổi kiểu sắp xếp: `150.77ms` → **`85.65ms`** (**-43.2%**)
  - Bật/tắt so sánh: `12.55ms` → **`4.48ms`** (**-64.3%**)
- Nâng Service Worker (`sw.js`) lên cache **`v5`** (`iphone-toolkit-static-v5` / `iphone-toolkit-data-v5`), kiểm tải lại ngoại tuyến hiển thị đủ **56/56** công cụ với **0 lỗi console**, `scrollWidth = 390px`, **0 tràn ngang**.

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
