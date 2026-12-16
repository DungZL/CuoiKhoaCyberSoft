import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { CategoryShowcaseCarousel } from '../../components/home/CategoryShowcaseCarousel';
import { FeaturedCoursesSection } from '../../components/home/FeaturedCoursesSection';
import { HeroSection } from '../../components/home/HeroSection';
import { TrainingHighlightsSection } from '../../components/home/TrainingHighlightsSection';
import { useApp } from '../../context/AppContext';
import { KhoaHoc } from '../../types/elearning';
import { filterAndSortCourses } from '../../utils/courseHelpers';

export const HomePage: React.FC = () => {
  const { user, categories, serverConfig, notify, openAuthModal } = useApp();
  const navigate = useNavigate();

  const [allCourses, setAllCourses] = useState<KhoaHoc[]>([]);
  const [heroSearch, setHeroSearch] = useState('');
  const [loading, setLoading] = useState(true);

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

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/tim-kiem?tenKhoaHoc=${encodeURIComponent(q)}` : '/tim-kiem');
  };

  const scrollRail = useCallback(
    (ref: React.RefObject<HTMLDivElement | null>, direction: 'prev' | 'next') => {
      const el = ref.current;
      if (!el) return;
      const step = Math.max(280, Math.round(el.clientWidth * 0.82));
      el.scrollBy({
        left: direction === 'next' ? step : -step,
        behavior: 'smooth',
      });
    },
    []
  );

  return (
    <div className="home-page">
      <HeroSection
        heroSearch={heroSearch}
        onHeroSearchChange={setHeroSearch}
        onHeroSearchSubmit={handleHeroSearch}
        categories={categories}
        spotlightCourse={spotlightCourse}
        totalCourseCount={allCourses.length}
      />

      <CategoryShowcaseCarousel
        categories={categories}
        courses={cleanCourses}
        onScrollRail={scrollRail}
      />

      <FeaturedCoursesSection
        categories={categories}
        courses={cleanCourses}
        loading={loading}
        onRefresh={fetchCourses}
        onScrollRail={scrollRail}
      />

      <TrainingHighlightsSection
        user={user}
        onOpenRegister={() => openAuthModal('register')}
      />
    </div>
  );
};
