import { describe, expect, it } from 'vitest';
import {
  isValidDdMmYyyy,
  validateAuthForm,
  validateCourseForm,
  validateProfileForm,
  validateUserForm,
} from './validators';

describe('validators', () => {
  it('validates real calendar dates in dd/MM/yyyy format', () => {
    expect(isValidDdMmYyyy('15/12/2026')).toBe(true);
    expect(isValidDdMmYyyy('29/02/2024')).toBe(true);
    expect(isValidDdMmYyyy('29/02/2026')).toBe(false);
    expect(isValidDdMmYyyy('31/02/2026')).toBe(false);
    expect(isValidDdMmYyyy('2026-12-15')).toBe(false);
    expect(isValidDdMmYyyy('')).toBe(false);
  });

  it('validates login and register forms accurately', () => {
    const loginErr = validateAuthForm({ taiKhoan: 'a b', matKhau: '123' }, 'login');
    expect(loginErr.taiKhoan).toBeTruthy();
    expect(loginErr.matKhau).toBeTruthy();

    const regErr = validateAuthForm(
      {
        taiKhoan: 'hocvien01',
        matKhau: '123456',
        nhapLaiMatKhau: '654321',
        hoTen: '',
        email: 'sai-email',
        soDT: '123',
      },
      'register'
    );
    expect(regErr.nhapLaiMatKhau).toBeTruthy();
    expect(regErr.hoTen).toBeTruthy();
    expect(regErr.email).toBeTruthy();
    expect(regErr.soDT).toBeTruthy();
  });

  it('validates profile and admin user forms', () => {
    const profileErr = validateProfileForm({
      hoTen: 'Nguyễn Hoàng Liêm',
      email: 'khong-hop-le',
      soDT: '0909',
      matKhau: '12',
    });
    expect(profileErr.email).toBeTruthy();
    expect(profileErr.soDT).toBeTruthy();
    expect(profileErr.matKhau).toBeTruthy();

    const userValid = validateUserForm({
      taiKhoan: 'giaovu01',
      matKhau: '123456',
      hoTen: 'Thái Thành Hưng',
      email: 'hung@cybersoft.edu.vn',
      soDT: '0909123456',
    });
    expect(Object.keys(userValid)).toHaveLength(0);
  });

  it('requires real file upload on new course and valid dd/MM/yyyy date', () => {
    const createErr = validateCourseForm({
      maKhoaHoc: 'FE_01',
      tenKhoaHoc: 'Lập trình giao diện hiện đại',
      ngayTao: '2026-12-15',
      moTa: '<p><br></p>',
      isEditing: false,
      hasImageFile: false,
      danhGia: 6,
      luotXem: -5,
    });
    expect(createErr.ngayTao).toBeTruthy();
    expect(createErr.moTa).toBeTruthy();
    expect(createErr.hinhAnh).toBeTruthy();
    expect(createErr.danhGia).toBeTruthy();
    expect(createErr.luotXem).toBeTruthy();

    const editOk = validateCourseForm({
      maKhoaHoc: 'FE_01',
      tenKhoaHoc: 'Lập trình giao diện hiện đại',
      ngayTao: '15/12/2026',
      moTa: '<p>Nội dung <strong>chuyên sâu</strong></p>',
      isEditing: true,
      hasImageFile: false,
      danhGia: 5,
      luotXem: 120,
    });
    expect(Object.keys(editOk)).toHaveLength(0);
  });
});
