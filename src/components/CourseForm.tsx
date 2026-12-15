import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Save, Upload } from 'lucide-react';
import { DEMO_GV_ACCOUNT, MA_NHOM_LIST } from '../config/apiConfig';
import { useApp } from '../context/AppContext';
import { KhoaHoc, KhoaHocPayload, NguoiDungItem } from '../types/elearning';
import { formatTodayDdMmYyyy, slugifyVietnamese } from '../utils/courseHelpers';
import { validateCourseForm } from '../utils/validators';
import { RichTextEditor } from './RichTextEditor';

interface CourseFormProps {
  editingCourse: KhoaHoc | null;
  gvUsers: NguoiDungItem[];
  submitting: boolean;
  onBack: () => void;
  onSubmit: (payload: KhoaHocPayload, selectedFile: File | null) => Promise<void>;
}

export const CourseForm: React.FC<CourseFormProps> = ({
  editingCourse,
  gvUsers,
  submitting,
  onBack,
  onSubmit,
}) => {
  const { categories, serverConfig, user } = useApp();

  const defaultCreator =
    editingCourse?.nguoiTao?.taiKhoan ||
    (user?.maLoaiNguoiDung === 'GV'
      ? user.taiKhoan
      : gvUsers[0]?.taiKhoan || DEMO_GV_ACCOUNT.taiKhoan);

  const existingImgName = editingCourse?.hinhAnh
    ? editingCourse.hinhAnh.split('/').pop() || ''
    : '';

  const [maKhoaHoc, setMaKhoaHoc] = useState(editingCourse?.maKhoaHoc || '');
  const [tenKhoaHoc, setTenKhoaHoc] = useState(editingCourse?.tenKhoaHoc || '');
  const [maDanhMucKhoaHoc, setMaDanhMucKhoaHoc] = useState(
    editingCourse?.danhMucKhoaHoc?.maDanhMucKhoahoc || categories[0]?.maDanhMuc || 'FrontEnd'
  );
  const [ngayTao, setNgayTao] = useState(
    editingCourse?.ngayTao || formatTodayDdMmYyyy()
  );
  const [danhGia, setDanhGia] = useState(editingCourse?.danhGia ?? 5);
  const [luotXem, setLuotXem] = useState(editingCourse?.luotXem ?? 100);
  const [taiKhoanNguoiTao, setTaiKhoanNguoiTao] = useState(defaultCreator);
  const [maNhom, setMaNhom] = useState(
    editingCourse?.maNhom?.toUpperCase() || serverConfig.maNhom || 'GP01'
  );
  const [hinhAnhName, setHinhAnhName] = useState(existingImgName);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string>(editingCourse?.hinhAnh || '');
  const [moTa, setMoTa] = useState(editingCourse?.moTa || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const creatorOptions = useMemo(() => {
    const map = new Map<string, string>();
    if (user?.maLoaiNguoiDung === 'GV') {
      map.set(user.taiKhoan, `${user.hoTen || user.taiKhoan} (${user.taiKhoan} - Đang đăng nhập)`);
    }
    if (editingCourse?.nguoiTao?.taiKhoan && !map.has(editingCourse.nguoiTao.taiKhoan)) {
      map.set(
        editingCourse.nguoiTao.taiKhoan,
        `${editingCourse.nguoiTao.hoTen || editingCourse.nguoiTao.taiKhoan} (${editingCourse.nguoiTao.taiKhoan})`
      );
    }
    for (const g of gvUsers) {
      if (!map.has(g.taiKhoan)) {
        map.set(g.taiKhoan, `${g.hoTen || g.taiKhoan} (${g.taiKhoan})`);
      }
    }
    if (taiKhoanNguoiTao && !map.has(taiKhoanNguoiTao)) {
      map.set(taiKhoanNguoiTao, taiKhoanNguoiTao);
    }
    return Array.from(map.entries());
  }, [user, editingCourse, gvUsers, taiKhoanNguoiTao]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Đặc tả yêu cầu hinhAnh lấy trực tiếp từ tên tệp của input file, không tự đặt
    setSelectedFile(file);
    setHinhAnhName(file.name);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.hinhAnh;
      return next;
    });
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFilePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCourseForm({
      maKhoaHoc,
      tenKhoaHoc,
      ngayTao,
      moTa,
      isEditing: Boolean(editingCourse),
      hasImageFile: Boolean(selectedFile),
      danhGia,
      luotXem,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const biDanh = slugifyVietnamese(tenKhoaHoc);

    const payload: KhoaHocPayload = {
      maKhoaHoc: maKhoaHoc.trim(),
      biDanh: biDanh || maKhoaHoc.trim().toLowerCase(),
      tenKhoaHoc: tenKhoaHoc.trim(),
      moTa: moTa.trim(),
      luotXem: Number(luotXem) || 0,
      danhGia: Number(danhGia) || 0,
      hinhAnh: selectedFile ? selectedFile.name : hinhAnhName,
      maNhom,
      ngayTao: ngayTao.trim(),
      maDanhMucKhoaHoc,
      taiKhoanNguoiTao: taiKhoanNguoiTao.trim() || DEMO_GV_ACCOUNT.taiKhoan,
    };

    await onSubmit(payload, selectedFile);
  };

  return (
    <div className="content-card">
      <div className="admin-form-header">
        <div>
          <button type="button" className="back-link-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Trở lại danh sách khóa học
          </button>
          <h2>
            <BookOpen size={22} />{' '}
            {editingCourse
              ? `Cập Nhật Khóa Học (${editingCourse.maKhoaHoc})`
              : 'Thêm Khóa Học Mới'}
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="admin-course-form" noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="kh-maKhoaHoc">Mã khóa học *</label>
            <input
              id="kh-maKhoaHoc"
              type="text"
              placeholder="VD: FE_REACT_2026"
              value={maKhoaHoc}
              onChange={(e) => setMaKhoaHoc(e.target.value)}
              disabled={Boolean(editingCourse)}
            />
            {errors.maKhoaHoc && <span className="field-error">{errors.maKhoaHoc}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kh-tenKhoaHoc">Tên khóa học *</label>
            <input
              id="kh-tenKhoaHoc"
              type="text"
              placeholder="VD: Lập trình React và TypeScript Chuyên Sâu"
              value={tenKhoaHoc}
              onChange={(e) => setTenKhoaHoc(e.target.value)}
            />
            {errors.tenKhoaHoc && <span className="field-error">{errors.tenKhoaHoc}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kh-danhMuc">Danh mục khóa học *</label>
            <select
              id="kh-danhMuc"
              value={maDanhMucKhoaHoc}
              onChange={(e) => setMaDanhMucKhoaHoc(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.maDanhMuc} value={cat.maDanhMuc}>
                  {cat.tenDanhMuc}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="kh-ngayTao">Ngày tạo (dd/MM/yyyy) *</label>
            <input
              id="kh-ngayTao"
              type="text"
              placeholder="dd/MM/yyyy"
              value={ngayTao}
              onChange={(e) => setNgayTao(e.target.value)}
            />
            {errors.ngayTao && <span className="field-error">{errors.ngayTao}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kh-danhGia">Đánh giá (0 → 5)</label>
            <input
              id="kh-danhGia"
              type="number"
              min={0}
              max={5}
              step={0.1}
              value={danhGia}
              onChange={(e) => setDanhGia(Number(e.target.value))}
            />
            {errors.danhGia && <span className="field-error">{errors.danhGia}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kh-luotXem">Lượt xem</label>
            <input
              id="kh-luotXem"
              type="number"
              min={0}
              value={luotXem}
              onChange={(e) => setLuotXem(Number(e.target.value))}
            />
            {errors.luotXem && <span className="field-error">{errors.luotXem}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="kh-nguoiTao">Người tạo (Tài khoản Giáo vụ)</label>
            <select
              id="kh-nguoiTao"
              value={taiKhoanNguoiTao}
              onChange={(e) => setTaiKhoanNguoiTao(e.target.value)}
            >
              {creatorOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="kh-maNhom">Mã nhóm (GP01 → GP15)</label>
            <select
              id="kh-maNhom"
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

          <div className="form-group form-group--full">
            <label htmlFor="kh-file">
              Hình ảnh khóa học (.jpg, .png, .jpeg) {editingCourse ? '' : '*'}
            </label>
            <div className="upload-box">
              <label htmlFor="kh-file" className="btn btn-outline btn-sm">
                <Upload size={15} /> Chọn tệp hình ảnh
              </label>
              <input
                id="kh-file"
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleFileChange}
              />
              <span className="upload-filename">
                {hinhAnhName ? (
                  <>
                    Tệp đã chọn: <code>{hinhAnhName}</code>
                  </>
                ) : (
                  'Chưa chọn tệp hình ảnh nào'
                )}
              </span>
              {filePreview && (
                <img
                  src={filePreview}
                  alt="Xem trước hình ảnh khóa học"
                  className="upload-preview-thumb"
                />
              )}
            </div>
            {errors.hinhAnh && <span className="field-error">{errors.hinhAnh}</span>}
          </div>

          <div className="form-group form-group--full">
            <label>Mô tả khóa học *</label>
            <RichTextEditor value={moTa} onChange={setMoTa} />
            {errors.moTa && <span className="field-error">{errors.moTa}</span>}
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
              : editingCourse
              ? 'Lưu cập nhật'
              : 'Thêm khóa học'}
          </button>
        </div>
      </form>
    </div>
  );
};
