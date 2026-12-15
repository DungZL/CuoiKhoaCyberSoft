import { beforeEach, describe, expect, it } from 'vitest';
import * as appCtx from './AppContext';
import { STORAGE_KEYS } from '../config/apiConfig';
import { DanhMucKhoaHoc, UserSession } from '../types/elearning';

describe('AppContext helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  it('strips plaintext matKhau before storing UserSession', () => {
    const fn = (appCtx as Record<string, unknown>).stripSensitiveUserFields as
      | ((s: UserSession) => UserSession)
      | undefined;
    expect(fn).toBeTypeOf('function');

    const cleaned = fn!({
      taiKhoan: 'bonnamsau',
      hoTen: 'Giáo Vụ',
      email: 'gv@cybersoft.edu.vn',
      soDT: '0909123456',
      maNhom: 'GP01',
      maLoaiNguoiDung: 'GV',
      accessToken: 'jwt-token',
      matKhau: 'secret123',
    });

    expect(cleaned.matKhau).toBeUndefined();
    expect(cleaned.accessToken).toBe('jwt-token');
    expect(cleaned.taiKhoan).toBe('bonnamsau');
  });

  it('scopes bookmark storage key by account name', () => {
    const fn = (appCtx as Record<string, unknown>).getBookmarksStorageKey as
      | ((taiKhoan?: string) => string)
      | undefined;
    expect(fn).toBeTypeOf('function');
    expect(fn!('userA')).not.toBe(fn!('userB'));
    expect(fn!(undefined)).toContain('guest');
  });

  it('merges system and custom categories without duplicate codes', () => {
    const fn = (appCtx as Record<string, unknown>).mergeCategories as
      | ((sys: DanhMucKhoaHoc[], custom: DanhMucKhoaHoc[]) => DanhMucKhoaHoc[])
      | undefined;
    expect(fn).toBeTypeOf('function');

    const merged = fn!(
      [{ maDanhMuc: 'FrontEnd', tenDanhMuc: 'Lập trình giao diện' }],
      [
        { maDanhMuc: 'frontend', tenDanhMuc: 'Trùng mã' },
        { maDanhMuc: 'AI', tenDanhMuc: 'Trí tuệ nhân tạo' },
      ]
    );

    expect(merged).toHaveLength(2);
    expect(merged[1].maDanhMuc).toBe('AI');
  });

  it('scrubs legacy matKhau from localStorage immediately when loading stored user', () => {
    localStorage.setItem(
      STORAGE_KEYS.USER_SESSION,
      JSON.stringify({
        taiKhoan: 'bonnamsau',
        hoTen: 'Giáo Vụ',
        email: 'gv@cybersoft.edu.vn',
        soDT: '0909123456',
        maNhom: 'GP01',
        maLoaiNguoiDung: 'GV',
        accessToken: 'jwt-token',
        matKhau: 'leaked-password',
      })
    );

    const loader = (appCtx as Record<string, unknown>).loadStoredUser as
      | (() => UserSession | null)
      | undefined;
    expect(loader).toBeTypeOf('function');
    const loaded = loader!();
    expect(loaded?.matKhau).toBeUndefined();

    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_SESSION) || '{}');
    expect(persisted.matKhau).toBeUndefined();
  });
});
