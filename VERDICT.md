# VERDICT — iPhone Toolkit Việt Nam

## Model nào làm phần nào

| Hạng mục | Model / Vai trò | Ghi chú thực thi |
| :--- | :--- | :--- |
| Thiết kế hệ thống (`docs/thiet-ke-he-thong-opus.md`) | `Opus 5.5` qua Arena Router | Độ dài 10400 ký tự, chi phí `$0.0375`; lượt đầu reasoning ăn hết token khiến content trả về `0`, lượt hai thành công. |
| Dữ liệu (`data/tools.json` + `schema.json`) | Antigravity `gemini-4-carbon-high` (acc `67676`) | Xây dựng và xác minh 51 mục thuộc 8 nhóm. |
| Frontend PWA | Antigravity `gemini-4-carbon-high` | Xây dựng `index`, `assets`, `manifest`, `sw`, `icons` và các tính năng tìm kiếm/lọc/sort/modal/sideload guide/device check/iCloud safety, không dùng CDN. |
| Tài liệu & cấu hình repo | Antigravity `gemini-4-carbon-high` | Viết `README`, `CONTRIBUTING`, `LICENSE` (MIT), `.gitignore`, `docs`. |
| Sửa tích hợp | Antigravity `gemini-4-carbon-high` | Chuẩn hóa category tiếng Việt, `source_note`, license ngắn, `docs` schema, thêm `work/` vào `.gitignore`, `theme-color`. |
| Điều phối & kiểm chứng | Vincent (điều phối) | Không viết code; chỉ viết prompt và thực hiện kiểm chứng độc lập. |

**Lưu ý vận hành model:**
- CLI `agy` từ chối lệnh `--model gemini-4-carbon-high --effort max` vì xung đột tham số; dòng Carbon mức cao nhất là `-high`, không có `-max`.
- Không xảy ra lỗi `429` nên không phải fallback sang `Opus` trong Antigravity.

---

## Đã xây gì

- **Thiết kế hệ thống:** Tài liệu `docs/thiet-ke-he-thong-opus.md` (10400 ký tự).
- **Dữ liệu (`data/tools.json` và `schema.json`):**
  - Tổng cộng **51 mục** chia thành **8 nhóm**: `sideload` (11), `emulator` (8), `media` (6), `files` (6), `productivity` (6), `safety` (5), `developer` (5), `customize` (4).
  - Quyết định biên tập danh mục:
    - Loại `Scriptable` vì không có repo OSS chính thức, thay bằng `Misaka`.
    - Xếp `ETOS` vào nhóm `productivity`.
    - Ghi rõ `AltLoad` là `source-available` (không phải OSS).
    - Gắn cảnh báo cho `Impactor` và `PojavLauncher` do đã `archived`.
- **Frontend PWA:**
  - Thành phần: `index`, `assets`, `manifest`, `sw`, `icons`.
  - Tính năng: tìm kiếm, lọc, sort, modal, sideload guide, device check, iCloud safety.
  - Tự chứa hoàn toàn, không dùng CDN.
- **Tài liệu & cấu hình dự án:** `README`, `CONTRIBUTING`, `LICENSE` (MIT), `.gitignore` (đã thêm `work/`), `docs` (đã đồng bộ schema).
- **Chỉnh sửa tích hợp:** Việt hóa nhãn category, bổ sung `source_note`, rút gọn nhãn license, cập nhật `docs` khớp schema, đưa `work/` vào `.gitignore` và đồng bộ `theme-color`.

---

## Kiểm chứng số đo

- **Kiểm chứng dữ liệu & liên kết nguồn:**
  - Xác minh qua GitHub API: `51/51` mục verified.
  - Kiểm tra HTTP `HEAD`: `51/51` link trả về `200`.
  - Validate schema: `0` lỗi.
  - Trường `ios_min`: chỉ `5` mục có nguồn.
  - Trường `iphone11`: `null` `51/51` mục (chưa test máy thật).
