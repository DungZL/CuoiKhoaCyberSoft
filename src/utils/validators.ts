import { stripHtmlTags } from './courseHelpers';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+]{8,15}$/;
const DD_MM_YYYY_REGEX = /^(\d{2})\/(\d{2})\/(\d{4})$/;

export function isValidDdMmYyyy(value: string): boolean {
  const match = DD_MM_YYYY_REGEX.exec(value.trim());
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
    return false;
  }
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export interface AuthFormInput {
  taiKhoan: string;
  matKhau: string;
  nhapLaiMatKhau?: string;
  hoTen?: string;
  email?: string;
  soDT?: string;
}

export function validateAuthForm(
  input: AuthFormInput,
  mode: 'login' | 'register'
): Record<string, string> {
  const errors: Record<string, string> = {};
  const taiKhoan = input.taiKhoan.trim();

  if (!taiKhoan) {
    errors.taiKhoan = 'Tài khoản không được để trống.';
  } else if (taiKhoan.length < 2) {
    errors.taiKhoan = 'Tài khoản phải có ít nhất 2 ký tự.';
  } else if (/\s/.test(taiKhoan)) {
    errors.taiKhoan = 'Tài khoản không được chứa khoảng trắng.';
  }

  if (!input.matKhau) {
    errors.matKhau = 'Mật khẩu không được để trống.';
  } else if (input.matKhau.length < 4) {
    errors.matKhau = 'Mật khẩu phải từ 4 ký tự trở lên.';
  }

  if (mode === 'register') {
    if (input.nhapLaiMatKhau !== input.matKhau) {
      errors.nhapLaiMatKhau = 'Mật khẩu nhập lại không khớp.';
    }
    if (!input.hoTen?.trim()) {
      errors.hoTen = 'Họ tên không được để trống.';
    }
    if (!input.email?.trim()) {
      errors.email = 'Email không được để trống.';
    } else if (!EMAIL_REGEX.test(input.email.trim())) {
      errors.email = 'Định dạng thư điện tử không hợp lệ.';
    }
    if (!input.soDT?.trim()) {
      errors.soDT = 'Số điện thoại không được để trống.';
    } else if (!PHONE_REGEX.test(input.soDT.trim())) {
      errors.soDT = 'Số điện thoại phải từ 8 đến 15 chữ số.';
    }
  }

  return errors;
}

export interface ProfileFormInput {
  hoTen: string;
  email: string;
  soDT: string;
  matKhau: string;
}

export function validateProfileForm(input: ProfileFormInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.hoTen.trim()) {
    errors.hoTen = 'Họ tên không được để trống.';
  }
  if (!input.email.trim()) {
    errors.email = 'Email không được để trống.';
  } else if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Định dạng thư điện tử không hợp lệ.';
  }
  if (!input.soDT.trim()) {
    errors.soDT = 'Số điện thoại không được để trống.';
  } else if (!PHONE_REGEX.test(input.soDT.trim())) {
    errors.soDT = 'Số điện thoại phải từ 8 đến 15 chữ số.';
  }
  if (!input.matKhau.trim()) {
    errors.matKhau = 'Mật khẩu không được để trống.';
  } else if (input.matKhau.trim().length < 4) {
    errors.matKhau = 'Mật khẩu phải từ 4 ký tự trở lên.';
  }

  return errors;
}

export interface UserFormInput extends ProfileFormInput {
  taiKhoan: string;
}

export function validateUserForm(input: UserFormInput): Record<string, string> {
  const errors = validateProfileForm(input);
  const taiKhoan = input.taiKhoan.trim();

  if (!taiKhoan) {
    errors.taiKhoan = 'Tài khoản không được để trống.';
  } else if (taiKhoan.length < 2) {
    errors.taiKhoan = 'Tài khoản phải có ít nhất 2 ký tự.';
  } else if (/\s/.test(taiKhoan)) {
    errors.taiKhoan = 'Tài khoản không được chứa khoảng trắng.';
  }

  return errors;
}

export interface CourseFormInput {
  maKhoaHoc: string;
  tenKhoaHoc: string;
  ngayTao: string;
  moTa: string;
  isEditing: boolean;
  hasImageFile: boolean;
  danhGia: number;
  luotXem: number;
}

export function validateCourseForm(input: CourseFormInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.maKhoaHoc.trim()) {
    errors.maKhoaHoc = 'Mã khóa học không được để trống.';
  } else if (/\s/.test(input.maKhoaHoc.trim())) {
    errors.maKhoaHoc = 'Mã khóa học không được chứa khoảng trắng.';
  }

  if (!input.tenKhoaHoc.trim()) {
    errors.tenKhoaHoc = 'Tên khóa học không được để trống.';
  }

  if (!isValidDdMmYyyy(input.ngayTao)) {
    errors.ngayTao = 'Ngày tạo phải đúng định dạng ngày/tháng/năm (dd/MM/yyyy).';
  }

  if (!stripHtmlTags(input.moTa)) {
    errors.moTa = 'Mô tả khóa học không được để trống.';
  }

  if (!input.isEditing && !input.hasImageFile) {
    errors.hinhAnh = 'Vui lòng chọn tệp hình ảnh khóa học (.jpg, .png, .jpeg).';
  }

  if (Number.isNaN(input.danhGia) || input.danhGia < 0 || input.danhGia > 5) {
    errors.danhGia = 'Đánh giá phải nằm trong khoảng từ 0 đến 5.';
  }

  if (Number.isNaN(input.luotXem) || input.luotXem < 0) {
    errors.luotXem = 'Lượt xem không được là số âm.';
  }

  return errors;
}
