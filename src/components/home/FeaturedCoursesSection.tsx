import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  RefreshCw,
} from 'lucide-react';
import { DanhMucKhoaHoc, KhoaHoc } from '../../types/elearning';
import { CourseCard } from '../CourseCard';

interface FeaturedCoursesSectionProps {
  categories: DanhMucKhoaHoc[];
  courses: KhoaHoc[];
  loading: boolean;
  onRefresh: () => void;
  onScrollRail: (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: 'prev' | 'next'
  ) => void;
}

export const FeaturedCoursesSection: React.FC<FeaturedCoursesSectionProps> = ({
  categories,
  courses,
  loading,
  onRefresh,
  onScrollRail,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [courseViewMode, setCourseViewMode] = useState<'carousel' | 'grid'>('carousel');
  const courseRailRef = useRef<HTMLDivElement | null>(null);

  const filteredByTab = useMemo(() => {
    if (activeCategory === 'ALL') return courses;
    return courses.filter(
      (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === activeCategory
    );
  }, [courses, activeCategory]);

  const displayedCourses = useMemo(
    () =>
      courseViewMode === 'carousel'
        ? filteredByTab.slice(0, 16)
        : filteredByTab.slice(0, 24),
    [filteredByTab, courseViewMode]
  );

  const selectCategory = (categoryCode: string) => {
    setActiveCategory(categoryCode);
    courseRailRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  return (
    <section className="section-block section-block--alt">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Các Khóa Học Nổi Bật &amp; Mới Nhất</h2>
          </div>

          <div className="carousel-toolbar">
            {courseViewMode === 'carousel' && displayedCourses.length > 0 && (
              <>
                <button
                  type="button"
                  className="carousel-nav-btn"
                  onClick={() => onScrollRail(courseRailRef, 'prev')}
                  aria-label="Cuộn khóa học sang trái"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn"
                  onClick={() => onScrollRail(courseRailRef, 'next')}
                  aria-label="Cuộn khóa học sang phải"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                setCourseViewMode((prev) => (prev === 'carousel' ? 'grid' : 'carousel'))
              }
            >
              <LayoutGrid size={15} aria-hidden="true" />
              {courseViewMode === 'carousel' ? 'Xem dạng lưới' : 'Xem băng chuyền'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onRefresh}
              title="Làm mới danh sách"
            >
              <RefreshCw size={15} aria-hidden="true" /> Làm mới
            </button>
          </div>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${activeCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => selectCategory('ALL')}
          >
            Tất cả ({courses.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.maDanhMuc}
              type="button"
              className={`filter-pill ${activeCategory === cat.maDanhMuc ? 'active' : ''}`}
              onClick={() => selectCategory(cat.maDanhMuc)}
            >
              {cat.tenDanhMuc}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="course-grid">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="skeleton-card" />
            ))}
          </div>
        ) : displayedCourses.length === 0 ? (
          <div className="empty-state-box">
            <BookOpen size={40} aria-hidden="true" />
            <h3>Chưa có khóa học nào trong mục này</h3>
            <p>
              Hãy thử chọn chuyên ngành khác hoặc nhấn Làm mới để cập nhật danh sách khóa
              học.
            </p>
          </div>
        ) : (
          <>
            {courseViewMode === 'carousel' ? (
              <div
                ref={courseRailRef}
                className="course-carousel-track"
                role="region"
                aria-label="Băng chuyền các khóa học nổi bật"
              >
                {displayedCourses.map((course) => (
                  <div key={course.maKhoaHoc} className="course-carousel-slide">
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="course-grid">
                {displayedCourses.map((course) => (
                  <CourseCard key={course.maKhoaHoc} course={course} />
                ))}
              </div>
            )}

            {filteredByTab.length > 4 && (
              <div className="section-center-cta">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() =>
                    setCourseViewMode((prev) =>
                      prev === 'carousel' ? 'grid' : 'carousel'
                    )
                  }
                >
                  {courseViewMode === 'carousel'
                    ? `Mở rộng toàn bộ dạng lưới (${filteredByTab.length} khóa học)`
                    : 'Thu gọn về băng chuyền khóa học'}
                </button>
                <Link to="/tim-kiem" className="btn btn-primary">
                  Tra cứu nâng cao &amp; Phân trang <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