- **Kiểm chứng độc lập:**
  - Kiểm tra cú pháp JS (`node --check`): `pass`.
  - Kiểm tra HTTP: `19/19` trả về `200`.
  - Parse `tools.json`: thành công `51` mục.
  - Quét secret và CDN: `0` hit.
  - Kiểm tra link nội bộ: `28/28` hợp lệ.
  - Chuẩn hóa license: sau khi sửa giảm từ `16` xuống `12` nhãn; lọc `MIT` trả về `15` mục, lọc `GPL-3.0` trả về `13` mục.
- **Chi phí model thiết kế:** `$0.0375` (`Opus 5.5` qua Arena Router).

---

## Còn thiếu để lên GitHub

- ~~Thư mục dự án chưa phải git repo~~ — đã init git, xem mục Hoàn thiện 2026-12-22 ở cuối.
- **Chưa push lên GitHub** — đang chờ **Trọng** xác nhận.
- **Chưa test render trên iPhone vật lý (Safari iOS thật)** — đã đo tự động ở viewport `390×844` bằng Chromium 140 headless ngày 2026-12-22, xem mục Cải tiến ở cuối.
- **Dữ liệu thiết bị chưa xác minh đầy đủ:** `iphone11` đang `null` `51/51` mục; `ios_min` đã nâng lên `42/51` mục có nguồn chính thức (còn `9/51` mục không phải app iOS native giữ `null`).
- ~~Icon PWA chỉ có SVG~~ — đã tạo PNG 192/512/maskable/apple-touch 180 ngày 2026-12-22.

---

## Rủi ro

- **Chưa kiểm chứng trên thiết bị thật:** Giao diện PWA và bộ icon PWA (hiện chỉ có `SVG`) chưa được test render trên iPhone thật; trường `iphone11` đang `null` toàn bộ `51/51` mục do chưa test máy thật.
- **Thiếu dữ liệu `ios_min` đã xác minh:** Phần lớn danh mục chưa có nguồn xác minh phiên bản iOS tối thiểu (chỉ `5` mục có nguồn).
- **Trạng thái nguồn của một số công cụ trong danh mục:**
  - Có công cụ không phải OSS mà chỉ là `source-available` (`AltLoad`, đã ghi rõ).
  - Có công cụ đã ngừng phát triển / `archived` (`Impactor`, `PojavLauncher`, đã có cảnh báo).
- **Rủi ro tham số và token khi vận hành model:**
  - Gọi `Opus 5.5` qua Arena Router có thể gặp tình trạng reasoning ăn hết token làm content bằng `0` như ở lượt chạy đầu.
  - Lệnh `agy` sẽ báo lỗi xung đột nếu truyền đồng thời `--model gemini-4-carbon-high` và `--effort max` (dòng Carbon cao nhất là `-high`, không có `-max`).

---

## Hoàn thiện 2026-12-22 (worker fallback)

