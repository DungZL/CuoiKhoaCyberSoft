# Dự Án Cuối Khóa: Hệ Thống Học Trực Tuyến Cybersoft (E-Learning)

Hệ thống đào tạo lập trình trực tuyến và quản trị trung tâm tin học Cybersoft, xây dựng bằng **React 18 + TypeScript 5 + Vite 6 + SASS**, kết nối trực tiếp máy chủ `https://elearningnew.cybersoft.edu.vn`.

---

## 1. Thông Tin Nhóm & Hồ Sơ Nộp Bài

- **Thành viên thực hiện:**
  1. **Thái Thành Hưng**
  2. **Nguyễn Hoàng Liêm**
- **Bảng phân công công việc (Excel):** [docs/BANG_PHAN_CONG_TASK.xlsx](./docs/BANG_PHAN_CONG_TASK.xlsx) | [docs/BANG_PHAN_CONG_TASK.md](./docs/BANG_PHAN_CONG_TASK.md)
- **Tài liệu đề bài tham khảo:** `docs/DAC_TA_ELEARNING.xmind`, `docs/xmind.bmpr`

### Các đường dẫn nộp bài *(nhóm điền sau khi triển khai và quay video)*
- **Link GitHub mã nguồn:** `https://github.com/DungZL/CuoiKhoaCyberSoft`
- **Link web trực tuyến (Vercel / Netlify):** *(Chưa gắn — xem mục 5 để deploy lên Vercel)*
- **Link YouTube quay demo dự án:** *(Chưa gắn — nhóm bổ sung sau khi quay demo)*
- **Link Wireframe của nhóm (Figma / Balsamiq):** *(Chưa gắn — nhóm bổ sung sau khi xuất file)*

---

## 2. Công Nghệ & Kiến Trúc

- **Giao diện & Đóng gói:** React 18, TypeScript 5 (`strict: true`), Vite 6, React Router v6, áp dụng **`React.lazy` + `Suspense`** tách gói phân hệ `/admin` và CKEditor 5 khỏi trang chủ (giảm ~71% dung lượng tải ban đầu).
- **Hệ thống SASS chuẩn hóa:** `src/styles/style.scss` gom 8 mô-đun (`_variables.scss`, `_mixins.scss`, `_base.scss`, `_layouts.scss`, `_components.scss`, `_pages.scss`, `_responsive.scss`), sử dụng bộ chữ **Be Vietnam Pro** & **JetBrains Mono**. Hỗ trợ **Chế độ Sáng / Tối** đạt tương phản chuẩn **WCAG AA (`>= 4.5:1`)** và **Responsive** 5 breakpoint cho Máy tính, iPad và iPhone.
- **Tầng giao tiếp API:** Axios Interceptor (`src/api/httpClient.ts`) tự động đính kèm `Authorization: Bearer <accessToken>` và `TokenCybersoft` chính thức của lớp, kết nối trực tiếp máy chủ `https://elearningnew.cybersoft.edu.vn` với đầy đủ **25/25 API** (`src/api/elearningApi.ts`).
- **Soạn thảo văn bản, Trợ năng & Clean Code:** Tích hợp **CKEditor 5** (tiếng Việt) cho mô tả khóa học, **DOMPurify** chống XSS, hộp thoại xác nhận tùy biến **`ConfirmDialog`** đồng bộ Sáng/Tối kèm hook **`useDialogA11y`** (focus trap, phím `Esc`), và custom hook **`usePagination`** dùng chung toàn hệ thống.
- **Kiểm thử tự động:** Vitest (`npm test`) với **30/30 unit test** trên 7 bộ kiểm thử (`apiConfig`, `elearningApi`, `AppContext`, `courseHelpers`, `enrollmentHelpers`, `validators`, `usePagination`).

---

## 3. Hướng Dẫn Cài Đặt & Chạy Dự Án

```bash
# 1. Cài đặt các gói phụ thuộc
npm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
npm run dev

# 3. Chạy bộ kiểm thử đơn vị (Vitest)
npm test

# 4. Đóng gói bản sản phẩm (TypeScript + Vite)
npm run build
```

---

## 4. Tài Khoản Dùng Thử Cho Giảng Viên Chấm Bài

Màn hình **Đăng nhập** (`/dang-nhap` và Popup) tích hợp sẵn **2 nút đăng nhập nhanh công khai** kết nối tài khoản thật trên `elearningnew.cybersoft.edu.vn` (đồng thời hỗ trợ phím tắt **`Ctrl + Shift + G`** và nút đăng nhập nhanh trên màn hình khóa `/admin`), hoặc nhập trực tiếp:

| Vai trò | Tài khoản | Mật khẩu | Quyền hạn |
| :--- | :--- | :--- | :--- |
| **Giáo vụ (GV)** | `bonnamsau` | `bonnamsau` | Toàn quyền truy cập `/admin`: Tổng quan KPI, Quản lý khóa học (CKEditor + Upload ảnh), Quản lý người dùng, Quản lý ghi danh 2 chiều, Quản lý danh mục & Đề cương bài học |
| **Học viên (HV)** | `hocvien_cybersoft_demo` | `Cybersoft@123` | Trải nghiệm luồng học viên: Đăng ký / Hủy ghi danh khóa học, lưu yêu thích, học thử video bài giảng có lưu tiến độ cá nhân, cập nhật hồ sơ & khóa học của tôi |

