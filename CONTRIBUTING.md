# Hướng dẫn đóng góp cho iPhone Toolkit Việt Nam

Cảm ơn bạn đã quan tâm và dành thời gian đóng góp cho **iPhone Toolkit Việt Nam** (xem tổng quan tại [README.md](README.md)). Mục tiêu của dự án là xây dựng nguồn tra cứu công cụ mã nguồn mở minh bạch, hợp pháp và tài liệu tiếng Việt dễ hiểu, an toàn cho người dùng iPhone.

## Quy trình đóng góp chung

Bạn có thể đóng góp sửa lỗi chính tả, cải thiện nội dung tài liệu hướng dẫn hoặc bổ sung công cụ mã nguồn mở mới theo quy trình khái quát sau:

1. Tạo bản sao (fork) kho mã nguồn dự án về tài khoản cá nhân của bạn.
2. Tạo một nhánh (branch) làm việc riêng với tên gọi ngắn gọn, thể hiện rõ nội dung thay đổi.
3. Thực hiện chỉnh sửa tài liệu hoặc cập nhật dữ liệu danh mục và tự kiểm tra lại trên máy cá nhân.
4. Gửi yêu cầu gộp mã (Pull Request) kèm phần mô tả ngắn gọn về những gì bạn đã thêm/sửa cùng đường dẫn nguồn chính thức dùng để kiểm chứng.

## Cách thêm công cụ vào `data/tools.json`

Để đề xuất bổ sung một công cụ mới vào danh mục, hãy thực hiện lần lượt các bước sau:

1. Mở tệp `data/tools.json` hiện tại để kiểm tra cấu trúc cấp gốc (`{ "version", "updated_at", "tools" }`, kèm `"$schema"` tùy chọn trỏ tới `data/schema.json`) và đảm bảo công cụ bạn định thêm chưa có trong danh mục. Lưu ý không sao chép cấu trúc từ `data/tools.sample.json` vì đó là dữ liệu mẫu dự phòng cũ, không theo chuẩn 14 trường hiện hành.
2. Truy cập trực tiếp kho mã nguồn GitHub (`https://github.com/...`) và trang chủ chính thức (nếu có) của tác giả để thu thập thông tin xác thực (tên gọi, chức năng, giấy phép, yêu cầu iOS, tình trạng duy trì).
3. Đọc kỹ bảng cấu trúc 14 trường bắt buộc, bảng 8 slug `category` và ví dụ minh họa tại [docs/them-cong-cu.md](docs/them-cong-cu.md).
4. Thêm một đối tượng (object) JSON mới có **đúng 14 trường bắt buộc** (không thừa, không thiếu) vào mảng `tools` trong `data/tools.json`, đồng thời cập nhật trường `updated_at` (`YYYY-MM-DD`) ở cấp gốc.
5. Đối chiếu cú pháp và kiểu dữ liệu với `data/schema.json`, đồng thời mở thử toàn bộ đường dẫn trước khi gửi Pull Request.

## Tiêu chí công cụ được chấp nhận

Một công cụ chỉ được đưa vào `data/tools.json` khi đáp ứng đầy đủ các tiêu chí sau:

- **Mã nguồn mở (OSS) chính thức:** Mã nguồn được công khai minh bạch để cộng đồng có thể kiểm tra.
- **Nguồn gốc rõ ràng:** Có kho mã nguồn (repository) hoặc trang phát hành chính thức thuộc quyền quản lý của tác giả hoặc nhóm phát triển gốc.
- **Giấy phép hợp lệ:** Công bố rõ ràng giấy phép mã nguồn mở trong kho mã nguồn.
- **Trạng thái duy trì minh bạch:** Ưu tiên các dự án còn đang được duy trì; trường hợp dự án đã ngừng cập nhật hoặc chuyển sang trạng thái lưu trữ (archived) nhưng vẫn có giá trị tham khảo hợp pháp, bắt buộc phải ghi rõ trạng thái này trong trường `risk_vi` (kèm thông tin tại `last_updated`).
- **Mô tả tiếng Việt trung thực:** Giải thích đúng chức năng thực tế bằng tiếng Việt dễ hiểu, không gây hiểu lầm cho người dùng phổ thông.