- **Model/vai trò:** worker code (subagent) làm phần hoàn thiện ngày 2026-12-22; Antigravity `agy` bị Forbidden và Arena Opus bị 403 trong phiên này nên fallback sang worker này. Vincent điều phối, không viết code.
- **ios_min:** bổ sung **26 mục mới** từ nguồn chính thức (README repo gốc hoặc `minimumOsVersion` App Store chính thức), mỗi mục kèm `source_note` ghi URL + ngày kiểm 2026-12-22; kiểm lại 5 mục cũ (sửa WorkTweaks 26.0 → 18.0 theo README ghi iOS 18/26/27, bảng build hỗ trợ từ 18.0 Partial). Tổng **31/51 có nguồn**, **20/51 giữ null** kèm ghi rõ chưa xác minh, không đoán.
- **Icon PNG:** tạo từ SVG gốc bằng ffmpeg (librsvg): `icon-192.png` 192×192, `icon-512.png` 512×512, `icon-maskable-512.png` 512×512, `apple-touch-icon.png` 180×180; đã kiểm kích thước + magic bytes PNG. Manifest thêm icon PNG any/maskable, `index.html` apple-touch-icon trỏ PNG 180, service worker bump cache v2 + precache đủ icon PNG và `data/tools.json`, offline fallback: data cache → precache tools.json → sample.
- **PWA/a11y:** manifest JSON hợp lệ; precache 13 mục đều tồn tại; không CDN ngoài (0 hit); aria-label/focus-visible/skip-link/reduced-motion đã có sẵn, bổ sung `rel="noopener noreferrer"` cho link ngoài. Contrast cơ bản: chữ chính `#f8fafc`, chữ mờ `#94a3b8` trên nền tối `#060a13`. Chưa đo trên iPhone thật.
- **Số đo 2026-12-22:** schema **0 lỗi** (jsonschema Draft 2020-12); `node --check` app.js + sw.js pass; HEAD GitHub **51/51 = 200**, homepage **33/34 = 200** sau sửa https (iloader.app không truy cập được từ mạng kiểm tra, chưa kết luận chết); link nội bộ **36/36** hợp lệ; quét secret chặt **0 hit**, CDN **0 hit**; serve local **13/13 file chính = 200**.
- **License/archived:** kiểm GitHub API 51 repo ngày 2026-12-22: chỉ `Impactor` + `PojavLauncher` archived (đã có cảnh báo); `AltLoad` source-available ghi rõ, không phải OSS.
- **Chưa đo:** render/cài PWA trên iPhone thật; `iphone11` null 51/51; 20 mục ios_min chưa xác minh; iloader.app từ mạng khác.
- **Git:** commit local đầu tiên trên `main` ngày 2026-12-22, `work/` bị gitignore và không nằm trong commit. Chưa push GitHub — chờ kiểm chứng độc lập + Trọng duyệt.

---

## Cải tiến & kiểm chứng bổ sung 2026-12-22

### 1. Bổ sung `ios_min` có nguồn chính thức (`31/51` → `42/51`)

- Đã rà soát toàn bộ 20 mục còn thiếu `ios_min` trong `data/tools.json` bằng nguồn chính thức trực tiếp từ kho mã nguồn (README, GitHub Releases, tệp dự án Xcode `project.pbxproj` / `Podfile`, nguồn AltStore `apps.json` trong repo và trang App Store chính thức gắn trong README).
- **Đã bổ sung 11 mục mới có bằng chứng rõ ràng** (mỗi mục đều ghi nguồn cụ thể + URL + ngày kiểm `2026-12-22` vào `source_note`):
  1. `altstore`: `17.4` — Release chính thức mới nhất `AltStore Classic 2.3` (`altstoreio/AltStore/releases/tag/v2.3`: *"Raised minimum iOS version to 17.4"*).
  2. `feather`: `16.0` — `Feather.xcodeproj/project.pbxproj` nhánh `main` (`IPHONEOS_DEPLOYMENT_TARGET = 16.0` cho Debug/Release).
  3. `erosion-cn`: `26.0` — README `Kianuni/Erosion-CN` & `apps.json` v1.0.11 (`minOSVersion: "26.0"`, hỗ trợ một phần 26.0–26.7.2, đầy đủ 27.0–27.2.1 & 27.3 beta 1).
  4. `etos-llm-studio`: `17.0` — `ETOS LLM Studio.xcodeproj/project.pbxproj` nhánh `main` (`IPHONEOS_DEPLOYMENT_TARGET = 17.0` cho target ứng dụng iOS chính `com.ericterminal.els`).
  5. `kazumi`: `13.0` — README `Predidit/Kazumi` (*"iOS 13 及以上"*) & `ios/Runner.xcodeproj/project.pbxproj` (`13.0`).
  6. `animeko`: `16.0` — `app/ios/Podfile` (`platform :ios, '16.0'`) & `app/ios/Animeko.xcodeproj/project.pbxproj` (`org.animeko.animeko = 16.0`).
  7. `aidoku`: `15.0` — nguồn AltStore chính thức `Aidoku/Aidoku` nhánh `altstore` `apps.json` (`minOSVersion: "15.0"`, v0.9.1) & `Aidoku.xcodeproj/project.pbxproj` (`15.0`).
  8. `gopeed`: `14.0` — `ui/flutter/ios/Podfile` (`platform :ios, '14.0'`) & `ui/flutter/ios/Runner.xcodeproj/project.pbxproj` (`14.0`; riêng LiveActivityExtension là `16.2`).
  9. `opengym`: `15.5` — App Store chính thức gắn trong README (`apps.apple.com/app/id6822275400`, v1.4.7 `minimumOsVersion = 15.5`) & Release `v1.4.3`.
  10. `pakeplus-ios`: `15.6` — `PakePlus.xcodeproj/project.pbxproj` nhánh `main` (`IPHONEOS_DEPLOYMENT_TARGET = 15.6` cho `com.xiaoshen.pakeplus.ios`).
  11. `misaka`: `15.0` — README `straight-tamago/misaka` bảng `Versions Supported` (MDC/KFD từ `15.0 – 16.6.1`, `17.0+` PiP tweaks) & Release `8.2.0`.
