import {
  constantTimeEqual,
  createSessionToken,
  getAdminSecrets,
  isSameOriginRequest,
  readJsonBody,
  sendJson,
  setAdminCookie,
} from '../../lib/adminAuth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Metode tidak diizinkan.' });
  }
  if (!isSameOriginRequest(req)) return sendJson(res, 403, { error: 'Permintaan tidak diizinkan.' });

  const secrets = getAdminSecrets();
  if (!secrets) {
    return sendJson(res, 503, {
      error: 'Admin belum dikonfigurasi. Atur ADMIN_PASSWORD (minimal 16 karakter) dan ADMIN_SESSION_SECRET (minimal 32 karakter) di Vercel.',
    });
  }

  const body = readJsonBody(req);
  if (!body || typeof body.password !== 'string' || body.password.length > 1024) {
    return sendJson(res, 400, { error: 'Masukkan password admin yang valid.' });
  }
  if (!constantTimeEqual(body.password, secrets.password)) {
    return sendJson(res, 401, { error: 'Password admin salah.' });
  }

  setAdminCookie(req, res, createSessionToken(secrets.sessionSecret));
  return sendJson(res, 200, { ok: true });
}
