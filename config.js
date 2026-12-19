// Sửa các giá trị dưới đây cho đúng hệ thống của bạn.
export const CFG = {
  // User pool > Branding > Domain (có https://, không có dấu / ở cuối)
  cognitoDomain: 'https://<YOUR_COGNITO_DOMAIN>.auth.<REGION>.amazoncognito.com',
  // App client ID của ticketing-web
  clientId: '<YOUR_APP_CLIENT_ID>',
  // Để trống khi web và API cùng tên miền CloudFront
  apiBase: '',
  // Khớp với MAX_QTY của Booking Lambda
  maxQty: 4,
  // API chưa có endpoint liệt kê sự kiện, nên khai báo thủ công ở đây.
  // id phải trùng eventId trong bảng ticketing-events.
  events: [
    { id: 'evt-001', name: 'Concert Test' },
  ],
};
