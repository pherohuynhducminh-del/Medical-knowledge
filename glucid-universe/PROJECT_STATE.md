# Biochemistry Universe — trạng thái dự án

- Mốc mã nguồn kiểm tra: 3c236818222e0172e2070c74b07fd434a1cc7677.
- Tệp chính: glucid-universe/knowledge.html (blob 2fcabf30a9ca22418617e3092ca4a421df034fe9).
- Ngày kiểm tra: 2026-11-30.

## Đã xác minh từ dữ liệu nhúng
- 980 câu HS, 980 ID duy nhất, 14 bài; số câu theo bài (theo quy tắc questionLesson hiện hành): 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70.
- 204 câu lượng giá riêng; không tính vào 980.
- 0 câu HS thiếu nhóm chính; 0 câu HS không có phương án sourceCorrect.
- Đây là kiểm tra cấu trúc, không phải xác nhận khóa đúng với PDF.
- Mã hiện có phân tuyến sơ đồ, so sánh, tự nhớ; có luyện theo nhóm/chủ đề, tiến độ và liên kết sơ đồ.

## Yêu cầu đã chốt
- Bổ sung phương pháp hiểu bản chất, quy trình, liên kết, so sánh, học thuộc, con số, công thức, vận dụng, ngoại lệ. Cho phép nhãn phụ, tránh đếm trùng tổng tiến độ.
- Giữ nguyên câu hỏi, lựa chọn, khóa, ID, 14 bài, lượng giá và tiến độ. Không xây dựng lại. Bảo toàn animation, điều khiển nhánh, cơ quan và liên kết xuyên bài.
- Ưu tiên học liệu nguồn hiện có; không tự tạo quan hệ khoa học chưa có căn cứ.

## Chưa nghiệm thu
- Phân loại ngữ nghĩa từng câu, học liệu tương ứng và kiểm thử trình duyệt Safari iPhone/iPad.
- Đối chiếu khóa và từng phản ứng với PDF nguồn.

## Quy trình chuyển phiên
Đọc tệp này và HEAD thực tế; kiểm tra diff; thực hiện từng phần; ghi số lượng thực sự kiểm, kết quả kiểm thử và phần chưa xác minh; lưu commit mới. Không báo hoàn thành khi chỉ có kiểm tra cấu trúc.

## Mốc 1 · Hợp nhất dữ liệu học
- Kế thừa e395707. Dùng chung danh mục sơ đồ và chỉ mục câu theo nhóm cho trình xem, từng bài và phiên luyện.
- Chín nhãn phương pháp đã có nút luyện theo từng bài. Nhãn gợi ý dựa trên câu chữ và tuyến học. Tiến độ vẫn dùng mã câu và ba tuyến chính.
- Nút luyện từ sơ đồ giới hạn phiên vào các nhóm của sơ đồ.

## Mốc 2 · Biểu diễn theo cách học
- Phiên so sánh có bảng đối chiếu từng phương án sau khi trả lời, dùng khóa và diễn giải nguồn. Phiên tự nhớ giữ phương án ẩn lúc đầu và có gợi ý chủ đề/mục tiêu.
- Trình xem bước hiển thị phương trình tổng và nguồn bước ở những sơ đồ nhóm đã có dữ liệu tương ứng. Giữ cơ chế animation và điều khiển nhánh.

## Mốc 3 · Câu hỏi, mục tiêu và đối tượng
- Thẻ câu dẫn đến học liệu nhóm, mục tiêu nguồn khi có và sơ đồ liên quan. Sơ đồ có liên kết ngược cho trường hợp khớp cả tên enzyme/cơ chế lẫn chất trong câu.
- Các bước khớp được gợi ý từ câu chữ. Khi không có bước khớp duy nhất, mở ở cấp sơ đồ. Không gán mục tiêu mới và không sửa đề/khóa.

## Mốc 4 · Vị trí trong cơ thể và bệnh lý
- Sơ đồ quá trình dẫn tới từng chặng trên Atlas chuyển hóa có vùng cơ quan, tế bào và bào quan từ dữ liệu Atlas hiện có. Atlas giữ liên kết quay đúng bước đang học.
- Giữ các bệnh lý và nguồn kế thừa ngay tại bước hoặc quá trình liên quan. Không suy ra vùng mới cho quy trình chưa có tuyến tương ứng.

