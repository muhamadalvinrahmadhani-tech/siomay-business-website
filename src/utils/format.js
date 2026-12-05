export function formatRupiah(value) {
  if (value === null || value === undefined || value === '') return '';
  const number = Number(String(value).replace(/[^0-9.-]/g, ''));
  if (!Number.isFinite(number)) return String(value);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(number);
}

export function formatReviewDate(value) {
  if (!value) return 'Tanggal tidak tersedia';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(parsed);
}

export function getMapsDirectionsUrl(business) {
  if (business?.maps_url) return business.maps_url;
  if (business?.address) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.address)}`;
  }
  return '';
}

export function getMapsEmbedUrl(business) {
  if (!business?.address) return '';
  return `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`;
}
