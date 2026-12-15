import React, { useEffect, useState } from 'react';
import { getFallbackCourseImage, resolveCourseImage } from '../utils/courseHelpers';

interface CourseImageProps {
  src?: string;
  maKhoaHoc: string;
  maDanhMuc?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const CourseImage: React.FC<CourseImageProps> = ({
  src,
  maKhoaHoc,
  maDanhMuc,
  alt,
  className,
  loading = 'lazy',
}) => {
  const fallback = getFallbackCourseImage(maKhoaHoc, maDanhMuc);
  const [imgSrc, setImgSrc] = useState<string>(() =>
    resolveCourseImage(src, maKhoaHoc, maDanhMuc)
  );

  useEffect(() => {
    setImgSrc(resolveCourseImage(src, maKhoaHoc, maDanhMuc));
  }, [src, maKhoaHoc, maDanhMuc]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
    />
  );
};
