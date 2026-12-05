import { formatReviewDate } from '../utils/format';
import StarRating from './StarRating';

export default function ReviewCard({ review }) {
  const name = review.customer_name || 'Pelanggan';
  return (
    <article className="rounded-[1.5rem] border border-[#eee5d9] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2e5d2] text-sm font-extrabold uppercase text-[#98502f]">{name.trim().charAt(0)}</span>
          <div className="min-w-0"><h3 className="truncate text-sm font-bold text-[#47362a]">{name}</h3><p className="mt-1 text-xs text-[#9a8a7c]">{formatReviewDate(review.created_at)}</p></div>
        </div>
        <span className="rounded-full bg-[#fbf3e6] px-2.5 py-1 text-xs font-bold text-[#9d5c31]">{Number(review.rating)}/5</span>
      </div>
      <div className="mt-4"><StarRating value={Number(review.rating)} size={15} /></div>
      <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#78695c]">{review.comment}</p>
    </article>
  );
}
