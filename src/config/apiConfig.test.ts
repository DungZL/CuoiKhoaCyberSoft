import { beforeEach, describe, expect, it } from 'vitest';
import * as apiConfig from './apiConfig';

const EXPECTED_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgNTciLCJIZXRIYW5TdHJpbmciOiIwNC8wNi8yMDI3IiwiSGV0SGFuVGltZSI6IjE4MTIwNjcyMDAwMDAiLCJuYmYiOjE3OTMyOTMyMDAsImV4cCI6MTgxMjIxNDgwMH0.pnlxPa-_q4DPfjjW8P8qglOt9nJkphDXIrcpMDj7Gqo';

describe('apiConfig', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('uses elearningnew and real TokenCybersoft by default', () => {
    expect(apiConfig.DEFAULT_SERVER_CONFIG.baseUrl).toBe(
      'https://elearningnew.cybersoft.edu.vn'
    );
    expect(apiConfig.DEFAULT_TOKEN_CYBERSOFT).toBe(EXPECTED_TOKEN);
    expect(apiConfig.DEFAULT_SERVER_CONFIG.tokenCybersoft).toBe(EXPECTED_TOKEN);
    expect(apiConfig.PRESET_SERVERS[0].id).toBe('elearningnew');
  });

  it('exports verified DEMO_GV_ACCOUNT, DEMO_HV_ACCOUNT and CUSTOM_CATEGORIES storage key', () => {
    const mod = apiConfig as Record<string, unknown>;
    expect(mod.DEMO_GV_ACCOUNT).toEqual({
      taiKhoan: 'bonnamsau',
      matKhau: 'bonnamsau',
    });
    expect(mod.DEMO_HV_ACCOUNT).toEqual({
      taiKhoan: 'hocvien_cybersoft_demo',
      matKhau: 'Cybersoft@123',
    });
    expect((apiConfig.STORAGE_KEYS as Record<string, string>).CUSTOM_CATEGORIES).toBe(
      'cybersoft_elearning_custom_categories'
    );
  });

  it('auto-migrates stale demo token stored in localStorage', () => {
    localStorage.setItem(
      apiConfig.STORAGE_KEYS.SERVER_CONFIG,
      JSON.stringify({
        baseUrl: 'https://elearning0706.cybersoft.edu.vn',
        maNhom: 'GP02',
        tokenCybersoft: 'eyJ.old.demo_token_cybersoft',
        hideGibberishCourses: false,
      })
    );

    const cfg = apiConfig.getServerConfig();
    expect(cfg.tokenCybersoft).toBe(EXPECTED_TOKEN);
    expect(cfg.baseUrl).toBe('https://elearningnew.cybersoft.edu.vn');
    expect(cfg.maNhom).toBe('GP02');
    expect(cfg.hideGibberishCourses).toBe(false);
  });

  it('always upgrades legacy elearning0706 stored in localStorage to recommended elearningnew', () => {
    localStorage.setItem(
      apiConfig.STORAGE_KEYS.SERVER_CONFIG,
      JSON.stringify({
        baseUrl: 'https://elearning0706.cybersoft.edu.vn',
        maNhom: 'GP01',
        tokenCybersoft: EXPECTED_TOKEN,
        hideGibberishCourses: true,
      })
    );

    const cfg = apiConfig.getServerConfig();
    expect(cfg.baseUrl).toBe('https://elearningnew.cybersoft.edu.vn');
    expect(cfg.tokenCybersoft).toBe(EXPECTED_TOKEN);
  });

  it('preserves user custom server url and custom non-demo token', () => {
    localStorage.setItem(
      apiConfig.STORAGE_KEYS.SERVER_CONFIG,
      JSON.stringify({
        baseUrl: 'https://custom.example.com',
        maNhom: 'GP05',
        tokenCybersoft: 'custom-valid-token',
        hideGibberishCourses: true,
      })
    );

    const cfg = apiConfig.getServerConfig();
    expect(cfg.baseUrl).toBe('https://custom.example.com');
    expect(cfg.tokenCybersoft).toBe('custom-valid-token');
    expect(cfg.maNhom).toBe('GP05');
  });
});
