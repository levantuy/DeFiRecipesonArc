# Kế hoạch triển khai luồng xem trước công thức

Triển khai trực tiếp theo thiết kế đã chọn trong [đặc tả](../specs/2026-12-09-xem-truoc-cong-thuc.md). Dùng React, Next.js, Tailwind và từ điển EN/VI hiện có. Dữ liệu hiển thị lấy từ cấu hình của hai công thức trong `RecipeCatalog.tsx`.

- [x] Thay phần giới thiệu ở `app/page.tsx` bằng danh mục có tiêu đề chính. Đặt mục đích, tài sản, lịch mặc định và hành động xem trước ở cùng vị trí trên hai thẻ.
- [x] Dùng hộp thoại riêng cho thông tin chỉ đọc. Hiển thị các bước, thông số mặc định, phí và rủi ro. Chỉ mở `SimulationModal` khi người dùng chọn thiết lập.
- [x] Kiểm tra tên nút và hộp thoại với cả hai ngôn ngữ, thao tác Escape và vị trí tiêu điểm khi đóng. Kiểm tra màn hình hẹp và độ tương phản trong cả hai chế độ màu.
- [x] Chạy kiểm thử web, build bản production và mở cả hai công thức bằng trình duyệt khi chưa kết nối ví.
- [x] Đối chiếu nội dung EN/VI với scheduler của keeper, cập nhật trang tài liệu và kiểm tra thời gian từ lần mua DCA đầu đến lần cuối.
- [x] Hợp nhất đăng ký khóa phiên vào bước kích hoạt. Kiểm tra bằng ví giả lập rằng quyền sẵn có giữ ngày hết hạn và quyền mới dùng keeper, registry, hạn mức cùng thời hạn đã cấu hình.
