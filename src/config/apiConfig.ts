export interface ServerConfig {
  baseUrl: string;
  maNhom: string;
  tokenCybersoft: string;
  hideGibberishCourses: boolean;
}

export const STORAGE_KEYS = {
  USER_SESSION: 'cybersoft_elearning_user',
  ACCESS_TOKEN: 'cybersoft_elearning_token',
  SERVER_CONFIG: 'cybersoft_elearning_server_config',
  SYLLABUS_STORE: 'cybersoft_elearning_syllabus',
  LESSON_PROGRESS: 'cybersoft_elearning_lesson_progress',
  BOOKMARKS: 'cybersoft_elearning_bookmarks',
  THEME: 'cybersoft_elearning_theme',
  CUSTOM_CATEGORIES: 'cybersoft_elearning_custom_categories',
} as const;

export const DEFAULT_TOKEN_CYBERSOFT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgNTciLCJIZXRIYW5TdHJpbmciOiIwNC8wNi8yMDI3IiwiSGV0SGFuVGltZSI6IjE4MTIwNjcyMDAwMDAiLCJuYmYiOjE3OTMyOTMyMDAsImV4cCI6MTgxMjIxNDgwMH0.pnlxPa-_q4DPfjjW8P8qglOt9nJkphDXIrcpMDj7Gqo';

export const DEMO_GV_ACCOUNT = {
  taiKhoan: 'bonnamsau',
  matKhau: 'bonnamsau',
} as const;

export const DEMO_HV_ACCOUNT = {
  taiKhoan: 'hocvien_cybersoft_demo',
  matKhau: 'Cybersoft@123',
} as const;

const LEGACY_DEMO_TOKEN_MARKER = 'demo_token_cybersoft';
const LEGACY_DEFAULT_SERVER = 'https://elearning0706.cybersoft.edu.vn';

export const PRESET_SERVERS = [
  {
    id: 'elearningnew',
    label: 'Máy chủ Cybersoft chính thức',
    url: 'https://elearningnew.cybersoft.edu.vn',
  },
] as const;

export const MA_NHOM_LIST = [
  'GP01',
  'GP02',
  'GP03',
  'GP04',
  'GP05',
  'GP06',
  'GP07',
  'GP08',
  'GP09',
  'GP10',
  'GP11',
  'GP12',
  'GP13',
  'GP14',
  'GP15',
] as const;

export const DEFAULT_SERVER_CONFIG: ServerConfig = {
  baseUrl: 'https://elearningnew.cybersoft.edu.vn',
  maNhom: 'GP01',
  tokenCybersoft: DEFAULT_TOKEN_CYBERSOFT,
  hideGibberishCourses: true,
};

export function getServerConfig(): ServerConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SERVER_CONFIG);
    if (!raw) return DEFAULT_SERVER_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ServerConfig>;
    const hasLegacyToken =
      typeof parsed.tokenCybersoft === 'string' &&
      parsed.tokenCybersoft.includes(LEGACY_DEMO_TOKEN_MARKER);
    const hasLegacyServer =
      typeof parsed.baseUrl === 'string' &&
      parsed.baseUrl.replace(/\/+$/, '') === LEGACY_DEFAULT_SERVER;

    const baseUrl =
      !parsed.baseUrl || hasLegacyServer || hasLegacyToken
        ? DEFAULT_SERVER_CONFIG.baseUrl
        : parsed.baseUrl;

    const tokenCybersoft =
      !parsed.tokenCybersoft || hasLegacyToken
        ? DEFAULT_SERVER_CONFIG.tokenCybersoft
        : parsed.tokenCybersoft;

    const resolved: ServerConfig = {
      baseUrl,
      maNhom: parsed.maNhom || DEFAULT_SERVER_CONFIG.maNhom,
      tokenCybersoft,
      hideGibberishCourses:
        typeof parsed.hideGibberishCourses === 'boolean'
          ? parsed.hideGibberishCourses
          : DEFAULT_SERVER_CONFIG.hideGibberishCourses,
    };

    if (hasLegacyToken || hasLegacyServer) {
      localStorage.setItem(STORAGE_KEYS.SERVER_CONFIG, JSON.stringify(resolved));
    }

    return resolved;
  } catch {
    return DEFAULT_SERVER_CONFIG;
  }
}

export function saveServerConfig(config: Partial<ServerConfig>): ServerConfig {
  const updated: ServerConfig = {
    ...getServerConfig(),
    ...config,
  };
  localStorage.setItem(STORAGE_KEYS.SERVER_CONFIG, JSON.stringify(updated));
  return updated;
}
