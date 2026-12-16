import DOMPurify from 'dompurify';
import { STORAGE_KEYS } from '../config/apiConfig';
import { ChuongHocItem, KhoaHoc } from '../types/elearning';

export const SAMPLE_LECTURE_VIDEOS = [
  'https://vjs.zencdn.net/v/oceans.mp4',
  'https://media.w3.org/2010/05/sintel/trailer.mp4',
  'https://www.w3schools.com/html/mov_bbb.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://www.w3schools.com/html/movie.mp4',
] as const;

const CATEGORY_THUMBNAILS: Record<string, string[]> = {
  BackEnd: [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  ],
  Design: [
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  ],
  DiDong: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=800&q=80',
  ],
  FrontEnd: [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  ],
  FullStack: [
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
  ],
  TuDuy: [
    'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
  ],
};

export interface CategoryMetaInfo {
  color: string;
  darkColor: string;
  badgeBg: string;
  description: string;
  shortLabel: string;
  tags: string[];
  levelLabel: string;
  coverImage: string;
  cardTone: string;
  pillBg: string;
  pillText: string;
  ctaColor: string;
}

export const CATEGORY_META: Record<string, CategoryMetaInfo> = {
  BackEnd: {
    color: '#4338ca',
    darkColor: '#a5b4fc',
    badgeBg: 'rgba(67, 56, 202, 0.12)',
    description:
      'Kiến trúc máy chủ, Node.js, .NET, Java Spring, cơ sở dữ liệu SQL và bảo mật hệ thống doanh nghiệp.',
    shortLabel: 'Lập trình máy chủ',
    tags: ['Node.js', '.NET', 'SQL & Bảo mật'],
    levelLabel: 'Cơ bản → Chuyên sâu',
    coverImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    cardTone: '22, 18, 62',
    pillBg: '#ddd6fe',
    pillText: '#1e1b4b',
    ctaColor: '#fbbf24',
  },
  Design: {
    color: '#be185d',
    darkColor: '#f9a8d4',
    badgeBg: 'rgba(190, 24, 93, 0.12)',
    description:
      'Thiết kế giao diện và trải nghiệm người dùng hiện đại với Figma, hệ thống thiết kế và bản mẫu tương tác.',
    shortLabel: 'Thiết kế giao diện',
    tags: ['Figma', 'Hệ thống thiết kế', 'Trải nghiệm'],
    levelLabel: 'Nhập môn → Thực chiến',
    coverImage:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    cardTone: '78, 32, 18',
    pillBg: '#fed7aa',
    pillText: '#2c1208',
    ctaColor: '#fbbf24',
  },
  DiDong: {
    color: '#047857',
    darkColor: '#6ee7b7',
    badgeBg: 'rgba(4, 120, 87, 0.12)',
    description:
      'Xây dựng ứng dụng di động đa nền tảng iOS và Android bằng React Native, Flutter và Swift chuẩn cửa hàng.',
    shortLabel: 'Ứng dụng di động',
    tags: ['React Native', 'Flutter', 'iOS & Android'],
    levelLabel: 'Cơ bản → Xuất bản',
    coverImage:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    cardTone: '9, 49, 43',
    pillBg: '#a7f3d0',
    pillText: '#022c22',
    ctaColor: '#fcd34d',
  },
  FrontEnd: {
    color: '#0369a1',
    darkColor: '#7dd3fc',
    badgeBg: 'rgba(3, 105, 161, 0.12)',
    description:
      'Làm chủ React, TypeScript, Next.js, SASS và kỹ thuật tối ưu hiệu năng giao diện web chuyên nghiệp.',
    shortLabel: 'Lập trình giao diện',
    tags: ['React', 'TypeScript', 'Next.js'],
    levelLabel: 'Phổ biến nhất',
    coverImage:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    cardTone: '42, 18, 12',
    pillBg: '#fde68a',
    pillText: '#291509',
    ctaColor: '#fbbf24',
  },
  FullStack: {
    color: '#b45309',
    darkColor: '#fcd34d',
    badgeBg: 'rgba(180, 83, 9, 0.12)',
    description:
      'Phát triển sản phẩm trọn gói từ giao diện người dùng đến máy chủ, cơ sở dữ liệu và triển khai đám mây.',
    shortLabel: 'Lập trình toàn diện',
    tags: ['Trọn gói web', 'Đám mây', 'Triển khai'],
    levelLabel: 'Lộ trình kỹ sư',
    coverImage:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
    cardTone: '48, 36, 10',
    pillBg: '#fde047',
    pillText: '#261b04',
    ctaColor: '#fde047',
  },
  TuDuy: {
    color: '#6d28d9',
    darkColor: '#c4b5fd',
    badgeBg: 'rgba(109, 40, 217, 0.12)',
    description:
      'Cấu trúc dữ liệu, giải thuật, lập trình hướng đối tượng và nền tảng kiến trúc phần mềm sạch.',
    shortLabel: 'Tư duy & Thuật toán',
    tags: ['Cấu trúc dữ liệu', 'Giải thuật', 'OOP'],
    levelLabel: 'Nền tảng cốt lõi',
    coverImage:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    cardTone: '28, 22, 58',
    pillBg: '#e9d5ff',
    pillText: '#2e1065',
    ctaColor: '#fbbf24',
  },
};

