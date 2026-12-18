# PDF Viewer Online (miễn phí)

Trang web tĩnh để hiển thị một file PDF qua đường link công khai. Người xem không cần cài ứng dụng; mở link bằng trình duyệt trên máy tính hoặc điện thoại.

## 1. Chuẩn bị

Trong thư mục này, đặt PDF cần chia sẻ và đổi tên chính xác thành:

`document.pdf`

Cấu trúc cần có:

```text
pdf-viewer-online/
├── index.html
├── styles.css
├── app.js
├── .nojekyll
└── document.pdf
```

Không cần đưa file PDF vào mã HTML. `app.js` tự tải file `document.pdf` nằm cùng thư mục.

## 2. Chạy thử trên Windows 11

Không nên mở `index.html` bằng cách nhấp đúp vì trình duyệt có thể chặn module JavaScript khi chạy từ `file://`.

1. Cài Python 3 từ https://www.python.org/downloads/ nếu máy chưa có.
2. Mở thư mục dự án trong File Explorer.
3. Bấm vào thanh địa chỉ, gõ `cmd`, nhấn Enter.
4. Chạy lệnh:

   ```bat
   py -m http.server 8000
   ```

5. Mở trình duyệt tại `http://localhost:8000`.
6. Dừng máy chủ bằng `Ctrl + C` trong cửa sổ CMD.

## 3. Đưa lên GitHub Pages miễn phí

GitHub Pages phù hợp với website tĩnh và có thể phục vụ file PDF công khai. Nội dung trong repository công khai sẽ có thể được xem bởi bất kỳ ai.

1. Đăng nhập hoặc tạo tài khoản tại https://github.com/.
2. Tạo repository mới, ví dụ `pdf-viewer`.
3. Chọn **Public**.
4. Tải lên `index.html`, `styles.css`, `app.js`, `.nojekyll` và `document.pdf`.
5. Mở **Settings → Pages**.
6. Trong **Build and deployment**, chọn **Deploy from a branch**.
7. Chọn branch `main`, folder `/(root)`, sau đó bấm **Save**.
8. Đợi GitHub Pages triển khai. Đường link thường có dạng:

   `https://TEN-GITHUB.github.io/pdf-viewer/`

Thay `TEN-GITHUB` bằng tên tài khoản GitHub của bạn. Đường link chính xác sẽ xuất hiện trong mục **Settings → Pages**.

## 4. Cập nhật tài liệu

Khi cần thay PDF:
- Giữ nguyên tên `document.pdf`.
- Tải file mới lên repository, chọn ghi đè file cũ.
- Chờ Pages cập nhật rồi tải lại trang. Nếu trình duyệt còn lưu bản cũ, nhấn `Ctrl + F5`.

## 5. Lưu ý quan trọng

- Đây là **online viewer**, không phải kho lưu trữ riêng tư. Ai có link có thể xem; file PDF cũng có URL trực tiếp.
- Không tải lên tài liệu mật, dữ liệu cá nhân hoặc tài liệu không được phép công khai.
- GitHub Pages miễn phí nhưng không cam kết SLA/uptime 100%; dung lượng và băng thông có giới hạn theo chính sách GitHub Pages. Với PDF lớn hoặc lượng truy cập cao, cần cân nhắc dịch vụ lưu trữ phù hợp.
- PDF được tải từ máy chủ khi người xem mở trang; người xem cần Internet.
- Trang dùng PDF.js từ CDN để hiển thị PDF. Vì vậy thiết bị người xem cần kết nối Internet.
- Nếu PDF có tên khác, hãy đổi tên thành `document.pdf` hoặc sửa `PDF_URL` trong `app.js`.
