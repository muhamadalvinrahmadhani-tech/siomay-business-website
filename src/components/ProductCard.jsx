import { ImageOff } from 'lucide-react';
import { formatRupiah } from '../utils/format';

export default function ProductCard({ product }) {
  return (
    <article className="product-card group overflow-hidden rounded-[1.7rem] border border-[#eee5d9] bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f3eadc]">
        {product.image_url ? (
          <img src={product.image_url} alt={product.product_name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-[#b18b67]">
            <ImageOff size={28} strokeWidth={1.4} />
            <span className="text-xs font-medium">Foto produk belum tersedia</span>
          </div>
        )}
        {product.category && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-[#8e4a2d] backdrop-blur">{product.category}</span>}
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-extrabold tracking-tight text-[#443328]">{product.product_name}</h3>
        {product.description && <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#88796c]">{product.description}</p>}
        {product.price !== '' && product.price !== null && product.price !== undefined && (
          <p className="mt-5 border-t border-[#f0e8de] pt-4 text-sm font-extrabold text-[#a35430]">{formatRupiah(product.price)}</p>
        )}
      </div>
    </article>
  );
}
