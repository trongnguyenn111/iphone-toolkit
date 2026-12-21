# Thiết kế hệ thống — Opus 5.5 qua Arena Router

# iPhone Toolkit Việt Nam

**Một danh mục có kiểm chứng, không phải kho IPA.** Web app giúp người dùng trả lời ba câu hỏi: *Công cụ này làm gì? Có bằng chứng chạy trên iPhone 11 của mình không? Lấy và cài từ đâu cho an toàn?* Bản v1.0 đặt mục tiêu **ít nhất 40 công cụ mã nguồn mở đã duyệt**, không tính bản nháp, mục trùng hay dự án chỉ công khai mã mà không có giấy phép rõ ràng.

## 1) Kiến trúc + cấu trúc thư mục

Dùng **Astro xuất HTML tĩnh, TypeScript, CSS thuần và một ít JavaScript** cho tìm kiếm, bộ lọc và kiểm tra tương thích. Deploy lên GitHub Pages; không backend, không API key, không tài khoản trên web app. Trang chi tiết được tạo lúc build, có URL riêng để chia sẻ và đọc được ngay cả khi JavaScript bị tắt.

```text
iphone-toolkit-vn/
├── data/tools/                  # Một JSON cho mỗi công cụ
├── schemas/tool.schema.json     # JSON Schema cho dữ liệu đóng góp
├── src/
│   ├── pages/                   # Trang chủ, danh mục, chi tiết, tra tương thích
│   ├── components/              # Thẻ công cụ, bộ lọc, nhãn bằng chứng
│   ├── content/guides/          # Hướng dẫn sideload, iCloud, đóng góp
│   └── lib/                     # Chuẩn hóa tìm kiếm, so phiên bản, sinh chỉ mục
├── public/                      # Manifest, icon PWA, trang dự phòng offline
├── scripts/                     # Kiểm tra dữ liệu, sinh báo cáo kiểm chứng
├── tests/                       # Schema, tương thích, luồng UI, offline
├── .github/                     # Mẫu PR, CI, deploy
├── README.md
└── CONTRIBUTING.md
```

- **Luồng dữ liệu:** PR sửa JSON → CI kiểm tra cấu trúc và tham chiếu → maintainer đối chiếu nguồn → build trang HTML và chỉ mục tìm kiếm → deploy. PR không được dùng quyền deploy hay secrets; job deploy chỉ chạy sau khi merge vào nhánh chính.
- **Tìm kiếm tại máy:** chỉ mục JSON nhỏ, nạp khi cần; tìm có dấu hoặc không dấu, kể cả `đ` → `d`. Bộ lọc nhóm, iPhone 11 và giấy phép có thể chia sẻ qua URL. Hồ sơ máy không đưa vào URL.
- **PWA:** cache giao diện, chỉ mục và hướng dẫn cốt lõi sau lần tải thành công; trang chi tiết đã mở có thể đọc lại offline. Hiện ngày của bản dữ liệu đang xem và nút tải bản mới khi có cập nhật. Kiểm thử service worker dưới đường dẫn repo GitHub Pages, không chỉ ở `/`.
- **Chạy local:** `npm ci && npm run dev`; dùng `npm run build && npm run preview` để thử bản gần production. Không cần `.env`. Không nhúng analytics, font CDN hoặc script bên thứ ba.

## 2) Schema dữ liệu + quy tắc kiểm chứng

| Trường | Nội dung và quy tắc |
|---|---|
| `id`, `name`, `summaryVi`, `category`, `tags` | `id` ổn định, duy nhất; một nhóm chính trong tám nhóm; mô tả tiếng Việt do người đóng góp viết. |
| `repoUrl`, `releaseUrl`, `reviewedVersion` | Kho upstream, trang phát hành chính thức nếu có, và tag hoặc commit đã rà soát. Không lấy bản reupload làm nguồn cài. |
| `kind`, `hostPlatforms`, `installMethods` | Phân biệt app chạy trên iPhone, công cụ chạy trên máy tính hỗ trợ iPhone và web app; ghi rõ cần Mac/Windows/Linux hay không. |
| `license.expression`, `license.evidenceId` | Biểu thức SPDX và bằng chứng giấy phép của phần mã được giới thiệu, tại bản đã rà soát. |
| `compatibility[]` | Mỗi mục ghi model, phiên bản iOS hoặc khoảng được công bố, phiên bản công cụ, mức bằng chứng và `evidenceId`. Mức bằng chứng: `tested`, `upstream-declared`, `unknown`. |
| `requirements`, `warnings` | Điều kiện như cần máy tính, tài khoản hoặc cáp; cảnh báo về tài khoản, quyền truy cập, dữ liệu và nguồn tải. Không mặc định thiếu dữ liệu là an toàn. |
| `evidence[]`, `lastReviewedAt`, `status` | Mỗi bằng chứng có URL, loại nguồn, ngày đối chiếu và ghi chú ngắn về điều nguồn đó xác nhận. Trạng thái: `draft`, `published`, `archived`. |

