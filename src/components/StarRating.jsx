import { Star } from 'lucide-react';

export default function StarRating({ value = 0, interactive = false, onChange, size = 18 }) {
  return (
    <div className="flex items-center gap-1" role={interactive ? 'radiogroup' : 'img'} aria-label={interactive ? `Pilih rating, saat ini ${value} dari 5` : `Rating ${value} dari 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= value;
        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} bintang`}
              onClick={() => onChange(star)}
              className={`star-button rounded-md p-1 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a35430] ${active ? 'text-[#d58a36]' : 'text-[#d8cbb9]'}`}
            >
              <Star size={size} fill={active ? 'currentColor' : 'none'} strokeWidth={1.7} />
            </button>
          );
        }
        return <Star key={star} size={size} className={active ? 'text-[#d58a36]' : 'text-[#e4dbcf]'} fill={active ? 'currentColor' : 'none'} strokeWidth={1.5} />;
      })}
    </div>
  );
}
