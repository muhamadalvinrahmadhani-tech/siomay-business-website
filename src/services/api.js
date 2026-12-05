import { APP_CONFIG } from '../config/config';

const API_TIMEOUT_MS = 12000;
const SAVE_CONFIRMATION_TIMEOUT_MS = 25000;

function requireApiUrl() {
  if (!APP_CONFIG.apiUrl) {
    throw new Error('Website belum terhubung ke Google Apps Script. Isi VITE_APPS_SCRIPT_URL pada file .env.local.');
  }
  return APP_CONFIG.apiUrl;
}

function jsonp(action, params = {}) {
  const endpoint = requireApiUrl();

  return new Promise((resolve, reject) => {
    const callbackName = `__siomay_jsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const url = new URL(endpoint);

    url.searchParams.set('action', action);
    url.searchParams.set('callback', callbackName);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    });

    const cleanup = () => {
      window.clearTimeout(timer);
      delete window[callbackName];
      script.remove();
    };

    const timer = window.setTimeout(() => {
      cleanup();
      reject(new Error('Server tidak merespons. Periksa URL Apps Script dan koneksi internet.'));
    }, API_TIMEOUT_MS);

    window[callbackName] = (data) => {
      cleanup();
      if (!data?.ok) {
        reject(new Error(data?.message || 'Permintaan ke server gagal.'));
        return;
      }
      resolve(data);
    };

    script.async = true;
    script.src = url.toString();
    script.onerror = () => {
      cleanup();
      reject(new Error('Tidak dapat menghubungi Google Apps Script. Pastikan deployment Web App sudah benar.'));
    };
    document.head.appendChild(script);
  });
}

function submitThroughHiddenForm(payload) {
  const endpoint = requireApiUrl();
  const targetName = `siomay_submit_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const iframe = document.createElement('iframe');
  const form = document.createElement('form');
  const input = document.createElement('input');

  iframe.name = targetName;
  iframe.title = 'Pengiriman ulasan';
  iframe.style.display = 'none';

  form.method = 'POST';
  form.action = endpoint;
  form.target = targetName;
  form.style.display = 'none';

  input.type = 'hidden';
  input.name = 'payload';
  input.value = JSON.stringify(payload);
  form.appendChild(input);

  document.body.append(iframe, form);
  form.submit();
  form.remove();

  // Iframe sengaja dipakai untuk mengirim form lintas-origin. Keberhasilan tidak
  // disimpulkan dari event iframe; status penyimpanan dikonfirmasi lewat JSONP.
  window.setTimeout(() => iframe.remove(), 60000);
}

const pause = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

export async function getWebsiteData() {
  return jsonp('bootstrap');
}

export async function submitReview({ customerName, rating, comment, website = '' }) {
  const requestId = globalThis.crypto?.randomUUID?.()
    || `review-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

  submitThroughHiddenForm({
    action: 'submitReview',
    request_id: requestId,
    customer_name: customerName.trim(),
    rating: Number(rating),
    comment: comment.trim(),
    website,
  });

  const startedAt = Date.now();
  let lastError = null;

  while (Date.now() - startedAt < SAVE_CONFIRMATION_TIMEOUT_MS) {
    try {
      const status = await jsonp('reviewStatus', { request_id: requestId });
      if (status.status === 'saved') return status;
      if (status.status === 'rejected') {
        throw new Error(status.message || 'Ulasan tidak dapat disimpan. Periksa kembali data yang dikirim.');
      }
    } catch (error) {
      lastError = error;
    }
    await pause(1200);
  }

  throw new Error(
    lastError?.message
      ? `Konfirmasi penyimpanan belum diterima. ${lastError.message}`
      : 'Waktu konfirmasi habis. Periksa Google Spreadsheet sebelum mencoba mengirim ulang.',
  );
}

export function trackGoogleMapsClick(reviewId) {
  if (!APP_CONFIG.apiUrl || !reviewId) return Promise.resolve();
  return jsonp('trackMapsClick', { review_id: reviewId }).catch(() => undefined);
}