**Quy tắc chống bịa:**

1. **Giấy phép:** đối chiếu `LICENSE`, `COPYING` hoặc thông báo cấp phép của upstream tại tag/commit, không chỉ dựa vào nhãn GitHub. Giữ nguyên `AND`/`OR` nếu upstream dùng nhiều giấy phép. Nếu mã nguồn, tài nguyên và bản phân phối có điều khoản khác nhau, ghi riêng phạm vi. Nếu giấy phép thiếu, mơ hồ hoặc không phải mã nguồn mở, mục đó không tính vào 40.
2. **iOS và iPhone 11:** tài liệu chỉ ghi “iOS tối thiểu” không đủ để gắn nhãn “đã thử trên iPhone 11”. Nhãn **Đã thử** cần đủ model, phiên bản iOS, phiên bản công cụ, thao tác đã thử, kết quả và ngày thử. **Upstream công bố** chỉ hiển thị đúng phạm vi nguồn nêu. Không suy rộng một lần thử thành cả dải iOS, hoặc từ iPhone 11 sang 11 Pro.
3. **Thiếu bằng chứng → chưa xác minh**, không biến thành “tương thích” hay “không tương thích”. So phiên bản iOS theo từng thành phần số, không so chuỗi; tách bản beta khỏi bản ổn định.
4. **CI kiểm tra cấu trúc, người duyệt kiểm tra ý nghĩa.** CI chặn ID trùng, SPDX sai cú pháp, khoảng phiên bản sai và tham chiếu bằng chứng bị thiếu. Maintainer mới là người xác nhận nguồn có thực sự hỗ trợ kết luận. PR đổi giấy phép, tương thích hoặc link cài phải chỉ ra nguồn mới; mục quá hạn rà soát hiện nhãn “cần kiểm tra lại”.

## 3) UX mobile-first

| Màn hình | Thiết kế |
|---|---|
| **Trang chủ** | Ô “Tìm công cụ” và hai lối vào rõ ràng: **Kiểm tra máy của tôi** và **Đọc trước khi sideload**. Bên dưới là tám nhóm: sideload, tùy biến không jailbreak, giả lập, media, tệp, năng suất, an toàn và nhà phát triển. |
| **Danh mục** | Thẻ một cột trên điện thoại: tên, công dụng, loại công cụ, giấy phép và nhãn tương thích. Bộ lọc mở từ nút có số điều kiện đang chọn, có “Xóa tất cả”. Lọc **iPhone 11** mặc định chỉ hiện kết quả có bằng chứng phù hợp; có tùy chọn xem cả mục chưa xác minh. |
| **Chi tiết** | Thứ tự: làm được gì → có phù hợp không → cần gì → rủi ro → link upstream và bằng chứng. Nút chính ghi **Mở trang phát hành chính thức**, không ghi “Cài ngay” nếu website chỉ dẫn ra ngoài. |
| **Kiểm tra máy** | Người dùng tự chọn model và nhập iOS theo chỉ dẫn **Cài đặt → Cài đặt chung → Giới thiệu**. Kết quả: **Có bằng chứng phù hợp**, **Không đáp ứng yêu cầu đã công bố**, hoặc **Chưa đủ dữ liệu**; luôn kèm lý do. Không đoán model từ trình duyệt, không hỏi IMEI, serial hay Apple Account. |
| **Hướng dẫn & đóng góp** | Checklist ngắn, đọc được offline; tách “Sideload an toàn” khỏi “Bảo vệ Apple Account và iCloud”. Nút “Báo dữ liệu sai” mở mẫu GitHub với ID công cụ, không đính kèm hồ sơ máy. |

Dùng cỡ chữ dễ đọc, vùng chạm tối thiểu 44 × 44 CSS px cho điều khiển chính, focus rõ và nhãn chữ đi kèm màu. Nếu người dùng muốn nhớ cấu hình máy, lưu cục bộ và có nút xóa.

## 4) Rủi ro pháp lý/an toàn sideload và cách ghi cảnh báo

