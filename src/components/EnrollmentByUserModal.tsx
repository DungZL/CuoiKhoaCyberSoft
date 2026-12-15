import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  PlusCircle,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { elearningApi } from '../api/elearningApi';
import { extractErrorMessage } from '../api/httpClient';
import { useApp } from '../context/AppContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { KhoaHocGhiDanhItem, NguoiDungItem } from '../types/elearning';
import { resolveSelectedKeyAfterFilter } from '../utils/enrollmentHelpers';
import { Pagination } from './Pagination';

interface EnrollmentByUserModalProps {
  targetUser: NguoiDungItem | null;
  onClose: () => void;
}

const MODAL_PAGE_SIZE = 5;

export const EnrollmentByUserModal: React.FC<EnrollmentByUserModalProps> = ({
  targetUser,
  onClose,
}) => {
  const { notify } = useApp();

  const [unregisteredCourses, setUnregisteredCourses] = useState<KhoaHocGhiDanhItem[]>([]);
  const [pendingCourses, setPendingCourses] = useState<KhoaHocGhiDanhItem[]>([]);
  const [approvedCourses, setApprovedCourses] = useState<KhoaHocGhiDanhItem[]>([]);

  const [selectedMaKhoaHoc, setSelectedMaKhoaHoc] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [pendingPage, setPendingPage] = useState(1);
  const [approvedPage, setApprovedPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y(Boolean(targetUser), dialogRef, onClose);

  const loadAllLists = useCallback(async () => {
    if (!targetUser) return;
    try {
      setLoading(true);
      const [unregRes, pendingRes, approvedRes] = await Promise.allSettled([
        elearningApi.layDanhSachKhoaHocChuaGhiDanh(targetUser.taiKhoan),
        elearningApi.layDanhSachKhoaHocChoXetDuyet(targetUser.taiKhoan),
        elearningApi.layDanhSachKhoaHocDaXetDuyet(targetUser.taiKhoan),
      ]);

      const unreg = unregRes.status === 'fulfilled' ? unregRes.value : [];
      const pending = pendingRes.status === 'fulfilled' ? pendingRes.value : [];
      const approved = approvedRes.status === 'fulfilled' ? approvedRes.value : [];

      const validUnreg = unreg.filter((c) => Boolean(c.maKhoaHoc && c.tenKhoaHoc));
      setUnregisteredCourses(validUnreg);
      setPendingCourses(pending);
      setApprovedCourses(approved);

      const firstFailure = [unregRes, pendingRes, approvedRes].find(
        (res): res is PromiseRejectedResult => res.status === 'rejected'
      );
      if (firstFailure) {
        notify(
          'error',
          'Không thể đồng bộ đầy đủ dữ liệu ghi danh',
          extractErrorMessage(firstFailure.reason)
        );
      }
    } finally {
      setLoading(false);
    }
  }, [targetUser, notify]);

  useEffect(() => {
    setCourseFilter('');
    setPendingPage(1);
    setApprovedPage(1);
    loadAllLists();
  }, [loadAllLists]);

  const filteredUnregistered = useMemo(() => {
    const q = courseFilter.trim().toLowerCase();
    if (!q) return unregisteredCourses;
    return unregisteredCourses.filter(
      (c) =>
        c.tenKhoaHoc?.toLowerCase().includes(q) || c.maKhoaHoc?.toLowerCase().includes(q)
    );
  }, [unregisteredCourses, courseFilter]);

  useEffect(() => {
    setSelectedMaKhoaHoc((prev) =>
      resolveSelectedKeyAfterFilter(filteredUnregistered, (c) => c.maKhoaHoc, prev)
    );
  }, [filteredUnregistered]);

  const pendingTotalPages = Math.max(1, Math.ceil(pendingCourses.length / MODAL_PAGE_SIZE));
  const approvedTotalPages = Math.max(1, Math.ceil(approvedCourses.length / MODAL_PAGE_SIZE));

  useEffect(() => {
    if (pendingPage > pendingTotalPages) setPendingPage(pendingTotalPages);
  }, [pendingPage, pendingTotalPages]);

  useEffect(() => {
    if (approvedPage > approvedTotalPages) setApprovedPage(approvedTotalPages);
  }, [approvedPage, approvedTotalPages]);

  const paginatedPending = useMemo(() => {
    const start = (pendingPage - 1) * MODAL_PAGE_SIZE;
    return pendingCourses.slice(start, start + MODAL_PAGE_SIZE);
  }, [pendingCourses, pendingPage]);

  const paginatedApproved = useMemo(() => {
    const start = (approvedPage - 1) * MODAL_PAGE_SIZE;
    return approvedCourses.slice(start, start + MODAL_PAGE_SIZE);
  }, [approvedCourses, approvedPage]);

  if (!targetUser) return null;

  const handleConfirmEnroll = async (maKhoaHoc: string) => {
    if (!maKhoaHoc) {
      notify('warning', 'Vui lòng chọn khóa học cần ghi danh');
      return;
    }
    try {
      setProcessingId(maKhoaHoc);
      const msg = await elearningApi.ghiDanhKhoaHoc({
        maKhoaHoc,
        taiKhoan: targetUser.taiKhoan,
      });
      notify(
        'success',
        'Ghi danh khóa học thành công!',
        `${targetUser.taiKhoan} → ${maKhoaHoc} (${msg})`
      );
      await loadAllLists();
    } catch (err) {
      notify('error', 'Không thể ghi danh khóa học', extractErrorMessage(err));
    } finally {
      setProcessingId(null);
    }
  };

  const handleCancelEnroll = async (maKhoaHoc: string) => {
    try {
      setProcessingId(maKhoaHoc);
      const msg = await elearningApi.huyGhiDanh({
        maKhoaHoc,
        taiKhoan: targetUser.taiKhoan,
      });
      notify('info', 'Đã hủy ghi danh khóa học', `${maKhoaHoc} (${msg})`);
      await loadAllLists();
    } catch (err) {
      notify('error', 'Không thể hủy ghi danh', extractErrorMessage(err));
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-user-modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header__title">
            <BookOpen size={20} aria-hidden="true" />
            <div>
              <h3 id="enroll-user-modal-title">Quản Lý Ghi Danh Theo Người Dùng</h3>
              <p className="modal-subtitle">
                Học viên: <strong>{targetUser.hoTen || targetUser.taiKhoan}</strong> (
                <code>{targetUser.taiKhoan}</code>)
              </p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body enrollment-modal-body">
          <section className="enrollment-select-bar">
            <div className="enrollment-select-bar__label">
              <PlusCircle size={18} />
              <span>
                Chọn khóa học chưa ghi danh ({filteredUnregistered.length}/
                {unregisteredCourses.length}):
              </span>
            </div>
            <div className="enrollment-select-bar__controls">
              <div className="input-with-icon">
                <Search size={15} />
                <input
                  type="text"
                  placeholder="Tìm nhanh tên hoặc mã khóa học..."
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                />
              </div>

              <select
                value={selectedMaKhoaHoc}
                onChange={(e) => setSelectedMaKhoaHoc(e.target.value)}
                aria-label="Chọn khóa học"
              >
                {filteredUnregistered.length === 0 ? (
                  <option value="">-- Không có khóa học phù hợp --</option>
                ) : (
                  filteredUnregistered.map((c) => (
                    <option key={c.maKhoaHoc} value={c.maKhoaHoc}>
                      {c.tenKhoaHoc} ({c.maKhoaHoc})
                    </option>
                  ))
                )}
              </select>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleConfirmEnroll(selectedMaKhoaHoc)}
                disabled={!selectedMaKhoaHoc || processingId === selectedMaKhoaHoc}
              >
                <CheckCircle2 size={16} /> Ghi danh
              </button>
            </div>
          </section>

          {loading ? (
            <div className="loading-state">Đang tải danh sách khóa học của người dùng...</div>
          ) : (
            <div className="enrollment-tables-grid">
              <section className="enrollment-panel">
                <div className="enrollment-panel__head">
                  <h4>
                    Khóa học chờ xác thực{' '}
                    <span className="badge-count">{pendingCourses.length}</span>
                  </h4>
                </div>
                <div className="table-scroll-compact">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Mã khóa học</th>
                        <th>Tên khóa học</th>
                        <th>Chờ xác nhận</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedPending.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="empty-cell">
                            Không có khóa học nào chờ xác thực.
                          </td>
                        </tr>
                      ) : (
                        paginatedPending.map((c, idx) => (
                          <tr key={c.maKhoaHoc}>
                            <td>{(pendingPage - 1) * MODAL_PAGE_SIZE + idx + 1}</td>
                            <td>
                              <code>{c.maKhoaHoc}</code>
                            </td>
                            <td>{c.tenKhoaHoc}</td>
                            <td>
                              <div className="table-actions">
                                <button
                                  type="button"
                                  className="btn btn-success btn-xs"
                                  onClick={() => handleConfirmEnroll(c.maKhoaHoc)}
                                  disabled={processingId === c.maKhoaHoc}
                                >
                                  <CheckCircle2 size={14} /> Xác thực
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-xs"
                                  onClick={() => handleCancelEnroll(c.maKhoaHoc)}
                                  disabled={processingId === c.maKhoaHoc}
                                >
                                  <Trash2 size={14} /> Hủy
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  currentPage={pendingPage}
                  totalPages={pendingTotalPages}
                  totalItems={pendingCourses.length}
                  itemLabel="khóa học"
                  onPageChange={setPendingPage}
                  compact
                />
              </section>

              <section className="enrollment-panel">
                <div className="enrollment-panel__head">
                  <h4>
                    Khóa học đã ghi danh{' '}
                    <span className="badge-count badge-count--success">
                      {approvedCourses.length}
                    </span>
                  </h4>
                </div>
                <div className="table-scroll-compact">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Mã khóa học</th>
                        <th>Tên khóa học</th>
                        <th>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedApproved.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="empty-cell">
                            Học viên chưa ghi danh khóa học nào.
                          </td>
                        </tr>
                      ) : (
                        paginatedApproved.map((c, idx) => (
                          <tr key={c.maKhoaHoc}>
                            <td>{(approvedPage - 1) * MODAL_PAGE_SIZE + idx + 1}</td>
                            <td>
                              <code>{c.maKhoaHoc}</code>
                            </td>
                            <td>{c.tenKhoaHoc}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-danger btn-xs"
                                onClick={() => handleCancelEnroll(c.maKhoaHoc)}
                                disabled={processingId === c.maKhoaHoc}
                              >
                                <Trash2 size={14} /> Hủy
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  currentPage={approvedPage}
                  totalPages={approvedTotalPages}
                  totalItems={approvedCourses.length}
                  itemLabel="khóa học"
                  onPageChange={setApprovedPage}
                  compact
                />
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
