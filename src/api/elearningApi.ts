import { getServerConfig } from '../config/apiConfig';
import {
  DangKyPayload,
  DanhMucKhoaHoc,
  GhiDanhPayload,
  HocVienGhiDanhItem,
  KhoaHoc,
  KhoaHocGhiDanhItem,
  KhoaHocPayload,
  NguoiDungItem,
  NguoiDungPayload,
  ThongTinDangNhap,
  ThongTinTaiKhoanResponse,
  UserSession,
} from '../types/elearning';
import { httpClient } from './httpClient';

function currentMaNhom(maNhom?: string): string {
  return maNhom || getServerConfig().maNhom || 'GP01';
}

export const elearningApi = {
  async layDanhSachKhoaHoc(tenKhoaHoc = '', maNhom?: string): Promise<KhoaHoc[]> {
    const params: Record<string, string> = {
      MaNhom: currentMaNhom(maNhom),
    };
    if (tenKhoaHoc.trim()) {
      params.tenKhoaHoc = tenKhoaHoc.trim();
    }
    const response = await httpClient.get<KhoaHoc[]>('/api/QuanLyKhoaHoc/LayDanhSachKhoaHoc', {
      params,
    });
    return Array.isArray(response.data) ? response.data : [];
  },

  async layThongTinKhoaHoc(maKhoaHoc: string): Promise<KhoaHoc> {
    const response = await httpClient.get<KhoaHoc>('/api/QuanLyKhoaHoc/LayThongTinKhoaHoc', {
      params: { maKhoaHoc },
    });
    return response.data;
  },

  async layDanhMucKhoaHoc(): Promise<DanhMucKhoaHoc[]> {
    const response = await httpClient.get<DanhMucKhoaHoc[]>(
      '/api/QuanLyKhoaHoc/LayDanhMucKhoaHoc'
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async layKhoaHocTheoDanhMuc(maDanhMuc: string, maNhom?: string): Promise<KhoaHoc[]> {
    const response = await httpClient.get<KhoaHoc[]>('/api/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc', {
      params: {
        maDanhMuc,
        MaNhom: currentMaNhom(maNhom),
      },
    });
    return Array.isArray(response.data) ? response.data : [];
  },

  async dangKy(payload: DangKyPayload): Promise<DangKyPayload> {
    const body = {
      ...payload,
      maNhom: currentMaNhom(payload.maNhom),
      maLoaiNguoiDung: payload.maLoaiNguoiDung || 'HV',
    };
    const response = await httpClient.post<DangKyPayload>('/api/QuanLyNguoiDung/DangKy', body);
    return response.data;
  },

  async dangNhap(payload: ThongTinDangNhap): Promise<UserSession> {
    const response = await httpClient.post<UserSession>('/api/QuanLyNguoiDung/DangNhap', payload);
    return response.data;
  },

  async capNhatThongTinNguoiDung(payload: NguoiDungPayload): Promise<unknown> {
    const body: NguoiDungPayload = {
      ...payload,
      maNhom: currentMaNhom(payload.maNhom),
    };
    const response = await httpClient.put('/api/QuanLyNguoiDung/CapNhatThongTinNguoiDung', body);
    return response.data;
  },

  async dangKyKhoaHoc(payload: GhiDanhPayload): Promise<string> {
    const response = await httpClient.post<string>('/api/QuanLyKhoaHoc/DangKyKhoaHoc', payload);
    return typeof response.data === 'string' ? response.data : 'Đăng ký khóa học thành công!';
  },

  async huyGhiDanh(payload: GhiDanhPayload): Promise<string> {
    const response = await httpClient.post<string>('/api/QuanLyKhoaHoc/HuyGhiDanh', payload);
    return typeof response.data === 'string' ? response.data : 'Hủy ghi danh thành công!';
  },

  async layThongTinTaiKhoan(taiKhoan?: string): Promise<ThongTinTaiKhoanResponse> {
    const response = await httpClient.post<ThongTinTaiKhoanResponse>(
      '/api/QuanLyNguoiDung/ThongTinTaiKhoan',
      taiKhoan ? { taiKhoan } : {}
    );
    return response.data;
  },

  async layDanhSachNguoiDung(maNhom?: string, tuKhoa = ''): Promise<NguoiDungItem[]> {
    const params: Record<string, string> = {
      MaNhom: currentMaNhom(maNhom),
    };
    if (tuKhoa.trim()) {
      params.tuKhoa = tuKhoa.trim();
    }
    const response = await httpClient.get<NguoiDungItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachNguoiDung',
      { params }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async timKiemNguoiDung(tuKhoa: string, maNhom?: string): Promise<NguoiDungItem[]> {
    const response = await httpClient.get<NguoiDungItem[]>(
      '/api/QuanLyNguoiDung/TimKiemNguoiDung',
      {
        params: {
          MaNhom: currentMaNhom(maNhom),
          tuKhoa: tuKhoa.trim(),
        },
      }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async themNguoiDung(payload: NguoiDungPayload): Promise<NguoiDungPayload> {
    const body: NguoiDungPayload = {
      ...payload,
      maNhom: currentMaNhom(payload.maNhom),
    };
    const response = await httpClient.post<NguoiDungPayload>(
      '/api/QuanLyNguoiDung/ThemNguoiDung',
      body
    );
    return response.data;
  },

  async xoaNguoiDung(taiKhoan: string): Promise<string> {
    const response = await httpClient.delete<string>('/api/QuanLyNguoiDung/XoaNguoiDung', {
      params: { TaiKhoan: taiKhoan },
    });
    return typeof response.data === 'string' ? response.data : 'Xóa người dùng thành công!';
  },

  async themKhoaHoc(payload: KhoaHocPayload): Promise<unknown> {
    const response = await httpClient.post('/api/QuanLyKhoaHoc/ThemKhoaHoc', {
      ...payload,
      maNhom: currentMaNhom(payload.maNhom),
    });
    return response.data;
  },

  async capNhatKhoaHoc(payload: KhoaHocPayload): Promise<unknown> {
    const response = await httpClient.put('/api/QuanLyKhoaHoc/CapNhatKhoaHoc', {
      ...payload,
      maNhom: currentMaNhom(payload.maNhom),
    });
    return response.data;
  },

  async xoaKhoaHoc(maKhoaHoc: string): Promise<string> {
    const response = await httpClient.delete<string>('/api/QuanLyKhoaHoc/XoaKhoaHoc', {
      params: { MaKhoaHoc: maKhoaHoc },
    });
    return typeof response.data === 'string' ? response.data : 'Xóa khóa học thành công!';
  },

  async uploadHinhAnhKhoaHoc(file: File, tenKhoaHoc: string): Promise<unknown> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tenKhoaHoc', tenKhoaHoc);
    const response = await httpClient.post(
      '/api/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc',
      formData
    );
    return response.data;
  },

  async layDanhSachNguoiDungChuaGhiDanh(maKhoaHoc: string): Promise<HocVienGhiDanhItem[]> {
    const response = await httpClient.post<HocVienGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh',
      { maKhoaHoc }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async layDanhSachHocVienKhoaHoc(maKhoaHoc: string): Promise<HocVienGhiDanhItem[]> {
    const response = await httpClient.post<HocVienGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachHocVienKhoaHoc',
      { maKhoaHoc }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async layDanhSachHocVienChoXetDuyet(maKhoaHoc: string): Promise<HocVienGhiDanhItem[]> {
    const response = await httpClient.post<HocVienGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachHocVienChoXetDuyet',
      { maKhoaHoc }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async ghiDanhKhoaHoc(payload: GhiDanhPayload): Promise<string> {
    const response = await httpClient.post<string>('/api/QuanLyKhoaHoc/GhiDanhKhoaHoc', payload);
    return typeof response.data === 'string' ? response.data : 'Ghi danh thành công!';
  },

  async layDanhSachKhoaHocChuaGhiDanh(taiKhoan: string): Promise<KhoaHocGhiDanhItem[]> {
    const response = await httpClient.post<KhoaHocGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachKhoaHocChuaGhiDanh',
      null,
      { params: { TaiKhoan: taiKhoan } }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async layDanhSachKhoaHocDaXetDuyet(taiKhoan: string): Promise<KhoaHocGhiDanhItem[]> {
    const response = await httpClient.post<KhoaHocGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachKhoaHocDaXetDuyet',
      { taiKhoan }
    );
    return Array.isArray(response.data) ? response.data : [];
  },

  async layDanhSachKhoaHocChoXetDuyet(taiKhoan: string): Promise<KhoaHocGhiDanhItem[]> {
    const response = await httpClient.post<KhoaHocGhiDanhItem[]>(
      '/api/QuanLyNguoiDung/LayDanhSachKhoaHocChoXetDuyet',
      { taiKhoan }
    );
    return Array.isArray(response.data) ? response.data : [];
  },
};
