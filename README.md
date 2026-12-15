# Dự Án Cuối Khóa: Hệ Thống Học Trực Tuyến Cybersoft (E-Learning)

Hệ thống đào tạo lập trình trực tuyến và quản trị trung tâm tin học Cybersoft, xây dựng bằng **React 18 + TypeScript 5 + Vite 6 + SASS**, kết nối trực tiếp máy chủ `https://elearningnew.cybersoft.edu.vn`.

---

## 1. Thông Tin Nhóm & Hồ Sơ Nộp Bài

- **Thành viên thực hiện:**
  1. **Thái Thành Hưng**
  2. **Nguyễn Hoàng Liêm**
- **Bảng phân công công việc (Excel):** [docs/BANG_PHAN_CONG_TASK.csv](./docs/BANG_PHAN_CONG_TASK.csv) | [docs/BANG_PHAN_CONG_TASK.md](./docs/BANG_PHAN_CONG_TASK.md)
- **Tài liệu đề bài tham khảo:** `docs/DAC_TA_ELEARNING.xmind`, `docs/xmind.bmpr`

### Các đường dẫn nộp bài *(nhóm điền sau khi triển khai và quay video)*
- **Link GitHub mã nguồn:** `https://github.com/DungZL/CuoiKhoaCyberSoft`
- **Link web trực tuyến (Vercel / Netlify):** *(Chưa gắn — xem mục 5 để deploy lên Vercel)*
- **Link YouTube quay demo dự án:** *(Chưa gắn — nhóm bổ sung sau khi quay demo)*
- **Link Wireframe của nhóm (Figma / Balsamiq):** *(Chưa gắn — nhóm bổ sung sau khi xuất file)*

---

## 2. Công Nghệ & Kiến Trúc

- **Giao diện & Đóng gói:** React 18, TypeScript 5 (`strict: true`), Vite 6, React Router v6.
- **Hệ thống SASS chuẩn hóa:** `src/styles/style.scss` gom `_variables.scss`, `_mixins.scss` (chuẩn hóa thang tiêu đề & breakpoint), `_base.scss`, `_layouts.scss`, `_components.scss`, `_pages.scss`, `_responsive.scss`. Hỗ trợ **Chế độ Sáng / Tối** và **Responsive** hoàn chỉnh cho Máy tính, iPad và iPhone.
- **Tầng giao tiếp API:** Axios Interceptor (`src/api/httpClient.ts`) tự động đính kèm `Authorization: Bearer <accessToken>` và `TokenCybersoft` chính thức của lớp; cấu hình máy chủ động (`src/config/apiConfig.ts`) cho phép chuyển đổi giữa `elearningnew.cybersoft.edu.vn`, `elearning0706.cybersoft.edu.vn` và nhóm `GP01 → GP15`.
- **Soạn thảo văn bản & An toàn hiển thị:** Tích hợp **CKEditor 5** (giao diện tiếng Việt) cho phần mô tả khóa học và **DOMPurify** để hiển thị HTML an toàn chống XSS.
- **Kiểm thử tự động:** Vitest (`npm test`) kiểm tra cấu hình máy chủ, quy tắc validation, helper hình ảnh/HTML, phân quyền lưu trữ và logic ghi danh.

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

## 4. Tài Khoản Giáo Vụ Dùng Thử Cho Giảng Viên Chấm Bài

Để giao diện đăng nhập giữ nguyên tính chuyên nghiệp như sản phẩm thực tế, chức năng đăng nhập nhanh tài khoản Giáo vụ được tích hợp kín bằng **tổ hợp phím `Ctrl + Shift + G`** trên màn hình **Đăng nhập** hoặc trang `/admin` (cũng có thể **nhấp đúp vào biểu tượng chiếc khiên** tại màn hình khóa `/admin`), hoặc nhập trực tiếp:

| Vai trò | Tài khoản | Mật khẩu | Quyền hạn |
| :--- | :--- | :--- | :--- |
| **Giáo vụ (GV)** | `bonnamsau` | `bonnamsau` | Toàn quyền truy cập `/admin`: Quản lý khóa học (CKEditor), Quản lý người dùng, Quản lý ghi danh 2 chiều, Quản lý danh mục & Đề cương bài học |

> Các tài khoản học viên (`HV`) hoặc khách chưa đăng nhập khi truy cập `/admin` sẽ được cổng phân quyền (Route Guard) bảo vệ và yêu cầu đăng nhập tài khoản Giáo vụ.

