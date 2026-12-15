import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BookOpen,
  Edit3,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { extractErrorMessage } from '../../api/httpClient';
import { EnrollmentByUserModal } from '../../components/EnrollmentByUserModal';
import { Pagination } from '../../components/Pagination';
import { UserForm } from '../../components/UserForm';
import { useApp } from '../../context/AppContext';
import { NguoiDungItem, NguoiDungPayload } from '../../types/elearning';

const PAGE_SIZE = 10;

export const UserManagementPage: React.FC = () => {
  const { serverConfig, notify } = useApp();
  const location = useLocation();

  const [users, setUsers] = useState<NguoiDungItem[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'GV' | 'HV'>('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [enrollTargetUser, setEnrollTargetUser] = useState<NguoiDungItem | null>(null);
  const [formOpen, setFormOpen] = useState(() =>
    location.pathname.toLowerCase().endsWith('/themnguoidung')
  );
  const [editingUser, setEditingUser] = useState<NguoiDungItem | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (location.pathname.toLowerCase().endsWith('/themnguoidung')) {
      setEditingUser(null);
      setFormOpen(true);
    }
  }, [location.pathname]);

  const loadUsers = useCallback(
    async (keyword = '') => {
      try {
        setLoading(true);
        const trimmed = keyword.trim();
        const data = trimmed
          ? await elearningApi.timKiemNguoiDung(trimmed, serverConfig.maNhom)
          : await elearningApi.layDanhSachNguoiDung(serverConfig.maNhom);
        setUsers(data.filter((u) => Boolean(u && u.taiKhoan?.trim())));
      } catch (err) {
        setUsers([]);
        notify('error', 'Không thể tải danh sách người dùng', extractErrorMessage(err));
      } finally {
        setLoading(false);
      }
    },
    [serverConfig.maNhom, notify]
  );

  useEffect(() => {
    loadUsers();
  }, [loadUsers, serverConfig.baseUrl]);

  const filteredUsers = useMemo(() => {
    if (roleFilter === 'ALL') return users;
    return users.filter((u) => u.maLoaiNguoiDung === roleFilter);
  }, [users, roleFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredUsers.slice(start, start + PAGE_SIZE);
  }, [filteredUsers, currentPage]);

  const handleSaveUser = async (payload: NguoiDungPayload) => {
    try {
      setSubmitting(true);
      if (!editingUser) {
        await elearningApi.themNguoiDung(payload);
        notify('success', 'Thêm người dùng thành công!', `${payload.hoTen} (${payload.taiKhoan})`);
      } else {
        await elearningApi.capNhatThongTinNguoiDung(payload);
        notify(
          'success',
          'Cập nhật người dùng thành công!',
          `${payload.hoTen} (${payload.taiKhoan})`
        );
      }
      setFormOpen(false);
      await loadUsers(searchKeyword);
    } catch (err) {
      notify(
        'error',
        editingUser ? 'Cập nhật người dùng thất bại' : 'Thêm người dùng thất bại',
        extractErrorMessage(err)
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async (u: NguoiDungItem) => {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa tài khoản "${u.taiKhoan}" (${u.hoTen})?`
    );
    if (!confirmed) return;

    try {
      const msg = await elearningApi.xoaNguoiDung(u.taiKhoan);
      notify('success', 'Đã xóa người dùng', `${u.taiKhoan} (${msg})`);
      await loadUsers(searchKeyword);
    } catch (err) {
      notify('error', 'Không thể xóa người dùng', extractErrorMessage(err));
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadUsers(searchKeyword);
  };

  return (
    <div className="admin-page">
      {!formOpen ? (
        <>
          <div className="admin-page__header">
            <div>
              <h2>Quản Lý Người Dùng</h2>
            </div>

            <div className="admin-page__actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => loadUsers(searchKeyword)}
              >
                <RefreshCw size={15} /> Làm mới
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setEditingUser(null);
                  setFormOpen(true);
                }}
              >
                <Plus size={17} /> Thêm người dùng
              </button>
            </div>
          </div>

          <div className="content-card">
            <div className="admin-toolbar">
              <form className="admin-search-form" onSubmit={handleSearchSubmit}>
                <div className="input-with-icon">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Nhập tài khoản hoặc họ tên người dùng..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  Tìm
                </button>
              </form>

              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value as 'ALL' | 'GV' | 'HV');
                  setCurrentPage(1);
                }}
                aria-label="Lọc theo loại người dùng"
              >
                <option value="ALL">Tất cả vai trò ({users.length})</option>
                <option value="GV">Giáo vụ (GV)</option>
                <option value="HV">Học viên (HV)</option>
              </select>
            </div>

            {loading ? (
              <div className="loading-state">Đang tải danh sách người dùng từ máy chủ...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Tài khoản</th>
                        <th>Mật khẩu</th>
                        <th>Họ và tên</th>
                        <th>Thư điện tử</th>
                        <th>Số điện thoại</th>
                        <th>Vai trò</th>
                        <th>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedUsers.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="empty-cell">
                            Không tìm thấy người dùng nào phù hợp.
                          </td>
                        </tr>
                      ) : (
                        paginatedUsers.map((u, idx) => {
                          const stt = (currentPage - 1) * PAGE_SIZE + idx + 1;
                          return (
                            <tr key={u.taiKhoan}>
                              <td>{stt}</td>
                              <td>
                                <code>{u.taiKhoan}</code>
                              </td>
                              <td>{u.matKhau ? u.matKhau : '••••••'}</td>
                              <td>
                                <strong>{u.hoTen || u.taiKhoan}</strong>
                              </td>
                              <td>{u.email}</td>
                              <td>{u.soDt || u.soDT || '-'}</td>
                              <td>
                                <span
                                  className={`role-tag role-${
                                    u.maLoaiNguoiDung === 'GV' ? 'GV' : 'HV'
                                  }`}
                                >
                                  {u.maLoaiNguoiDung === 'GV' ? 'Giáo vụ' : 'Học viên'}
                                </span>
                              </td>
                              <td>
                                <div className="table-actions">
                                  <button
                                    type="button"
                                    className="btn btn-success btn-xs"
                                    onClick={() => setEnrollTargetUser(u)}
                                  >
                                    <BookOpen size={14} /> Ghi danh
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-xs"
                                    onClick={() => {
                                      setEditingUser(u);
                                      setFormOpen(true);
                                    }}
                                  >
                                    <Edit3 size={14} /> Sửa
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-xs"
                                    onClick={() => handleDeleteUser(u)}
                                    title="Xóa người dùng"
                                  >
                                    <Trash2 size={14} /> Xóa
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={filteredUsers.length}
                  itemLabel="người dùng"
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>
        </>
      ) : (
        <UserForm
          key={editingUser?.taiKhoan || 'new-user'}
          editingUser={editingUser}
          submitting={submitting}
          onBack={() => setFormOpen(false)}
          onSubmit={handleSaveUser}
        />
      )}

      <EnrollmentByUserModal
        targetUser={enrollTargetUser}
        onClose={() => setEnrollTargetUser(null)}
      />
    </div>
  );
};
