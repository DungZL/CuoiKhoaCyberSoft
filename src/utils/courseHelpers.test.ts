import { describe, expect, it } from 'vitest';
import {
  CATEGORY_META,
  getCourseSyllabus,
  migrateLegacyVideoUrl,
  resolveCourseImage,
  sanitizeHtml,
  slugifyVietnamese,
  sortCourses,
  toYouTubeEmbedUrl,
} from './courseHelpers';
import { KhoaHoc } from '../types/elearning';

describe('courseHelpers', () => {
  it('resolves valid image URLs and falls back when empty or trailing slash', () => {
    expect(
      resolveCourseImage('https://example.com/course.png', 'KH01', 'FrontEnd')
    ).toBe('https://example.com/course.png');

    const fallback = resolveCourseImage(
      'https://elearningnew.cybersoft.edu.vn/hinhanh/',
      'KH01',
      'FrontEnd'
    );
    expect(fallback).toMatch(/^https:\/\/images\.unsplash\.com\//);
  });

  it('sanitizes XSS payloads while keeping safe rich text formatting', () => {
    const dirty =
      '<p>Khóa học <strong>tuyệt vời</strong></p><script>alert(1)</script><img src="x" onerror="alert(2)" /><ul><li>Mục 1</li></ul>';
    const clean = sanitizeHtml(dirty);
    expect(clean).toContain('<strong>tuyệt vời</strong>');
    expect(clean).toContain('<li>Mục 1</li>');
    expect(clean).not.toContain('<script');
    expect(clean).not.toContain('onerror');
  });

  it('uses 100% Vietnamese labels and contains no Cyrillic typo in default syllabus', () => {
    const englishLabels = ['Backend', 'Frontend', 'UI/UX Design', 'Mobile Dev', 'Full Stack'];
    for (const meta of Object.values(CATEGORY_META)) {
      expect(englishLabels).not.toContain(meta.shortLabel);
    }

    const dummyCourse: KhoaHoc = {
      maKhoaHoc: 'TEST01',
      biDanh: 'test-01',
      tenKhoaHoc: 'Khóa học mẫu',
      moTa: 'Mô tả mẫu',
      luotXem: 10,
      hinhAnh: '',
      maNhom: 'GP01',
      ngayTao: '15/12/2026',
      soLuongHocVien: 0,
    };
    const syllabus = getCourseSyllabus(dummyCourse);
    const serialized = JSON.stringify(syllabus);
    expect(/[\u0400-\u04FF]/.test(serialized)).toBe(false);
  });

  it('converts Vietnamese strings with đ/Đ cleanly into URL slugs', () => {
    expect(slugifyVietnamese('Lập trình Di Động & Đề cương')).toBe(
      'lap-trinh-di-dong-de-cuong'
    );
  });

  it('uses live working MP4 URLs and migrates broken gtv-videos-bucket links', () => {
    const dummyCourse: KhoaHoc = {
      maKhoaHoc: 'VID01',
      biDanh: 'vid-01',
      tenKhoaHoc: 'Khóa học Video',
      moTa: 'Mô tả',
      luotXem: 50,
      hinhAnh: '',
      maNhom: 'GP01',
      ngayTao: '15/12/2026',
      soLuongHocVien: 0,
    };
    const syllabus = getCourseSyllabus(dummyCourse);
    const urls = syllabus.flatMap((c) => c.danhSachBaiHoc.map((b) => b.videoUrl));
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url).not.toContain('gtv-videos-bucket');
      expect(url).toMatch(/^https:\/\//);
    }

    const migrated = migrateLegacyVideoUrl(
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      0
    );
    expect(migrated).not.toContain('gtv-videos-bucket');
    expect(migrated).toMatch(/\.mp4$/);
  });

  it('converts YouTube watch and short URLs to embed URLs and returns null for direct MP4', () => {
    expect(toYouTubeEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'https://www.youtube.com/embed/dQw4w9WgXcQ'
    );
    expect(toYouTubeEmbedUrl('https://youtu.be/dQw4w9WgXcQ?t=10')).toBe(
      'https://www.youtube.com/embed/dQw4w9WgXcQ'
    );
    expect(toYouTubeEmbedUrl('https://vjs.zencdn.net/v/oceans.mp4')).toBeNull();
  });

  it('sorts courses by views descending or Vietnamese name ascending without mutating input', () => {
    const sample: KhoaHoc[] = [
      {
        maKhoaHoc: 'C1',
        biDanh: 'c1',
        tenKhoaHoc: 'NodeJS Nâng Cao',
        moTa: '',
        luotXem: 120,
        hinhAnh: '',
        maNhom: 'GP01',
        ngayTao: '15/12/2026',
        soLuongHocVien: 0,
      },
      {
        maKhoaHoc: 'C2',
        biDanh: 'c2',
        tenKhoaHoc: 'Angular Thực Chiến',
        moTa: '',
        luotXem: 450,
        hinhAnh: '',
        maNhom: 'GP01',
        ngayTao: '15/12/2026',
        soLuongHocVien: 0,
      },
    ];
    expect(sortCourses(sample, 'views').map((c) => c.maKhoaHoc)).toEqual(['C2', 'C1']);
    expect(sortCourses(sample, 'name').map((c) => c.maKhoaHoc)).toEqual(['C2', 'C1']);
    expect(sortCourses(sample, 'default').map((c) => c.maKhoaHoc)).toEqual(['C1', 'C2']);
    expect(sample.map((c) => c.maKhoaHoc)).toEqual(['C1', 'C2']);
  });
});
