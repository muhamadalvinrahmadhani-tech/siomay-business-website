import {
  getAdminSecrets,
  isAdminAuthenticated,
  isSameOriginRequest,
  readJsonBody,
  sendJson,
} from '../../lib/adminAuth.js';

const FIELD_LIMITS = {
  business_name: 120,
  logo_url: 2048,
  business_description: 2000,
  business_story: 4000,
  address: 600,
  phone: 80,
  opening_hours: 1000,
  maps_url: 2048,
  maps_review_url: 2048,
  hero_image_url: 2048,
};
const URL_FIELDS = new Set(['logo_url', 'maps_url', 'maps_review_url', 'hero_image_url']);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Metode tidak diizinkan.' });
  }
  if (!isSameOriginRequest(req)) return sendJson(res, 403, { error: 'Permintaan tidak diizinkan.' });

  const secrets = getAdminSecrets();
  if (!secrets) {
    return sendJson(res, 503, { error: 'Admin belum dikonfigurasi di Vercel.' });
  }
  if (!isAdminAuthenticated(req, secrets)) {
    return sendJson(res, 401, { error: 'Sesi admin berakhir. Silakan login kembali.' });
  }

  const body = readJsonBody(req);
  const validation = validateBusinessInfo(body && body.business);
  if (!validation.ok) return sendJson(res, 400, { error: validation.error });

  const scriptUrl = String(process.env.VITE_APPS_SCRIPT_URL || '').trim();
  const adminKey = process.env.APPS_SCRIPT_ADMIN_KEY || '';
  if (!scriptUrl || adminKey.length < 32) {
    return sendJson(res, 503, {
      error: 'Koneksi admin belum dikonfigurasi. Atur VITE_APPS_SCRIPT_URL dan APPS_SCRIPT_ADMIN_KEY (minimal 32 karakter) di Vercel.',
    });
  }

  let endpoint;
  try {
    endpoint = new URL(scriptUrl);
  } catch {
    return sendJson(res, 503, { error: 'URL Google Apps Script di Vercel tidak valid.' });
  }
  if (endpoint.protocol !== 'https:' || endpoint.hostname !== 'script.google.com') {
    return sendJson(res, 503, { error: 'URL Google Apps Script harus menggunakan domain resmi script.google.com.' });
  }

  try {
    const payload = {
      action: 'adminUpdateBusiness',
      admin_key: adminKey,
      business: validation.business,
    };
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams({ payload: JSON.stringify(payload) }),
      signal: AbortSignal.timeout(15000),
    });
    const responseText = await upstream.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      console.error('Apps Script admin endpoint returned a non-JSON response.');
      return sendJson(res, 502, { error: 'Respons Google Apps Script tidak valid.' });
    }

    if (!upstream.ok || !result.ok) {
      console.error('Apps Script admin update failed:', result.message || upstream.status);
      return sendJson(res, 502, { error: result.message || 'Google Apps Script gagal menyimpan perubahan.' });
    }
    return sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error('Apps Script admin update request failed:', error.message);
    return sendJson(res, 502, { error: 'Tidak dapat menghubungi Google Apps Script. Coba lagi.' });
  }
}

function validateBusinessInfo(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Data informasi bisnis tidak valid.' };
  }

  const business = {};
  for (const [field, maxLength] of Object.entries(FIELD_LIMITS)) {
    if (!Object.prototype.hasOwnProperty.call(input, field)) continue;
    if (typeof input[field] !== 'string') {
      return { ok: false, error: `Kolom ${field} harus berupa teks.` };
    }

    const value = input[field]
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim();
    if (value.length > maxLength) {
      return { ok: false, error: `Kolom ${field} maksimal ${maxLength} karakter.` };
    }
    if (URL_FIELDS.has(field) && value && !/^https:\/\//i.test(value)) {
      return { ok: false, error: `Kolom ${field} harus berupa URL HTTPS.` };
    }
    business[field] = value;
  }

  if (!Object.keys(business).length) {
    return { ok: false, error: 'Tidak ada informasi bisnis untuk disimpan.' };
  }
  return { ok: true, business };
}
