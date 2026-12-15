# Danh Sách Các Hạng Mục Còn Thiếu Trước Khi Nộp Dự Án Cuối Khóa

> Tài liệu đối chiếu hiện trạng dự án **Hệ Thống Học Trực Tuyến Cybersoft (E-Learning)** theo phiếu chấm điểm `23-09-2025-02-37-39-[cybersoft]-du-an-cuoi-khoa-bcfe.pdf` (Trang 2, 3, 4).
>
> **Nhóm thực hiện:** Thái Thành Hưng & Nguyễn Hoàng Liêm

---

## 1. Hạng Mục Bắt Buộc Cần Bổ Sung Để Đủ Hồ Sơ Nộp Bài

### A. Tài liệu & Quản lý công việc (Trang 4)
- [ ] **Khôi phục file Excel phân công task `docs/BANG_PHAN_CONG_TASK.csv`:** Hiện file này đang **không tồn tại** trong thư mục `docs/`, làm gãy đường link trong `README.md` (dòng 12) và `docs/BANG_PHAN_CONG_TASK.md` (dòng 4).
- [ ] **Cập nhật lại `README.md` cho khớp bản code hiện tại:**
  - Gỡ thông tin cũ về *"Cấu hình máy chủ động / chuyển đổi `elearning0706`"* (dòng 27, 83).
  - Cập nhật lại mục tài khoản dùng thử: bổ sung 2 nút đăng nhập nhanh công khai **Giáo vụ Admin (`bonnamsau`)** và **Học viên (`hocvien_cybersoft_demo` / `Cybersoft@123`)** thay cho mô tả nút ẩn cũ (dòng 51–58).
  - Cập nhật phần giao diện mới (Carousel danh mục thẻ ảnh dọc, Carousel khóa học nổi bật, font `Be Vietnam Pro`, `React.lazy` tối ưu bundle, `26/26` unit test).
- [ ] **Cập nhật lại `docs/BANG_PHAN_CONG_TASK.md`:** Đồng bộ lại các ghi chú cũ (*"21/21 unit test"*, *"1 nút đăng nhập nhanh Giáo vụ"*, *"chuyển đổi máy chủ"*).

### B. Đường dẫn nộp bài bắt buộc (Trang 2 & Trang 4)
- [ ] **Đẩy toàn bộ mã nguồn mới lên GitHub (`https://github.com/DungZL/CuoiKhoaCyberSoft`):**
  - Thêm `.impeccable/` vào `.gitignore` trước khi commit để không đẩy báo cáo audit cục bộ lên GitHub.
  - Hiện lịch sử Git mới chỉ có 3 commit cũ (`Initial commit`, `Add dist folder`, `Remove dist folder`); cần commit sạch theo từng nhóm tính năng và push lên nhánh chính.
- [ ] **Deploy dự án lên host miễn phí (Vercel hoặc Netlify):**
  - Dự án đã có sẵn `vercel.json` (chống lỗi 404 khi tải lại trang SPA trên Vercel). Nếu dùng Netlify, cần bổ sung thêm `public/_redirects` (`/* /index.html 200`).
  - Sau khi deploy xong, điền link online vào `README.md` (dòng 17).
- [ ] **Quay video YouTube demo dự án:**
  - Quay đầy đủ luồng Học viên (Trang chủ + Carousel, Danh mục, Tìm kiếm + Phân trang, Chi tiết + Video + Đăng ký/Hủy, Hồ sơ 2 tab), luồng Giáo vụ (2 nút đăng nhập nhanh, CRUD Khóa học + CKEditor + Upload ảnh, CRUD Người dùng, Ghi danh 2 chiều, Quản lý Danh mục & Đề cương) và Responsive iPad/iPhone + Dark Mode.
  - Điền link YouTube vào `README.md` (dòng 18).
- [ ] **Wireframe của nhóm (Balsamiq hoặc Figma):**
  - Trong `docs/` hiện mới có `xmind.bmpr` (file mẫu của đề). Nếu giảng viên yêu cầu nộp bản Wireframe do nhóm tự thiết kế theo giao diện thực tế, cần xuất file hoặc gắn link Figma vào `README.md` (dòng 19).

---

## 2. Hạng Mục Clean Code & UI-UX Nên Dọn Thêm Để Trọn Điểm (Trang 3)

