import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_SESSION_TTL_SECONDS = 60 * 60;
const ADMIN_COOKIE_NAME = 'siomay_admin';

export function getAdminSecrets() {
  const password = process.env.ADMIN_PASSWORD || '';
  const sessionSecret = process.env.ADMIN_SESSION_SECRET || '';

  if (password.length < 16 || sessionSecret.length < 32) return null;
  return { password, sessionSecret };
}

export function constantTimeEqual(left, right) {
  const leftHash = createHash('sha256').update(String(left)).digest();
  const rightHash = createHash('sha256').update(String(right)).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function createSessionToken(secret, now = Date.now()) {
  const payload = Buffer.from(JSON.stringify({
    expiresAt: Math.floor(now / 1000) + ADMIN_SESSION_TTL_SECONDS,
  })).toString('base64url');
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifySessionToken(token, secret, now = Date.now()) {
  if (typeof token !== 'string') return false;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra !== undefined) return false;

  const expectedSignature = createHmac('sha256', secret).update(payload).digest('base64url');
  if (!constantTimeEqual(signature, expectedSignature)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Number.isInteger(data.expiresAt) && data.expiresAt > Math.floor(now / 1000);
  } catch {
    return false;
  }
}

function getCookie(req, name) {
  const cookieHeader = String(req.headers.cookie || '');
  const cookie = cookieHeader.split(';').map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  if (!cookie) return '';
  try {
    return decodeURIComponent(cookie.slice(name.length + 1));
  } catch {
    return '';
  }
}

export function isAdminAuthenticated(req, secrets) {
  return verifySessionToken(getCookie(req, ADMIN_COOKIE_NAME), secrets.sessionSecret);
}

export function setAdminCookie(req, res, token) {
  const secure = req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
  const cookie = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/api/admin',
    `Max-Age=${ADMIN_SESSION_TTL_SECONDS}`,
  ];
  if (secure) cookie.push('Secure');
  res.setHeader('Set-Cookie', cookie.join('; '));
}

export function clearAdminCookie(req, res) {
  const secure = req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
  const cookie = [
    `${ADMIN_COOKIE_NAME}=`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/api/admin',
    'Max-Age=0',
    'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
  ];
  if (secure) cookie.push('Secure');
  res.setHeader('Set-Cookie', cookie.join('; '));
}

export function isSameOriginRequest(req) {
  const origin = req.headers.origin;
  const requestHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0].trim();
  if (!origin || !requestHost) return false;

  try {
    return new URL(origin).host.toLowerCase() === requestHost.toLowerCase();
  } catch {
    return false;
  }
}

export function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) return req.body;
  if (typeof req.body !== 'string') return null;

  try {
    const body = JSON.parse(req.body);
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

export function sendJson(res, status, payload) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  return res.status(status).json(payload);
}
