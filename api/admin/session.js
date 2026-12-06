import {
  getAdminSecrets,
  isAdminAuthenticated,
  sendJson,
} from '../../lib/adminAuth.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Metode tidak diizinkan.' });
  }

  const secrets = getAdminSecrets();
  if (!secrets) {
    return sendJson(res, 503, {
      error: 'Admin belum dikonfigurasi. Atur ADMIN_PASSWORD dan ADMIN_SESSION_SECRET di Vercel.',
    });
  }
  return sendJson(res, 200, { authenticated: isAdminAuthenticated(req, secrets) });
}
