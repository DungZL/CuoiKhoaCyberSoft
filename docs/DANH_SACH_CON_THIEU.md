# Danh Sách Các Hạng Mục Còn Thiếu Trước Khi Nộp Dự Án Cuối Khóa

> Tài liệu đối chiếu hiện trạng dự án **Hệ Thống Học Trực Tuyến Cybersoft (E-Learning)** theo phiếu chấm điểm `23-09-2025-02-37-39-[cybersoft]-du-an-cuoi-khoa-bcfe.pdf` (Trang 2, 3, 4).
>
> **Nhóm thực hiện:** Thái Thành Hưng & Nguyễn Hoàng Liêm

---

## 1. Hạng Mục Bắt Buộc Cần Hoàn Tất Để Chốt Nộp Bài

### A. Tài liệu & Quản lý công việc (Trang 4)
- [x] **Tạo file Excel phân công task `docs/BANG_PHAN_CONG_TASK.xlsx`:** Gồm 2 sheet (`BangPhanCongTask` 20 task chi tiết + `TongQuanTienDo` với công thức tự động `COUNTIF`/`AVERAGEIF`), đã cập nhật đường dẫn trong `README.md` và `docs/BANG_PHAN_CONG_TASK.md`.
- [x] **Cập nhật lại `README.md` cho khớp bản code hiện tại:** Đã gỡ thông tin cũ về *"chuyển đổi `elearning0706`"*, cập nhật 2 nút đăng nhập nhanh công khai GV (`bonnamsau`) & HV (`hocvien_cybersoft_demo` / `Cybersoft@123`), Carousel mới, `Be Vietnam Pro`, `React.lazy`, `ConfirmDialog` và `30/30` unit test. *(Chưa điền các đường dẫn nộp bài theo yêu cầu để nhóm tự bổ sung cuối cùng.)*
- [x] **Cập nhật lại `docs/BANG_PHAN_CONG_TASK.md`:** Đồng bộ 100% với lịch sử nhánh `main`, PR #1 (`hung`), PR #2 (`liem`) và toàn bộ bản refactor mới nhất.

### B. Đường dẫn nộp bài bắt buộc (Trang 2 & Trang 4)
- [x] **Đẩy mã nguồn lên GitHub (`https://github.com/DungZL/CuoiKhoaCyberSoft`):** Đã thêm `.impeccable/` vào `.gitignore`, hợp nhất PR #1 (`hung`) & PR #2 (`liem`) lên `main`, và đẩy tiếp các commit tối ưu Clean Code + `ConfirmDialog` + tài liệu lên nhánh `liem` sẵn sàng tạo Pull Request vào `main`.
- [x] **Deploy dự án lên Vercel (tự động build từ nhánh `main`):** Đã cấu hình sẵn `vercel.json` chống lỗi 404 SPA và kết nối auto-deploy từ `main`.
- [ ] **Tạo Pull Request hợp nhất nhánh `liem` mới nhất vào `main`** để Vercel tự cập nhật bản Clean Code + `ConfirmDialog`, sau đó **điền link Vercel online** vào `README.md` khi chốt nộp bài.
- [ ] **Quay video YouTube demo dự án:**
  - Quay đầy đủ luồng Học viên (Trang chủ + 2 Carousel, Danh mục, Tìm kiếm + Phân trang, Chi tiết + Video MP4/YouTube + Đăng ký/Hủy với `ConfirmDialog`, Hồ sơ 2 tab), luồng Giáo vụ (2 nút đăng nhập nhanh GV/HV, CRUD Khóa học + CKEditor + Upload ảnh, CRUD Người dùng, Ghi danh 2 chiều, Quản lý Danh mục & Đề cương) và Responsive iPad/iPhone + Dark Mode.
  - Điền link YouTube vào `README.md` khi chốt nộp bài.
- [x] **Hoàn thiện dự án Wireframe / UI trên Figma (`EL-18`):** Đã tái tạo hoàn chỉnh 3 trang Figma (Design System + 10 Component + 8 màn hình Học viên/Responsive/Dark Mode + 4 màn hình Quản trị Giáo vụ); nhóm chỉ cần bật quyền xem công khai và tự gắn link vào `README.md` khi chốt nộp bài.

---

## 2. Hạng Mục Clean Code & UI-UX Nâng Cao (Trang 3 — Đã Hoàn Thành 100%)

