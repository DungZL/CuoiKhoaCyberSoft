import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpDown,
  BookOpen,
  Layers,
  Search,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CourseCard } from '../../components/CourseCard';
import { Pagination } from '../../components/Pagination';
import { useApp } from '../../context/AppContext';
import { KhoaHoc } from '../../types/elearning';
import { CATEGORY_META, filterAndSortCourses } from '../../utils/courseHelpers';

const PAGE_SIZE = 8;

export const CategoryCoursesPage: React.FC = () => {
  const params = useParams<{ maDanhMuc?: string }>();
  const [searchParams] = useSearchParams();
  const { categories, serverConfig, notify } = useApp();

  const maDanhMuc =
    params.maDanhMuc ||
    searchParams.get('MaDanhMuc') ||
    searchParams.get('maDanhMuc') ||
    'FrontEnd';
  const queryMaNhom = searchParams.get('MaNhom') || searchParams.get('maNhom') || undefined;
  const activeMaNhom = queryMaNhom || serverConfig.maNhom;

  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [localQuery, setLocalQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'views' | 'name'>('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const currentCategory = useMemo(
    () => categories.find((c) => c.maDanhMuc === maDanhMuc),
    [categories, maDanhMuc]
  );

  const meta = CATEGORY_META[maDanhMuc];

  const fetchByCategory = useCallback(async () => {
    try {
      setLoading(true);
      const data = await elearningApi.layKhoaHocTheoDanhMuc(maDanhMuc, activeMaNhom);
      setCourses(data);
    } catch (err) {
      setCourses([]);
      notify('error', 'Không thể tải khóa học theo danh mục', extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [maDanhMuc, activeMaNhom, notify]);

  useEffect(() => {
    setCurrentPage(1);
    fetchByCategory();
  }, [fetchByCategory, serverConfig.baseUrl]);

  const displayedCourses = useMemo(() => {
    const cleaned = filterAndSortCourses(courses, serverConfig.hideGibberishCourses);
    const q = localQuery.trim().toLowerCase();
    const filtered = !q
      ? cleaned
      : cleaned.filter(
          (c) =>
            c.tenKhoaHoc?.toLowerCase().includes(q) ||
            c.maKhoaHoc?.toLowerCase().includes(q) ||
            c.moTa?.toLowerCase().includes(q)
        );

    const copy = [...filtered];
    if (sortBy === 'views') {
      copy.sort((a, b) => (b.luotXem || 0) - (a.luotXem || 0));
    } else if (sortBy === 'name') {
      copy.sort((a, b) => (a.tenKhoaHoc || '').localeCompare(b.tenKhoaHoc || '', 'vi'));
    }
    return copy;
  }, [courses, serverConfig.hideGibberishCourses, localQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(displayedCourses.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return displayedCourses.slice(start, start + PAGE_SIZE);
  }, [displayedCourses, currentPage]);

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Quay lại trang chủ
          </Link>
          <div className="page-banner__head">
            <div>
              <h1>{currentCategory?.tenDanhMuc || maDanhMuc}</h1>
              <p>
                {meta?.description ||
                  'Khám phá các khóa học chuyên sâu theo danh mục đào tạo tại Cybersoft.'}
              </p>
            </div>
            <div className="page-banner__stat">
              <Layers size={22} />
              <div>
                <strong>{displayedCourses.length}</strong>
                <span>Khóa học ({activeMaNhom})</span>
              </div>
            </div>
          </div>

          <div className="filter-pills">
            {categories.map((cat) => (
              <Link
                key={cat.maDanhMuc}
                to={`/danh-muc/${encodeURIComponent(cat.maDanhMuc)}`}
                className={`filter-pill ${cat.maDanhMuc === maDanhMuc ? 'active' : ''}`}
              >
                {cat.tenDanhMuc}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="toolbar-bar">
          <div className="input-with-icon toolbar-bar__search">
            <Search size={16} />
            <input
              type="search"
              placeholder="Lọc nhanh khóa học trong danh mục này..."
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="toolbar-bar__right">
            <div className="input-with-icon">
              <ArrowUpDown size={15} />
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as 'default' | 'views' | 'name');
                  setCurrentPage(1);
                }}
                aria-label="Sắp xếp"
              >
                <option value="default">Mặc định</option>
                <option value="views">Lượt xem cao nhất</option>
                <option value="name">Tên khóa học (A → Z)</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="course-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : paginatedCourses.length === 0 ? (
          <div className="empty-state-box">
            <BookOpen size={42} aria-hidden="true" />
            <h2>Không tìm thấy khóa học nào trong danh mục {currentCategory?.tenDanhMuc || maDanhMuc}</h2>
            <p>Hãy thử từ khóa khác hoặc chuyển sang danh mục đào tạo khác.</p>
          </div>
        ) : (
          <>
            <div className="course-grid">
              {paginatedCourses.map((course) => (
                <CourseCard key={course.maKhoaHoc} course={course} headingAs="h2" />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={displayedCourses.length}
              itemLabel="khóa học"
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>
    </div>
  );
};
