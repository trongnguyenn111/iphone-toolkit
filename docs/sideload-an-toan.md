# Hướng dẫn Sideload an toàn trên iPhone

Tài liệu này giúp bạn hiểu đúng bản chất của việc sideload ứng dụng trên iPhone và các nguyên tắc tự bảo vệ thiết bị, dữ liệu cũng như tài khoản cá nhân khi trải nghiệm phần mềm mã nguồn mở.

## Sideload là gì và khi nào cần dùng?

**Sideload** trên iOS là hình thức cài đặt ứng dụng thông qua tệp gói cài đặt (`.ipa`) bằng chữ ký nhà phát triển gắn với tài khoản Apple ID của người dùng, thay vì tải trực tiếp từ cửa hàng App Store.

Bạn chỉ nên cân nhắc sideload khi có nhu cầu sử dụng các công cụ hoặc phần mềm **mã nguồn mở hợp pháp** được cộng đồng phát triển minh bạch nhưng không phát hành trên App Store.

### Hai nguyên tắc cốt lõi

1. **Chỉ ký bằng Apple ID của chính mình:** Tự thực hiện quy trình ký ứng dụng bằng tài khoản cá nhân mà bạn toàn quyền kiểm soát.
2. **Chỉ cài đặt từ nguồn chính thức / mã nguồn mở:** Chỉ tải công cụ ký và tệp `.ipa` trực tiếp từ kho mã nguồn hoặc trang phát hành chính thức của tác giả dự án.

## So sánh khái quát 3 hướng sideload phổ biến

Hiện nay có nhiều giải pháp hỗ trợ người dùng tự ký tệp `.ipa` bằng Apple ID cá nhân, trong đó ba hướng thường được nhắc tới là **AltLoad**, **SideStore** và **SideInstaller**:

| Tiêu chí khái quát | AltLoad | SideStore | SideInstaller |
| :--- | :--- | :--- | :--- |
| **Đặc điểm chung** | Tự ký tệp `.ipa` bằng Apple ID cá nhân của người dùng | Tự ký tệp `.ipa` bằng Apple ID cá nhân của người dùng | Tự ký tệp `.ipa` bằng Apple ID cá nhân của người dùng |
| **Hướng vận hành** | Nạp và ký ứng dụng thông qua công cụ hỗ trợ trên máy tính / môi trường đồng hành theo hướng dẫn của dự án | Cài đặt ứng dụng quản lý trên iPhone để hỗ trợ cài đặt và gia hạn chữ ký thuận tiện hơn sau bước thiết lập ban đầu | Sử dụng bộ công cụ cài đặt để ký và đưa tệp `.ipa` lên thiết bị theo quy trình của dự án gốc |
| **Yêu cầu phụ trợ** | Phụ thuộc hệ điều hành máy tính và thư viện đồng hành theo tài liệu dự án | Thường cần máy tính ở bước cài đặt đầu tiên và cấu hình kết nối phụ trợ để gia hạn theo tài liệu dự án | Phụ thuộc môi trường chạy công cụ và kết nối thiết bị theo tài liệu dự án |

> **Lưu ý quan trọng:** Cơ chế hoạt động chi tiết, yêu cầu phần mềm đi kèm và tên gọi các mục hiển thị trên giao diện **có thể thay đổi theo phiên bản công cụ, phiên bản iOS, ngôn ngữ máy hoặc chính sách của Apple**. Không nên làm theo các bài hướng dẫn cũ không rõ nguồn; hãy luôn kiểm tra và đối chiếu trực tiếp tài liệu chính thức của từng dự án trước khi thực hiện.

### 1. AltLoad

Các bước thực hiện ở mức khái quát:

1. **Tải công cụ chính thức:** Truy cập trang chính thức hoặc kho mã nguồn chính thức của dự án AltLoad để tải đúng phiên bản dành cho máy tính của bạn.
2. **Chuẩn bị môi trường hỗ trợ:** Cài đặt các thành phần hoặc ứng dụng hỗ trợ đi kèm (nếu tài liệu chính thức của AltLoad yêu cầu cho hệ điều hành bạn đang dùng) và kết nối iPhone với máy tính.
3. **Đăng nhập Apple ID:** Mở ứng dụng AltLoad chính thức và đăng nhập Apple ID của chính bạn ngay trong giao diện xác thực của công cụ.
4. **Chọn tệp IPA chính thức:** Tải tệp `.ipa` từ trang phát hành chính thức của công cụ mã nguồn mở cần cài, sau đó chọn tệp này trong AltLoad.
5. **Ký và cài đặt:** Tiến hành ký chữ ký nhà phát triển cá nhân và chờ ứng dụng được chép vào iPhone.
6. **Tin cậy chứng chỉ trên iPhone:** Nếu iOS yêu cầu xác nhận khi mở ứng dụng lần đầu, hãy vào ứng dụng **Cài đặt** trên iPhone (khu vực quản lý thiết bị / cấu hình nhà phát triển hoặc chế độ nhà phát triển tùy phiên bản iOS và ngôn ngữ hiển thị) để xác nhận tin cậy chứng chỉ gắn với Apple ID của bạn.
7. **Ký lại định kỳ:** Kết nối và thực hiện ký lại ứng dụng thông qua AltLoad trước khi chữ ký hết hạn để không bị gián đoạn sử dụng.