- **9 mục giữ nguyên `ios_min: null`** (không đoán): `iloader` (công cụ desktop không nêu `ios_min` máy đích), `altgallery` & `sideload-sources` (nguồn JSON cho AltStore/SideStore), `dolphin` (repo PC chính thức, không có cấu hình iOS trong repo này), `stirling-pdf` (web app self-host), `xtool` (CLI máy tính; `.iOS(.v17)` trong `Package.swift` là yêu cầu thư viện Swift, không phải `ios_min` thiết bị đích), `fastlane` (CLI Ruby CI/CD), `awesome-ios` & `open-source-ios-apps` (danh sách tham khảo).

### 2. Cải thiện tìm kiếm / lọc & đếm kết quả

- **Tìm kiếm không dấu tiếng Việt (`assets/app.js`):** chuẩn hóa tổ hợp dấu tiếng Việt (`NFD`, bỏ dấu thanh/mũ, `đ/Đ → d`), gom khoảng trắng và chuẩn hóa dấu câu/gạch nối (`foldVietnameseClean`), mở rộng phạm vi tìm trên tên, mã định danh, nhóm (slug + tiếng Việt), mô tả, giấy phép và phương thức cài đặt.
  - Kết quả đo thực tế trên Chromium 140 với `data/tools.json`: `"gia lap"` trả về **9/51** (trùng khớp 100% với `"giả lập"` = **9/51**); `"a shell"` trả **2/51** (`a-Shell`, `BariStore`); `"da phuong tien"` trả **6/51**; `"tuy bien"` trả **4/51**; `"chan quang cao"` trả **1/51** (`AdGuard for iOS`).
- **Bộ lọc `iOS của máy bạn` (`#filter-ios`, `data-feature="filter-ios"`):** chỉ hiện các công cụ có `ios_min <= iOS người dùng chọn` (gắn nhãn `✓ Chạy được iOS x.y`) và giữ nguyên các mục `ios_min: null` kèm nhãn nổi bật `? iOS chưa xác minh`.
  - Kết quả đo thực tế trên `data/tools.json`:
    - `iOS 14.0`: **17/51** (`8` đạt iOS tối thiểu + `9` chưa xác minh).
    - `iOS 15.0`: **28/51** (`19` đạt + `9` chưa xác minh).
    - `iOS 16.7`: **37/51** (`28` đạt + `9` chưa xác minh; `Feather 16.0` hiện, `AltStore 17.4` ẩn).
    - `iOS 17.4`: **45/51** (`36` đạt + `9` chưa xác minh; `AltStore 17.4` hiện, `Samae 26.0` / `BariStore 27.0` ẩn).
    - `iOS 27.0`: **51/51** (`42` đạt + `9` chưa xác minh).
- **Đếm kết quả hiển thị (`#results-bar`, `data-feature="results-count"`):** đặt ngay trên danh sách công cụ, hiển thị trực tiếp tổng đang hiện / 51, tách rõ số mục có nguồn `ios_min` và số mục chưa xác minh.
- **PWA Service Worker (`sw.js`):** nâng phiên bản cache tĩnh & dữ liệu lên `v3`.

