import React, { useEffect, useState } from 'react';
import { Edit3, Lock, Mail, Phone, Save, Shield, User, X } from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { extractErrorMessage } from '../api/httpClient';
import { useApp } from '../context/AppContext';
import { ThongTinTaiKhoanResponse, UserSession } from '../types/elearning';
import { validateProfileForm } from '../utils/validators';

interface ProfileInfoTabProps {
  user: UserSession;
  accountInfo: ThongTinTaiKhoanResponse | null;
  onUpdated: () => Promise<void>;
}

export const ProfileInfoTab: React.FC<ProfileInfoTabProps> = ({
  user,
  accountInfo,
  onUpdated,
}) => {
  const { setSessionUser, notify, serverConfig } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [hoTen, setHoTen] = useState('');
  const [email, setEmail] = useState('');
  const [soDT, setSoDT] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const syncFromAccount = () => {
    setHoTen(accountInfo?.hoTen || user.hoTen || '');
    setEmail(accountInfo?.email || user.email || '');
    setSoDT(accountInfo?.soDT || user.soDT || '');
    setMatKhau(accountInfo?.matKhau || '');
    setErrors({});
  };

  useEffect(() => {
    syncFromAccount();
  }, [accountInfo, user]);

  const handleCancelEdit = () => {
    syncFromAccount();
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateProfileForm({ hoTen, email, soDT, matKhau });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSaving(true);
      await elearningApi.capNhatThongTinNguoiDung({
        taiKhoan: user.taiKhoan,
        matKhau: matKhau.trim(),
        hoTen: hoTen.trim(),
        soDT: soDT.trim(),
        email: email.trim(),
        maLoaiNguoiDung: accountInfo?.maLoaiNguoiDung || user.maLoaiNguoiDung || 'HV',
        maNhom: accountInfo?.maNhom || user.maNhom || serverConfig.maNhom,
      });

      setSessionUser({
        ...user,
        hoTen: hoTen.trim(),
        email: email.trim(),
        soDT: soDT.trim(),
      });
      setIsEditing(false);
      notify('success', 'Cập nhật thông tin cá nhân thành công!');
      await onUpdated();
    } catch (err) {
      notify('error', 'Cập nhật thất bại', extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const roleLabel =
    (accountInfo?.maLoaiNguoiDung || user.maLoaiNguoiDung) === 'GV'
      ? 'Giáo vụ (GV)'
      : 'Học viên (HV)';

  return (
    <div className="content-card profile-card">
      <div className="profile-card__header">
        <div>
          <h2>Thông Tin Cá Nhân</h2>
          <p>Xem hoặc nhấn &quot;Cập nhật&quot; để chỉnh sửa thông tin hồ sơ tài khoản của bạn.</p>
        </div>
        {!isEditing ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              syncFromAccount();
              setIsEditing(true);
            }}
          >
            <Edit3 size={16} /> Cập nhật
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={handleCancelEdit}>
            <X size={16} /> Hủy chỉnh sửa
          </button>
        )}
      </div>

      {!isEditing ? (
        <div className="profile-info-grid">
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <User size={15} /> Tài khoản
            </span>
            <strong>{accountInfo?.taiKhoan || user.taiKhoan}</strong>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <User size={15} /> Họ và tên
            </span>
            <strong>{accountInfo?.hoTen || user.hoTen}</strong>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <Mail size={15} /> Thư điện tử
            </span>
            <strong>{accountInfo?.email || user.email}</strong>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <Phone size={15} /> Số điện thoại
            </span>
            <strong>{accountInfo?.soDT || user.soDT || 'Chưa cập nhật'}</strong>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <Lock size={15} /> Mật khẩu
            </span>
            <strong>••••••••</strong>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-item__label">
              <Shield size={15} /> Vai trò và nhóm
            </span>
            <strong>
              {roleLabel} • {accountInfo?.maNhom || user.maNhom || serverConfig.maNhom}
            </strong>
          </div>
        </div>
      ) : (
        <form className="profile-edit-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label>Tài khoản (không thể thay đổi)</label>
              <input type="text" value={user.taiKhoan} disabled />
            </div>
            <div className="form-group">
              <label htmlFor="prof-hoTen">Họ và tên *</label>
              <input
                id="prof-hoTen"
                type="text"
                value={hoTen}
                onChange={(e) => setHoTen(e.target.value)}
              />
              {errors.hoTen && <span className="field-error">{errors.hoTen}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="prof-email">Thư điện tử *</label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="prof-soDT">Số điện thoại *</label>
              <input
                id="prof-soDT"
                type="tel"
                value={soDT}
                onChange={(e) => setSoDT(e.target.value)}
              />
              {errors.soDT && <span className="field-error">{errors.soDT}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="prof-matKhau">Mật khẩu *</label>
              <input
                id="prof-matKhau"
                type="password"
                value={matKhau}
                onChange={(e) => setMatKhau(e.target.value)}
                placeholder="Nhập mật khẩu hiện tại hoặc mật khẩu mới..."
              />
              {errors.matKhau && <span className="field-error">{errors.matKhau}</span>}
            </div>
          </div>
          <div className="profile-edit-form__actions">
            <button type="button" className="btn btn-outline" onClick={handleCancelEdit}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={16} /> {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
