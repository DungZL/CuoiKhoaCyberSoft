import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Edit3,
  Eye,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CourseForm } from '../../components/CourseForm';
import { CourseImage } from '../../components/CourseImage';
import { EnrollmentByCourseModal } from '../../components/EnrollmentByCourseModal';
import { Pagination } from '../../components/Pagination';
import { useApp } from '../../context/AppContext';
import { KhoaHoc, KhoaHocPayload, NguoiDungItem } from '../../types/elearning';

const PAGE_SIZE = 8;

export const CourseManagementPage: React.FC = () => {
  const { categories, serverConfig, notify } = useApp();
  const location = useLocation();

  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [gvUsers, setGvUsers] = useState<NguoiDungItem[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [enrollModalCourse, setEnrollModalCourse] = useState<KhoaHoc | null>(null);
  const [formOpen, setFormOpen] = useState(() =>
    location.pathname.toLowerCase().endsWith('/themkhoahoc')
  );
  const [editingCourse, setEditingCourse] = useState<KhoaHoc | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (location.pathname.toLowerCase().endsWith('/themkhoahoc')) {
      setEditingCourse(null);
      setFormOpen(true);
    }
  }, [location.pathname]);

  const loadCourses = useCallback(
    async (keyword = '') => {
      try {
        setLoading(true);
        const list = await elearningApi.layDanhSachKhoaHoc(
          keyword,
          serverConfig.maNhom
        );
        setCourses(list);
      } catch (err) {
        setCourses([]);
        if (!keyword) {
          notify('error', 'Không thể tải danh sách khóa học', extractErrorMessage(err));
        }
      } finally {
        setLoading(false);
      }
    },
    [serverConfig.maNhom, notify]
  );

  const loadGvAccounts = useCallback(async () => {
    try {
      const allUsers = await elearningApi.layDanhSachNguoiDung(serverConfig.maNhom);
      const gvs = allUsers.filter((u) => u.maLoaiNguoiDung === 'GV' && u.taiKhoan?.trim());
      setGvUsers(gvs.slice(0, 80));
    } catch {
      setGvUsers([]);
    }
  }, [serverConfig.maNhom]);

  useEffect(() => {
    loadCourses();
    loadGvAccounts();
  }, [loadCourses, loadGvAccounts, serverConfig.baseUrl]);

  const filteredCourses = useMemo(() => {
    if (categoryFilter === 'ALL') return courses;
    return courses.filter(
      (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === categoryFilter
    );
  }, [courses, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredCourses.slice(start, start + PAGE_SIZE);
  }, [filteredCourses, currentPage]);

  const handleSaveCourse = async (payload: KhoaHocPayload, selectedFile: File | null) => {
    try {
      setSubmitting(true);
      if (!editingCourse) {
        await elearningApi.themKhoaHoc(payload);
      } else {
        await elearningApi.capNhatKhoaHoc(payload);
      }

      // Gọi tải lên hình ảnh ngay sau khi thêm hoặc cập nhật khóa học thành công theo đặc tả
      let uploadFailedReason = '';
      if (selectedFile) {
        try {
          await elearningApi.uploadHinhAnhKhoaHoc(selectedFile, payload.tenKhoaHoc);
        } catch (uploadErr) {
          uploadFailedReason = extractErrorMessage(uploadErr);
        }
      }

      if (uploadFailedReason) {
        notify(
          'warning',
          editingCourse
            ? 'Đã cập nhật khóa học nhưng tải ảnh thất bại'
            : 'Đã thêm khóa học nhưng tải ảnh thất bại',
          uploadFailedReason
        );
      } else {
        notify(
          'success',
          editingCourse ? 'Cập nhật khóa học thành công!' : 'Thêm khóa học thành công!',
          payload.tenKhoaHoc
        );
      }

      setFormOpen(false);
      await loadCourses(searchKeyword);
    } catch (err) {
      notify(
        'error',
        editingCourse ? 'Cập nhật khóa học thất bại' : 'Thêm khóa học thất bại',
        extractErrorMessage(err)
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCourse = async (course: KhoaHoc) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa khóa học "${course.tenKhoaHoc}" (${course.maKhoaHoc})?`
    );
    if (!confirmed) return;

    try {
      const msg = await elearningApi.xoaKhoaHoc(course.maKhoaHoc);
      notify('success', 'Đã xóa khóa học', `${course.tenKhoaHoc} (${msg})`);
      await loadCourses(searchKeyword);
    } catch (err) {
      notify('error', 'Không thể xóa khóa học', extractErrorMessage(err));
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadCourses(searchKeyword);
  };

  return (
    <div className="admin-page">
      {!formOpen ? (
        <>
          <div className="admin-page__header">
            <div>
              <h2>Quản Lý Khóa Học</h2>
            </div>

            <div className="admin-page__actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => loadCourses(searchKeyword)}
              >
                <RefreshCw size={15} /> Làm mới
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setEditingCourse(null);
                  setFormOpen(true);
                }}
              >
                <Plus size={17} /> Thêm khóa học
              </button>
            </div>
          </div>

          <div className="content-card">
            <div className="admin-toolbar">
              <form className="admin-search-form" onSubmit={handleSearchSubmit}>
                <div className="input-with-icon">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Nhập tên khóa học cần tìm..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  Tìm
                </button>
              </form>

              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Lọc theo danh mục"
              >
                <option value="ALL">Tất cả danh mục ({courses.length})</option>
                {categories.map((cat) => (
                  <option key={cat.maDanhMuc} value={cat.maDanhMuc}>
                    {cat.tenDanhMuc}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="loading-state">Đang tải danh sách khóa học từ máy chủ...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Mã khóa học</th>
                        <th>Tên khóa học</th>
                        <th>Hình ảnh</th>
                        <th>Lượt xem</th>
                        <th>Người tạo</th>
                        <th>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedCourses.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="empty-cell">
                            Không tìm thấy khóa học nào.
                          </td>
                        </tr>
                      ) : (
                        paginatedCourses.map((course, idx) => {
                          const stt = (currentPage - 1) * PAGE_SIZE + idx + 1;
                          const catCode =
                            course.danhMucKhoaHoc?.maDanhMucKhoahoc || 'FrontEnd';
                          return (
                            <tr key={course.maKhoaHoc}>
                              <td>{stt}</td>
                              <td>
                                <code>{course.maKhoaHoc}</code>
                              </td>
                              <td>
                                <div className="table-course-title">
                                  <strong>{course.tenKhoaHoc}</strong>
                                  <small>
                                    {course.danhMucKhoaHoc?.tenDanhMucKhoaHoc || catCode} •{' '}
                                    {course.ngayTao}
                                  </small>
                                </div>
                              </td>
                              <td>
                                <CourseImage
                                  src={course.hinhAnh}
                                  maKhoaHoc={course.maKhoaHoc}
                                  maDanhMuc={catCode}
                                  alt={course.tenKhoaHoc}
                                  className="table-thumb"
                                />
                              </td>
                              <td>
                                <span className="views-badge">
                                  <Eye size={13} />{' '}
                                  {(course.luotXem || 0).toLocaleString('vi-VN')}
                                </span>
                              </td>
                              <td>
                                {course.nguoiTao?.hoTen ||
                                  course.nguoiTao?.taiKhoan ||
                                  'Giáo vụ'}
                              </td>
                              <td>
                                <div className="table-actions">
                                  <button
                                    type="button"
                                    className="btn btn-success btn-xs"
                                    onClick={() => setEnrollModalCourse(course)}
                                  >
                                    <UserCheck size={14} /> Ghi danh
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-xs"
                                    onClick={() => {
                                      setEditingCourse(course);
                                      setFormOpen(true);
                                    }}
                                  >
                                    <Edit3 size={14} /> Sửa
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-xs"
                                    onClick={() => handleDeleteCourse(course)}
                                    title="Xóa khóa học"
                                  >
                                    <Trash2 size={14} /> Xóa
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={filteredCourses.length}
                  itemLabel="khóa học"
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>
        </>
      ) : (
        <CourseForm
          key={editingCourse?.maKhoaHoc || 'new-course'}
          editingCourse={editingCourse}
          gvUsers={gvUsers}
          submitting={submitting}
          onBack={() => setFormOpen(false)}
          onSubmit={handleSaveCourse}
        />
      )}

      <EnrollmentByCourseModal
        course={enrollModalCourse}
        onClose={() => setEnrollModalCourse(null)}
      />
    </div>
  );
};
