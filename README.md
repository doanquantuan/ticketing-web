# Ticketing web (frontend)

Hai file: `index.html` (giao diện + logic) và `config.js` (cấu hình). Không cần build.

## 1. Cognito (app client `ticketing-web`)
- Callback URL và Sign-out URL: `https://DOMAIN.cloudfront.net/` (đúng từng ký tự, có dấu `/` cuối).
- OAuth grant type: **Authorization code grant**. Scopes: `openid`, `email`, `profile`.
- Lấy Cognito domain ở User pool > Branding > Domain, điền vào `config.js` cùng Client ID.
- Khi đã dùng đăng nhập này, có thể tắt `ALLOW_USER_PASSWORD_AUTH` (chỉ còn dùng để test bằng CLI).

## 2. S3
- Tạo bucket riêng tư (chặn toàn bộ truy cập công khai), tải lên `index.html` và `config.js`.

## 3. CloudFront (`ticketing-cdn`)
- Thêm origin S3 (Origin access control), Default root object: `index.html`.
- Behavior mặc định `*` trỏ về S3, cache policy `CachingOptimized`.
- Hai behavior `/bookings` và `/checkin` trỏ về origin API (giữ `CachingDisabled`, `AllViewerExceptHostHeader`, cho phép POST).
- Sau mỗi lần cập nhật file: Invalidations > Create invalidation > `/*`.

## Lưu ý
- Quyền check-in được kiểm tra ở Lambda; ẩn menu ở giao diện chỉ để tiện dùng.
- Token lưu trong sessionStorage (mất khi đóng tab). Danh sách vé đã đặt lưu trong trình duyệt, vì API chưa có endpoint tra cứu.
- Thư viện QR và quét QR tải từ cdnjs; nếu cần, tải file về và đưa lên cùng bucket.