### A. Chống lặp code (DRY)
- [x] **Tách custom hook `src/hooks/usePagination.ts`** (+ `usePagination.test.ts`): Thay thế toàn bộ **9 vị trí** phân trang lặp tại `CategoryCoursesPage.tsx`, `SearchCoursesPage.tsx`, `MyCoursesTab.tsx`, `CourseManagementPage.tsx`, `UserManagementPage.tsx`, `EnrollmentByCourseModal.tsx` (2 bảng), `EnrollmentByUserModal.tsx` (2 bảng).
- [x] **Gộp logic kiểm tra dữ liệu trùng trong `src/utils/validators.ts`:** Tách các helper dùng chung `validateTaiKhoan`, `validateMatKhau`, `validateContactFields`.
- [x] **Gộp logic sắp xếp khóa học (`sortCourses`):** Tách vào `src/utils/courseHelpers.ts` (+ unit test) và dùng chung ở `CategoryCoursesPage.tsx` & `SearchCoursesPage.tsx`.

### B. Tách nhỏ file/component dài (Quy tắc hàm nhỏ, đơn nhiệm)
- [x] **Tách `src/pages/home/HomePage.tsx`** (từ 665 dòng xuống ~90 dòng) thành 4 component con trong `src/components/home/`: `HeroSection.tsx`, `CategoryShowcaseCarousel.tsx`, `FeaturedCoursesSection.tsx`, `TrainingHighlightsSection.tsx`.
- [x] **Tách `src/components/MobileNavDrawer.tsx`** ra khỏi `src/components/SiteHeader.tsx`.
- [x] **Gọn hóa `EnrollmentByCourseModal.tsx` & `EnrollmentByUserModal.tsx`** qua `usePagination`.

### C. Xóa code thừa, sửa comment & nâng cấp UI-UX
- [x] **Xóa hàm thừa `saveServerConfig`** trong `src/config/apiConfig.ts`.
- [x] **Cập nhật comment chuẩn thực tế** tại `src/layouts/AdminTemplate.tsx`.
- [x] **Thay toàn bộ 5 lệnh `window.confirm(...)`** (`CourseDetailPage.tsx`, `MyCoursesTab.tsx`, `CourseManagementPage.tsx`, `UserManagementPage.tsx`, `CategoryManagementPage.tsx`) bằng hộp thoại tùy biến `src/components/ConfirmDialog.tsx` dùng chung `useDialogA11y`, đồng bộ Light/Dark Mode.

---

## 3. Các Tiêu Chí Đã Đạt Đầy Đủ (Sẵn Sàng Chấm Bài)

- [x] **Đầy đủ 100% chức năng & 25/25 API** theo đặc tả E-Learning (`src/api/elearningApi.ts`), kết nối máy chủ thật `https://elearningnew.cybersoft.edu.vn`.
- [x] **Giao diện UI-UX hiện đại & 100% tiếng Việt:** Font `Be Vietnam Pro`, tương phản đạt chuẩn WCAG AA (`>= 4.5:1`) cả Sáng/Tối, `ConfirmDialog` tùy biến thay thế hoàn toàn hộp thoại trình duyệt, 2 nút đăng nhập nhanh GV/HV hoạt động thật.
- [x] **Responsive đầy đủ (Desktop / iPad / iPhone):** 5 breakpoint (`1220/1024/960/768/480px`), menu trượt Học viên (`MobileNavDrawer`) & Quản trị, vùng chạm `44px` trên cảm ứng.
- [x] **Chuẩn đặt tên, phân thư mục & Clean Code:** `0` kiểu `any`, `0` `console.log`, `0` `window.confirm`, `0` hàm thừa, `0` lỗi build, **`30/30` unit test Vitest pass (7 test suites)**.
- [x] **Kiến thức mở rộng ấn tượng:** `React.lazy` tách gói CKEditor 5 (giảm ~71% dung lượng tải Trang chủ), DOMPurify chống XSS, Vitest Unit Testing, Light/Dark Mode, Quản lý Danh mục mở rộng, Trình phát Video MP4/YouTube + lưu tiến độ học theo từng tài khoản, Bookmark khóa học, hook trợ năng `useDialogA11y`, custom hook `usePagination`, hộp thoại `ConfirmDialog`.
