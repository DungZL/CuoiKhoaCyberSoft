import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';
import { AppProvider } from './context/AppContext';
import { HomeTemplate } from './layouts/HomeTemplate';
import { AuthPage } from './pages/home/AuthPage';
import { CategoryCoursesPage } from './pages/home/CategoryCoursesPage';
import { CourseDetailPage } from './pages/home/CourseDetailPage';
import { HomePage } from './pages/home/HomePage';
import { ProfilePage } from './pages/home/ProfilePage';
import { SearchCoursesPage } from './pages/home/SearchCoursesPage';
import './styles/style.scss';

const AdminTemplate = lazy(() =>
  import('./layouts/AdminTemplate').then((m) => ({ default: m.AdminTemplate }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);
const CourseManagementPage = lazy(() =>
  import('./pages/admin/CourseManagementPage').then((m) => ({
    default: m.CourseManagementPage,
  }))
);
const UserManagementPage = lazy(() =>
  import('./pages/admin/UserManagementPage').then((m) => ({
    default: m.UserManagementPage,
  }))
);
const EnrollmentManagementPage = lazy(() =>
  import('./pages/admin/EnrollmentManagementPage').then((m) => ({
    default: m.EnrollmentManagementPage,
  }))
);
const CategoryManagementPage = lazy(() =>
  import('./pages/admin/CategoryManagementPage').then((m) => ({
    default: m.CategoryManagementPage,
  }))
);
const SyllabusManagementPage = lazy(() =>
  import('./pages/admin/SyllabusManagementPage').then((m) => ({
    default: m.SyllabusManagementPage,
  }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="container section-block">
    <div className="loading-state">Đang tải khu vực quản trị...</div>
  </div>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeTemplate />}>
            <Route index element={<HomePage />} />

            <Route path="danh-muc/:maDanhMuc" element={<CategoryCoursesPage />} />
            <Route path="DanhMucKhoaHoc" element={<CategoryCoursesPage />} />
            <Route path="DanhMucKhoaHoc/:maDanhMuc" element={<CategoryCoursesPage />} />

            <Route path="tim-kiem" element={<SearchCoursesPage />} />
            <Route path="TimKiemKhoaHoc" element={<SearchCoursesPage />} />

            <Route path="chi-tiet/:maKhoaHoc" element={<CourseDetailPage />} />
            <Route path="Chitiet/:maKhoaHoc" element={<CourseDetailPage />} />

            <Route path="dang-nhap" element={<AuthPage />} />
            <Route path="dangnhap" element={<AuthPage />} />
            <Route path="dang-ky" element={<AuthPage />} />
            <Route path="dangky" element={<AuthPage />} />

            <Route path="thong-tin-tai-khoan" element={<ProfilePage />} />
            <Route path="thongtintaikhoan" element={<ProfilePage />} />
          </Route>

          <Route
            path="/admin"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <AdminTemplate />
              </Suspense>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="quan-ly-khoa-hoc" element={<CourseManagementPage />} />
            <Route path="quanlykhoahoc/*" element={<CourseManagementPage />} />
            <Route path="quan-ly-nguoi-dung" element={<UserManagementPage />} />
            <Route path="quanlynguoidung/*" element={<UserManagementPage />} />
            <Route path="quan-ly-ghi-danh" element={<EnrollmentManagementPage />} />
            <Route path="quan-ly-danh-muc" element={<CategoryManagementPage />} />
            <Route path="quan-ly-bai-hoc" element={<SyllabusManagementPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ConfirmDialog />
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
