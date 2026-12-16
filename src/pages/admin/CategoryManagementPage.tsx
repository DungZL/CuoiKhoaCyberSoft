import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  FolderKanban,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { elearningApi } from '../../api/elearningApi';
import { useApp } from '../../context/AppContext';
import { KhoaHoc } from '../../types/elearning';

export const CategoryManagementPage: React.FC = () => {
  const {
    categories,
    serverConfig,
    notify,
    confirmAction,
    refreshCategories,
    addCustomCategory,
    updateCustomCategory,
    deleteCustomCategory,
    isSystemCategory,
  } = useApp();

  const [courses, setCourses] = useState<KhoaHoc[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [formError, setFormError] = useState('');

  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCourses = useCallback(async () => {
    try {
      setLoading(true);
      const list = await elearningApi
        .layDanhSachKhoaHoc('', serverConfig.maNhom)
        .catch(() => []);
      setCourses(list);
    } finally {
      setLoading(false);
    }
  }, [serverConfig.maNhom]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses, serverConfig.baseUrl]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (cat) =>
        cat.maDanhMuc.toLowerCase().includes(q) ||
        cat.tenDanhMuc.toLowerCase().includes(q)
    );
  }, [categories, searchQuery]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newCode.trim();
    const name = newName.trim();

    if (!code || !name) {
      setFormError('Vui lòng nhập đầy đủ mã danh mục và tên danh mục.');
      return;
    }
    if (/\s/.test(code)) {
      setFormError('Mã danh mục không được chứa khoảng trắng (VD: TriTueNhanTao).');
      return;
    }

    const ok = addCustomCategory({ maDanhMuc: code, tenDanhMuc: name });
    if (!ok) {
      setFormError(`Mã danh mục "${code}" đã tồn tại trong hệ thống.`);
      return;
    }

    setNewCode('');
    setNewName('');
    setFormError('');
    notify('success', 'Đã thêm danh mục khóa học mới!', `${name} (${code})`);
  };

  const handleSaveEdit = (maDanhMuc: string) => {
    if (!editingName.trim()) {
      notify('warning', 'Tên danh mục không được để trống');
      return;
    }
    updateCustomCategory(maDanhMuc, editingName);
    setEditingCode(null);
    setEditingName('');
    notify('success', 'Đã cập nhật tên danh mục!');
  };

  const handleDelete = async (maDanhMuc: string, tenDanhMuc: string) => {
    const confirmed = await confirmAction({
      title: 'Xác nhận xóa danh mục',
      message: `Bạn có chắc chắn muốn xóa danh mục tùy chỉnh "${tenDanhMuc}" (${maDanhMuc})?`,
      confirmLabel: 'Xóa danh mục',
      cancelLabel: 'Hủy bỏ',
      variant: 'danger',
    });
    if (!confirmed) return;
    deleteCustomCategory(maDanhMuc);
    notify('info', 'Đã xóa danh mục khóa học', tenDanhMuc);
  };

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <div>
          <h2>Quản Lý Danh Mục Khóa Học</h2>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {
            refreshCategories();
            loadCourses();
          }}
        >
          <RefreshCw size={15} /> Đồng bộ danh mục
        </button>
      </div>

      <div className="content-card">
        <div className="card-head-between">
          <h3>
            <FolderKanban size={18} /> Thêm Danh Mục Khóa Học Mới
          </h3>
        </div>
        <form onSubmit={handleAddCategory} className="category-create-form" noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="cat-code">Mã danh mục *</label>
              <input
                id="cat-code"
                type="text"
                placeholder="VD: TriTueNhanTao"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cat-name">Tên danh mục hiển thị *</label>
              <input
                id="cat-name"
                type="text"
                placeholder="VD: Trí tuệ nhân tạo & Dữ liệu"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
          </div>
          {formError && <p className="field-error">{formError}</p>}
          <div className="category-create-form__actions">
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={16} /> Thêm danh mục
            </button>
          </div>
        </form>
      </div>

      <div className="content-card">
        <div className="admin-toolbar">
          <div className="input-with-icon admin-toolbar__search-grow">
            <Search size={16} />
            <input
              type="search"
              placeholder="Tìm theo mã hoặc tên danh mục..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <span className="pagination-bar__info">
            Tổng cộng: <strong>{categories.length}</strong> danh mục
          </span>
        </div>

        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Mã danh mục</th>
                <th>Tên danh mục</th>
                <th>Nguồn dữ liệu</th>
                <th>Số khóa học ({serverConfig.maNhom})</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    Không tìm thấy danh mục phù hợp.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((cat, idx) => {
                  const isSystem = isSystemCategory(cat.maDanhMuc);
                  const courseCount = courses.filter(
                    (c) => c.danhMucKhoaHoc?.maDanhMucKhoahoc === cat.maDanhMuc
                  ).length;
                  const isEditing = editingCode === cat.maDanhMuc;

                  return (
                    <tr key={cat.maDanhMuc}>
                      <td>{idx + 1}</td>
                      <td>
                        <code>{cat.maDanhMuc}</code>
                      </td>
                      <td>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            aria-label="Sửa tên danh mục"
                          />
                        ) : (
                          <strong>{cat.tenDanhMuc}</strong>
                        )}
                      </td>
                      <td>
                        <span className={`role-tag ${isSystem ? 'role-GV' : 'role-HV'}`}>
                          {isSystem ? 'Mặc định hệ thống' : 'Danh mục tùy chỉnh'}
                        </span>
                      </td>
                      <td>{loading ? '...' : `${courseCount} khóa học`}</td>
                      <td>
                        {isSystem ? (
                          <span className="text-muted-sm">Danh mục mặc định</span>
                        ) : isEditing ? (
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-success btn-xs"
                              onClick={() => handleSaveEdit(cat.maDanhMuc)}
                            >
                              <Check size={14} /> Lưu
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-xs"
                              onClick={() => setEditingCode(null)}
                            >
                              <X size={14} /> Hủy
                            </button>
                          </div>
                        ) : (
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-outline btn-xs"
                              onClick={() => {
                                setEditingCode(cat.maDanhMuc);
                                setEditingName(cat.tenDanhMuc);
                              }}
                            >
                              <Edit3 size={14} /> Sửa
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-xs"
                              onClick={() => handleDelete(cat.maDanhMuc, cat.tenDanhMuc)}
                            >
                              <Trash2 size={14} /> Xóa
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