> Các tài khoản học viên (`HV`) hoặc khách chưa đăng nhập khi truy cập `/admin` sẽ được cổng phân quyền (Route Guard) bảo vệ và yêu cầu đăng nhập tài khoản Giáo vụ.

---

## 5. Danh Mục Chức Năng Đã Hoàn Thiện

### A. Phân hệ Người Dùng (100% Tiếng Việt)
- **Trang chủ (`/`):** Hero Banner tích hợp thanh tìm kiếm & thẻ khóa học tiêu biểu (Spotlight), **Carousel danh mục thẻ ảnh dọc**, **Carousel khóa học nổi bật** (chuyển đổi linh hoạt giữa băng chuyền & dạng lưới) kèm lọc theo chuyên ngành, khối đối tác và cảm nhận học viên.
- **Khóa học theo danh mục (`/danh-muc/:maDanhMuc` & `/DanhMucKhoaHoc?MaDanhMuc=...`):** Lọc nhanh, sắp xếp (lượt xem / tên A–Z) và phân trang đánh số trang.
- **Tìm kiếm khóa học (`/tim-kiem` & `/TimKiemKhoaHoc`):** Tìm kiếm theo từ khóa đồng bộ URL, lọc theo danh mục, sắp xếp và phân trang.
- **Chi tiết khóa học (`/chi-tiet/:maKhoaHoc` & `/Chitiet/:maKhoaHoc`):** Hiển thị mô tả Rich Text an toàn (DOMPurify), đăng ký / hủy ghi danh (kèm hộp thoại xác nhận `ConfirmDialog`), lưu khóa học yêu thích và trình phát bài giảng **MP4 / YouTube embed** kèm đánh dấu tiến độ riêng theo tài khoản.
- **Đăng nhập & Đăng ký (`/dang-nhap`, `/dang-ky` & Popup Modal):** Kiểm tra hợp lệ đầy đủ, 2 nút đăng nhập nhanh GV/HV công khai, không lưu mật khẩu dạng thô vào `localStorage`.
- **Thông tin tài khoản (`/thong-tin-tai-khoan`):**
  - Tab **THÔNG TIN CÁ NHÂN:** Xem và cập nhật hồ sơ có kiểm tra định dạng đầy đủ.
  - Tab **KHÓA HỌC CỦA TÔI:** Tìm kiếm, sắp xếp A → Z / Z → A, phân trang và hủy ghi danh qua hộp thoại `ConfirmDialog`.

### B. Phân hệ Quản Trị (`/admin` — yêu cầu quyền Giáo vụ)
- **Tổng quan hệ thống (`/admin`):** Thống kê số lượng khóa học, học viên, giáo vụ và biểu đồ phân bố theo danh mục.
- **Quản lý khóa học (`/admin/quan-ly-khoa-hoc`):** Tìm kiếm, lọc danh mục, phân trang, Thêm/Sửa/Xóa khóa học với **CKEditor 5**, kiểm tra ngày `dd/MM/yyyy`, bắt buộc chọn tệp ảnh từ input file và gọi tải ảnh ngay sau khi lưu.
- **Quản lý người dùng (`/admin/quan-ly-nguoi-dung`):** Tìm kiếm, lọc vai trò, phân trang, Thêm/Sửa/Xóa người dùng (`GV` / `HV`) với validation chặt chẽ.
- **Quản lý ghi danh hai chiều (`/admin/quan-ly-ghi-danh` & Popup trên từng khóa học/người dùng):** Ghi danh theo khóa học và theo người dùng, xác thực học viên chờ duyệt, hủy ghi danh, có phân trang trong bảng.
- **Tính năng mở rộng:**
  - **Quản lý danh mục khóa học (`/admin/quan-ly-danh-muc`):** Thống kê và thêm/sửa/xóa danh mục đào tạo mở rộng (bảo vệ danh mục hệ thống).
  - **Quản lý Đề cương & Bài học (`/admin/quan-ly-bai-hoc`):** Biên tập chương học, tiêu đề, thời lượng, đường dẫn video MP4/YouTube, mô tả và chế độ học thử miễn phí.
  - **Hộp thoại xác nhận tùy biến (`ConfirmDialog`) & Trợ năng (`useDialogA11y`):** Đồng bộ giao diện Sáng/Tối, hỗ trợ phím `Esc` và focus trap trên toàn bộ modal.

---

## 6. Hướng Dẫn Nhanh Đưa Web Lên Vercel (Deploy)

Dự án đã cấu hình sẵn tệp `vercel.json` để hỗ trợ điều hướng SPA không lỗi 404 khi tải lại trang:
1. Đẩy toàn bộ mã nguồn lên GitHub (`git add . && git commit && git push`).
2. Truy cập [https://vercel.com](https://vercel.com) → chọn **Add New Project** → chọn repository `CuoiKhoaCyberSoft`.
3. Giữ nguyên cấu hình mặc định của Vite (`Build Command: npm run build`, `Output Directory: dist`) → nhấn **Deploy**.
4. Sao chép đường dẫn `.vercel.app` điền vào Mục 1 của `README.md`.
