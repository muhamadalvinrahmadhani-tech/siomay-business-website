import { Check, ExternalLink, X } from 'lucide-react';
import { trackGoogleMapsClick } from '../services/api';

export default function ReviewSuccessModal({ result, mapsReviewUrl, onClose }) {
  if (!result) return null;

  function handleMapsClick() {
    trackGoogleMapsClick(result.review_id);
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="success-title" className="w-full max-w-md rounded-[2rem] bg-[#fffdf8] p-7 text-center shadow-2xl sm:p-9">
        <button type="button" onClick={onClose} aria-label="Tutup" className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#f4ede3] text-[#796654]"><X size={18} /></button>
        <span className="mx-auto mt-1 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2e4] text-[#5b7f48]"><Check size={30} strokeWidth={2.5} /></span>
        <h2 id="success-title" className="mt-6 font-display text-3xl text-[#423126]">Terima kasih!</h2>
        <p className="mt-3 text-sm leading-7 text-[#817264]">Ulasan Anda berhasil disimpan ke website. Ulasan akan muncul setelah pemilik bisnis mengubah statusnya menjadi <strong>published</strong>.</p>
        <div className="mt-6 rounded-2xl bg-[#f7f1e7] p-4 text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-[#a05c37]">Satu langkah lagi</p>
          <p className="mt-2 text-sm leading-6 text-[#78695b]">Anda juga dapat menulis ulasan secara terpisah di Google Maps. Ulasan website ini tidak otomatis dikirim ke Google Maps.</p>
        </div>
        {mapsReviewUrl ? (
          <a href={mapsReviewUrl} target="_blank" rel="noreferrer" onClick={handleMapsClick} className="button-primary mt-6 w-full justify-center">Lanjut ke Google Maps <ExternalLink size={17} /></a>
        ) : (
          <p className="mt-6 rounded-xl bg-[#f7f1e7] px-4 py-3 text-xs leading-5 text-[#8b7968]">Link Google Maps Review belum diatur oleh pemilik bisnis.</p>
        )}
        <button type="button" onClick={onClose} className="mt-4 text-sm font-bold text-[#8b6b50] hover:text-[#9a4c2d]">Kembali ke website</button>
      </section>
    </div>
  );
}
