import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, Code2 } from 'lucide-react';
import { AuthForm } from '../../components/AuthForm';

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isRegister =
    location.pathname.includes('dang-ky') || location.pathname.includes('dangky');

  return (
    <div className="auth-page">
      <div className="container auth-page__grid">
        <div className="auth-page__pitch">
          <h1>Khởi Đầu Hành Trình Trở Thành Kỹ Sư Phần Mềm Toàn Diện</h1>
          <p>
            Đăng nhập hoặc tạo tài khoản học viên để ghi danh vào các khóa học thực chiến,
            quản lý hồ sơ học tập và theo dõi tiến độ bài giảng trực tuyến.
          </p>

          <ul className="auth-pitch-list">
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Đồng bộ dữ liệu khóa học và tài khoản trực tiếp từ hệ thống Cybersoft</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Theo dõi tiến độ video bài giảng và lưu trữ khóa học yêu thích</span>
            </li>
            <li>
              <Award size={18} aria-hidden="true" />
              <span>Quản lý khóa học đã ghi danh, tìm kiếm và hủy ghi danh dễ dàng</span>
            </li>
          </ul>

          <div className="auth-pitch-footer">
            <Code2 size={20} aria-hidden="true" />
            <span>
              Học mọi lúc mọi nơi • Giao diện thích ứng máy tính, máy tính bảng và điện thoại
            </span>
          </div>
        </div>

        <div className="auth-page__form-wrap">
          <AuthForm
            key={isRegister ? 'register' : 'login'}
            initialMode={isRegister ? 'register' : 'login'}
            onSuccess={() => navigate('/')}
            onSwitchMode={(nextMode) =>
              navigate(nextMode === 'login' ? '/dang-nhap' : '/dang-ky')
            }
          />
        </div>
      </div>
    </div>
  );
};