## Mốc 5 · Runtime và hiệu năng
- Tải 30 câu mỗi lượt trong danh sách tra cứu. Chỉ dựng danh sách câu của chủ đề hoặc sơ đồ khi mở.
- Các bước có chuyển động theo chiều hiển thị. Bước thuận nghịch có nút đổi chiều. Các pha Cori tiếp tục dùng diễn giải và nhánh gốc.
- Đã chạy kiểm tra cú pháp JavaScript và chạy DOM trên Node/jsdom cho mở trang, 14 bộ chọn bài, phân trang, luyện theo phương pháp, bảng phương án, lưu tiến độ, phạm vi luyện sơ đồ, bật/tắt nhánh, chạy/dừng/đổi chiều và đường quay lại từ Atlas.
- Kết quả tính từ tính năng mới: 381 câu ngân hàng và 135 câu lượng giá có đích sơ đồ. Trong đó 19 câu ngân hàng và 2 câu lượng giá khớp bước theo câu chữ. Atlas cung cấp tuyến vị trí cho 20 mã quá trình. Các liên kết này kế thừa kho nguồn và chưa được xác minh từng câu.
- Chưa nghiệm thu Safari trên iPhone/iPad thật. Không mở lại việc đối chiếu khóa, phản ứng hoặc khoa học của dữ liệu cũ.

## Mốc 6 · Ghi nhớ và tiến độ
- Đưa tiến độ toàn bộ, từng bài và nhóm Ghi nhớ về cùng khu vực. Đếm theo mã câu trong ngân hàng 980. Kết quả mới chỉ có đúng và sai. Tiến độ cũ đúng do đoán chuyển thành đúng; bản ghi cũ thiếu kết quả vẫn tính đã làm và cập nhật sau lần trả lời tiếp theo.
- Nhóm Ghi nhớ có dấu đỏ, mở khung riêng, hiện A–D ngay, có tiếp tục và luyện lại. Đóng khung quay về vị trí trước khi mở. Bổ sung nhóm Ghi nhớ cho Bài 5 và Bài 10, lần lượt 11 và 12 câu theo phân tuyến hiện tại.
- Đã kiểm thử DOM cho 14 bài, phạm vi 70 câu mỗi bài, mở/đóng Ghi nhớ, A–D, lưu đúng/sai, chuyển câu và chuyển trạng thái cũ. Nhãn phương pháp được gợi ý từ câu chữ và nhóm hiện có.
- Tiến độ đang lưu trên thiết bị. Đồng bộ Google cần dự án Firebase có Authentication và Firestore đã cấu hình cho trang hiện hành.

## Mốc 7 · Đồng bộ tài khoản Google
- Tích hợp Firebase Web của dự án biochemistry-universe. Chế độ khách hiển thị và lưu tiến độ hiện có trên thiết bị. Mỗi tài khoản đồng bộ theo mã câu, quyền đọc và ghi giới hạn theo UID trong progress-firestore.rules.
- Nút nhập tiến độ khách chỉ thêm mã câu chưa có trong tài khoản. Giao dịch Firestore kiểm tra dữ liệu trước khi ghi. Lưu từng câu giúp hai thiết bị làm câu khác nhau mà không ghi đè cả ngân hàng.
- Kiểm thử DOM qua mô phỏng SDK cho đăng nhập, nhập tiến độ, bảo toàn dữ liệu cũ, lưu đáp án và đăng xuất. Chưa nghiệm thu đăng nhập Google thật hoặc đồng bộ iPhone/iPad.
- Để bật: Firebase Authentication → Sign-in method → Google. Authentication → Settings → Authorized domains → pherohuynhducminh-del.github.io. Tạo Firestore mặc định ở Production mode và xuất bản progress-firestore.rules.

## Mốc 8 · Video giải thích toàn bộ ngân hàng và lượng giá
- Trình phát trên web mở đúng câu, có tự trả lời, giải thích, tạm dừng và chuyển câu. Tổng 84 tập ngân hàng (980 câu) và 25 tập lượng giá (204 câu). Phân tập theo bài và nhóm nội dung có sẵn.
- 37 câu lượng giá có khóa không thống nhất được ghi rõ tình trạng. Không tự chốt khóa. Lời giải dùng nội dung kế thừa.
- Trình phát theo thời gian dựng trực tiếp từ dữ liệu câu và giao diện. MP4 sơ đồ động mẫu vẫn mở riêng ở 5 câu tương ứng.
