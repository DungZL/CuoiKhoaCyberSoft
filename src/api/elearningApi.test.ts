import { beforeEach, describe, expect, it, vi } from 'vitest';
import { elearningApi } from './elearningApi';
import { httpClient } from './httpClient';

describe('elearningApi', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('does not expose unused dead pagination methods', () => {
    const apiRecord = elearningApi as Record<string, unknown>;
    expect(apiRecord.layDanhSachKhoaHocPhanTrang).toBeUndefined();
    expect(apiRecord.layDanhSachNguoiDungPhanTrang).toBeUndefined();
  });

  it('sends only MaKhoaHoc query parameter when deleting a course', async () => {
    const deleteSpy = vi
      .spyOn(httpClient, 'delete')
      .mockResolvedValue({ data: 'Xóa thành công' });

    await elearningApi.xoaKhoaHoc('REACT_01');

    expect(deleteSpy).toHaveBeenCalledWith('/api/QuanLyKhoaHoc/XoaKhoaHoc', {
      params: { MaKhoaHoc: 'REACT_01' },
    });
  });

  it('uploads course image using FormData without overriding multipart Content-Type', async () => {
    const postSpy = vi
      .spyOn(httpClient, 'post')
      .mockResolvedValue({ data: 'Upload ok' });
    const file = new File(['abc'], 'react.png', { type: 'image/png' });

    await elearningApi.uploadHinhAnhKhoaHoc(file, 'Khóa học React');

    expect(postSpy).toHaveBeenCalledTimes(1);
    const [url, body, config] = postSpy.mock.calls[0];
    expect(url).toBe('/api/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc');
    expect(body).toBeInstanceOf(FormData);
    expect((body as FormData).get('tenKhoaHoc')).toBe('Khóa học React');
    expect((body as FormData).get('file')).toBe(file);
    expect(config).toBeUndefined();
  });

  it('sends clean Swagger payloads for enrollment endpoints', async () => {
    const postSpy = vi.spyOn(httpClient, 'post').mockResolvedValue({ data: [] });

    await elearningApi.layDanhSachKhoaHocChuaGhiDanh('hocvien1');
    expect(postSpy).toHaveBeenLastCalledWith(
      '/api/QuanLyNguoiDung/LayDanhSachKhoaHocChuaGhiDanh',
      null,
      { params: { TaiKhoan: 'hocvien1' } }
    );

    await elearningApi.layDanhSachNguoiDungChuaGhiDanh('KH01');
    expect(postSpy).toHaveBeenLastCalledWith(
      '/api/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh',
      { maKhoaHoc: 'KH01' }
    );
  });
});