### 2. SideStore

Các bước thực hiện ở mức khái quát:

1. **Tải từ nguồn chính thức:** Truy cập trang chủ hoặc kho mã nguồn chính thức của dự án SideStore để đọc yêu cầu chuẩn bị và tải bộ cài đặt ban đầu.
2. **Cài đặt ứng dụng hỗ trợ:** Sử dụng công cụ cài đặt ban đầu trên máy tính cùng các tiện ích kết nối phụ trợ trên iPhone (nếu tài liệu chính thức của SideStore yêu cầu) để đưa ứng dụng SideStore lên máy.
3. **Đăng nhập Apple ID:** Mở ứng dụng SideStore chính thức trên iPhone và đăng nhập bằng Apple ID cá nhân của bạn theo hướng dẫn của dự án.
4. **Chọn tệp IPA chính thức:** Lưu tệp `.ipa` của công cụ mã nguồn mở (tải từ kho phát hành chính thức của tác giả) về máy và mở/chọn tệp này từ bên trong SideStore.
5. **Ký và cài đặt:** Bật kết nối phụ trợ theo hướng dẫn của SideStore (nếu cần), thực hiện ký và cài đặt ứng dụng lên thiết bị.
6. **Tin cậy nhà phát triển:** Vào phần **Cài đặt** của iOS để tin cậy chứng chỉ nhà phát triển của tài khoản bạn (và bật chế độ dành cho nhà phát triển nếu phiên bản iOS hiện hành yêu cầu — tên mục cụ thể có thể thay đổi theo phiên bản và ngôn ngữ máy).
7. **Gia hạn chữ ký trước khi hết hạn:** Mở SideStore định kỳ để làm mới / ký lại các ứng dụng đang cài trước khi hết thời hạn hiệu lực.

### 3. SideInstaller

Các bước thực hiện ở mức khái quát:

1. **Tải công cụ từ dự án gốc:** Tìm đến kho mã nguồn hoặc trang phát hành chính thức của SideInstaller để tải bản phát hành hợp lệ.
2. **Cài đặt thành phần hỗ trợ:** Thiết lập ứng dụng hoặc trình điều khiển kết nối hỗ trợ trên máy tính/thiết bị nếu tài liệu chính thức của SideInstaller yêu cầu.
3. **Đăng nhập Apple ID:** Nhập thông tin Apple ID cá nhân trực tiếp trong trình đăng nhập của công cụ SideInstaller chính thức.
4. **Chọn tệp IPA mã nguồn mở:** Chọn tệp `.ipa` hợp pháp đã tải từ nguồn phát hành chính thức của công cụ bạn muốn cài đặt.
5. **Ký và cài đặt lên máy:** Bắt đầu quá trình ký bằng Apple ID của bạn và cài đặt ứng dụng sang iPhone.
6. **Tin cậy chứng chỉ trên iOS:** Mở ứng dụng **Cài đặt** trên iPhone để cấp quyền tin cậy cho chứng chỉ nhà phát triển gắn với Apple ID cá nhân (và kiểm tra cài đặt chế độ nhà phát triển nếu iOS yêu cầu; vị trí và tên mục có thể khác nhau theo phiên bản iOS).
7. **Ký lại trước hạn:** Thực hiện quy trình ký lại trước khi thời hạn chữ ký miễn phí kết thúc.

## Giới hạn khi ký bằng tài khoản Apple ID miễn phí

Khi bạn tự ký ứng dụng bằng tài khoản Apple ID thông thường (không mua gói Apple Developer trả phí), hệ thống của Apple áp dụng một số giới hạn kỹ thuật:

- **Thời hạn hiệu lực khoảng 7 ngày:** Chữ ký miễn phí thường chỉ có hiệu lực trong khoảng 7 ngày. Bạn cần ký lại (gia hạn) định kỳ nếu muốn tiếp tục dùng ứng dụng.
- **Tối đa 3 ứng dụng hoạt động cùng lúc:** Thông thường, một thiết bị chỉ kích hoạt chạy song song tối đa 3 ứng dụng sideload bằng tài khoản miễn phí (đã tính cả bản thân ứng dụng quản lý ký trên máy nếu có). Ngoài ra còn có thể có giới hạn số lượng định danh ứng dụng được đăng ký trong mỗi chu kỳ.
- **Ứng dụng hết hạn sẽ không mở được:** Khi quá hạn mà chưa ký lại, ứng dụng sẽ tự đóng ngay khi chạm vào và không thể mở cho tới khi bạn thực hiện ký lại thành công.

