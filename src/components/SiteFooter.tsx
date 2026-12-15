import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const SiteFooter: React.FC = () => {
  const { user, categories } = useApp();
  const isTeacher = user?.maLoaiNguoiDung === 'GV';

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <BrandLogo subtitle="HỆ THỐNG ĐÀO TẠO TRỰC TUYẾN" inverted />
          <p>
            Nền tảng đào tạo kỹ sư phần mềm trực tuyến theo tiêu chuẩn doanh nghiệp. Xây dựng
            nền tảng vững chắc từ Tư duy thuật toán, Giao diện, Máy chủ, Di động đến Toàn diện.
          </p>
          <div className="footer-trust-pill">
            <ShieldCheck size={15} />
            <span>Chương trình đào tạo thực chiến • Chứng nhận hoàn thành</span>
          </div>
        </div>

        <div className="site-footer__col">
          <h4>Chuyên ngành đào tạo</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.maDanhMuc}>
                <Link to={`/danh-muc/${encodeURIComponent(c.maDanhMuc)}`}>
                  {c.tenDanhMuc}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>Dành cho học viên</h4>
          <ul>
            <li>
              <Link to="/tim-kiem">Khám phá toàn bộ khóa học</Link>
            </li>
            <li>
              <Link to="/thong-tin-tai-khoan">Hồ sơ cá nhân &amp; Khóa học của tôi</Link>
            </li>
            <li>
              <Link to="/dang-nhap">Đăng nhập tài khoản</Link>
            </li>
            <li>
              <Link to="/dang-ky">Đăng ký học viên mới</Link>
            </li>
            {isTeacher && (
              <li>
                <Link to="/admin">Bảng điều khiển Giáo vụ</Link>
              </li>
            )}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>Hệ thống cơ sở</h4>
          <ul>
            <li>Cơ sở 1: 376 Võ Văn Tần, Quận 3, TP.HCM</li>
            <li>Cơ sở 2: 459 Sư Vạn Hạnh, Quận 10, TP.HCM</li>
            <li>Cơ sở 3: 82 Ung Văn Khiêm, Bình Thạnh, TP.HCM</li>
            <li>Cơ sở 4: 103 Nguyễn Hữu Dật, Hải Châu, Đà Nẵng</li>
            <li>Tổng đài tư vấn: 096 105 1014</li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© 2026 Học Viện Công Nghệ Cybersoft — Hệ Thống Học Trực Tuyến</span>
        <span>Thực hiện bởi Thái Thành Hưng &amp; Nguyễn Hoàng Liêm</span>
      </div>
    </footer>
  );
};
