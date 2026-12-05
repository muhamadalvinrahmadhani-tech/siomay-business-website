import { MessageCircle, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import RatingForm from './RatingForm';
import ReviewCard from './ReviewCard';
import ReviewSuccessModal from './ReviewSuccessModal';
import StarRating from './StarRating';

export default function ReviewSection({ reviews = [], business, isConnected }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [successResult, setSuccessResult] = useState(null);

  const summary = useMemo(() => {
    const total = reviews.length;
    const sum = reviews.reduce((acc, review) => acc + Number(review.rating || 0), 0);
    const distribution = [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: reviews.filter((review) => Number(review.rating) === rating).length,
    }));
    return { total, average: total ? sum / total : 0, distribution };
  }, [reviews]);

  return (
    <section id="ulasan" className="section-space bg-white">
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow justify-center">Cerita pelanggan</div>
          <h2 className="section-title mt-5">Setiap pengalaman punya arti.</h2>
          <p className="mt-4 leading-7 text-[#817162]">Baca ulasan pelanggan dan bagikan pengalaman Anda melalui form di bawah ini.</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-[1.8rem] bg-[#f7f1e7] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-[#a35d38]">Rating website</p>
              <div className="mt-4 flex items-end gap-3">
                <strong className="font-display text-6xl leading-none text-[#463328]">{summary.total ? summary.average.toFixed(1) : '—'}</strong>
                <span className="pb-1 text-sm text-[#8d7a68]">dari 5 bintang</span>
              </div>
              <div className="mt-3"><StarRating value={Math.round(summary.average)} size={20} /></div>
              <p className="mt-3 text-sm text-[#887869]">Berdasarkan {summary.total} ulasan yang dipublikasikan</p>
              <div className="mt-7 space-y-3">
                {summary.distribution.map(({ rating, count }) => (
                  <div key={rating} className="flex items-center gap-3 text-xs text-[#8d7a68]">
                    <span className="w-3">{rating}</span><Star size={12} fill="#d58a36" className="text-[#d58a36]" />
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e8ddce]"><div className="h-full rounded-full bg-[#bd7544] transition-all" style={{ width: `${summary.total ? (count / summary.total) * 100 : 0}%` }} /></div>
                    <span className="w-5 text-right tabular-nums">{count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-[#eee5d9] p-6">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7ecdc] text-[#a35b34]"><MessageCircle size={19} /></span><h3 className="font-bold text-[#4a382c]">Transparan dan terkelola</h3></div>
              <p className="mt-3 text-sm leading-7 text-[#847466]">Rating rata-rata dihitung dari ulasan berstatus published. Ulasan baru akan diperiksa oleh pengelola sebelum ditampilkan.</p>
            </div>
          </div>

          <div className="space-y-6">
            <RatingForm isConnected={isConnected} onSubmitted={setSuccessResult} />
            <div>
              <div className="mb-5 flex items-center justify-between gap-3"><h3 className="text-lg font-extrabold text-[#463429]">Ulasan pelanggan</h3><span className="text-xs font-semibold text-[#9b8775]">{reviews.length} dipublikasikan</span></div>
              {reviews.length ? (
                <div className="space-y-4">
                  {reviews.slice(0, visibleCount).map((review) => <ReviewCard key={review.review_id || `${review.customer_name}-${review.created_at}`} review={review} />)}
                  {visibleCount < reviews.length && <button type="button" onClick={() => setVisibleCount((count) => count + 3)} className="button-secondary w-full justify-center">Lihat ulasan lainnya</button>}
                </div>
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-[#ddcfbd] bg-[#fdfbf7] px-6 py-12 text-center">
                  <MessageCircle size={26} className="mx-auto text-[#b18d6c]" strokeWidth={1.5} />
                  <p className="mt-4 font-bold text-[#5a4636]">Belum ada ulasan yang dipublikasikan</p>
                  <p className="mt-2 text-sm leading-6 text-[#958475]">Ulasan akan muncul di sini setelah disetujui oleh pemilik bisnis.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <ReviewSuccessModal result={successResult} mapsReviewUrl={business?.maps_review_url || ''} onClose={() => setSuccessResult(null)} />
    </section>
  );
}