---

## 5. Danh Mục Chức Năng Đã Hoàn Thiện

### A. Phân hệ Người Dùng (100% Tiếng Việt)
- **Trang chủ (`/`):** Hero Banner, danh mục khóa học, hiển thị 8 khóa học mới nhất kèm lọc theo chuyên ngành và nút mở rộng.
- **Khóa học theo danh mục (`/danh-muc/:maDanhMuc` & `/DanhMucKhoaHoc?MaDanhMuc=...`):** Lọc nhanh, sắp xếp và phân trang đánh số trang.
- **Tìm kiếm khóa học (`/tim-kiem` & `/TimKiemKhoaHoc`):** Tìm kiếm theo từ khóa đồng bộ URL, lọc theo danh mục, sắp xếp và phân trang.
- **Chi tiết khóa học (`/chi-tiet/:maKhoaHoc` & `/Chitiet/:maKhoaHoc`):** Hiển thị mô tả Rich Text an toàn, đăng ký / hủy ghi danh khóa học, lưu khóa học yêu thích và học thử bài giảng video kèm đánh dấu tiến độ riêng theo tài khoản.
- **Đăng nhập & Đăng ký (`/dang-nhap`, `/dang-ky` & Popup Modal):** Kiểm tra hợp lệ đầy đủ, không lưu mật khẩu dạng thô vào `localStorage`.
- **Thông tin tài khoản (`/thong-tin-tai-khoan`):**
  - Tab **THÔNG TIN CÁ NHÂN:** Xem và cập nhật hồ sơ có kiểm tra định dạng đầy đủ.
  - Tab **KHÓA HỌC CỦA TÔI:** Tìm kiếm, sắp xếp A → Z / Z → A, phân trang và hủy ghi danh có xác nhận.

### B. Phân hệ Quản Trị (`/admin` — yêu cầu quyền Giáo vụ)
- **Tổng quan hệ thống (`/admin`):** Thống kê số lượng khóa học, học viên, giáo vụ và biểu đồ phân bố theo danh mục.
- **Quản lý khóa học (`/admin/quan-ly-khoa-hoc`):** Tìm kiếm, lọc danh mục, phân trang, Thêm/Sửa/Xóa khóa học với **CKEditor 5**, kiểm tra ngày `dd/MM/yyyy`, bắt buộc chọn tệp ảnh từ input file và gọi tải ảnh ngay sau khi lưu.
- **Quản lý người dùng (`/admin/quan-ly-nguoi-dung`):** Tìm kiếm, lọc vai trò, phân trang, Thêm/Sửa/Xóa người dùng (`GV` / `HV`) với validation chặt chẽ.
- **Quản lý ghi danh hai chiều (`/admin/quan-ly-ghi-danh` & Popup trên từng khóa học/người dùng):** Ghi danh theo khóa học và theo người dùng, xác thực học viên chờ duyệt, hủy ghi danh, có phân trang trong bảng.
- **Tính năng mở rộng:**
  - **Quản lý danh mục khóa học (`/admin/quan-ly-danh-muc`):** Thống kê và thêm/sửa/xóa danh mục đào tạo mở rộng.
  - **Quản lý Đề cương & Bài học (`/admin/quan-ly-bai-hoc`):** Biên tập chương học, tiêu đề, thời lượng, đường dẫn video MP4, mô tả và chế độ học thử miễn phí.
  - **Cấu hình máy chủ động:** Chuyển đổi máy chủ và mã nhóm trực tiếp trên giao diện.

---

## 6. Hướng Dẫn Nhanh Đưa Web Lên Vercel (Deploy)

Dự án đã cấu hình sẵn tệp `vercel.json` để hỗ trợ điều hướng SPA không lỗi 404 khi tải lại trang:
1. Đẩy toàn bộ mã nguồn lên GitHub (`git add . && git commit && git push`).
2. Truy cập [https://vercel.com](https://vercel.com) → chọn **Add New Project** → chọn repository `CuoiKhoaCyberSoft`.
3. Giữ nguyên cấu hình mặc định của Vite (`Build Command: npm run build`, `Output Directory: dist`) → nhấn **Deploy**.
4. Sao chép đường dẫn `.vercel.app` điền vào Mục 1 của `README.md`.
