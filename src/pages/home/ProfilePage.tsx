import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GraduationCap, RefreshCw, User } from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { MyCoursesTab } from '../../components/MyCoursesTab';
import { ProfileInfoTab } from '../../components/ProfileInfoTab';
import { useApp } from '../../context/AppContext';
import { ThongTinTaiKhoanResponse } from '../../types/elearning';

export const ProfilePage: React.FC = () => {
  const { user, notify, openAuthModal } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') === 'courses' ? 'courses' : 'profile';
  const [activeTab, setActiveTab] = useState<'profile' | 'courses'>(initialTab);
  const [accountInfo, setAccountInfo] = useState<ThongTinTaiKhoanResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAccountProfile = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await elearningApi.layThongTinTaiKhoan(user.taiKhoan);
      setAccountInfo(data);
    } catch (err) {
      notify('error', 'Không thể tải thông tin tài khoản', extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [user, notify]);

  useEffect(() => {
    fetchAccountProfile();
  }, [fetchAccountProfile]);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'courses') {
      setActiveTab('courses');
    } else if (tabParam === 'profile') {
      setActiveTab('profile');
    }
  }, [searchParams]);

  if (!user) {
    return (
      <div className="container section-block">
        <div className="empty-state-box">
          <User size={44} />
          <h2>Bạn chưa đăng nhập</h2>
          <p>Vui lòng đăng nhập để xem thông tin cá nhân và quản lý khóa học đã ghi danh.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => openAuthModal('login')}
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <div className="profile-hero">
            <div className="profile-hero__avatar">
              {(accountInfo?.hoTen || user.hoTen || user.taiKhoan || 'U')
                .charAt(0)
                .toUpperCase()}
            </div>
            <div className="profile-hero__info">
              <h1>{accountInfo?.hoTen || user.hoTen || user.taiKhoan}</h1>
              <div className="profile-hero__badges">
                <span className="badge-pill">
                  Tài khoản: <strong>{user.taiKhoan}</strong>
                </span>
                <span className="badge-pill">
                  Vai trò:{' '}
                  <strong>
                    {(accountInfo?.maLoaiNguoiDung || user.maLoaiNguoiDung) === 'GV'
                      ? 'Giáo vụ (GV)'
                      : 'Học viên (HV)'}
                  </strong>
                </span>
                <span className="badge-pill">
                  Khóa học đã tham gia:{' '}
                  <strong>{accountInfo?.chiTietKhoaHocGhiDanh?.length || 0}</strong>
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={fetchAccountProfile}
              disabled={loading}
            >
              <RefreshCw size={15} /> Đồng bộ
            </button>
          </div>

          <div className="profile-tabs">
            <button
              type="button"
              className={`profile-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('profile');
                setSearchParams({ tab: 'profile' });
              }}
            >
              <User size={16} /> THÔNG TIN CÁ NHÂN
            </button>
            <button
              type="button"
              className={`profile-tab ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('courses');
                setSearchParams({ tab: 'courses' });
              }}
            >
              <GraduationCap size={16} /> KHÓA HỌC CỦA TÔI (
              {accountInfo?.chiTietKhoaHocGhiDanh?.length || 0})
            </button>
          </div>
        </div>
      </section>

      <section className="container section-block">
        {loading ? (
          <div className="loading-state">Đang tải hồ sơ tài khoản từ máy chủ...</div>
        ) : activeTab === 'profile' ? (
          <ProfileInfoTab
            user={user}
            accountInfo={accountInfo}
            onUpdated={fetchAccountProfile}
          />
        ) : (
          <MyCoursesTab
            taiKhoan={user.taiKhoan}
            courses={accountInfo?.chiTietKhoaHocGhiDanh || []}
            onChanged={fetchAccountProfile}
          />
        )}
      </section>
    </div>
  );
};
