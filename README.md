# Dashboard Bộ môn Xây dựng dân dụng & Kiến trúc

Trang xem nội bộ (GitHub Pages). Dữ liệu trong `data.enc.json` đã **mã hóa AES-GCM**; chỉ người có tài khoản do Trưởng bộ môn cấp mới giải mã được trong trình duyệt. `users.json` chỉ chứa khóa đã bọc bằng mật khẩu (PBKDF2), không chứa mật khẩu.

- Nguồn dữ liệu gốc: web quản lý bộ môn trên Claude. Tác vụ tự động đọc dữ liệu từ đó, chạy `tools/ma-hoa-du-lieu.mjs` và cập nhật `data.enc.json` ở đây.
- Không sửa dữ liệu trực tiếp trong kho này.
- Khóa dữ liệu KHÔNG nằm trong kho này.
