import {
  clearAdminCookie,
  isSameOriginRequest,
  sendJson,
} from '../../lib/adminAuth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Metode tidak diizinkan.' });
  }
  if (!isSameOriginRequest(req)) return sendJson(res, 403, { error: 'Permintaan tidak diizinkan.' });

  clearAdminCookie(req, res);
  return sendJson(res, 200, { ok: true });
}
