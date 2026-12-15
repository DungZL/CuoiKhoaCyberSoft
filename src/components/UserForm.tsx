import React, { useEffect, useState } from 'react';
import { ArrowLeft, Save, UserPlus } from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { MA_NHOM_LIST } from '../config/apiConfig';
import { useApp } from '../context/AppContext';
import { NguoiDungItem, NguoiDungPayload } from '../types/elearning';
import { validateUserForm } from '../utils/validators';

interface UserFormProps {
  editingUser: NguoiDungItem | null;
  submitting: boolean;
  onBack: () => void;
  onSubmit: (payload: NguoiDungPayload) => Promise<void>;
}

export const UserForm: React.FC<UserFormProps> = ({
  editingUser,
  submitting,
  onBack,
  onSubmit,
}) => {
  const { serverConfig } = useApp();

  const [taiKhoan, setTaiKhoan] = useState(editingUser?.taiKhoan || '');
  const [matKhau, setMatKhau] = useState(editingUser?.matKhau || '');
  const [hoTen, setHoTen] = useState(editingUser?.hoTen || '');
  const [email, setEmail] = useState(editingUser?.email || '');
  const [soDT, setSoDT] = useState(editingUser?.soDt || editingUser?.soDT || '');
  const [maLoaiNguoiDung, setMaLoaiNguoiDung] = useState<'GV' | 'HV'>(
    editingUser?.maLoaiNguoiDung === 'GV' ? 'GV' : 'HV'
  );
  const [maNhom, setMaNhom] = useState(serverConfig.maNhom || 'GP01');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!editingUser || editingUser.matKhau) return;
    let active = true;
    // API danh sách đôi khi ẩn mật khẩu; gọi tìm kiếm để lấy mật khẩu hiện tại khi cập nhật
    elearningApi
      .timKiemNguoiDung(editingUser.taiKhoan, serverConfig.maNhom)
      .then((found) => {
        if (!active) return;
        const exact = found.find((item) => item.taiKhoan === editingUser.taiKhoan);
        if (exact?.matKhau) {
          setMatKhau(exact.matKhau);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [editingUser, serverConfig.maNhom]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateUserForm({
      taiKhoan,
      matKhau,
      hoTen,
      email,
      soDT,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    await onSubmit({
      taiKhoan: taiKhoan.trim(),
      matKhau: matKhau.trim(),
      hoTen: hoTen.trim(),
      email: email.trim(),
      soDT: soDT.trim(),
      maLoaiNguoiDung,
      maNhom,
    });
  };

  return (
    <div className="content-card">
      <div className="admin-form-header">
        <div>
          <button type="button" className="back-link-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Trở lại danh sách người dùng
          </button>
          <h2>
            <UserPlus size={22} />{' '}
            {editingUser
              ? `Cập Nhật Người Dùng (${editingUser.taiKhoan})`
              : 'Thêm Người Dùng Mới'}
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="admin-user-form" noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="nd-taiKhoan">Tài khoản *</label>
            <input
              id="nd-taiKhoan"
              type="text"
              placeholder="Nhập tài khoản..."
              value={taiKhoan}
              onChange={(e) => setTaiKhoan(e.target.value)}
              disabled={Boolean(editingUser)}
            />
            {errors.taiKhoan && <span className="field-error">{errors.taiKhoan}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="nd-email">Thư điện tử *</label>
            <input
              id="nd-email"
              type="email"
              placeholder="tenban@cybersoft.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="nd-matKhau">Mật khẩu *</label>
            <input
              id="nd-matKhau"
              type="text"
              placeholder="Nhập mật khẩu..."
              value={matKhau}
              onChange={(e) => setMatKhau(e.target.value)}
            />
            {errors.matKhau && <span className="field-error">{errors.matKhau}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="nd-soDT">Số điện thoại *</label>
            <input
              id="nd-soDT"
              type="tel"
              placeholder="0909123456"
              value={soDT}
              onChange={(e) => setSoDT(e.target.value)}
            />
            {errors.soDT && <span className="field-error">{errors.soDT}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="nd-hoTen">Họ và tên *</label>
            <input
              id="nd-hoTen"
              type="text"
              placeholder="Nhập họ và tên..."
              value={hoTen}
              onChange={(e) => setHoTen(e.target.value)}
            />
            {errors.hoTen && <span className="field-error">{errors.hoTen}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="nd-loai">Loại người dùng *</label>
            <select
              id="nd-loai"
              value={maLoaiNguoiDung}
              onChange={(e) => setMaLoaiNguoiDung(e.target.value as 'GV' | 'HV')}
            >
              <option value="HV">Học viên (HV)</option>
              <option value="GV">Giáo vụ (GV)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nd-maNhom">Mã nhóm</label>
            <select
              id="nd-maNhom"
              value={maNhom}
              onChange={(e) => setMaNhom(e.target.value)}
            >
              {MA_NHOM_LIST.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="admin-form-footer">
          <button type="button" className="btn btn-outline" onClick={onBack}>
            Trở lại
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Save size={16} />
            {submitting
              ? 'Đang lưu...'
              : editingUser
              ? 'Lưu cập nhật'
              : 'Thêm người dùng'}
          </button>
        </div>
      </form>
    </div>
  );
};
