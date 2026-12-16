import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, LogOut, Search, User } from 'lucide-react';
import { DanhMucKhoaHoc, UserSession } from '../types/elearning';
import { CategoryIcon } from './CategoryIcon';

interface MobileNavDrawerProps {
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  categories: DanhMucKhoaHoc[];
  user: UserSession | null;
  isTeacher: boolean;
  onLogout: () => void;
  onClose: () => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  searchKeyword,
  onSearchChange,
  onSearchSubmit,
  categories,
  user,
  isTeacher,
  onLogout,
  onClose,
}) => {
  return (
    <div className="mobile-drawer">
      <form className="mobile-search" onSubmit={onSearchSubmit}>
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          placeholder="Tìm kiếm khóa học..."
          value={searchKeyword}
          onChange={(e) => onSearchChange(e.target.value)}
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
              onClick={onClose}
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
            <Link to="/dang-nhap" className="btn btn-primary btn-sm" onClick={onClose}>
              Đăng nhập
            </Link>
            <Link to="/dang-ky" className="btn btn-outline btn-sm" onClick={onClose}>
              Đăng ký
            </Link>
          </div>
        ) : (
          <div className="mobile-user-links">
            <Link to="/thong-tin-tai-khoan" onClick={onClose}>
              <User size={15} aria-hidden="true" /> Thông tin tài khoản (
              {user.hoTen || user.taiKhoan})
            </Link>
            {isTeacher && (
              <Link to="/admin" onClick={onClose}>
                <LayoutDashboard size={15} aria-hidden="true" /> Bảng quản trị hệ thống
              </Link>
            )}
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              <LogOut size={15} aria-hidden="true" /> Đăng xuất
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
