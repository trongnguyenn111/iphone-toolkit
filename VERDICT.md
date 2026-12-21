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
- **Chưa test render trên iPhone thật**.
- **Dữ liệu thiết bị chưa xác minh đầy đủ:** `iphone11` đang `null` `51/51` mục và `ios_min` phần lớn chưa xác minh (mới có `5` mục có nguồn).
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
