# Mini-project 2: HTML Head Checklist

> Trang hướng dẫn cấu hình đầy đủ phần `<head>` trong HTML — từ charset, viewport, title đến link CSS, script JS và các thẻ meta quan trọng.

## 🔗 Demo

[Xem trang live trên GitHub Pages](#) _(cập nhật sau khi deploy)_

## 📸 UI Design

![UI Design](assets/ui-design.png)

### Phân vùng giao diện

| Vùng | Mô tả |
|------|-------|
| **Header** | Logo + Navigation sticky, highlight mục đang xem |
| **Hero** | Tiêu đề lớn, mô tả, badge thông tin |
| **Checklist** | 6 card hướng dẫn: Charset, Viewport, Title, CSS, JS, Meta |
| **Summary** | Template head hoàn chỉnh để copy |
| **Footer** | Thông tin dự án |

## 📁 Cấu trúc dự án

```
mini-project-2/
├── index.html       # Trang chính
├── css/
│   └── style.css    # Stylesheet
├── js/
│   └── script.js    # JavaScript
├── assets/
│   ├── ui-design.png   # Ảnh chụp thiết kế UI
│   └── favicon.ico
└── README.md
```

## ✅ Checklist yêu cầu

- [x] `charset="UTF-8"` — khai báo bộ mã ký tự
- [x] `viewport` — tối ưu hiển thị mobile
- [x] `<title>` — tiêu đề trang
- [x] `<link rel="stylesheet">` — liên kết CSS ngoài
- [x] `<script src="...">` — liên kết JS ngoài
- [x] Bình luận `<!-- -->` trong HTML
- [x] Thụt dòng (indentation) đúng chuẩn 2 spaces
- [x] README.md đầy đủ
- [x] Ảnh chụp thiết kế UI
- [x] Phân vùng HTML theo thiết kế
- [x] GitHub Pages được bật

## 🛠️ Tính năng JS

- **Highlight nav**: tự động highlight mục nav theo section đang xem khi scroll
- **Copy code**: click vào bất kỳ code block nào để copy nội dung
- **Card animation**: card xuất hiện mượt mà khi scroll đến

## 🚀 Cách chạy local

Mở `index.html` trực tiếp trên trình duyệt, hoặc dùng Live Server trong VS Code.

## 📤 Deploy lên GitHub Pages

1. Tạo repo mới trên GitHub (ví dụ: `html-head-checklist`)
2. Push toàn bộ code lên `main` branch
3. Vào **Settings → Pages → Source**: chọn `main` branch, thư mục `/root`
4. Lưu lại và chờ vài phút để GitHub Pages build
5. Link GitHub Pages sẽ có dạng: `https://<username>.github.io/html-head-checklist/`
