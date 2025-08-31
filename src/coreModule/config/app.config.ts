export const APP_CONFIG = {
  name: 'ModularApp',
  version: '1.0.0',
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
    timeout: 10000,
  },
  storage: {
    prefix: 'modular_app_',
  },
  routes: {
    landing: '/',
    loginEmail: '/login/email',
    loginPassword: '/login/password',
    dashboardA: '/dashboard-a',
    dashboardB: '/dashboard-b',
    error: '/error',
    notFound: '/404',
  },
} as const;
