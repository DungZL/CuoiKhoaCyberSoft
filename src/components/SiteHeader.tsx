import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORY_META } from '../utils/courseHelpers';
import { BrandLogo } from './BrandLogo';
import { CategoryIcon } from './CategoryIcon';

export const SiteHeader: React.FC = () => {
  const { user, categories, theme, toggleTheme, logout, openAuthModal } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const urlQuery = searchParams.get('tenKhoaHoc') || searchParams.get('tenkhoahoc') || '';
  const [searchKeyword, setSearchKeyword] = useState(urlQuery);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categoryMenuRef = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const catCloseTimerRef = useRef<number | null>(null);
  const userCloseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSearchKeyword(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    const clearTimers = () => {
      if (catCloseTimerRef.current) window.clearTimeout(catCloseTimerRef.current);
      if (userCloseTimerRef.current) window.clearTimeout(userCloseTimerRef.current);
    };
    return clearTimers;
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoryMenuOpen(false);
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(target)) {
        setCategoryMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const openCategoryMenu = () => {
    if (catCloseTimerRef.current) {
      window.clearTimeout(catCloseTimerRef.current);
      catCloseTimerRef.current = null;
    }
    setCategoryMenuOpen(true);
  };

  const scheduleCloseCategoryMenu = () => {
    if (catCloseTimerRef.current) window.clearTimeout(catCloseTimerRef.current);
    catCloseTimerRef.current = window.setTimeout(() => {
      setCategoryMenuOpen(false);
    }, 200);
  };

  const openUserMenu = () => {
    if (userCloseTimerRef.current) {
      window.clearTimeout(userCloseTimerRef.current);
      userCloseTimerRef.current = null;
    }
    setUserMenuOpen(true);
  };

  const scheduleCloseUserMenu = () => {
    if (userCloseTimerRef.current) window.clearTimeout(userCloseTimerRef.current);
    userCloseTimerRef.current = window.setTimeout(() => {
      setUserMenuOpen(false);
    }, 200);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchKeyword.trim();
    navigate(
      trimmed ? `/tim-kiem?tenKhoaHoc=${encodeURIComponent(trimmed)}` : '/tim-kiem'
    );
    setMobileMenuOpen(false);
  };

  const isTeacher = user?.maLoaiNguoiDung === 'GV';

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>
          <BrandLogo />
        </Link>

        <div
          ref={categoryMenuRef}
          className="nav-category"
          onMouseEnter={openCategoryMenu}
          onMouseLeave={scheduleCloseCategoryMenu}
        >
          <button
            type="button"
            className={`nav-category__trigger ${categoryMenuOpen ? 'open' : ''}`}
            onClick={() => setCategoryMenuOpen((prev) => !prev)}
            aria-expanded={categoryMenuOpen}
            aria-haspopup="true"
          >
            <Compass size={16} aria-hidden="true" />
            <span>Danh mục khóa học</span>
            <ChevronDown size={15} className="nav-category__chevron" aria-hidden="true" />
          </button>

          {categoryMenuOpen && (
            <div
              className="nav-category__dropdown"
              onMouseEnter={openCategoryMenu}
              onMouseLeave={scheduleCloseCategoryMenu}
            >
              <div className="nav-category__dropdown-head">
                <div className="nav-category__dropdown-title">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Chuyên ngành đào tạo chuẩn doanh nghiệp</span>
                </div>
                <span className="nav-category__dropdown-badge">
                  {categories.length} lộ trình
                </span>
              </div>

              <div className="nav-category__mega-grid">
                {categories.map((cat) => {
                  const meta = CATEGORY_META[cat.maDanhMuc];
                  const accentLight = meta?.color || '#1d4ed8';
                  const accentDark = meta?.darkColor || '#93c5fd';
                  const bg = meta?.badgeBg || 'rgba(29, 78, 216, 0.12)';
                  return (
                    <Link
                      key={cat.maDanhMuc}
                      to={`/danh-muc/${encodeURIComponent(cat.maDanhMuc)}`}
                      className="nav-category__item"
                      onClick={() => setCategoryMenuOpen(false)}
                    >
                      <span
                        className="nav-category__icon-tile"
                        style={
                          {
                            backgroundColor: bg,
                            '--cat-fg': accentLight,
                            '--cat-fg-dark': accentDark,
                          } as React.CSSProperties
                        }
                      >
                        <CategoryIcon maDanhMuc={cat.maDanhMuc} size={18} />
                      </span>
                      <div className="nav-category__item-body">
                        <strong>{cat.tenDanhMuc}</strong>
                        <small>{meta?.shortLabel || 'Chương trình chuyên sâu'}</small>
                      </div>
                      <ChevronRight
                        size={15}
                        className="nav-category__item-arrow"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="nav-category__dropdown-foot">
                <span>Tìm kiếm theo kỹ năng hoặc công nghệ bạn quan tâm</span>
                <Link
                  to="/tim-kiem"
                  className="nav-category__all-link"
                  onClick={() => setCategoryMenuOpen(false)}
                >
                  Xem toàn bộ khóa học <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>

        <form className="header-search" onSubmit={handleSearchSubmit}>
          <Search size={17} className="header-search__icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Tìm khóa học (VD: React, Thiết kế, Tư duy...)"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            aria-label="Tìm khóa học"
          />
          <button type="submit" className="header-search__btn">
            Tìm
          </button>
        </form>

        <div className="site-header__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            title={
              theme === 'light'
                ? 'Chuyển sang giao diện tối'
                : 'Chuyển sang giao diện sáng'
            }
            aria-label="Đổi giao diện sáng tối"
          >
            {theme === 'light' ? (
              <Moon size={18} aria-hidden="true" />
            ) : (
              <Sun size={18} aria-hidden="true" />
            )}
          </button>

          {!user ? (
            <div className="auth-btn-group">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => openAuthModal('register')}
              >
                Đăng ký
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => openAuthModal('login')}
              >
                Đăng nhập
              </button>
            </div>
          ) : (
            <div
              ref={userMenuRef}
              className="user-dropdown"
              onMouseEnter={openUserMenu}
              onMouseLeave={scheduleCloseUserMenu}
            >
              <button
                type="button"
                className="user-chip"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
              >
                <div className="user-chip__avatar" aria-hidden="true">
                  {(user.hoTen || user.taiKhoan || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="user-chip__info">
                  <strong>{user.hoTen || user.taiKhoan}</strong>
                  <span className={`role-tag role-${user.maLoaiNguoiDung}`}>
                    {isTeacher ? 'Giáo vụ' : 'Học viên'}
                  </span>
                </div>
                <ChevronDown size={15} aria-hidden="true" />
              </button>

              {userMenuOpen && (
                <div
                  className="user-dropdown__menu"
                  onMouseEnter={openUserMenu}
                  onMouseLeave={scheduleCloseUserMenu}
                >
                  <Link
                    to="/thong-tin-tai-khoan"
                    className="user-dropdown__item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <User size={16} aria-hidden="true" /> Thông tin cá nhân
                  </Link>
                  <Link
                    to="/thong-tin-tai-khoan?tab=courses"
                    className="user-dropdown__item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <GraduationCap size={16} aria-hidden="true" /> Khóa học của tôi
                  </Link>
                  {isTeacher && (
                    <Link
                      to="/admin"
                      className="user-dropdown__item"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard size={16} aria-hidden="true" /> Quản trị hệ thống
                    </Link>
                  )}
                  <hr />
                  <button
                    type="button"
                    className="user-dropdown__item user-dropdown__item--danger"
                    onClick={() => {
                      setUserMenuOpen(false);
                      logout();
                    }}
                  >
                    <LogOut size={16} aria-hidden="true" /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng trình đơn di động' : 'Mở trình đơn di động'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <form className="mobile-search" onSubmit={handleSearchSubmit}>
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Tìm kiếm khóa học..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              aria-label="Tìm kiếm khóa học"
            />
            <button type="submit" className="btn btn-primary btn-xs">
              Tìm
            </button>
          </form>

          <div className="mobile-drawer__section">
            <div className="mobile-drawer__title">Danh mục khóa học</div>
            <div className="mobile-drawer__grid">
              {categories.map((cat) => (
                <NavLink
                  key={cat.maDanhMuc}
                  to={`/danh-muc/${encodeURIComponent(cat.maDanhMuc)}`}
                  className="mobile-cat-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CategoryIcon maDanhMuc={cat.maDanhMuc} size={15} /> {cat.tenDanhMuc}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mobile-drawer__section">
            <div className="mobile-drawer__title">Tài khoản và điều hướng</div>
            {!user ? (
              <div className="mobile-auth-btns">
                <Link
                  to="/dang-nhap"
                  className="btn btn-primary btn-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/dang-ky"
                  className="btn btn-outline btn-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Đăng ký
                </Link>
              </div>
            ) : (
              <div className="mobile-user-links">
                <Link
                  to="/thong-tin-tai-khoan"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={15} aria-hidden="true" /> Thông tin tài khoản (
                  {user.hoTen || user.taiKhoan})
                </Link>
                {isTeacher && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                    <LayoutDashboard size={15} aria-hidden="true" /> Bảng quản trị hệ thống
                  </Link>
                )}
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={15} aria-hidden="true" /> Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
