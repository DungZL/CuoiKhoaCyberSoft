import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Bookmark,
  Eye,
  GraduationCap,
  Heart,
  Star,
} from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { extractErrorMessage } from '../api/httpClient';
import { useApp } from '../context/AppContext';
import { KhoaHoc } from '../types/elearning';
import { CATEGORY_META, stripHtmlTags } from '../utils/courseHelpers';
import { CourseImage } from './CourseImage';

interface CourseCardProps {
  course: KhoaHoc;
  onEnrolled?: () => void;
  headingAs?: 'h2' | 'h3';
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onEnrolled,
  headingAs = 'h3',
}) => {
  const { user, notify, bookmarks, toggleBookmark, openAuthModal } = useApp();
  const navigate = useNavigate();

  const maDanhMuc = course.danhMucKhoaHoc?.maDanhMucKhoahoc || 'FrontEnd';
  const meta = CATEGORY_META[maDanhMuc];
  const tenDanhMuc =
    course.danhMucKhoaHoc?.tenDanhMucKhoaHoc || meta?.shortLabel || 'Lập trình';

  const [enrolling, setEnrolling] = useState(false);

  const isBookmarked = bookmarks.includes(course.maKhoaHoc);
  const cleanDescription =
    stripHtmlTags(course.moTa) ||
    meta?.description ||
    'Khóa học đào tạo thực chiến từ căn bản đến chuyên sâu theo chuẩn doanh nghiệp tại Cybersoft.';

  const catColorLight = meta?.color || '#1d4ed8';
  const catColorDark = meta?.darkColor || '#93c5fd';
  const ratingScore =
    typeof course.danhGia === 'number' && course.danhGia > 0 ? course.danhGia : 4.9;
  const instructorName =
    course.nguoiTao?.hoTen || course.nguoiTao?.taiKhoan || 'Giảng viên Cybersoft';
  const instructorInitial = instructorName.trim().charAt(0).toUpperCase() || 'C';

  const handleQuickEnroll = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      notify('warning', 'Vui lòng đăng nhập', 'Bạn cần đăng nhập để đăng ký khóa học.');
      openAuthModal('login');
      return;
    }

    try {
      setEnrolling(true);
      const msg = await elearningApi.dangKyKhoaHoc({
        maKhoaHoc: course.maKhoaHoc,
        taiKhoan: user.taiKhoan,
      });
      notify('success', 'Đăng ký khóa học thành công!', `${course.tenKhoaHoc} (${msg})`);
      onEnrolled?.();
    } catch (err) {
      notify('error', 'Không thể đăng ký khóa học', extractErrorMessage(err));
    } finally {
      setEnrolling(false);
    }
  };

  const HeadingTag = headingAs;

  return (
    <article className="course-card">
      <div className="course-card__media">
        <Link
          to={`/chi-tiet/${encodeURIComponent(course.maKhoaHoc)}`}
          className="course-card__img-link"
        >
          <CourseImage
            src={course.hinhAnh}
            maKhoaHoc={course.maKhoaHoc}
            maDanhMuc={maDanhMuc}
            alt={course.tenKhoaHoc}
          />
          <div className="course-card__scrim" aria-hidden="true" />
          <div className="course-card__overlay">
            <span className="course-card__preview-pill">
              Xem lộ trình <ArrowUpRight size={14} aria-hidden="true" />
            </span>
          </div>
        </Link>

        <span
          className="course-card__badge"
          style={
            {
              '--cat-fg': catColorLight,
              '--cat-fg-dark': catColorDark,
            } as React.CSSProperties
          }
        >
          <span className="course-card__badge-dot" aria-hidden="true" />
          {tenDanhMuc}
        </span>

        <button
          type="button"
          className={`course-card__bookmark ${isBookmarked ? 'active' : ''}`}
          onClick={() => toggleBookmark(course.maKhoaHoc)}
          title={isBookmarked ? 'Bỏ lưu khóa học' : 'Lưu khóa học yêu thích'}
          aria-label={isBookmarked ? 'Bỏ lưu khóa học' : 'Lưu khóa học'}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? (
            <Heart size={15} fill="currentColor" aria-hidden="true" />
          ) : (
            <Bookmark size={15} aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="course-card__body">
        <div className="course-card__meta-top">
          <span className="course-card__code">#{course.maKhoaHoc}</span>
          <span className="course-card__rating tabular-nums">
            <Star size={13} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
            <strong>{ratingScore.toFixed(1)}</strong>
            <span className="course-card__views">
              <Eye size={12} aria-hidden="true" />{' '}
              {(course.luotXem || 100).toLocaleString('vi-VN')}
            </span>
          </span>
        </div>

        <HeadingTag className="course-card__title">
          <Link to={`/chi-tiet/${encodeURIComponent(course.maKhoaHoc)}`}>
            {course.tenKhoaHoc}
          </Link>
        </HeadingTag>

        <p className="course-card__desc">{cleanDescription}</p>

        <div className="course-card__instructor">
          <span className="course-card__instructor-avatar" aria-hidden="true">
            {instructorInitial}
          </span>
          <span className="course-card__instructor-name">{instructorName}</span>
          <span className="course-card__price-pill">Miễn phí</span>
        </div>

        <div className="course-card__footer">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => navigate(`/chi-tiet/${encodeURIComponent(course.maKhoaHoc)}`)}
          >
            Chi tiết
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleQuickEnroll}
            disabled={enrolling}
          >
            <GraduationCap size={15} aria-hidden="true" />
            {enrolling ? 'Đang xử lý...' : 'Đăng ký học'}
          </button>
        </div>
      </div>
    </article>
  );
};
