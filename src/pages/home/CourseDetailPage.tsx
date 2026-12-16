import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  GraduationCap,
  Heart,
  Layers,
  Sparkles,
  Star,
  Trash2,
  User,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CourseCard } from '../../components/CourseCard';
import { CourseImage } from '../../components/CourseImage';
import { CourseSyllabusPlayer } from '../../components/CourseSyllabusPlayer';
import { useApp } from '../../context/AppContext';
import { KhoaHoc } from '../../types/elearning';
import {
  CATEGORY_META,
  getCourseSyllabus,
  sanitizeHtml,
  stripHtmlTags,
} from '../../utils/courseHelpers';

export const CourseDetailPage: React.FC = () => {
  const { maKhoaHoc = '' } = useParams<{ maKhoaHoc: string }>();
  const {
    user,
    notify,
    openAuthModal,
    confirmAction,
    bookmarks,
    toggleBookmark,
    serverConfig,
  } = useApp();

  const [course, setCourse] = useState<KhoaHoc | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<KhoaHoc[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadCourseData = useCallback(async () => {
    if (!maKhoaHoc) return;
    try {
      setLoading(true);
      const data = await elearningApi.layThongTinKhoaHoc(maKhoaHoc);
      setCourse(data);

      const catCode = data.danhMucKhoaHoc?.maDanhMucKhoahoc || 'FrontEnd';
      elearningApi
        .layKhoaHocTheoDanhMuc(catCode, serverConfig.maNhom)
        .then((list) => {
          setRelatedCourses(
            list.filter((item) => item.maKhoaHoc !== data.maKhoaHoc).slice(0, 4)
          );
        })
        .catch(() => setRelatedCourses([]));

      if (user) {
        elearningApi
          .layThongTinTaiKhoan(user.taiKhoan)
          .then((profile) => {
            const found = profile.chiTietKhoaHocGhiDanh?.some(
              (item) => item.maKhoaHoc === data.maKhoaHoc
            );
            setIsEnrolled(Boolean(found));
          })
          .catch(() => setIsEnrolled(false));
      } else {
        setIsEnrolled(false);
      }
    } catch (err) {
      notify('error', 'Không tìm thấy thông tin khóa học', extractErrorMessage(err));
      setCourse(null);
    } finally {
      setLoading(false);
    }
  }, [maKhoaHoc, serverConfig.maNhom, serverConfig.baseUrl, user, notify]);

  useEffect(() => {
    loadCourseData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loadCourseData]);

  const syllabus = useMemo(() => (course ? getCourseSyllabus(course) : []), [course]);
  const safeDescriptionHtml = useMemo(
    () => (course?.moTa ? sanitizeHtml(course.moTa) : ''),
    [course?.moTa]
  );

  if (loading) {
    return (
      <div className="container section-block">
        <div className="skeleton-detail" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container section-block">
        <div className="empty-state-box">
          <BookOpen size={44} />
          <h2>Không tìm thấy khóa học ({maKhoaHoc})</h2>
          <p>Khóa học có thể đã bị xóa hoặc thuộc nhóm dữ liệu khác.</p>
          <Link to="/" className="btn btn-primary">
            Quay về Trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const maDanhMuc = course.danhMucKhoaHoc?.maDanhMucKhoahoc || 'FrontEnd';
  const tenDanhMuc =
    course.danhMucKhoaHoc?.tenDanhMucKhoaHoc ||
    CATEGORY_META[maDanhMuc]?.shortLabel ||
    'Lập trình chuyên sâu';
  const isBookmarked = bookmarks.includes(course.maKhoaHoc);
  const totalLessons = syllabus.reduce((acc, ch) => acc + ch.danhSachBaiHoc.length, 0);
  const ratingScore =
    typeof course.danhGia === 'number' && course.danhGia > 0 ? course.danhGia : 4.9;

  const handleEnroll = async () => {
    if (!user) {
      notify('warning', 'Cần đăng nhập', 'Vui lòng đăng nhập để đăng ký khóa học này.');
      openAuthModal('login');
      return;
    }
    try {
      setActionLoading(true);
      const msg = await elearningApi.dangKyKhoaHoc({
        maKhoaHoc: course.maKhoaHoc,
        taiKhoan: user.taiKhoan,
      });
      setIsEnrolled(true);
      notify('success', 'Đăng ký khóa học thành công!', msg);
    } catch (err) {
      notify('error', 'Đăng ký khóa học thất bại', extractErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelEnroll = async () => {
    if (!user) return;
    const confirmed = await confirmAction({
      title: 'Xác nhận hủy ghi danh',
      message: `Bạn có chắc chắn muốn hủy ghi danh khóa học "${course.tenKhoaHoc}"?`,
      confirmLabel: 'Hủy ghi danh',
      cancelLabel: 'Giữ lại',
      variant: 'danger',
    });
    if (!confirmed) return;

    try {
      setActionLoading(true);
      const msg = await elearningApi.huyGhiDanh({
        maKhoaHoc: course.maKhoaHoc,
        taiKhoan: user.taiKhoan,
      });
      setIsEnrolled(false);
      notify('info', 'Đã hủy ghi danh khóa học', msg);
    } catch (err) {
      notify('error', 'Không thể hủy ghi danh', extractErrorMessage(err));
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="course-detail-page">
      <section className="detail-hero">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Quay lại danh sách khóa học
          </Link>

          <div className="detail-hero__grid">
            <div className="detail-hero__main">
              <div className="detail-hero__badges">
                <Link
                  to={`/danh-muc/${encodeURIComponent(maDanhMuc)}`}
                  className="badge-pill badge-pill--primary"
                >
                  <Layers size={14} /> {tenDanhMuc}
                </Link>
                <span className="badge-pill">Mã khóa học: {course.maKhoaHoc}</span>
                <span className="badge-pill">Nhóm: {course.maNhom || serverConfig.maNhom}</span>
              </div>

              <h1>{course.tenKhoaHoc}</h1>

              <p className="detail-hero__lead">
                {stripHtmlTags(course.moTa) ||
                  CATEGORY_META[maDanhMuc]?.description ||
                  'Khóa học đào tạo lập trình bài bản từ nền tảng đến xây dựng dự án thực tế.'}
              </p>

              <div className="detail-hero__meta">
                <span>
                  <Star size={16} fill="#f59e0b" color="#f59e0b" />
                  <strong>{ratingScore.toFixed(1)}</strong> (Đánh giá học viên)
                </span>
                <span>
                  <Eye size={16} />
                  <strong>{(course.luotXem || 100).toLocaleString('vi-VN')}</strong> lượt xem
                </span>
                <span>
                  <User size={16} />
                  Giảng viên:{' '}
                  <strong>
                    {course.nguoiTao?.hoTen || course.nguoiTao?.taiKhoan || 'Giảng viên Cybersoft'}
                  </strong>
                </span>
                {course.ngayTao && (
                  <span>
                    <Calendar size={16} />
                    Ngày tạo: <strong>{course.ngayTao}</strong>
                  </span>
                )}
              </div>
            </div>

            <aside className="detail-enroll-card">
              <div className="detail-enroll-card__media">
                <CourseImage
                  src={course.hinhAnh}
                  maKhoaHoc={course.maKhoaHoc}
                  maDanhMuc={maDanhMuc}
                  alt={course.tenKhoaHoc}
                  loading="eager"
                />
              </div>

              <div className="detail-enroll-card__body">
                <div className="detail-enroll-card__status">
                  <span className="price-tag">Học phí: Miễn phí ghi danh</span>
                  {isEnrolled && (
                    <span className="enrolled-chip">
                      <CheckCircle2 size={14} /> Đã ghi danh
                    </span>
                  )}
                </div>

                <div className="detail-enroll-card__actions">
                  {!isEnrolled ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-block"
                      onClick={handleEnroll}
                      disabled={actionLoading}
                    >
                      <GraduationCap size={18} />
                      {actionLoading ? 'Đang xử lý...' : 'Đăng ký khóa học'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-danger btn-block"
                      onClick={handleCancelEnroll}
                      disabled={actionLoading}
                    >
                      <Trash2 size={17} />
                      {actionLoading ? 'Đang hủy...' : 'Hủy ghi danh khóa học'}
                    </button>
                  )}

                  <button
                    type="button"
                    className={`btn btn-outline btn-block ${isBookmarked ? 'active' : ''}`}
                    onClick={() => toggleBookmark(course.maKhoaHoc)}
                  >
                    <Heart size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                    {isBookmarked ? 'Đã lưu vào yêu thích' : 'Lưu khóa học yêu thích'}
                  </button>
                </div>

                <ul className="detail-enroll-card__perks">
                  <li>
                    <Clock size={15} /> Truy cập trọn đời {totalLessons} bài giảng tiêu chuẩn
                  </li>
                  <li>
                    <Sparkles size={15} /> Thực hành trực tiếp với mã nguồn mẫu và đề cương
                  </li>
                  <li>
                    <Award size={15} /> Chứng nhận hoàn thành khóa học Cybersoft
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="detail-body-grid">
          <div className="detail-body-main">
            <div className="content-card">
              <h2>Giới Thiệu &amp; Mục Tiêu Đào Tạo</h2>

              <div className="course-overview-strip">
                <div className="overview-stat-tile">
                  <span className="overview-stat-tile__icon" aria-hidden="true">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <small>Trình độ phù hợp</small>
                    <strong>Cơ bản → Chuyên sâu</strong>
                  </div>
                </div>
                <div className="overview-stat-tile">
                  <span className="overview-stat-tile__icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <small>Khối lượng bài học</small>
                    <strong>{totalLessons} bài giảng video</strong>
                  </div>
                </div>
                <div className="overview-stat-tile">
                  <span className="overview-stat-tile__icon" aria-hidden="true">
                    <Sparkles size={18} />
                  </span>
                  <div>
                    <small>Hình thức học</small>
                    <strong>Trực tuyến trọn đời</strong>
                  </div>
                </div>
                <div className="overview-stat-tile">
                  <span className="overview-stat-tile__icon" aria-hidden="true">
                    <Award size={18} />
                  </span>
                  <div>
                    <small>Chứng nhận</small>
                    <strong>Cấp chứng chỉ hoàn thành</strong>
                  </div>
                </div>
              </div>

              <div className="prose-box">
                {safeDescriptionHtml ? (
                  <div
                    className="prose-rich-html"
                    dangerouslySetInnerHTML={{ __html: safeDescriptionHtml }}
                  />
                ) : (
                  <p>
                    Khóa học &quot;{course.tenKhoaHoc}&quot; được thiết kế dành cho học viên
                    mong muốn nắm vững kiến thức chuyên môn và kỹ năng thực hành thực tế theo
                    tiêu chuẩn doanh nghiệp.
                  </p>
                )}

                <div className="learning-outcomes">
                  <h3>Bạn sẽ đạt được gì sau khóa học này?</h3>
                  <div className="outcomes-grid">
                    <div className="outcome-item">
                      <CheckCircle2 size={17} />
                      <span>Nắm vững tư duy thiết kế kiến trúc và cấu trúc thư mục mã nguồn sạch</span>
                    </div>
                    <div className="outcome-item">
                      <CheckCircle2 size={17} />
                      <span>Thành thạo quy trình kết nối dịch vụ dữ liệu, xác thực và phân quyền</span>
                    </div>
                    <div className="outcome-item">
                      <CheckCircle2 size={17} />
                      <span>Thiết kế giao diện mượt mà, thích ứng tốt trên mọi thiết bị</span>
                    </div>
                    <div className="outcome-item">
                      <CheckCircle2 size={17} />
                      <span>Tự tin hoàn thiện đồ án thực tế và triển khai ứng dụng lên mạng</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <CourseSyllabusPlayer
              syllabus={syllabus}
              userKey={user?.taiKhoan || 'guest'}
            />
          </div>
        </div>

        {relatedCourses.length > 0 && (
          <div className="related-section">
            <div className="section-header">
              <div>
                <h2>Các Khóa Học Liên Quan</h2>
              </div>
            </div>
            <div className="course-grid">
              {relatedCourses.map((item) => (
                <CourseCard key={item.maKhoaHoc} course={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