### 3. Số đo render 390px trên trình duyệt thật (Chromium 140)

- **Công cụ đo:** Trình duyệt thật **Chromium `140.0.7339.16`** headless (điều khiển qua Chrome DevTools Protocol từ Node.js v24, phục vụ HTTP tĩnh cục bộ, không CDN).
- **Khung nhìn di động `390×844` (DPR 2, `mobile: true`):**
  - Chiều rộng cuộn ngang: `document.documentElement.scrollWidth = 390px`, `document.body.scrollWidth = 390px` → **0 phần tử tràn ngang (`overflowCount = 0`)**.
  - Kích thước vùng chạm (touch targets): **72/72** nút/ô nhập/liên kết điều hướng đạt `>= 44px` (`smallTouch = 0`); cả 4 nút điều hướng nhanh `.quick-nav .nav-pill` đều gọn 1 dòng đúng `44px`.
  - Cỡ chữ ô nhập/chọn (`input`, `select`): **7/7** ô đạt `font-size = 16px` và chiều cao `48px` (ngăn iOS Safari tự zoom khi chạm vào ô nhập).
  - Modal chi tiết (`AltStore`): rộng `366px`, mép phải `378px` nằm gọn trong khung `390px`, hiển thị đúng `source_note` mới và đóng bằng phím `Escape`.
- **Khung nhìn desktop `1200px`:** `scrollWidth = 1200px` (0 tràn ngang), lưới bộ lọc 4 cột và lưới thẻ 3 cột cân đối.
- **Độ ổn định & offline:** `0` lỗi console / exception, `0` request mạng lỗi, `0` request ra ngoài/CDN.
- **Giới hạn đo:** Đã đo render thật bằng Chromium 140 (Blink) trên Linux ở viewport 390px, **chưa đo được bằng Safari/WebKit trên iPhone vật lý**.

### 4. Ảnh demo README & kiểm chứng kỹ thuật cuối

- **Ảnh demo thật (`docs/demo/`):** tạo tự động từ Chromium 140 render `index.html` + `data/tools.json`:
  - `docs/demo/desktop-1200-demo.png` (`1200×1520`, ~602 KB) — lọc `iOS 16.7` (`37/51`), thấy rõ thẻ `✓ Chạy được iOS 16.7` và `? iOS chưa xác minh`.
  - `docs/demo/mobile-390-demo.png` (`390×1240`, ~158 KB) — tìm không dấu `gia lap` + lọc `iOS 16.7` (`7/51`), thấy rõ `a-Shell` và `Dolphin` (`? iOS chưa xác minh`).
- **Kiểm chứng kỹ thuật sau sửa:**
  - Validate JSON Schema (`data/schema.json`, Draft 2020-12): **0 lỗi**, 51 `id` duy nhất, 51 `github_url` duy nhất.
  - Kiểm tra cú pháp JS: `node --check assets/app.js` **pass**, `node --check sw.js` **pass**.
  - Kiểm tra HTTP 200 link GitHub: **11/11** mục vừa sửa trả `200`, toàn bộ **51/51** repo trả `200`.
  - Quét CDN / tài nguyên ngoài trên HTML/CSS/JS/SW/Manifest: **0 hit**.
  - Kiểm tra link nội bộ tài liệu & ảnh demo: hợp lệ **100%**.
- **Còn nợ:**
  - Chưa test render và cài đặt PWA trực tiếp trên iPhone vật lý (Safari/WebKit iOS).
  - Trường `iphone11` vẫn giữ `null` cho `51/51` mục do chưa đo máy thật.
  - `9/51` mục giữ `ios_min: null` do là công cụ desktop/CLI/web/nguồn dữ liệu/danh sách tham khảo.
  - `https://iloader.app` chưa kiểm lại từ dải mạng khác.
  - Chưa push lên GitHub (chỉ commit local theo yêu cầu).
