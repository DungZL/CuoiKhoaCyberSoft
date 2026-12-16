import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { DanhMucKhoaHoc, KhoaHoc } from '../../types/elearning';
import { CATEGORY_META, getFallbackCourseImage } from '../../utils/courseHelpers';
import { CategoryIcon } from '../CategoryIcon';

interface CategoryShowcaseCarouselProps {
  categories: DanhMucKhoaHoc[];
  courses: KhoaHoc[];
  onScrollRail: (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: 'prev' | 'next'
  ) => void;
}

export const CategoryShowcaseCarousel: React.FC<CategoryShowcaseCarouselProps> = ({
  categories,
  courses,
  onScrollRail,
}) => {
  const categoryRailRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header section-header--editorial">
          <div className="section-header__copy">
            <h2>Một Hệ Sinh Thái, {categories.length} Lộ Trình Chuyên Sâu</h2>
            <p className="section-header__desc">
              Chọn chuyên ngành phù hợp với mục tiêu của bạn — mỗi lộ trình có bài tập thực
              chiến và đội ngũ giảng viên đồng hành.
            </p>
          </div>

          <div className="carousel-toolbar">
            <button
              type="button"
              className="carousel-nav-btn"
              onClick={() => onScrollRail(categoryRailRef, 'prev')}
              aria-label="Xem danh mục trước"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-nav-btn"
              onClick={() => onScrollRail(categoryRailRef, 'next')}
              aria-label="Xem danh mục tiếp theo"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <Link to="/tim-kiem" className="btn btn-outline btn-sm">
              Xem toàn bộ khóa học <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          ref={categoryRailRef}
          className="editorial-cat-carousel"
          role="region"
          aria-label="Băng chuyền danh mục đào tạo"
        >
          {categories.map((cat) => {
            const meta = CATEGORY_META[cat.maDanhMuc];
            const count = courses.filter(
              (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === cat.maDanhMuc
            ).length;
            const coverImg =
              meta?.coverImage || getFallbackCourseImage(cat.maDanhMuc, cat.maDanhMuc);
            const cardTone = meta?.cardTone || '15, 23, 42';
            const pillBg = meta?.pillBg || '#fde68a';
            const pillText = meta?.pillText || '#1e1b4b';
            const ctaColor = meta?.ctaColor || '#fbbf24';

            return (
              <Link
                key={cat.maDanhMuc}
                to={`/danh-muc/${encodeURIComponent(cat.maDanhMuc)}`}
                className="editorial-cat-card"
                style={
                  {
                    '--card-tone': cardTone,
                    '--pill-bg': pillBg,
                    '--pill-text': pillText,
                    '--cta-color': ctaColor,
                  } as React.CSSProperties
                }
              >
                <img
                  src={coverImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="editorial-cat-card__bg"
                />
                <div className="editorial-cat-card__scrim" aria-hidden="true" />

                <div className="editorial-cat-card__top">
                  <span className="editorial-cat-card__icon" aria-hidden="true">
                    <CategoryIcon maDanhMuc={cat.maDanhMuc} size={20} />
                  </span>
                </div>

                <div className="editorial-cat-card__body">
                  <span className="editorial-cat-card__pill tabular-nums">
                    {count} khóa • {meta?.levelLabel || 'Chuyên sâu'}
                  </span>
                  <h3>{cat.tenDanhMuc}</h3>
                  <p>
                    {meta?.description ||
                      'Chương trình đào tạo chuyên sâu bám sát yêu cầu tuyển dụng doanh nghiệp.'}
                  </p>
                  <span className="editorial-cat-card__cta">
                    Khám phá lộ trình <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
