import React, { useCallback, useEffect, useState } from 'react';
import { BookCopy, Plus, Save, Trash2, Video } from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { useApp } from '../../context/AppContext';
import { BaiHocItem, ChuongHocItem, KhoaHoc } from '../../types/elearning';
import {
  getCourseSyllabus,
  SAMPLE_LECTURE_VIDEOS,
  saveCourseSyllabus,
} from '../../utils/courseHelpers';

export const SyllabusManagementPage: React.FC = () => {
  const { serverConfig, notify } = useApp();

  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [selectedCourseCode, setSelectedCourseCode] = useState('');
  const [chapters, setChapters] = useState<ChuongHocItem[]>([]);

  const loadCourses = useCallback(async () => {
    const list = await elearningApi
      .layDanhSachKhoaHoc('', serverConfig.maNhom)
      .catch(() => []);
    setCourses(list);
    if (list.length > 0) {
      setSelectedCourseCode(list[0].maKhoaHoc);
      setChapters(getCourseSyllabus(list[0]));
    } else {
      setSelectedCourseCode('');
      setChapters([]);
    }
  }, [serverConfig.maNhom]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses, serverConfig.baseUrl]);

  const handleSelectCourse = (code: string) => {
    setSelectedCourseCode(code);
    const found = courses.find((c) => c.maKhoaHoc === code);
    if (found) {
      setChapters(getCourseSyllabus(found));
    }
  };

  const handleAddChapter = () => {
    const idx = chapters.length + 1;
    setChapters((prev) => [
      ...prev,
      {
        id: `chuong-${Date.now()}`,
        tenChuong: `Chương ${idx}: Nội dung chuyên đề mới`,
        danhSachBaiHoc: [],
      },
    ]);
  };

  const handleAddLesson = (chapterId: string) => {
    setChapters((prev) =>
      prev.map((ch) => {
        if (ch.id !== chapterId) return ch;
        const lessonIdx = ch.danhSachBaiHoc.length + 1;
        return {
          ...ch,
          danhSachBaiHoc: [
            ...ch.danhSachBaiHoc,
            {
              id: `${selectedCourseCode}-b-${Date.now()}`,
              tieuDe: `Bài ${lessonIdx}: Bài giảng mới`,
              thoiLuong: '15:00',
              videoUrl: SAMPLE_LECTURE_VIDEOS[0],
              moTa: 'Tóm tắt nội dung thực hành của bài giảng.',
              mienPhi: true,
            },
          ],
        };
      })
    );
  };

  const updateLessonField = <K extends keyof BaiHocItem>(
    chapterIdx: number,
    lessonIdx: number,
    field: K,
    value: BaiHocItem[K]
  ) => {
    setChapters((prev) =>
      prev.map((item, i) =>
        i === chapterIdx
          ? {
              ...item,
              danhSachBaiHoc: item.danhSachBaiHoc.map((b, j) =>
                j === lessonIdx ? { ...b, [field]: value } : b
              ),
            }
          : item
      )
    );
  };

  const handleSave = () => {
    if (!selectedCourseCode) return;
    saveCourseSyllabus(selectedCourseCode, chapters);
    notify(
      'success',
      'Đã lưu đề cương và danh sách bài học!',
      `Khóa học #${selectedCourseCode} đã được cập nhật đề cương mới.`
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <div>
          <h2>Thiết Kế Đề Cương &amp; Bài Giảng Khóa Học</h2>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          <Save size={16} /> Lưu đề cương khóa học
        </button>
      </div>

      <div className="content-card">
        <div className="admin-toolbar">
          <div className="form-group admin-toolbar__course-select">
            <label htmlFor="syl-course">Chọn khóa học cần biên tập đề cương</label>
            <select
              id="syl-course"
              value={selectedCourseCode}
              onChange={(e) => handleSelectCourse(e.target.value)}
            >
              {courses.map((c) => (
                <option key={c.maKhoaHoc} value={c.maKhoaHoc}>
                  {c.tenKhoaHoc} ({c.maKhoaHoc})
                </option>
              ))}
            </select>
          </div>
          <button type="button" className="btn btn-outline" onClick={handleAddChapter}>
            <Plus size={16} /> Thêm chương học mới
          </button>
        </div>

        <div className="syllabus-editor-list">
          {chapters.map((ch, cIdx) => (
            <div key={ch.id} className="syllabus-editor-chapter">
              <div className="syllabus-editor-chapter__head">
                <BookCopy size={18} />
                <input
                  type="text"
                  value={ch.tenChuong}
                  aria-label="Tên chương học"
                  onChange={(e) => {
                    const val = e.target.value;
                    setChapters((prev) =>
                      prev.map((item, i) =>
                        i === cIdx ? { ...item, tenChuong: val } : item
                      )
                    );
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-xs"
                  onClick={() => handleAddLesson(ch.id)}
                >
                  <Plus size={14} /> Thêm bài học
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-xs"
                  aria-label="Xóa chương học"
                  onClick={() =>
                    setChapters((prev) => prev.filter((item) => item.id !== ch.id))
                  }
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="syllabus-editor-lessons">
                {ch.danhSachBaiHoc.map((lesson, lIdx) => (
                  <div key={lesson.id} className="syllabus-editor-lesson-card">
                    <div className="syllabus-editor-lesson">
                      <Video size={16} />
                      <input
                        type="text"
                        placeholder="Tiêu đề bài học"
                        value={lesson.tieuDe}
                        onChange={(e) =>
                          updateLessonField(cIdx, lIdx, 'tieuDe', e.target.value)
                        }
                      />
                      <input
                        type="text"
                        placeholder="Thời lượng (15:00)"
                        className="syllabus-duration-input"
                        value={lesson.thoiLuong}
                        onChange={(e) =>
                          updateLessonField(cIdx, lIdx, 'thoiLuong', e.target.value)
                        }
                      />
                      <button
                        type="button"
                        className="btn btn-danger btn-xs"
                        aria-label="Xóa bài học"
                        onClick={() =>
                          setChapters((prev) =>
                            prev.map((item, i) =>
                              i === cIdx
                                ? {
                                    ...item,
                                    danhSachBaiHoc: item.danhSachBaiHoc.filter(
                                      (_, j) => j !== lIdx
                                    ),
                                  }
                                : item
                            )
                          )
                        }
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="syllabus-editor-lesson-meta">
                      <input
                        type="url"
                        placeholder="Đường dẫn video bài giảng (MP4 hoặc YouTube)..."
                        value={lesson.videoUrl}
                        onChange={(e) =>
                          updateLessonField(cIdx, lIdx, 'videoUrl', e.target.value)
                        }
                      />
                      <input
                        type="text"
                        placeholder="Mô tả ngắn nội dung bài giảng..."
                        value={lesson.moTa}
                        onChange={(e) =>
                          updateLessonField(cIdx, lIdx, 'moTa', e.target.value)
                        }
                      />
                      <label className="checkbox-row syllabus-free-checkbox">
                        <input
                          type="checkbox"
                          checked={lesson.mienPhi}
                          onChange={(e) =>
                            updateLessonField(cIdx, lIdx, 'mienPhi', e.target.checked)
                          }
                        />
                        <span>Cho phép học thử miễn phí</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
