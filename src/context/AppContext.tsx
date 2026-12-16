import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { elearningApi } from '../api/elearningApi';
import {
  getServerConfig,
  ServerConfig,
  STORAGE_KEYS,
} from '../config/apiConfig';
import { DanhMucKhoaHoc, UserSession } from '../types/elearning';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
}

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
}

interface AppContextValue {
  user: UserSession | null;
  categories: DanhMucKhoaHoc[];
  customCategories: DanhMucKhoaHoc[];
  serverConfig: ServerConfig;
  theme: 'light' | 'dark';
  toasts: ToastMessage[];
  bookmarks: string[];
  authModalMode: 'login' | 'register' | null;
  confirmDialog: ConfirmDialogOptions | null;
  setSessionUser: (session: UserSession | null) => void;
  logout: () => void;
  toggleTheme: () => void;
  notify: (type: ToastType, title: string, description?: string) => void;
  dismissToast: (id: string) => void;
  toggleBookmark: (maKhoaHoc: string) => void;
  openAuthModal: (mode: 'login' | 'register') => void;
  closeAuthModal: () => void;
  confirmAction: (options: ConfirmDialogOptions) => Promise<boolean>;
  resolveConfirm: (accepted: boolean) => void;
  refreshCategories: () => Promise<void>;
  addCustomCategory: (category: DanhMucKhoaHoc) => boolean;
  updateCustomCategory: (maDanhMuc: string, tenDanhMuc: string) => void;
  deleteCustomCategory: (maDanhMuc: string) => void;
  isSystemCategory: (maDanhMuc: string) => boolean;
}

const DEFAULT_CATEGORIES: DanhMucKhoaHoc[] = [
  { maDanhMuc: 'BackEnd', tenDanhMuc: 'Lập trình máy chủ' },
  { maDanhMuc: 'Design', tenDanhMuc: 'Thiết kế giao diện' },
  { maDanhMuc: 'DiDong', tenDanhMuc: 'Lập trình di động' },
  { maDanhMuc: 'FrontEnd', tenDanhMuc: 'Lập trình giao diện' },
  { maDanhMuc: 'FullStack', tenDanhMuc: 'Lập trình toàn diện' },
  { maDanhMuc: 'TuDuy', tenDanhMuc: 'Tư duy lập trình' },
];

export function stripSensitiveUserFields(session: UserSession): UserSession {
  const { matKhau: _ignored, ...safeSession } = session;
  return safeSession;
}

export function getBookmarksStorageKey(taiKhoan?: string): string {
  return `${STORAGE_KEYS.BOOKMARKS}_${taiKhoan?.trim() || 'guest'}`;
}

export function mergeCategories(
  systemCategories: DanhMucKhoaHoc[],
  customCategories: DanhMucKhoaHoc[]
): DanhMucKhoaHoc[] {
  const seen = new Set(systemCategories.map((c) => c.maDanhMuc.trim().toLowerCase()));
  const extras = customCategories.filter(
    (c) => c.maDanhMuc.trim() && !seen.has(c.maDanhMuc.trim().toLowerCase())
  );
  return [...systemCategories, ...extras];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function loadStoredUser(): UserSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserSession;
    const safe = stripSensitiveUserFields(parsed);
    if ('matKhau' in parsed && parsed.matKhau !== undefined) {
      localStorage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(safe));
    }
    return safe;
  } catch {
    return null;
  }
}