*(Lưu ý: Các giới hạn như chu kỳ khoảng 7 ngày hay tối đa 3 ứng dụng có thể thay đổi theo chính sách của Apple và phiên bản hệ điều hành, hãy kiểm tra tài liệu chính thức của Apple và dự án công cụ ký để nắm thông tin mới nhất.)*

## An toàn mật khẩu và tài khoản Apple ID

- **Chỉ nhập mật khẩu ở kênh chính thức:** Chỉ nhập thông tin đăng nhập Apple ID trong giao diện xác thực của ứng dụng ký tải từ nguồn chính thức hoặc trên hệ thống chính thức của Apple.
- **Không chia sẻ qua tin nhắn/chat:** Tuyệt đối không gửi mật khẩu hay mã xác thực cho bất kỳ ai (kể cả người tự xưng là hỗ trợ kỹ thuật) qua tin nhắn, mạng xã hội hay nhóm chat.
- **Tránh xa các trang web lạ:** Không nhập Apple ID vào các biểu mẫu web trung gian không rõ nguồn gốc.
- **Bật xác thực hai yếu tố:** Luôn kích hoạt xác thực hai yếu tố cho tài khoản Apple ID của bạn.
- **Cân nhắc mật khẩu riêng cho ứng dụng:** Nếu công cụ ký chính thức có hỗ trợ cơ chế mật khẩu dành riêng cho ứng dụng (App-Specific Password) và tài liệu chính thức của công cụ đó hướng dẫn sử dụng, hãy ưu tiên dùng tính năng này thay cho mật khẩu chính.

Đọc thêm hướng dẫn chuyên sâu về bảo vệ tài khoản tại [Bảo vệ tài khoản Apple ID và an toàn iCloud](an-toan-icloud.md).

## Cảnh báo rủi ro cần tránh

- **Không dùng chứng chỉ doanh nghiệp dùng chung:** Các trang web/dịch vụ cài đặt trực tiếp không cần Apple ID thường sử dụng chứng chỉ doanh nghiệp chia sẻ trái phép. Những chứng chỉ lạ này rất dễ bị Apple thu hồi bất cứ lúc nào khiến toàn bộ ứng dụng ngừng hoạt động, đồng thời gây rủi ro cho quyền riêng tư và an toàn thiết bị.
- **Không cài đặt IPA bẻ khóa / chỉnh sửa lậu:** Các tệp `.ipa` bẻ khóa bản quyền, chèn mod trôi nổi trên mạng có nguy cơ cao chứa mã độc đánh cắp dữ liệu, theo dõi thao tác hoặc dẫn tới rủi ro bị hạn chế/khóa tài khoản.
- **Sao lưu dữ liệu trước khi thử nghiệm:** Luôn sao lưu các dữ liệu quan trọng trên iPhone trước khi cài đặt hoặc thử nghiệm bất kỳ công cụ mới nào.

## Xử lý sự cố thường gặp

- **Ứng dụng không mở được hoặc văng ra ngay sau vài ngày:**
  - *Nguyên nhân:* Chữ ký miễn phí (khoảng 7 ngày) đã hết hạn.
  - *Cách khắc phục:* Thực hiện ký lại ứng dụng bằng công cụ sideload bạn đang dùng. Thông thường bạn chỉ cần ký đè lên mà không cần xóa ứng dụng cũ để giữ lại dữ liệu bên trong (hãy xem thêm hướng dẫn của từng công cụ).
- **Không thể cài thêm ứng dụng mới dù máy còn nhiều dung lượng:**
  - *Nguyên nhân:* Tài khoản miễn phí đã chạm giới hạn tối đa 3 ứng dụng ký cùng lúc trên máy (hoặc hết hạn mức định danh ứng dụng đăng ký trong tuần theo chính sách Apple).
  - *Cách khắc phục:* Gỡ bớt hoặc hủy kích hoạt một ứng dụng sideload không còn dùng tới, hoặc chờ hạn mức định danh được làm mới theo chu kỳ của Apple.
- **iOS thông báo "Nhà phát triển chưa được tin cậy" (hoặc yêu cầu Chế độ nhà phát triển):**
  - *Nguyên nhân:* Thiết bị chưa được xác nhận tin cậy chứng chỉ cá nhân vừa ký lần đầu, hoặc các bản iOS mới yêu cầu bật chế độ dành cho nhà phát triển.
  - *Cách khắc phục:* Mở **Cài đặt** trên iPhone, tìm tới mục quản lý cấu hình & thiết bị (hoặc mục quyền riêng tư & bảo mật đối với chế độ nhà phát triển — tên mục có thể thay đổi theo phiên bản iOS và ngôn ngữ hiển thị), sau đó chọn tin cậy chứng chỉ mang tên tài khoản của bạn.

---

**Liên kết liên quan:**
- Quay về trang tổng quan dự án: [README.md](../README.md)
- Xem tiếp hướng dẫn bảo mật tài khoản: [Bảo vệ tài khoản Apple ID và an toàn iCloud](an-toan-icloud.md)
