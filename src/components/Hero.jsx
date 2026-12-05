import { ArrowDownRight, Star } from 'lucide-react';

export default function Hero({ businessName, business }) {
  const image = business?.hero_image_url;

  return (
    <section id="beranda" className="hero-pattern relative overflow-hidden">
      <div className="site-container grid min-h-[640px] items-center gap-10 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <div className="relative z-10 max-w-[650px]">
          <div className="eyebrow mb-6"><span className="h-2 w-2 rounded-full bg-[#b96837]" /> Cerita rasa, dekat di hati</div>
          <h1 className="font-display text-[clamp(3.2rem,7vw,6rem)] leading-[.98] tracking-[-.055em] text-[#39291f]">
            Kenali sajian <span className="text-[#9a4c2d]">siomay</span> kami.
          </h1>
          <p className="mt-7 max-w-[510px] text-base leading-8 text-[#786657] sm:text-lg">
            Selamat datang di {businessName}. Temukan informasi bisnis, lihat pilihan produk, dan bagikan pengalaman Anda melalui ulasan pelanggan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#produk" className="button-primary">Lihat Produk <ArrowDownRight size={18} /></a>
            <a href="#ulasan" className="button-secondary"><Star size={17} /> Berikan Penilaian</a>
          </div>
          <div className="mt-12 flex items-center gap-3 border-t border-[#dfd1bf] pt-6 text-sm text-[#8a7765]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#efe2cf] text-[#91492b]"><Star size={16} fill="currentColor" /></span>
            <span>Ulasan pelanggan membantu kami terus berkembang.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[610px]">
          <div className="absolute -right-4 top-8 h-32 w-32 rounded-full bg-[#e8c89c]/50 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border-[10px] border-white/80 bg-[#f0dfc3] shadow-[0_35px_90px_-45px_rgba(86,51,29,.5)]">
            <img
              src={image || '/images/siomay-illustration.svg'}
              alt={image ? `Produk dari ${businessName}` : 'Ilustrasi siomay sebagai gambar sementara'}
              className="aspect-[1.08/1] w-full object-cover"
              onError={(event) => { event.currentTarget.src = '/images/siomay-illustration.svg'; }}
            />
          </div>
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-[#eee2d1] bg-white px-4 py-3 shadow-xl sm:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7ead5] text-[#a35b34]"><Star size={18} fill="currentColor" /></span>
            <span><strong className="block text-sm text-[#443328]">Pengalaman pelanggan</strong><small className="text-xs text-[#8d7b6c]">Suara mereka berarti</small></span>
          </div>
          <div className="absolute -right-2 top-12 hidden rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-bold tracking-[.15em] text-[#9a4c2d] shadow-lg backdrop-blur sm:block">HANGAT · LEZAT · BERSAMA</div>
        </div>
      </div>
    </section>
  );
}
