import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { STORAGE_KEYS } from '../config/apiConfig';
import { BaiHocItem, ChuongHocItem } from '../types/elearning';
import { migrateLegacyVideoUrl, toYouTubeEmbedUrl } from '../utils/courseHelpers';

interface CourseSyllabusPlayerProps {
  syllabus: ChuongHocItem[];
  userKey: string;
}

function loadCompletedLessons(storageKey: string): string[] {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CourseSyllabusPlayer: React.FC<CourseSyllabusPlayerProps> = ({
  syllabus,
  userKey,
}) => {
  const storageKey = `${STORAGE_KEYS.LESSON_PROGRESS}_${userKey}`;

  const flatLessons = useMemo(
    () => syllabus.flatMap((chapter) => chapter.danhSachBaiHoc),
    [syllabus]
  );

  const [activeLesson, setActiveLesson] = useState<BaiHocItem | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    loadCompletedLessons(storageKey)
  );

  useEffect(() => {
    setCompletedLessons(loadCompletedLessons(storageKey));
  }, [storageKey]);

  useEffect(() => {
    setActiveLesson(flatLessons[0] || null);
    setVideoError(false);
  }, [flatLessons]);

  const activeIndex = activeLesson
    ? flatLessons.findIndex((item) => item.id === activeLesson.id)
    : -1;

  const resolvedVideoUrl = activeLesson
    ? migrateLegacyVideoUrl(activeLesson.videoUrl, Math.max(0, activeIndex))
    : '';
  const youtubeEmbedUrl = resolvedVideoUrl ? toYouTubeEmbedUrl(resolvedVideoUrl) : null;

  const selectLesson = (lesson: BaiHocItem) => {
    setActiveLesson(lesson);
    setVideoError(false);
    setReloadNonce(0);
  };

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
  };

  const totalLessons = flatLessons.length;
  const completedInCourse = flatLessons.filter((b) =>
    completedLessons.includes(b.id)
  ).length;
  const progressPercent =
    totalLessons > 0 ? Math.round((completedInCourse / totalLessons) * 100) : 0;

  return (
    <div className="content-card">
      <div className="syllabus-header">
        <div>
          <h2>Nội Dung Bài Giảng &amp; Học Thử Trực Tuyến</h2>
        </div>
        <div className="syllabus-progress-box">
          <div className="syllabus-progress-pill">
            Tiến độ: <strong>{completedInCourse}</strong> / {totalLessons} bài ({progressPercent}%)
          </div>
          <div className="syllabus-progress-track" aria-hidden="true">
            <div
              className="syllabus-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {activeLesson && (
        <div className="video-player-box">
          <div className="video-player-stage">
            {youtubeEmbedUrl ? (
              <iframe
                key={`${youtubeEmbedUrl}-${reloadNonce}`}
                src={youtubeEmbedUrl}
                title={activeLesson.tieuDe}
                className="course-video-iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : videoError ? (
              <div className="video-error-fallback">
                <AlertCircle size={32} />
                <strong>Không thể tải luồng video của bài giảng này</strong>
                <p>
                  Đường dẫn video tạm thời không phản hồi hoặc bị chặn bởi trình duyệt.
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setVideoError(false);
                    setReloadNonce((n) => n + 1);
                  }}
                >
                  <RotateCcw size={15} /> Thử tải lại video
                </button>
              </div>
            ) : (
              <video
                key={`${resolvedVideoUrl}-${reloadNonce}`}
                src={resolvedVideoUrl}
                controls
                playsInline
                preload="metadata"
                className="course-video-element"
                onError={() => setVideoError(true)}
              />
            )}
          </div>

          <div className="video-player-box__info">
            <div className="video-player-box__meta">
              <span className="video-now-playing">
                Đang phát • Bài {activeIndex + 1}/{totalLessons} ({activeLesson.thoiLuong})
              </span>
              <strong>{activeLesson.tieuDe}</strong>
              <p>{activeLesson.moTa}</p>
            </div>

            <div className="video-player-box__controls">
              <div className="video-nav-group">
                <button
                  type="button"
                  className="btn btn-glass-light btn-xs"
                  disabled={activeIndex <= 0}
                  onClick={() => {
                    if (activeIndex > 0) selectLesson(flatLessons[activeIndex - 1]);
                  }}
                >
                  <ChevronLeft size={14} /> Bài trước
                </button>
                <button
                  type="button"
                  className="btn btn-glass-light btn-xs"
                  disabled={activeIndex < 0 || activeIndex >= flatLessons.length - 1}
                  onClick={() => {
                    if (activeIndex < flatLessons.length - 1) {
                      selectLesson(flatLessons[activeIndex + 1]);
                    }
                  }}
                >
                  Bài tiếp <ChevronRight size={14} />
                </button>
              </div>

              <button
                type="button"
                className={`btn btn-sm ${
                  completedLessons.includes(activeLesson.id)
                    ? 'btn-success'
                    : 'btn-primary'
                }`}
                onClick={() => toggleLessonComplete(activeLesson.id)}
              >
                <CheckCircle2 size={15} />
                {completedLessons.includes(activeLesson.id)
                  ? 'Đã hoàn thành'
                  : 'Đánh dấu hoàn thành'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="syllabus-chapters">
        {syllabus.map((chapter) => (
          <div key={chapter.id} className="chapter-card">
            <div className="chapter-card__head">
              <h3>{chapter.tenChuong}</h3>
              <span>{chapter.danhSachBaiHoc.length} bài học</span>
            </div>
            <div className="chapter-card__lessons">
              {chapter.danhSachBaiHoc.map((lesson) => {
                const isDone = completedLessons.includes(lesson.id);
                const isPlaying = activeLesson?.id === lesson.id;
                return (
                  <div
                    key={lesson.id}
                    className={`lesson-row ${isPlaying ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="lesson-row__play"
                      onClick={() => selectLesson(lesson)}
                    >
                      <PlayCircle size={18} />
                      <div>
                        <strong>
                          {lesson.tieuDe}
                          {lesson.mienPhi && (
                            <span className="lesson-free-tag">Học thử</span>
                          )}
                        </strong>
                        <small>{lesson.moTa}</small>
                      </div>
                    </button>

                    <div className="lesson-row__right">
                      <span className="lesson-duration">{lesson.thoiLuong}</span>
                      <button
                        type="button"
                        className={`lesson-check ${isDone ? 'done' : ''}`}
                        onClick={() => toggleLessonComplete(lesson.id)}
                        title={isDone ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu hoàn thành'}
                        aria-label={
                          isDone
                            ? `Bỏ đánh dấu hoàn thành bài ${lesson.tieuDe}`
                            : `Đánh dấu hoàn thành bài ${lesson.tieuDe}`
                        }
                        aria-pressed={isDone}
                      >
                        <CheckCircle2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
