import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Laptop,
  PlayCircle,
  Quote,
  Sparkles,
  Star,
} from 'lucide-react';
import { UserSession } from '../../types/elearning';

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

interface TrainingHighlightsSectionProps {
  user: UserSession | null;
  onOpenRegister: () => void;
}

export const TrainingHighlightsSection: React.FC<TrainingHighlightsSectionProps> = ({
  user,
  onOpenRegister,
}) => {
  return (
    <>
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
                  onClick={onOpenRegister}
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
    </>
  );
};
