/**
 * Application constants
 */

export const APP_NAME = 'Lanus';
export const APP_DESCRIPTION = 'A modern web application built with Next.js and React';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROJECTS: '/dashboard/projects',
  SETTINGS: '/dashboard/settings',
};

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};
