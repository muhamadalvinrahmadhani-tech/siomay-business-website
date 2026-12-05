export const APP_CONFIG = {
  apiUrl: (import.meta.env.VITE_APPS_SCRIPT_URL || '').trim(),
  businessNameFallback: 'Bisnis Siomay',
};

export const hasApiConfiguration = Boolean(APP_CONFIG.apiUrl);