export function getFallbackCourseImage(maKhoaHoc: string, maDanhMuc?: string): string {
  const cat = maDanhMuc && CATEGORY_THUMBNAILS[maDanhMuc] ? maDanhMuc : 'FrontEnd';
  const list = CATEGORY_THUMBNAILS[cat];
  let hash = 0;
  const seed = maKhoaHoc || 'cybersoft';
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }
  return list[Math.abs(hash) % list.length];
}

export function resolveCourseImage(
  hinhAnh: string | undefined,
  maKhoaHoc: string,
  maDanhMuc?: string
): string {
  const fallback = getFallbackCourseImage(maKhoaHoc, maDanhMuc);
  if (!hinhAnh || !hinhAnh.trim() || hinhAnh.trim().endsWith('/')) {
    return fallback;
  }
  return hinhAnh.trim();
}

export function stripHtmlTags(raw?: string): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeHtml(rawHtml?: string): string {
  if (!rawHtml) return '';
  return DOMPurify.sanitize(rawHtml, {
    USE_PROFILES: { html: true },
  });
}

export function slugifyVietnamese(raw: string): string {
  return raw
    .trim()
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function migrateLegacyVideoUrl(url: string | undefined, index = 0): string {
  const fallback = SAMPLE_LECTURE_VIDEOS[Math.abs(index) % SAMPLE_LECTURE_VIDEOS.length];
  if (!url || !url.trim() || url.includes('gtv-videos-bucket')) {
    return fallback;
  }
  return url.trim();
}

export function toYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') || '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || '';
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;
    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

export function isCleanCourse(course: KhoaHoc): boolean {
  if (!course || !course.maKhoaHoc || !course.tenKhoaHoc) return false;
  const title = course.tenKhoaHoc.trim();
  if (title.length < 4) return false;
  if (/([a-zA-Z])\1{3,}/.test(title)) return false;
  if (
    /^[a-z]{7,}$/i.test(title) &&
    !/[aeiouyàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(
      title
    )
  ) {
    return false;
  }
  if (/^(gaga|taiff|test|abc|xyz|string|demo123|qwer|asdf)/i.test(title)) return false;
  return true;
}

export function filterAndSortCourses(
  courses: KhoaHoc[],
  hideGibberish: boolean
): KhoaHoc[] {
  if (!Array.isArray(courses)) return [];
  const valid = courses.filter((c) => Boolean(c && c.maKhoaHoc && c.tenKhoaHoc));
  if (!hideGibberish) return valid;

  const clean = valid.filter(isCleanCourse);
  return clean.length >= 6 ? clean : valid;
}

export type CourseSortOption = 'default' | 'views' | 'name';

export function sortCourses(courses: KhoaHoc[], sortBy: CourseSortOption): KhoaHoc[] {
  const copy = [...courses];
  if (sortBy === 'views') {
    copy.sort((a, b) => (b.luotXem || 0) - (a.luotXem || 0));
  } else if (sortBy === 'name') {
    copy.sort((a, b) => (a.tenKhoaHoc || '').localeCompare(b.tenKhoaHoc || '', 'vi'));
  }
  return copy;
}

export function formatTodayDdMmYyyy(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function getCourseSyllabus(course: KhoaHoc): ChuongHocItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SYLLABUS_STORE);
    if (raw) {
      const store = JSON.parse(raw) as Record<string, ChuongHocItem[]>;
      const stored = store[course.maKhoaHoc];
      if (stored && stored.length > 0) {
        let lessonCounter = 0;
        return stored.map((ch) => ({
          ...ch,
          danhSachBaiHoc: ch.danhSachBaiHoc.map((lesson) => {
            const safeUrl = migrateLegacyVideoUrl(lesson.videoUrl, lessonCounter);
            lessonCounter += 1;
            return safeUrl === lesson.videoUrl ? lesson : { ...lesson, videoUrl: safeUrl };
          }),
        }));
      }
    }
  } catch {
    return buildDefaultSyllabus(course);
  }
  return buildDefaultSyllabus(course);
}

