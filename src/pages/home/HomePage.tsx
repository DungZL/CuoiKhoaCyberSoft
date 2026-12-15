import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Laptop,
  PlayCircle,
  Quote,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CategoryIcon } from '../../components/CategoryIcon';
import { CourseCard } from '../../components/CourseCard';
import { CourseImage } from '../../components/CourseImage';
import { useApp } from '../../context/AppContext';
import { KhoaHoc } from '../../types/elearning';
import {
  CATEGORY_META,
  filterAndSortCourses,
  getFallbackCourseImage,
} from '../../utils/courseHelpers';

const PARTNER_COMPANIES = [
  'FPT Software',
  'Viettel Solutions',
  'VNG Corporation',
  'MoMo',
  'KMS Technology',
  'VNPT IT',
] as const;

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Nguyễn Minh Quân',
    initials: 'MQ',
    role: 'Kỹ sư giao diện • FPT Software',
    quote:
      'Lộ trình học thực chiến sát dự án doanh nghiệp giúp mình chuyển ngành thành công chỉ sau 6 tháng và tự tin vượt qua vòng phỏng vấn kỹ thuật ngay lần đầu.',
  },
  {
    id: 't2',
    name: 'Trần Thảo Vy',
    initials: 'TV',
    role: 'Kỹ sư phần mềm toàn diện • VNG',
    quote:
      'Điểm mình thích nhất là đề cương rõ ràng, bài tập có giảng viên hướng dẫn cặn kẽ từ cấu trúc thư mục đến cách triển khai ứng dụng hoàn chỉnh.',
  },
  {
    id: 't3',
    name: 'Lê Hoàng Phúc',
    initials: 'HP',
    role: 'Chuyên viên thiết kế giao diện • MoMo',
    quote:
      'Hệ thống bài giảng trực quan, dễ dàng theo dõi tiến độ từng chương học và ôn tập lại bất cứ lúc nào. Rất xứng đáng cho lộ trình công nghệ dài hạn.',
  },
] as const;

