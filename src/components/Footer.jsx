import { ArrowUpRight, ChefHat, MapPin } from 'lucide-react';
import { getMapsDirectionsUrl } from '../utils/format';

export default function Footer({ business }) {
  const name = business?.business_name || 'Bisnis Siomay';
  const mapsUrl = getMapsDirectionsUrl(business);
  return (
    <footer className="bg-[#38281f] text-[#f7eee2]">
      <div className="site-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-[#a65b35]">{business?.logo_url ? <img src={business.logo_url} alt={`Logo ${name}`} className="h-full w-full object-cover" /> : <ChefHat size={22} />}</span><span className="text-lg font-extrabold">{name}</span></div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#c6b7a8]">Website informasi bisnis, katalog produk, dan ruang ulasan pelanggan.</p>
        </div>
        <div><h3 className="text-xs font-bold uppercase tracking-[.16em] text-[#d69b70]">Jelajahi</h3><div className="mt-5 flex flex-col items-start gap-3 text-sm text-[#e2d5c8]"><a href="#beranda" className="footer-link">Beranda</a><a href="#tentang" className="footer-link">Tentang Kami</a><a href="#produk" className="footer-link">Produk</a><a href="#ulasan" className="footer-link">Ulasan</a></div></div>
        <div><h3 className="text-xs font-bold uppercase tracking-[.16em] text-[#d69b70]">Lokasi</h3><p className="mt-5 flex gap-2 text-sm leading-7 text-[#c6b7a8]"><MapPin size={16} className="mt-1 shrink-0 text-[#d69b70]" />{business?.address || 'Alamat belum tersedia'}</p>{mapsUrl && <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#f0bd94]">Buka Google Maps <ArrowUpRight size={15} /></a>}</div>
      </div>
      <div className="border-t border-white/10"><div className="site-container flex flex-col gap-2 py-5 text-xs text-[#aa9a8b] sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {name}. Seluruh hak cipta dilindungi.</span><span>Dibuat untuk berbagi informasi dan pengalaman.</span></div></div>
    </footer>
  );
}
