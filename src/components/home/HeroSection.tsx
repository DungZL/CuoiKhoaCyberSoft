import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Search,
  Star,
  TrendingUp,
} from 'lucide-react';
import { DanhMucKhoaHoc, KhoaHoc } from '../../types/elearning';
import { CourseImage } from '../CourseImage';

const PARTNER_COMPANIES = [
  'FPT Software',
  'Viettel Solutions',
  'VNG Corporation',
  'MoMo',
  'KMS Technology',
  'VNPT IT',
] as const;

interface HeroSectionProps {
  heroSearch: string;
  onHeroSearchChange: (value: string) => void;
  onHeroSearchSubmit: (e: React.FormEvent) => void;
  categories: DanhMucKhoaHoc[];
  spotlightCourse: KhoaHoc | null;
  totalCourseCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroSearch,
  onHeroSearchChange,
  onHeroSearchSubmit,
  categories,
  spotlightCourse,
  totalCourseCount,
}) => {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-section__grid">
          <div className="hero-section__content">
            <h1 className="hero-title">
              Nâng Tầm Sự Nghiệp Công Nghệ Cùng{' '}
              <span className="hero-title__accent">Học Viện Cybersoft</span>
            </h1>

            <p className="hero-subtitle">
              Đào tạo kỹ sư phần mềm qua dự án thực chiến với lộ trình bài bản từ Tư duy lập
              trình, Giao diện, Máy chủ, Di động đến Toàn diện — sẵn sàng làm việc tại doanh
              nghiệp hàng đầu.
            </p>

            <form className="hero-search-bar" onSubmit={onHeroSearchSubmit}>
              <Search size={19} className="hero-search-bar__icon" aria-hidden="true" />
              <input
                type="search"
                placeholder="Bạn muốn học kỹ năng gì hôm nay? (VD: React, NodeJS, C++, Thiết kế...)"
                value={heroSearch}
                onChange={(e) => onHeroSearchChange(e.target.value)}
                aria-label="Tìm kiếm khóa học"
              />
              <button type="submit" className="btn btn-primary">
                Khám phá ngay
              </button>
            </form>

            <div className="hero-quick-tags">
              <span>Chủ đề phổ biến:</span>
              {categories.slice(0, 5).map((cat) => (
                <Link
                  key={cat.maDanhMuc}
                  to={`/danh-muc/${encodeURIComponent(cat.maDanhMuc)}`}
                  className="quick-tag"
                >
                  {cat.tenDanhMuc}
                </Link>
              ))}
            </div>

            <div className="hero-proof-row">
              <div className="hero-avatar-stack" aria-hidden="true">
                <span>TH</span>
                <span>HL</span>
                <span>MQ</span>
                <span>TV</span>
              </div>
              <div className="hero-proof-row__text">
                <div className="hero-proof-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill="#fbbf24" color="#fbbf24" aria-hidden="true" />
                  ))}
                  <strong className="tabular-nums">4,9/5</strong>
                </div>
                <span>Hơn 15.000 học viên tin chọn và đã đi làm tại doanh nghiệp</span>
              </div>
            </div>
          </div>

          <div className="hero-section__visual">
            <div className="hero-bento">
              {spotlightCourse ? (
                <Link
                  to={`/chi-tiet/${encodeURIComponent(spotlightCourse.maKhoaHoc)}`}
                  className="hero-spotlight-card"
                >
                  <div className="hero-spotlight-card__media">
                    <CourseImage
                      src={spotlightCourse.hinhAnh}
                      maKhoaHoc={spotlightCourse.maKhoaHoc}
                      maDanhMuc={spotlightCourse.danhMucKhoaHoc?.maDanhMucKhoahoc}
                      alt={spotlightCourse.tenKhoaHoc}
                      loading="eager"
                    />
                    <span className="hero-spotlight-card__pill">
                      <TrendingUp size={13} aria-hidden="true" /> Khóa học tiêu biểu
                    </span>
                  </div>
                  <div className="hero-spotlight-card__body">
                    <span className="hero-spotlight-card__cat">
                      {spotlightCourse.danhMucKhoaHoc?.tenDanhMucKhoaHoc ||
                        'Lập trình chuyên sâu'}
                    </span>
                    <strong>{spotlightCourse.tenKhoaHoc}</strong>
                    <div className="hero-spotlight-card__foot">
                      <span>
                        <Star size={13} fill="#fbbf24" color="#fbbf24" aria-hidden="true" />{' '}
                        {(spotlightCourse.danhGia || 4.9).toFixed(1)} •{' '}
                        {(spotlightCourse.luotXem || 100).toLocaleString('vi-VN')} lượt xem
                      </span>
                      <span className="hero-spotlight-card__cta">
                        Xem ngay <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="hero-spotlight-skeleton" />
              )}

              <div className="hero-bento__stats">
                <div className="hero-metric-glass">
                  <div className="hero-metric-glass__icon hero-metric-glass__icon--blue">
                    <BookOpen size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="tabular-nums">{totalCourseCount || 60}+</strong>
                    <span>Khóa học thực chiến</span>
                  </div>
                </div>

                <div className="hero-metric-glass">
                  <div className="hero-metric-glass__icon hero-metric-glass__icon--emerald">
                    <Award size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="tabular-nums">98,5%</strong>
                    <span>Tỷ lệ hài lòng &amp; có việc</span>
                  </div>
                </div>
              </div>

              <div className="hero-cert-bar">
                <BadgeCheck size={20} aria-hidden="true" />
                <div>
                  <strong>Chứng nhận hoàn thành chuẩn doanh nghiệp</strong>
                  <span>Kèm lộ trình đề cương video và đánh dấu tiến độ cá nhân</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="partner-strip" aria-label="Doanh nghiệp đối tác tuyển dụng">
        <div className="container partner-strip__inner">
          <span className="partner-strip__label">
            Học viên Cybersoft hiện đang làm việc tại
          </span>
          <div className="partner-strip__logos">
            {PARTNER_COMPANIES.map((company) => (
              <span key={company} className="partner-logo-mark">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