function loadStoredBookmarks(taiKhoan?: string): string[] {
  try {
    const raw = localStorage.getItem(getBookmarksStorageKey(taiKhoan));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredCustomCategories(): DanhMucKhoaHoc[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_CATEGORIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => loadStoredUser());
  const [systemCategories, setSystemCategories] =
    useState<DanhMucKhoaHoc[]>(DEFAULT_CATEGORIES);
  const [customCategories, setCustomCategories] = useState<DanhMucKhoaHoc[]>(() =>
    loadStoredCustomCategories()
  );
  const [serverConfig] = useState<ServerConfig>(() => getServerConfig());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    loadStoredBookmarks(loadStoredUser()?.taiKhoan)
  );
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogOptions | null>(null);
  const confirmResolverRef = useRef<((accepted: boolean) => void) | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    setBookmarks(loadStoredBookmarks(user?.taiKhoan));
  }, [user?.taiKhoan]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastType, title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, description }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const setSessionUser = useCallback((session: UserSession | null) => {
    if (session) {
      const safe = stripSensitiveUserFields(session);
      setUser(safe);
      localStorage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(safe));
      if (safe.accessToken) {
        localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, safe.accessToken);
      }
    } else {
      setUser(null);
      localStorage.removeItem(STORAGE_KEYS.USER_SESSION);
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    }
  }, []);

  const logout = useCallback(() => {
    setSessionUser(null);
    notify('info', 'Đã đăng xuất', 'Hẹn gặp lại bạn tại Học viện trực tuyến Cybersoft!');
  }, [notify, setSessionUser]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleBookmark = useCallback(
    (maKhoaHoc: string) => {
      const storageKey = getBookmarksStorageKey(user?.taiKhoan);
      setBookmarks((prev) => {
        const exists = prev.includes(maKhoaHoc);
        const next = exists ? prev.filter((item) => item !== maKhoaHoc) : [...prev, maKhoaHoc];
        localStorage.setItem(storageKey, JSON.stringify(next));
        notify(
          'info',
          exists ? 'Đã bỏ lưu khóa học' : 'Đã lưu khóa học yêu thích',
          `Mã khóa học: ${maKhoaHoc}`
        );
        return next;
      });
    },
    [notify, user?.taiKhoan]
  );

  const openAuthModal = useCallback((mode: 'login' | 'register') => {
    setAuthModalMode(mode);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalMode(null);
  }, []);

  const resolveConfirm = useCallback((accepted: boolean) => {
    const resolver = confirmResolverRef.current;
    confirmResolverRef.current = null;
    setConfirmDialog(null);
    resolver?.(accepted);
  }, []);

  const confirmAction = useCallback((options: ConfirmDialogOptions): Promise<boolean> => {
    if (confirmResolverRef.current) {
      confirmResolverRef.current(false);
    }
    setConfirmDialog(options);
    return new Promise<boolean>((resolve) => {
      confirmResolverRef.current = resolve;
    });
  }, []);

  const refreshCategories = useCallback(async () => {
    try {
      const data = await elearningApi.layDanhMucKhoaHoc();
      if (Array.isArray(data) && data.length > 0) {
        setSystemCategories(data);
      }
    } catch {
      // Giữ danh sách danh mục mặc định khi máy chủ tạm thời không phản hồi
    }
  }, []);

  useEffect(() => {
    refreshCategories();
  }, [refreshCategories, serverConfig.baseUrl]);

  const categories = useMemo(
    () => mergeCategories(systemCategories, customCategories),
    [systemCategories, customCategories]
  );

  const isSystemCategory = useCallback(
    (maDanhMuc: string) =>
      systemCategories.some(
        (c) => c.maDanhMuc.trim().toLowerCase() === maDanhMuc.trim().toLowerCase()
      ),
    [systemCategories]
  );

  const addCustomCategory = useCallback(
    (category: DanhMucKhoaHoc): boolean => {
      const code = category.maDanhMuc.trim();
      const name = category.tenDanhMuc.trim();
      const exists = categories.some(
        (c) => c.maDanhMuc.trim().toLowerCase() === code.toLowerCase()
      );
      if (!code || !name || exists) return false;

      setCustomCategories((prev) => {
        const next = [...prev, { maDanhMuc: code, tenDanhMuc: name }];
        localStorage.setItem(STORAGE_KEYS.CUSTOM_CATEGORIES, JSON.stringify(next));
        return next;
      });
      return true;
    },
    [categories]
  );

  const updateCustomCategory = useCallback((maDanhMuc: string, tenDanhMuc: string) => {
    const trimmed = tenDanhMuc.trim();
    if (!trimmed) return;
    setCustomCategories((prev) => {
      const next = prev.map((c) =>
        c.maDanhMuc === maDanhMuc ? { ...c, tenDanhMuc: trimmed } : c
      );
      localStorage.setItem(STORAGE_KEYS.CUSTOM_CATEGORIES, JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteCustomCategory = useCallback((maDanhMuc: string) => {
    setCustomCategories((prev) => {
      const next = prev.filter((c) => c.maDanhMuc !== maDanhMuc);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_CATEGORIES, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      categories,
      customCategories,
      serverConfig,
      theme,
      toasts,
      bookmarks,
      authModalMode,
      confirmDialog,
      setSessionUser,
      logout,
      toggleTheme,
      notify,
      dismissToast,
      toggleBookmark,
      openAuthModal,
      closeAuthModal,
      confirmAction,
      resolveConfirm,
      refreshCategories,
      addCustomCategory,
      updateCustomCategory,
      deleteCustomCategory,
      isSystemCategory,
    }),
    [
      user,
      categories,
      customCategories,
      serverConfig,
      theme,
      toasts,
      bookmarks,
      authModalMode,
      confirmDialog,
      setSessionUser,
      logout,
      toggleTheme,
      notify,
      dismissToast,
      toggleBookmark,
      openAuthModal,
      closeAuthModal,
      confirmAction,
      resolveConfirm,
      refreshCategories,
      addCustomCategory,
      updateCustomCategory,
      deleteCustomCategory,
      isSystemCategory,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp phải được sử dụng bên trong AppProvider');
  }
  return ctx;
}
