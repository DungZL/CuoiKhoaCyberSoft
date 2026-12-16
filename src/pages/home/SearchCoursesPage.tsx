import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, BookOpen, Filter, Search } from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CourseCard } from '../../components/CourseCard';
import { Pagination } from '../../components/Pagination';
import { useApp } from '../../context/AppContext';
import { usePagination } from '../../hooks/usePagination';
import { KhoaHoc } from '../../types/elearning';
import {
  CourseSortOption,
  filterAndSortCourses,
  sortCourses,
} from '../../utils/courseHelpers';

const PAGE_SIZE = 8;

export const SearchCoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeQuery =
    searchParams.get('tenKhoaHoc') || searchParams.get('tenkhoahoc') || '';

  const { categories, serverConfig, notify } = useApp();

  const [inputValue, setInputValue] = useState(activeQuery);
  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState<CourseSortOption>('default');
  const [loading, setLoading] = useState(true);

  const fetchSearchResults = useCallback(async () => {
    try {
      setLoading(true);
      const data = await elearningApi.layDanhSachKhoaHoc(
        activeQuery,
        serverConfig.maNhom
      );
      setCourses(data);
    } catch (err) {
      setCourses([]);
      if (activeQuery.trim() === '') {
        notify('error', 'Không thể tải danh sách khóa học', extractErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  }, [activeQuery, serverConfig.maNhom, notify]);

  useEffect(() => {
    fetchSearchResults();
  }, [fetchSearchResults, serverConfig.baseUrl]);

  const filteredCourses = useMemo(() => {
    const base = activeQuery
      ? courses
      : filterAndSortCourses(courses, serverConfig.hideGibberishCourses);

    const byCat =
      selectedCategory === 'ALL'
        ? base
        : base.filter(
            (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === selectedCategory
          );

    return sortCourses(byCat, sortBy);
  }, [
    courses,
    activeQuery,
    serverConfig.hideGibberishCourses,
    selectedCategory,
    sortBy,
  ]);

  const {
    currentPage,
    totalPages,
    paginatedItems: paginatedCourses,
    setCurrentPage,
    resetPage,
  } = usePagination(filteredCourses, PAGE_SIZE);

  useEffect(() => {
    setInputValue(activeQuery);
    resetPage();
  }, [activeQuery, resetPage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setSearchParams({ tenKhoaHoc: trimmed });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <h1>
            {activeQuery
              ? `Tìm thấy ${filteredCourses.length} khóa học cho "${activeQuery}"`
              : `Khám Phá Kho Khóa Học (${filteredCourses.length} khóa học)`}
          </h1>
          <p>
            Tìm kiếm theo tên khóa học, lọc theo danh mục chuyên ngành và sắp xếp kết quả
            nhanh chóng.
          </p>

          <form className="search-page-form" onSubmit={handleSubmit}>
            <Search size={18} />
            <input
              type="search"
              placeholder="Nhập tên khóa học cần tìm (VD: React, C++, Thiết kế...)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Tìm kiếm
            </button>
          </form>
        </div>
      </section>

      <section className="container section-block">
        <div className="toolbar-bar">
          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${selectedCategory === 'ALL' ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory('ALL');
                setCurrentPage(1);
              }}
            >
              <Filter size={13} /> Tất cả danh mục
            </button>
            {categories.map((cat) => (
              <button
                key={cat.maDanhMuc}
                type="button"
                className={`filter-pill ${
                  selectedCategory === cat.maDanhMuc ? 'active' : ''
                }`}
                onClick={() => {
                  setSelectedCategory(cat.maDanhMuc);
                  setCurrentPage(1);
                }}
              >
                {cat.tenDanhMuc}
              </button>
            ))}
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
            <h2>Không tìm thấy khóa học nào phù hợp</h2>
            <p>
              Hãy thử tìm với từ khóa ngắn gọn hơn hoặc nhấn nút bên dưới để xem toàn bộ
              khóa học.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setInputValue('');
                setSelectedCategory('ALL');
                setSearchParams({});
              }}
            >
              Xem toàn bộ khóa học
            </button>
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
              totalItems={filteredCourses.length}
              itemLabel="khóa học"
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>
    </div>
  );
};
