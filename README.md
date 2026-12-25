# Luyện thi Tiếng Anh trực tuyến (khối 10, 11, 12)

Trang web để giáo viên ra đề, trộn đề và cho học sinh làm bài. Máy chấm điểm tự động:
trắc nghiệm, điền từ/viết lại câu, và bài viết (AI Gemini chấm). Có nhận xét, thống kê,
lịch sử điểm từng lần làm, in mã đề giấy và tải bảng điểm Excel.

Chạy miễn phí trên **Vercel**. Dữ liệu lưu trong cơ sở dữ liệu **Neon Postgres** (gói miễn phí, tạo ngay trong Vercel).

**GitHub và Vercel chỉ dùng một lần lúc cài đặt.** Sau đó mọi việc đều làm trên trang web:
ra đề, nhập học sinh, mật khẩu giáo viên, khóa AI, chuyển dữ liệu từ bản cũ, sao lưu.

---

## Cài đặt (làm một lần)

### Bước 1 – Đưa code lên GitHub

1. Vào https://github.com, đăng ký hoặc đăng nhập.
2. Bấm **+** (góc trên phải) → **New repository**.
   - Repository name: `luyen-thi-tieng-anh`
   - Chọn **Private**.
   - Bấm **Create repository**.
3. Ở trang vừa tạo, bấm dòng chữ **uploading an existing file**.
4. Giải nén file zip, mở thư mục `luyen-thi-tieng-anh`, chọn **tất cả** file và thư mục bên trong
   (`api`, `lib`, `public`, `package.json`, `vercel.json`, …) rồi kéo thả vào trang GitHub.
5. Đợi tải xong, bấm **Commit changes**.

> Kiểm tra: trang GitHub phải hiện các thư mục `api`, `lib`, `public` và file `package.json` ngay ở ngoài cùng.

### Bước 2 – Tạo dự án trên Vercel

1. Vào https://vercel.com → **Sign Up** → **Continue with GitHub** (gói **Hobby**, miễn phí).
2. Bấm **Add New… → Project**, tìm `luyen-thi-tieng-anh`, bấm **Import**.
3. **Framework Preset** để **Other**, không cần sửa gì khác. Bấm **Deploy**.

### Bước 3 – Tạo cơ sở dữ liệu

1. Trong dự án trên Vercel, mở tab **Storage** → **Create Database**.
2. Chọn **Neon** → **Continue**. Chọn gói miễn phí, vùng **Singapore** → **Create**.
3. Chọn kết nối với dự án `luyen-thi-tieng-anh` (cả 3 môi trường) → **Connect**.
4. Sang tab **Deployments**, bấm **⋯** ở bản trên cùng → **Redeploy**.

### Bước 4 – Mở trang và thiết lập

1. Mở địa chỉ trang (tab **Overview** của dự án, dạng `https://luyen-thi-tieng-anh-….vercel.app`).
2. Lần đầu mở, trang hỏi **tạo mật khẩu giáo viên**. Làm ngay bước này trước khi gửi link cho học sinh.
3. Trang chuyển sang tab **Cài đặt**: dán **khóa Gemini** (lấy ở https://aistudio.google.com/app/apikey), sửa tên trường, bấm **Lưu**.
4. Nếu có dữ liệu ở bản Google Apps Script cũ: tab **Dữ liệu → Chuyển dữ liệu từ bản cũ**, làm theo hướng dẫn trên trang.
5. Tab **Học sinh** nhập danh sách lớp, tab **Đề thi** tạo đề. Gửi đường link cho học sinh.

---

## Việc làm hằng ngày (đều trên trang web)

| Việc | Ở đâu |
|---|---|
| Tạo, sửa, mở/đóng đề; in mã đề giấy | tab **Đề thi** |
| Xem điểm, thống kê, chấm lại bài viết, tải bảng điểm Excel | tab **Kết quả & thống kê** |
| Thêm học sinh, đặt lại mật khẩu cho em quên | tab **Học sinh** |
| Chuyển dữ liệu từ bản cũ, sao lưu, khôi phục | tab **Dữ liệu** |
| Tên trường, khóa Gemini, đổi mật khẩu giáo viên, nút đăng nhập Google | tab **Cài đặt** |

**Chống gian lận** (chỉnh trong từng đề): chặn bôi đen/sao chép/in đề, chặn dán chữ vào bài, hiện tên học sinh mờ trên nền,
ghi lại số lần rời trang và tự nộp khi rời quá số lần cho phép. Hết giờ thì máy chủ không nhận câu trả lời gửi lên nữa.

**Phần nghe**: trong khung soạn đề bấm **🎧 Chèn file nghe** để tải file mp3 (dưới 30 MB) và giới hạn số lần nghe.
**Bài nói**: bấm **🎤 Chèn bài nói**. Học sinh chọn video đã quay (MP4) hoặc ghi âm trên trang; trang tách tiếng nói trên máy học sinh
rồi mới gửi lên (khoảng 0,25 MB/phút). AI nghe, chép lời, chấm theo rubric, chỉ lỗi phát âm. Điểm là "điểm tạm" tới khi giáo viên duyệt.
Xem dung lượng và xóa bản ghi cũ ở tab **Dữ liệu**.

**Bài luận**: bấm **✍ Chèn bài luận** để có sẵn đề, gợi ý cho học sinh và hướng dẫn chấm cho AI.

Nên bấm **Tải bản sao lưu** (tab Dữ liệu) cuối mỗi tháng và cất file đó vào máy hoặc OneDrive.

---

## Không bắt buộc: nút "Đăng nhập bằng Google"

1. Vào https://console.cloud.google.com, tạo project mới (ví dụ "Luyen thi").
2. **APIs & Services → OAuth consent screen**: chọn **External**, điền tên ứng dụng và email, lưu. Bấm **Publish app**.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins: địa chỉ trang, ví dụ `https://luyen-thi-tieng-anh-….vercel.app`
   - Bấm **Create**, sao chép **Client ID**.
4. Trên trang web: tab **Cài đặt → Đăng nhập bằng Google**, dán Client ID và Gmail giáo viên, bấm **Lưu**.

---

## Dành cho người rành kỹ thuật

- Biến môi trường (không bắt buộc, giá trị nhập trên trang web được ưu tiên):
  `TEACHER_PASSWORD`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `GOOGLE_CLIENT_ID`, `TEACHER_EMAILS`.
  Bắt buộc: `DATABASE_URL` (Vercel tự thêm khi kết nối Neon).
- Chạy thử trên máy: `npm install` rồi `npm run dev`, mở http://localhost:3000 (dữ liệu thử lưu ở `.du-lieu-thu`).
- Cập nhật code: sửa trên GitHub, Vercel tự triển khai lại.

Cấu trúc thư mục:

```
public/index.html   Giao diện (học sinh và giáo viên)
api/rpc.js          Điểm nhận yêu cầu từ giao diện
lib/server.js       Xử lý: đăng nhập, trộn đề, chấm điểm, thống kê, chuyển dữ liệu
lib/db.js           Kết nối Postgres, tự tạo bảng ở lần chạy đầu
vercel.json         Cấu hình Vercel
dev.js              Chạy thử trên máy
```

## Giới hạn cần biết

- Gemini miễn phí giới hạn số lần gọi mỗi phút. Cả lớp nộp cùng lúc thì một số bài viết có thể ở trạng thái
  "chờ chấm": vào **Kết quả & thống kê** bấm **AI chấm lại** (mỗi lần 6 bài).
- Gói Neon miễn phí khoảng 0,5 GB, đủ cho nhiều năm học của một trường.