### A. Chống lặp code (DRY)
- [ ] **Tách custom hook `usePagination`:** Hiện logic phân trang (`totalPages`, `useEffect` kẹp `currentPage`, `slice`) đang bị lặp lại ở **9 vị trí**:
  - `src/pages/home/CategoryCoursesPage.tsx`
  - `src/pages/home/SearchCoursesPage.tsx`
  - `src/components/MyCoursesTab.tsx`
  - `src/pages/admin/CourseManagementPage.tsx`
  - `src/pages/admin/UserManagementPage.tsx`
  - `src/components/EnrollmentByCourseModal.tsx` (2 bảng)
  - `src/components/EnrollmentByUserModal.tsx` (2 bảng)
- [ ] **Gộp logic kiểm tra dữ liệu trùng trong `src/utils/validators.ts`:** Tách helper chung cho `taiKhoan`, `hoTen`, `email`, `soDT`, `matKhau` đang lặp giữa `validateAuthForm` và `validateProfileForm` (dòng 33–125).
- [ ] **Gộp logic sắp xếp khóa học (`views` / `name`):** Tách thành hàm chung `sortCourses` thay vì lặp lại ở `CategoryCoursesPage.tsx` (dòng 77–83) và `SearchCoursesPage.tsx` (dòng 67–73).

### B. Tách nhỏ file/component dài (Quy tắc hàm nhỏ, đơn nhiệm)
- [ ] **`src/pages/home/HomePage.tsx` (666 dòng):** Nên tách thành các component con (`HeroSection`, `CategoryShowcaseCarousel`, `FeaturedCoursesSection`, `TrainingHighlightsSection`).
- [ ] **`src/components/SiteHeader.tsx` (432 dòng):** Nên tách ngăn kéo di động (`MobileNavDrawer`) ra file riêng.
- [ ] **`src/components/EnrollmentByCourseModal.tsx` (434 dòng) & `EnrollmentByUserModal.tsx` (386 dòng):** Gọn lại đáng kể sau khi dùng chung `usePagination`.

### C. Xóa code thừa, sửa comment sai & tinh chỉnh UI-UX
- [ ] **Xóa hàm thừa `saveServerConfig` trong `src/config/apiConfig.ts` (dòng 110–117):** Hiện không còn nơi nào trong ứng dụng hoặc test gọi tới.
- [ ] **Cập nhật comment lệch thực tế ở `src/layouts/AdminTemplate.tsx` (dòng 47):** Đang ghi *"ẩn qua Ctrl + Shift + G hoặc nhấp đúp biểu tượng"* trong khi đã bỏ nhấp đúp và chuyển sang nút đăng nhập nhanh công khai.
- [ ] *(Tùy chọn nâng cao UI-UX)* Thay 5 lệnh `window.confirm(...)` mặc định của trình duyệt (`CourseDetailPage.tsx`, `MyCoursesTab.tsx`, `CourseManagementPage.tsx`, `UserManagementPage.tsx`, `CategoryManagementPage.tsx`) bằng hộp thoại xác nhận tùy biến đồng bộ Light/Dark Mode.

---

## 3. Các Tiêu Chí Đã Đạt Đầy Đủ (Sẵn Sàng Chấm Bài)

- [x] **Đầy đủ 100% chức năng & 25/25 API** theo đặc tả E-Learning (`src/api/elearningApi.ts`), kết nối máy chủ thật `https://elearningnew.cybersoft.edu.vn`.
- [x] **Giao diện UI-UX hiện đại & 100% tiếng Việt:** Font `Be Vietnam Pro`, tương phản đạt chuẩn WCAG AA (`>= 4.5:1`) cả Sáng/Tối, `0` lỗi trên `impeccable detect`, menu thả xuống mượt không bị mất hover, 2 nút đăng nhập nhanh GV/HV hoạt động thật.
- [x] **Responsive đầy đủ (Desktop / iPad / iPhone):** 5 breakpoint (`1220/1024/960/768/480px`), menu trượt Học viên & Quản trị, vùng chạm `44px` trên cảm ứng.
- [x] **Chuẩn đặt tên, phân thư mục & TypeScript strict:** `0` kiểu `any`, `0` `console.log`, `0` `TODO`, `0` lỗi build, `26/26` unit test Vitest pass.
- [x] **Kiến thức mở rộng ấn tượng:** `React.lazy` tách gói CKEditor 5 (giảm 71% dung lượng tải Trang chủ), DOMPurify chống XSS, Vitest Unit Testing, Light/Dark Mode, Quản lý Danh mục mở rộng, Trình phát Video MP4/YouTube + lưu tiến độ học theo từng tài khoản, Bookmark khóa học, hook trợ năng `useDialogA11y`.
