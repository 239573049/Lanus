/**
 * Application Routes
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  DASHBOARD: '/(dashboard)',
  PROJECTS: '/(dashboard)/projects',
  SETTINGS: '/(dashboard)/settings',
} as const;

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
  },
  CHAT: {
    SEND: '/chat/send',
    GET_MESSAGES: '/chat/messages',
    DELETE_MESSAGE: '/chat/messages/:id',
  },
  PROJECTS: {
    LIST: '/projects',
    CREATE: '/projects',
    GET: '/projects/:id',
    UPDATE: '/projects/:id',
    DELETE: '/projects/:id',
  },
} as const;

/**
 * Theme Configuration
 */
export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const;

/**
 * Pagination
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;