## Quy tắc kiểm chứng giấy phép, phân nhóm và thông số kỹ thuật

Dự án đề cao tính chính xác theo lược đồ `data/schema.json` và không chấp nhận thông tin suy đoán:

- **Phân nhóm bằng slug chuẩn (`category`):** Bắt buộc dùng đúng 1 trong 8 giá trị enum slug (`sideload`, `customize`, `emulator`, `media`, `files`, `productivity`, `safety`, `developer`) theo bảng ánh xạ tại [docs/them-cong-cu.md](docs/them-cong-cu.md); không ghi tên nhóm bằng tiếng Việt tự do.
- **Kiểm chứng giấy phép (`license`):** Mở trực tiếp tệp giấy phép (thường là `LICENSE` hoặc `COPYING`) trong kho mã nguồn GitHub gốc (`https://github.com/...`) để ghi đúng tên/mã giấy phép chuẩn (ví dụ: `MIT`, `GPL-3.0`, `AGPL-3.0`, `Apache-2.0`; có thể kèm ghi chú ngắn trong ngoặc đơn khi GitHub API trả `NOASSERTION` khác tệp giấy phép trong repo). Dù schema cho phép kiểu `string` hoặc `null`, vui lòng không thêm vào danh mục những dự án không thể xác minh giấy phép hợp lệ.
- **Kiểm chứng yêu cầu iOS tối thiểu (`ios_min`):** Chỉ ghi chuỗi phiên bản dạng `"x.y"` (ví dụ `"16.0"`, `"17.4"`) khi tài liệu chính thức, ghi chú phát hành hoặc tệp cấu hình chính thức của dự án có công bố rõ.
- **Đánh dấu kiểm chứng (`verified`), nguồn kiểm chứng (`source_note`) và ngày cập nhật (`last_updated`):** Chỉ đặt `verified` là `true` sau khi đã trực tiếp đối chiếu thông tin từ nguồn chính thức (nếu chưa kiểm chứng đầy đủ phải đặt `false`); bắt buộc ghi chuỗi không rỗng vào `source_note` nêu rõ nguồn/cách kiểm chứng và ngày thực hiện; trường `last_updated` bắt buộc theo định dạng `YYYY-MM-DD` (không ghi `"Chưa xác minh"`).
- **Quy ước `null` cho thông tin chưa rõ:** Tuyệt đối không đoán mò hoặc sao chép thông tin truyền miệng chưa kiểm chứng. Những chi tiết không có hoặc chưa xác minh được phải điền đúng quy ước `null` của schema tại [docs/them-cong-cu.md](docs/them-cong-cu.md): đặt `homepage` là `null` nếu không có/chưa rõ trang chủ riêng (không dùng chuỗi rỗng `""`), đặt `ios_min` là `null` khi chưa rõ phiên bản tối thiểu (không ghi `"Chưa xác minh"`), đặt `iphone11` là `null` khi chưa rõ/chưa có bằng chứng kiểm chứng (`true` chỉ khi có bằng chứng hỗ trợ, `false` chỉ khi có bằng chứng không hỗ trợ — không mặc định đặt `false`), đặt `verified` là `false` khi chưa kiểm chứng trực tiếp, và nêu rõ rủi ro hoặc giới hạn thật trong `risk_vi`. Nếu nguồn gốc dự án hoặc giấy phép không thể xác minh thì không thêm công cụ đó.

## Nội dung bị cấm tuyệt đối

Dự án từ chối mọi đóng góp liên quan đến các nội dung sau:

- Tệp cài đặt IPA đã bị bẻ khóa (cracked), bản chỉnh sửa trái phép (mod), công cụ vượt bản quyền hoặc gian lận thương mại.
- Chứng chỉ doanh nghiệp dùng chung, dịch vụ ký hộ không chính thống hoặc cấu hình quản lý thiết bị không rõ nguồn gốc.
- Bản ROM trò chơi lậu, tệp BIOS/firmware có bản quyền hoặc dữ liệu vi phạm sở hữu trí tuệ.
- Tài khoản Apple ID và mật khẩu chia sẻ/dùng chung dưới mọi hình thức.
- Khóa kích hoạt lậu (key/serial), mã kịch bản tấn công (script hack), công cụ khai thác trái phép.
- Liên kết rút gọn kiếm tiền, liên kết chuyển hướng qua trang quảng cáo hoặc che giấu nguồn gốc thực sự.
- Phần mềm độc hại, mã gián điệp hoặc công cụ thu thập dữ liệu người dùng trái phép.

**Lý do:** Đảm bảo tuân thủ quy định pháp luật về bản quyền phần mềm, đồng thời bảo vệ an toàn thiết bị, dữ liệu cá nhân và tài khoản Apple ID / iCloud của người dùng (tham khảo thêm tại [docs/sideload-an-toan.md](docs/sideload-an-toan.md) và [docs/an-toan-icloud.md](docs/an-toan-icloud.md)).

## Chuẩn viết mô tả công cụ

- Sử dụng tiếng Việt có dấu đầy đủ, câu văn gãy gọn, trung lập và dễ hiểu.
- Không quảng cáo quá đà, không dùng từ ngữ phóng đại hoặc hứa hẹn tuyệt đối.
- Không tự bịa đặt tính năng, số liệu thống kê, lượt tải, điểm hiệu năng hay tỉ lệ thành công.
- Ghi nhận trung thực các giới hạn hoặc yêu cầu đi kèm của công cụ (ví dụ: cần máy tính hỗ trợ ở bước đầu, giới hạn theo chính sách hệ điều hành...) theo tài liệu chính thức của tác giả.

## Kiểm tra trước khi gửi Pull Request

Trước khi gửi đóng góp, hãy tự rà soát nhanh danh sách sau:

- [ ] Tệp `data/tools.json` có cú pháp JSON hợp lệ, cấp gốc giữ đúng cấu trúc `{ "version", "updated_at", "tools" }` và mỗi đối tượng công cụ có **đúng 14 trường bắt buộc** (không thừa, không thiếu) khớp với `data/schema.json` cùng hướng dẫn tại [docs/them-cong-cu.md](docs/them-cong-cu.md).
- [ ] Trường `id` đúng định dạng slug `^[a-z0-9]+(-[a-z0-9]+)*$`, trường `category` dùng đúng 1 trong 8 slug chuẩn (`sideload`, `customize`, `emulator`, `media`, `files`, `productivity`, `safety`, `developer`).
- [ ] Đường dẫn `github_url` bắt đầu bằng `https://github.com/` trỏ thẳng tới kho mã nguồn gốc; `homepage` là URL chính thức hợp lệ hoặc `null` (không dùng `""`).
- [ ] Công cụ mới không bị trùng lặp (cả về `id` lẫn `github_url`) với bất kỳ công cụ nào đã có trong `data/tools.json`.
- [ ] Các trường `license`, `ios_min` (`"x.y"` hoặc `null`), `iphone11` (`true`, `false` hoặc `null`), `last_updated` (`YYYY-MM-DD`), `verified` (`boolean`) và `source_note` (chuỗi không rỗng ghi nguồn/ngày kiểm chứng) đã được điền trung thực từ nguồn chính thức; mọi giới hạn và rủi ro thực tế đã được nêu rõ trong `risk_vi`.
- [ ] Nội dung hoàn toàn tuân thủ quy định bản quyền và không chứa bất kỳ mục nào thuộc danh sách cấm.