- **Kênh cài:** ưu tiên App Store hoặc TestFlight chính thức nếu có. Với công cụ tự build, dẫn đến hướng dẫn upstream và tài liệu Apple phù hợp. Nêu rõ yêu cầu về máy tính, tài khoản, khu vực, iOS hoặc thời hạn ký **chỉ khi có nguồn cho phương thức đó**. Không hướng dẫn dùng chứng chỉ doanh nghiệp không rõ nguồn, né quản lý thiết bị hay vượt khóa iCloud.
- **Nguồn cài và dữ liệu:** công khai mã nguồn không chứng minh file IPA phát hành được build từ đúng mã đó. Không mirror IPA, không gắn nhãn “an toàn tuyệt đối”. Dặn người dùng sao lưu dữ liệu quan trọng và xem xét quyền trước khi cấp; dừng nếu một app không liên quan yêu cầu cài cấu hình quản lý hoặc chứng chỉ gốc.
- **Apple Account và iCloud:** web app không nhận mật khẩu, mã 2FA, mã khôi phục hay bản sao lưu. Hướng dẫn bật xác thực hai yếu tố, kiểm tra thiết bị tin cậy trong Cài đặt và chỉ đăng nhập qua giao diện Apple mà người dùng chủ động mở. Không đưa lời khuyên tắt 2FA hoặc Find My để cài công cụ.
- **Bản quyền và phân phối:** giấy phép mã nguồn không tự cấp quyền phân phối ROM, BIOS, nội dung media, logo hay bản build chứa tài sản bên thứ ba. Không lưu trữ hoặc dẫn tới nguồn nội dung không được phép. Ghi rõ dự án không liên kết với Apple và có kênh báo cáo link độc hại hoặc vi phạm.

Đặt cảnh báo **ngay trước hành động liên quan**, không giấu trong chân trang. Ví dụ:

> **Chưa xác minh trên iPhone 11:** upstream chỉ công bố phiên bản iOS tối thiểu. Kiểm tra yêu cầu của bản phát hành trước khi cài.  
> **Dừng nếu bị yêu cầu cung cấp mã 2FA:** danh mục này không cần tài khoản Apple. Không gửi mật khẩu hoặc mã xác minh cho website hay người hỗ trợ bên thứ ba.

## 5) Roadmap v0.1–v1.0

| Mốc | Phạm vi và điều kiện hoàn thành |
|---|---|
| **v0.1 — Lát cắt chạy được** | Trang danh mục, chi tiết, schema, CI và 8 mục đã duyệt, mỗi nhóm một mục. README có lệnh chạy local và ảnh giao diện thật. |
| **v0.2 — Tra cứu hữu ích** | 20 mục đã duyệt; tìm có/không dấu; lọc nhóm, iPhone 11, giấy phép; màn tra tương thích giải thích được từng kết quả. |
| **v0.3 — PWA và an toàn** | 30 mục; manifest, offline, cập nhật cache; hướng dẫn sideload và iCloud. Chạy checklist trên Safari iPhone thật và ghi kết quả. |
| **v1.0 — Sẵn sàng nhận đóng góp** | Ít nhất 40 mục mã nguồn mở đã duyệt, đủ tám nhóm. Hoàn thiện mẫu PR, quy trình báo sai, báo cáo kiểm chứng và bản demo GitHub Pages. |

Các số trên là **mốc nghiệm thu**, không phải số liệu hiện có. Với hồ sơ GitHub học sinh, demo chạy được, một PR mẫu có bằng chứng và báo cáo test tái lập được có giá trị hơn badge hay số sao.

## 6) Tiêu chí kiểm chứng đo được

| Hạng mục | Điều kiện đạt v1.0 |
|---|---|
| **Danh mục** | ≥40 mục `published` không trùng dự án, đủ tám nhóm. 100% có repo upstream, phiên bản/commit đã rà soát và bằng chứng giấy phép. |
| **Tương thích** | 100% nhãn “Đã thử” truy được tới biên bản thử. Test tự động bao phủ thiếu bằng chứng, ngoài dải, sai model, beta và so phiên bản như `18.9 < 18.10`. |
| **Tìm kiếm và lọc** | `gia lap` tìm ra mục chứa `giả lập`; kết hợp nhóm + iPhone 11 + giấy phép cho đúng kết quả trên dữ liệu kiểm thử. Tải lại URL giữ đúng bộ lọc. |
| **Mobile và tiếp cận** | Không cuộn ngang ở chiều rộng 320 px. Hoàn thành luồng tìm → lọc → chi tiết bằng bàn phím; kiểm tra VoiceOver trên Safari iPhone. |
| **Hiệu năng** | Ngân sách HTML + CSS + JS + chỉ mục của lượt mở danh mục ≤ 200 KB truyền tải khi nén, không tính ảnh. Mục tiêu Lighthouse mobile ≥ 90 cho Performance; lưu cấu hình và trung vị của ba lượt đo. |
| **PWA và quyền riêng tư** | Sau một lần tải thành công, bật chế độ máy bay vẫn mở được danh mục, tìm kiếm, hướng dẫn cốt lõi và trang chi tiết đã mở. Kiểm tra không có yêu cầu mạng bên thứ ba trong luồng đọc/tra cứu mặc định. |
| **Đóng góp và vận hành** | CI chặn PR mẫu có SPDX sai, ID trùng hoặc tuyên bố tương thích thiếu nguồn. Clone sạch chạy được bằng các lệnh trong README, không cần secrets; trang có thể đánh dấu mục quá 180 ngày chưa rà soát. |