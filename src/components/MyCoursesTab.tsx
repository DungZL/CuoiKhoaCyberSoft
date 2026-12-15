import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, BookOpen, Search, Trash2 } from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { extractErrorMessage } from '../api/httpClient';
import { useApp } from '../context/AppContext';
import { KhoaHocGhiDanhItem } from '../types/elearning';
import { stripHtmlTags } from '../utils/courseHelpers';
import { CourseImage } from './CourseImage';
import { Pagination } from './Pagination';

interface MyCoursesTabProps {
  taiKhoan: string;
  courses: KhoaHocGhiDanhItem[];
  onChanged: () => Promise<void>;
}

const PAGE_SIZE = 6;

export const MyCoursesTab: React.FC<MyCoursesTabProps> = ({
  taiKhoan,
  courses,
  onChanged,
}) => {
  const { notify } = useApp();

  const [courseSearch, setCourseSearch] = useState('');
  const [courseSort, setCourseSort] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [cancellingCode, setCancellingCode] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    const filtered = !q
      ? courses
      : courses.filter(
          (item) =>
            item.tenKhoaHoc?.toLowerCase().includes(q) ||
            item.maKhoaHoc?.toLowerCase().includes(q)
        );
    return [...filtered].sort((a, b) => {
      const cmp = (a.tenKhoaHoc || '').localeCompare(b.tenKhoaHoc || '', 'vi');
      return courseSort === 'asc' ? cmp : -cmp;
    });
  }, [courses, courseSearch, courseSort]);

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

  const handleCancelCourse = async (item: KhoaHocGhiDanhItem) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn hủy ghi danh khóa học "${item.tenKhoaHoc}"?`
    );
    if (!confirmed) return;

    try {
      setCancellingCode(item.maKhoaHoc);
      const msg = await elearningApi.huyGhiDanh({
        maKhoaHoc: item.maKhoaHoc,
        taiKhoan,
      });
      notify('info', 'Đã hủy ghi danh khóa học', `${item.tenKhoaHoc} (${msg})`);
      await onChanged();
    } catch (err) {
      notify('error', 'Không thể hủy ghi danh', extractErrorMessage(err));
    } finally {
      setCancellingCode(null);
    }
  };

  return (
    <div className="content-card">
      <div className="enrolled-header">
        <div>
          <h2>Các Khóa Học Đã Tham Gia</h2>
          <p>Tra cứu, sắp xếp và quản lý danh sách khóa học bạn đã đăng ký.</p>
        </div>

        <div className="enrolled-header__controls">
          <div className="input-with-icon">
            <Search size={16} />
            <input
              type="search"
              placeholder="Nhập khóa học cần tìm..."
              value={courseSearch}
              onChange={(e) => {
                setCourseSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setCourseSort((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
          >
            <ArrowUpDown size={15} />
            Sắp xếp: {courseSort === 'asc' ? 'A → Z' : 'Z → A'}
          </button>
        </div>
      </div>

      {paginatedCourses.length === 0 ? (
        <div className="empty-state-box">
          <BookOpen size={40} />
          <h3>Chưa có khóa học nào trong danh sách</h3>
          <p>Bạn chưa đăng ký khóa học nào hoặc không có khóa học khớp từ khóa tìm kiếm.</p>
          <Link to="/tim-kiem" className="btn btn-primary btn-sm">
            Khám phá khóa học ngay
          </Link>
        </div>
      ) : (
        <>
          <div className="enrolled-course-list">
            {paginatedCourses.map((item) => (
              <div key={item.maKhoaHoc} className="enrolled-course-row">
                <CourseImage
                  src={item.hinhAnh}
                  maKhoaHoc={item.maKhoaHoc}
                  alt={item.tenKhoaHoc}
                  className="enrolled-course-row__img"
                />
                <div className="enrolled-course-row__body">
                  <span className="course-card__code">#{item.maKhoaHoc}</span>
                  <h3>
                    <Link to={`/chi-tiet/${encodeURIComponent(item.maKhoaHoc)}`}>
                      {item.tenKhoaHoc}
                    </Link>
                  </h3>
                  <p>
                    {stripHtmlTags(item.moTa) ||
                      'Khóa học đã ghi danh tại hệ thống đào tạo trực tuyến Cybersoft.'}
                  </p>
                </div>
                <div className="enrolled-course-row__actions">
                  <Link
                    to={`/chi-tiet/${encodeURIComponent(item.maKhoaHoc)}`}
                    className="btn btn-primary btn-sm"
                  >
                    Vào học
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => handleCancelCourse(item)}
                    disabled={cancellingCode === item.maKhoaHoc}
                  >
                    <Trash2 size={15} />
                    {cancellingCode === item.maKhoaHoc ? 'Đang hủy...' : 'Hủy'}
                  </button>
                </div>
              </div>
            ))}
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
  );
};