export const HomePage: React.FC = () => {
  const { user, categories, serverConfig, notify, openAuthModal } = useApp();
  const navigate = useNavigate();

  const [allCourses, setAllCourses] = useState<KhoaHoc[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [heroSearch, setHeroSearch] = useState('');
  const [courseViewMode, setCourseViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [loading, setLoading] = useState(true);

  const categoryRailRef = useRef<HTMLDivElement | null>(null);
  const courseRailRef = useRef<HTMLDivElement | null>(null);

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const data = await elearningApi.layDanhSachKhoaHoc('', serverConfig.maNhom);
      setAllCourses(data);
    } catch (err) {
      notify('error', 'Không thể tải danh sách khóa học', extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [serverConfig.maNhom, notify]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses, serverConfig.baseUrl]);

  const cleanCourses = useMemo(
    () => filterAndSortCourses(allCourses, serverConfig.hideGibberishCourses),
    [allCourses, serverConfig.hideGibberishCourses]
  );

  const spotlightCourse = cleanCourses[0] || null;

  const filteredByTab = useMemo(() => {
    if (activeCategory === 'ALL') return cleanCourses;
    return cleanCourses.filter(
      (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === activeCategory
    );
  }, [cleanCourses, activeCategory]);

  const displayedCourses = useMemo(
    () =>
      courseViewMode === 'carousel'
        ? filteredByTab.slice(0, 16)
        : filteredByTab.slice(0, 24),
    [filteredByTab, courseViewMode]
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/tim-kiem?tenKhoaHoc=${encodeURIComponent(q)}` : '/tim-kiem');
  };

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: 'prev' | 'next'
  ) => {
    const el = ref.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.82));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="home-page">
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

            <form className="hero-search-bar" onSubmit={handleHeroSearch}>
              <Search size={19} className="hero-search-bar__icon" aria-hidden="true" />
              <input
                type="search"
                placeholder="Bạn muốn học kỹ năng gì hôm nay? (VD: React, NodeJS, C++, Thiết kế...)"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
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
                    <strong className="tabular-nums">{allCourses.length || 60}+</strong>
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
                onClick={() => scrollRail(categoryRailRef, 'prev')}
                aria-label="Xem danh mục trước"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="carousel-nav-btn"
                onClick={() => scrollRail(categoryRailRef, 'next')}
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
              const count = cleanCourses.filter(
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
                    onClick={() => scrollRail(courseRailRef, 'prev')}
                    aria-label="Cuộn khóa học sang trái"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="carousel-nav-btn"
                    onClick={() => scrollRail(courseRailRef, 'next')}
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
                onClick={fetchCourses}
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
              onClick={() => {
                setActiveCategory('ALL');
                courseRailRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
              }}
            >
              Tất cả ({cleanCourses.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.maDanhMuc}
                type="button"
                className={`filter-pill ${
                  activeCategory === cat.maDanhMuc ? 'active' : ''
                }`}
                onClick={() => {
                  setActiveCategory(cat.maDanhMuc);
                  courseRailRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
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

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Chuẩn Mực Học Tập Hiện Đại Tại Cybersoft</h2>
            </div>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-box__title-row">
                <div className="feature-box__icon" aria-hidden="true">
                  <Laptop size={20} />
                </div>
                <h3>100% Dự Án Thực Chiến</h3>
              </div>
              <p>
                Học viên trực tiếp xây dựng hệ thống hoàn chỉnh từ phân tích nghiệp vụ, thiết
                kế giao diện, tích hợp dữ liệu đến triển khai ứng dụng thực tế.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box__title-row">
                <div className="feature-box__icon" aria-hidden="true">
                  <PlayCircle size={20} />
                </div>
                <h3>Video Bài Giảng &amp; Đề Cương Trực Quan</h3>
              </div>
              <p>
                Học thử ngay trên trình duyệt với trình phát video mượt mà, theo dõi tiến độ
                từng chương học và lưu trữ lộ trình cá nhân hóa.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box__title-row">
                <div className="feature-box__icon" aria-hidden="true">
                  <CheckCircle2 size={20} />
                </div>
                <h3>Đồng Hành Cùng Đội Ngũ Giáo Vụ</h3>
              </div>
              <p>
                Quy trình ghi danh minh bạch, xét duyệt nhanh chóng và hỗ trợ sát sao suốt lộ
                trình từ khi bắt đầu cho đến khi ứng tuyển tại doanh nghiệp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block section-block--alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Cảm Nhận Từ Học Viên Đã Tốt Nghiệp</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="testimonial-card">
                <div className="testimonial-card__top">
                  <div className="testimonial-card__stars" aria-label="Đánh giá 5 trên 5 sao">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        fill="#f59e0b"
                        color="#f59e0b"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote size={20} className="testimonial-card__quote-icon" aria-hidden="true" />
                </div>
                <p className="testimonial-card__text">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar" aria-hidden="true">
                    {item.initials}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block cta-band-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__content">
              <span className="cta-band__pill">
                <Sparkles size={14} aria-hidden="true" /> Bắt đầu miễn phí ngay hôm nay
              </span>
              <h2>Sẵn Sàng Bứt Phá Sự Nghiệp Lập Trình Của Bạn?</h2>
              <p>
                Đăng ký tài khoản trong 30 giây để lưu khóa học yêu thích, ghi danh ngay và
                theo dõi toàn bộ tiến độ bài giảng của riêng bạn.
              </p>
            </div>
            <div className="cta-band__actions">
              <Link to="/tim-kiem" className="btn btn-cta-warm btn-lg">
                Khám phá khóa học <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {!user ? (
                <button
                  type="button"
                  className="btn btn-glass-light btn-lg"
                  onClick={() => openAuthModal('register')}
                >
                  Tạo tài khoản miễn phí
                </button>
              ) : (
                <Link
                  to="/thong-tin-tai-khoan?tab=courses"
                  className="btn btn-glass-light btn-lg"
                >
                  Vào khóa học của tôi
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
