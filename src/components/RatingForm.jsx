import { useState } from 'react';
import { LoaderCircle, Send, ShieldCheck } from 'lucide-react';
import StarRating from './StarRating';
import { submitReview } from '../services/api';

export default function RatingForm({ onSubmitted, isConnected }) {
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot: harus tetap kosong.
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!customerName.trim() || !rating || !comment.trim()) {
      setError('Lengkapi nama, pilih rating bintang, dan tulis ulasan terlebih dahulu.');
      return;
    }
    if (customerName.trim().length > 80) {
      setError('Nama maksimal 80 karakter.');
      return;
    }
    if (comment.trim().length < 3 || comment.trim().length > 1000) {
      setError('Ulasan harus berisi 3 sampai 1.000 karakter.');
      return;
    }
    if (!isConnected) {
      setError('Form belum dapat digunakan karena website belum terhubung ke Google Spreadsheet.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitReview({ customerName, rating, comment, website });
      setCustomerName('');
      setRating(0);
      setComment('');
      setWebsite('');
      onSubmitted?.(result);
    } catch (submitError) {
      setError(submitError.message || 'Ulasan gagal dikirim. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.8rem] border border-[#eee3d5] bg-white p-6 shadow-[0_18px_50px_-38px_rgba(75,48,29,.25)] sm:p-8" noValidate>
      <div className="flex items-center justify-between gap-3">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a45a34]">Bagikan pengalaman</p><h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#463429]">Tulis ulasan Anda</h3></div>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f8efe1] text-[#a45a34]"><Send size={19} /></span>
      </div>

      <div className="mt-7">
        <label htmlFor="customer-name" className="form-label">Nama Anda</label>
        <input id="customer-name" name="customer_name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} maxLength={80} autoComplete="name" placeholder="Masukkan nama" className="form-input mt-2" required />
      </div>

      <fieldset className="mt-6">
        <legend className="form-label">Berapa rating yang ingin diberikan?</legend>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <StarRating value={rating} interactive onChange={setRating} size={27} />
          <span className="text-sm font-semibold text-[#98704e]">{rating ? `${rating} dari 5` : 'Pilih bintang'}</span>
        </div>
      </fieldset>

      <div className="mt-6">
        <div className="flex items-center justify-between gap-3"><label htmlFor="review-comment" className="form-label">Ulasan</label><span className="text-xs text-[#a39587]">{comment.length}/1.000</span></div>
        <textarea id="review-comment" name="comment" value={comment} onChange={(event) => setComment(event.target.value)} maxLength={1000} rows={4} placeholder="Ceritakan pengalaman Anda..." className="form-input mt-2 min-h-32 resize-y" required />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-url">Jangan isi kolom ini</label>
        <input id="website-url" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">{error}</p>}

      <button type="submit" disabled={isSubmitting || !isConnected} className="button-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-55">
        {isSubmitting ? <><LoaderCircle size={18} className="animate-spin" /> Mengirim dan memverifikasi...</> : <>Kirim Ulasan <Send size={17} /></>}
      </button>
      <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#9a8979]"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#a56b43]" />Ulasan akan masuk ke Spreadsheet dengan status menunggu persetujuan sebelum ditampilkan di website.</p>
    </form>
  );
}