function buildDefaultSyllabus(course: KhoaHoc): ChuongHocItem[] {
  const title = course.tenKhoaHoc || 'Lập trình chuyên sâu';
  return [
    {
      id: 'chuong-1',
      tenChuong: `Chương 1: Tổng quan và thiết lập môi trường ${title}`,
      danhSachBaiHoc: [
        {
          id: `${course.maKhoaHoc}-b1`,
          tieuDe: `Bài 1: Giới thiệu lộ trình và mục tiêu khóa học ${title}`,
          thoiLuong: '12:45',
          videoUrl: SAMPLE_LECTURE_VIDEOS[0],
          moTa: 'Tổng quan kiến trúc hệ thống, công cụ cần thiết và nguyên tắc viết mã sạch trong dự án thực tế.',
          mienPhi: true,
        },
        {
          id: `${course.maKhoaHoc}-b2`,
          tieuDe: 'Bài 2: Cài đặt công cụ, cấu trúc thư mục chuẩn và quy trình Git',
          thoiLuong: '18:20',
          videoUrl: SAMPLE_LECTURE_VIDEOS[1],
          moTa: 'Hướng dẫn tổ chức dự án theo chuẩn doanh nghiệp và quy tắc đặt tên thống nhất.',
          mienPhi: true,
        },
      ],
    },
    {
      id: 'chuong-2',
      tenChuong: 'Chương 2: Kiến thức cốt lõi và thực hành xây dựng chức năng',
      danhSachBaiHoc: [
        {
          id: `${course.maKhoaHoc}-b3`,
          tieuDe: 'Bài 3: Xây dựng tầng giao tiếp dịch vụ dữ liệu và xử lý bất đồng bộ',
          thoiLuong: '25:10',
          videoUrl: SAMPLE_LECTURE_VIDEOS[2],
          moTa: 'Tích hợp bộ chặn yêu cầu, quản lý phiên đăng nhập và xử lý thông báo lỗi chính xác.',
          mienPhi: false,
        },
        {
          id: `${course.maKhoaHoc}-b4`,
          tieuDe: 'Bài 4: Tối ưu hóa giao diện, thích ứng đa thiết bị và kiểm tra dữ liệu',
          thoiLuong: '22:35',
          videoUrl: SAMPLE_LECTURE_VIDEOS[3],
          moTa: 'Thiết kế giao diện thích ứng máy tính, máy tính bảng và điện thoại bằng hệ thống SASS chuẩn mô-đun.',
          mienPhi: false,
        },
      ],
    },
    {
      id: 'chuong-3',
      tenChuong: 'Chương 3: Đồ án thực chiến và triển khai thực tế',
      danhSachBaiHoc: [
        {
          id: `${course.maKhoaHoc}-b5`,
          tieuDe: 'Bài 5: Hoàn thiện chức năng nâng cao, kiểm thử và đưa web lên mạng',
          thoiLuong: '30:00',
          videoUrl: SAMPLE_LECTURE_VIDEOS[4],
          moTa: 'Kiểm tra toàn diện các luồng nghiệp vụ, tối ưu đóng gói và triển khai lên hệ thống lưu trữ trực tuyến.',
          mienPhi: false,
        },
      ],
    },
  ];
}

export function saveCourseSyllabus(
  maKhoaHoc: string,
  syllabus: ChuongHocItem[]
): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SYLLABUS_STORE);
    const store: Record<string, ChuongHocItem[]> = raw ? JSON.parse(raw) : {};
    store[maKhoaHoc] = syllabus;
    localStorage.setItem(STORAGE_KEYS.SYLLABUS_STORE, JSON.stringify(store));
  } catch {
    // Bỏ qua khi trình duyệt đầy bộ nhớ lưu trữ cục bộ
  }
}
