import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BookCopy,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  FolderKanban,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sun,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { extractErrorMessage } from '../api/httpClient';
import { BrandLogo } from '../components/BrandLogo';
import { DEMO_GV_ACCOUNT } from '../config/apiConfig';
import { useApp } from '../context/AppContext';

export const AdminTemplate: React.FC = () => {
  const {
    user,
    setSessionUser,
    logout,
    notify,
    serverConfig,
    theme,
    toggleTheme,
  } = useApp();
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [switchingGV, setSwitchingGV] = useState(false);

  const isTeacher = user?.maLoaiNguoiDung === 'GV';

  // Giữ chức năng đăng nhập nhanh Giáo vụ ẩn qua tổ hợp phím Ctrl + Shift + G hoặc nhấp đúp biểu tượng
  const handleQuickLoginGV = useCallback(async () => {
    if (switchingGV) return;
    try {
      setSwitchingGV(true);
      const session = await elearningApi.dangNhap({
        taiKhoan: DEMO_GV_ACCOUNT.taiKhoan,
        matKhau: DEMO_GV_ACCOUNT.matKhau,
      });
      setSessionUser(session);
      notify(
        'success',
        'Đã đăng nhập tài khoản Giáo vụ',
        `Xin chào ${session.hoTen} (${session.taiKhoan})`
      );
    } catch (err) {
      notify('error', 'Không thể đăng nhập nhanh Giáo vụ', extractErrorMessage(err));
    } finally {
      setSwitchingGV(false);
    }
  }, [notify, setSessionUser, switchingGV]);

  useEffect(() => {
    if (isTeacher) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'g') {
        event.preventDefault();
        void handleQuickLoginGV();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTeacher, handleQuickLoginGV]);

  if (!isTeacher) {
    return (
      <div className="admin-guard-screen">
        <div className="admin-guard-card">
          <div className="admin-guard-card__head">
            <div className="admin-guard-card__icon" aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <h1>Khu Vực Dành Riêng Cho Giáo Vụ</h1>
          </div>
          <p>
            Trang quản trị khóa học, người dùng và xét duyệt ghi danh yêu cầu đăng nhập bằng
            tài khoản có quyền <strong>Giáo vụ (GV)</strong>.
          </p>
          <div className="admin-guard-card__actions">
            <button
              type="button"
              className="btn btn-success"
              onClick={() => void handleQuickLoginGV()}
              disabled={switchingGV}
            >
              <ShieldCheck size={17} aria-hidden="true" />
              {switchingGV ? 'Đang đăng nhập Giáo vụ...' : 'Đăng nhập nhanh Giáo vụ Admin (GV)'}
            </button>
            <Link to="/dang-nhap" className="btn btn-primary">
              <KeyRound size={16} aria-hidden="true" /> Đến trang đăng nhập
            </Link>
            <Link to="/" className="btn btn-outline">
              <Home size={16} aria-hidden="true" /> Quay về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`admin-shell ${sidebarCollapsed ? 'admin-shell--collapsed' : ''} ${
        mobileNavOpen ? 'admin-shell--mobile-open' : ''
      }`}
    >
      {mobileNavOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className="admin-sidebar">
        <div className="admin-sidebar__top">
          <Link to="/" onClick={() => setMobileNavOpen(false)}>
            <BrandLogo title="Bảng Điều Khiển" subtitle="QUẢN TRỊ CYBERSOFT" compact />
          </Link>
          <button
            type="button"
            className="icon-btn admin-sidebar__collapse-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label="Thu gọn thanh điều hướng"
          >
            <Menu size={18} />
          </button>
          <button
            type="button"
            className="icon-btn admin-sidebar__mobile-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Đóng trình đơn"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <LayoutDashboard size={18} />
            <span>Tổng quan hệ thống</span>
          </NavLink>

          <NavLink
            to="/admin/quan-ly-khoa-hoc"
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <BookOpen size={18} />
            <span>Quản lý khóa học</span>
          </NavLink>

          <NavLink
            to="/admin/quan-ly-nguoi-dung"
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <Users size={18} />
            <span>Quản lý người dùng</span>
          </NavLink>

          <NavLink
            to="/admin/quan-ly-ghi-danh"
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <ClipboardCheck size={18} />
            <span>Quản lý ghi danh</span>
          </NavLink>

          <NavLink
            to="/admin/quan-ly-danh-muc"
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <FolderKanban size={18} />
            <span>Quản lý danh mục</span>
          </NavLink>

          <NavLink
            to="/admin/quan-ly-bai-hoc"
            className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileNavOpen(false)}
          >
            <BookCopy size={18} />
            <span>Đề cương &amp; Bài học</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar__footer">
          <Link
            to="/"
            className="admin-nav__link"
            onClick={() => setMobileNavOpen(false)}
          >
            <Home size={18} />
            <span>Về trang chủ học viên</span>
          </Link>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-header__left">
            <button
              type="button"
              className="icon-btn admin-mobile-trigger"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Mở trình đơn quản trị"
            >
              <Menu size={18} />
            </button>
            <h1 className="admin-header__title">Hệ Thống Quản Trị Trung Tâm Cybersoft</h1>
            <span className="badge-group">Nhóm {serverConfig.maNhom}</span>
          </div>

          <div className="admin-header__right">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Đổi giao diện sáng tối"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <div className="user-dropdown">
              <button
                type="button"
                className="user-chip"
                onClick={() => setAdminMenuOpen((prev) => !prev)}
              >
                <div className="user-chip__avatar">
                  {(user.hoTen || user.taiKhoan || 'G').charAt(0).toUpperCase()}
                </div>
                <div className="user-chip__info">
                  <strong>Xin chào, {user.hoTen || user.taiKhoan}</strong>
                  <span className="role-tag role-GV">Giáo vụ (GV)</span>
                </div>
                <ChevronDown size={15} />
              </button>

              {adminMenuOpen && (
                <div
                  className="user-dropdown__menu"
                  onMouseLeave={() => setAdminMenuOpen(false)}
                >
                  <Link
                    to="/thong-tin-tai-khoan"
                    className="user-dropdown__item"
                    onClick={() => setAdminMenuOpen(false)}
                  >
                    <UserCog size={16} /> Cập nhật thông tin
                  </Link>
                  <Link
                    to="/"
                    className="user-dropdown__item"
                    onClick={() => setAdminMenuOpen(false)}
                  >
                    <Home size={16} /> Trang chủ học trực tuyến
                  </Link>
                  <hr />
                  <button
                    type="button"
                    className="user-dropdown__item user-dropdown__item--danger"
                    onClick={() => {
                      setAdminMenuOpen(false);
                      logout();
                      navigate('/');
                    }}
                  >
                    <LogOut size={16} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
