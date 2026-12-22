<div align="center">


🌐 **Website:** https://trongnguyenn111.github.io/iphone-toolkit/
<img src="icons/icon-512.png" width="120" alt="Biểu tượng iPhone Toolkit">

# iPhone Toolkit Việt Nam

**Danh mục công cụ iPhone chỉ gồm mã nguồn mở chính thức, tài liệu tiếng Việt, dữ liệu trung thực.**

[English](README.md) | **Tiếng Việt** | [中文](README.zh-CN.md)

[Hướng dẫn sideload an toàn](docs/sideload-an-toan.md) · [An toàn iCloud](docs/an-toan-icloud.md) · [Thêm công cụ](docs/them-cong-cu.md) · [Đóng góp](CONTRIBUTING.md) · [Kịch bản TikTok](docs/TIKTOK.md)

[![stars](https://img.shields.io/github/stars/trongnguyenn111/iphone-toolkit?style=flat)](https://github.com/trongnguyenn111/iphone-toolkit/stargazers)
[![license](https://img.shields.io/github/license/trongnguyenn111/iphone-toolkit?style=flat)](LICENSE)

<img src="docs/demo/desktop-1200-demo.png" width="720" alt="Giao diện iPhone Toolkit trên máy tính: 56 công cụ, yêu thích và thanh so sánh 3 công cụ">

<sub>Render tự động (Chromium 140, 1200px) từ giao diện và dữ liệu thật — không phải ảnh chụp iPhone thật. Bản điện thoại 390px: <a href="docs/demo/mobile-390-demo.png">docs/demo/mobile-390-demo.png</a>.</sub>

</div>

**iPhone Toolkit Việt Nam** là danh mục **56 công cụ iPhone mã nguồn mở chính thức thuộc
8 nhóm** kèm tài liệu tiếng Việt: tìm không dấu, lọc theo iOS của máy, yêu thích, so sánh
3 công cụ cạnh nhau và hướng dẫn sideload an toàn bằng chính Apple ID cá nhân của bạn.
Dữ liệu chưa có nguồn chính thức thì ghi **"Chưa rõ"** — không đoán.

## Cài đặt

| Nền tảng | Cách cài | Trạng thái |
|---|---|---|
| iPhone (Safari) | Mở trang Toolkit, rồi **Chia sẻ → Thêm vào Màn hình chính** (PWA, danh mục dùng offline) | Đã đo trên Chromium headless 390px; chưa test trên iPhone thật |
| Mọi máy tính (local) | Clone repo rồi chạy server tĩnh — lệnh bên dưới | Đã kiểm chứng local (schema 0 lỗi, 56/56 link 200) |
| Bản thân các công cụ | Mỗi mục link tới repo/bản phát hành **chính thức** của công cụ; cài từ đó bằng Apple ID của bạn | Giấy phép/iOS từng công cụ ghi trong danh mục |

```bash
git clone https://github.com/trongnguyenn111/iphone-toolkit.git
cd iphone-toolkit
python3 -m http.server 8000
# rồi mở http://localhost:8000
```

## Vì sao iPhone Toolkit

- **Chỉ nguồn chính thức.** Mỗi mục link tới repo của tác giả gốc kèm giấy phép thật —
  không IPA bẻ khóa, không chứng chỉ doanh nghiệp dùng chung, không script/key hack.
- **Dữ liệu trung thực.** `ios_min` có nguồn chính thức 47/56 mục, hỗ trợ iPhone 11 có
  nguồn 7/56; phần còn lại ghi **"Chưa rõ"** thay vì đoán, mục nào có nguồn đều ghi URL
  nguồn + ngày kiểm.
- **Làm cho người Việt.** Tìm không dấu (`gia lap` ra `giả lập`), hướng dẫn tiếng Việt về
  sideload an toàn và an toàn iCloud, ghi rõ rủi ro từng công cụ.
- **Dùng offline được.** PWA precache toàn bộ danh mục (56/56 công cụ, 0 request CDN);
  chỉ link tải công cụ mới cần mạng.

## Dùng thử trong 1 phút 🚀

1. Mở trang Toolkit trên Safari (bản web) hoặc chạy local theo mục *Cách chạy local* bên dưới.
2. Gõ thử `gia lap` (không dấu) → chọn **iOS của máy bạn** để lọc đúng máy.
3. Bấm vào một công cụ xem link chính thức/giấy phép/rủi ro; bấm tim để lưu **Yêu thích**.
4. Chọn tối đa **3 công cụ** để **So sánh** cạnh nhau trước khi quyết định cài.
5. **Cài như app:** Safari → **Chia sẻ → Thêm vào MH chính** (PWA, dùng offline phần danh mục).

Muốn quay video giới thiệu? Kịch bản sẵn 30–45 giây: [docs/TIKTOK.md](docs/TIKTOK.md).

## Tính năng và phạm vi dự án

Ở mức phạm vi nội dung và dữ liệu, dự án tập trung vào các phần sau (cách trình bày giao diện cụ thể có thể thay đổi tùy theo bản triển khai thực tế):

- **Tra cứu danh mục công cụ:** Tổng hợp danh sách các công cụ mã nguồn mở dành cho iPhone từ tệp dữ liệu `data/tools.json`.
- **Tìm kiếm không dấu & lọc theo iOS của máy:** Hỗ trợ tìm tiếng Việt không dấu (ví dụ gõ `gia lap` ra các công cụ `giả lập`), lọc theo phiên bản iOS hiện có của thiết bị (giữ lại các mục chưa rõ `ios_min` kèm nhãn `? iOS chưa xác minh`) và hiển thị bộ đếm kết quả trực tiếp.
- **Yêu thích & So sánh công cụ cạnh nhau:** Đánh dấu yêu thích từng công cụ lưu cục bộ bằng `localStorage`, lọc nhanh **Chỉ yêu thích**, và chọn tối đa **3 công cụ** để so sánh trực tiếp cạnh nhau theo bảng (nhóm, iOS tối thiểu, iPhone 11, giấy phép, cách cài, rủi ro, ngày kiểm chứng, liên kết chính thức) kèm nút xóa lựa chọn và trạng thái rỗng tiếng Việt rõ ràng.
- **Chia sẻ liên kết đã lọc:** Trạng thái tìm kiếm/lọc/sắp xếp nằm trên URL (ví dụ `?q=gia+lap&ios=17.4`), kèm nút **Chia sẻ liên kết** dùng bảng chia sẻ hệ thống hoặc sao chép vào bộ nhớ tạm.
- **Thông tin giấy phép và yêu cầu hệ thống:** Cung cấp thông tin về giấy phép mã nguồn mở, nguồn phát hành chính thức và yêu cầu hệ điều hành iOS (khi được tác giả gốc công bố).
- **Hướng dẫn sideload an toàn:** Tài liệu giải thích nguyên tắc ký và cài đặt ứng dụng bằng Apple ID chính chủ, giảm thiểu rủi ro cho thiết bị.
- **Bảo mật tài khoản iCloud / Apple ID:** Hướng dẫn nhận biết dấu hiệu đăng nhập trái phép, xử lý khi mất máy và phòng tránh liên kết lừa đảo.
- **Mở rộng bởi cộng đồng:** Quy chuẩn rõ ràng để người dùng đóng góp, kiểm chứng và bổ sung công cụ mã nguồn mở mới vào danh mục.

## Minh họa giao diện

> **Ghi chú trung thực:** Các ảnh dưới đây được chụp tự động bằng trình duyệt **Chromium 140 headless** khi render trực tiếp `index.html` với dữ liệu thật `data/tools.json` ở khung nhìn desktop (`1200px`) và di động (`390px`) — không phải ảnh chụp từ iPhone vật lý.

### Giao diện desktop (1200px — 56 công cụ, Yêu thích & thanh So sánh 3/3)

![Giao diện desktop iPhone Toolkit Việt Nam với 56 công cụ, yêu thích và thanh so sánh 3 công cụ](docs/demo/desktop-1200-demo.png)

### Giao diện di động 390px (nền đen thuần, 56 công cụ / 8 nhóm / 47 mục `ios_min` có nguồn)

![Giao diện di động 390px nền đen thuần với 56 công cụ mã nguồn mở, 8 nhóm và 47 mục có ios_min kèm nguồn](docs/demo/mobile-390-demo.png)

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

- `README.md` / `README.vi.md` / `README.zh-CN.md` — Giới thiệu tổng quan dự án (English / Tiếng Việt / 中文), ảnh minh họa giao diện, hướng dẫn chạy local và cảnh báo an toàn.
- `CHANGELOG.md` — Lịch sử thay đổi và số liệu kiểm chứng qua từng mốc cập nhật.
- `VERDICT.md` — Báo cáo kiểm chứng độc lập, số đo render 390px và các hạng mục còn tồn đọng.
- `CONTRIBUTING.md` — Quy định, tiêu chí kiểm chứng và hướng dẫn đóng góp cho dự án.
- `LICENSE` — Toàn văn giấy phép MIT của dự án.
- `docs/` — Thư mục chứa tài liệu hướng dẫn tiếng Việt và ảnh minh họa giao diện (`docs/demo/`):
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

## Câu hỏi thường gặp

- **Toolkit có cài app hộ không?** Không — đây là danh mục tra cứu + hướng dẫn; bạn tự cài từ link chính thức của từng công cụ.
- **Sao nhiều mục ghi "Chưa rõ" iPhone 11/iOS?** Vì tác giả gốc chưa công bố nguồn chính thức; dự án không suy đoán, mục nào có nguồn đều ghi URL + ngày kiểm.
- **Sideload có mất bảo hành/khóa máy không?** Ký bằng Apple ID của chính bạn là đường chính thức cho nhà phát triển; tránh IPA bẻ khóa/chứng chỉ dùng chung. Ký miễn phí thường ~7 ngày ký lại, tối đa 3 app.
- **Dùng offline được không?** Có, phần danh mục PWA đã precache; link tải công cụ vẫn cần mạng.
- **Đã test trên iPhone thật chưa?** Chưa đầy đủ — mới đo Chromium headless 390px, xem mục *Trạng thái dữ liệu & PWA* cuối trang.

## Giấy phép

Dự án được phát hành theo giấy phép **MIT**. Xem chi tiết tại tệp [LICENSE](LICENSE).


## Trạng thái dữ liệu & PWA (kiểm chứng 22/12/2026)

- Danh mục: **56 công cụ / 8 nhóm** (`sideload`: 12, `emulator`: 10, `productivity`: 7, `media`: 6, `files`: 6, `customize`: 5, `safety`: 5, `developer`: 5) trong `data/tools.json`, validate theo `data/schema.json` (Draft 2020-12): **0 lỗi**, **56/56** `id` và `github_url` duy nhất.
- `ios_min` có nguồn chính thức: **47/56 mục** (đã rà lại đủ **9/9** mục `null` ngày 22/12/2026; cả **9/56 mục giữ `null`** vì là công cụ máy tính/CLI, ứng dụng web, nguồn dữ liệu AltStore/SideStore hoặc danh sách tham khảo không có `ios_min` chính thức — không đoán).
- `iphone11` có nguồn chính thức kiểm chứng từ README/Wiki/tài liệu iOS chính thức của repo & Apple Support (không suy đoán từ `ios_min`): **7/56 mục** (đã rà lại đủ **52/52** mục `null` ngày 22/12/2026, bổ sung **+3** mục mới có nguồn: `Provenance`, `UTM`, `WorkTweaks`, bên cạnh `PojavLauncher`, `Misaka`, `Amethyst (iOS)`, `TrollStore`; tất cả đều ghi URL nguồn + ngày kiểm trong `source_note`). **49/56 mục giữ `null`** kèm nhãn giao diện **Chưa rõ** — và toàn bộ danh mục **chưa test trên Safari / iPhone vật lý thật**.
- Tìm kiếm, lọc, yêu thích & so sánh: hỗ trợ tìm tiếng Việt không dấu (`gia lap` khớp `giả lập` = **11/56**), lọc `iOS của máy bạn` (`#filter-ios`, giữ nguyên 9 mục chưa rõ `ios_min` kèm nhãn `? iOS chưa xác minh`), lọc `Chỉ hỗ trợ iPhone 11` (**7/56**), đánh dấu **Yêu thích** lưu bằng `localStorage` + lọc **Chỉ yêu thích**, và **So sánh tối đa 3 công cụ cạnh nhau** đủ 8 nhóm thông số (nhóm, iOS tối thiểu, iPhone 11, giấy phép, cách cài, rủi ro, cập nhật, liên kết) kèm nút **Xóa lựa chọn**, cảnh báo giới hạn ngay trong cả thanh so sánh lẫn modal chi tiết, và trạng thái rỗng tiếng Việt rõ ràng.
- Khả năng tiếp cận (a11y) & bàn phím: chuẩn hóa `aria-labelledby="modal-title"`, khóa nền `aria-hidden="true"` + `inert` khi mở modal, `#modal-body` hỗ trợ cuộn bằng bàn phím (`tabindex="0"`), khôi phục tiêu điểm an toàn khi đóng modal hoặc bỏ yêu thích trong bộ lọc yêu thích; bảng so sánh gắn `<caption>` + `id`/`headers` trên **24/24** ô `<td>` và giữ tiêu điểm hợp lý khi xóa chip/cột/xóa lựa chọn; tách vùng `aria-live` khỏi lưới 56 thẻ và thanh nút tương tác; đồng bộ `aria-pressed` cho **6/6** nút chọn nhanh iOS và nâng độ rõ viền `:focus-visible`.
- Kiểm thử render 390px trên trình duyệt **Chromium 140.0.7339.16** headless (khung nhìn `390×844` DPR 2):
  - Trạng thái mặc định: `scrollWidth = 390px`, **0 phần tử tràn ngang**, **248/248** vùng chạm đạt `>= 44px`, **7/7** ô nhập/chọn đạt cỡ chữ `16px` (cao `48px`, tránh auto-zoom iOS), **0 lỗi console**, **0 request mạng ngoài / CDN**.
  - Trạng thái so sánh 3 công cụ cạnh nhau (`390×844`): `scrollWidth = 390px`, **0 phần tử tràn ngang**, **260/260** vùng chạm đạt `>= 44px`, **0 lỗi console**.
  - **Giới hạn kiểm thử:** Mới kiểm thử trên Chromium 140 headless (Linux), **chưa test trên trình duyệt Safari hay iPhone vật lý thật** (gồm cài đặt PWA "Thêm vào MH chính" và kiểm chứng thực tế trên máy iPhone 11).
- Hiệu năng & offline (PWA): dùng `Intl.Collator('vi')` tính sẵn 3 thứ tự sắp xếp khi nạp dữ liệu, gắn sẵn 56 thẻ công cụ và chỉ bật/tắt `hidden` khi lọc (chỉ sắp xếp lại DOM khi đổi kiểu sắp xếp) và cập nhật cục bộ nút thẻ khi chọn so sánh. Đo thực tế trước/sau trên Chromium 140 `390×844` DPR 2 (JS + layout đồng bộ): lọc `56 ↔ 11` giảm từ `71.39ms` → **`33.38ms`** (**-53.2%**), đổi bộ lọc iOS giảm từ `130.67ms` → **`31.23ms`** (**-76.1%**), đổi sắp xếp giảm từ `150.77ms` → **`85.65ms`** (**-43.2%**), bật/tắt so sánh giảm từ `12.55ms` → **`4.48ms`** (**-64.3%**). Service Worker nâng lên cache `v5` (`iphone-toolkit-static-v5` / `iphone-toolkit-data-v5`), precache đủ **13/13** tài nguyên tĩnh + `data/tools.json`, đã kiểm tải lại ở chế độ ngoại tuyến hiển thị đủ **56/56** công cụ với **0 lỗi console** và **0 CDN/request ngoài**.
- Liên kết kiểm ngày 22/12/2026: GitHub `HEAD` **56/56 trả 200**; **5/5** URL nguồn mới bổ sung trả `200`.
- Icon PWA PNG đã tạo từ SVG gốc: `icons/icon-192.png` (192×192), `icons/icon-512.png` (512×512), `icons/icon-maskable-512.png` (512×512 maskable), `icons/apple-touch-icon.png` (180×180); manifest + service worker (cache `v5`) đã khớp các file này và chạy hoàn toàn offline không CDN.
- Chỉ liệt kê công cụ/đường chính thức: không IPA bẻ khóa, không chứng chỉ ESign dùng chung, không script hack/key. `AltLoad` là source-available (không phải open source); `Impactor` và `PojavLauncher` đã archived và có cảnh báo trong dữ liệu (đã bổ sung dự án kế nhiệm `Amethyst (iOS)`).
