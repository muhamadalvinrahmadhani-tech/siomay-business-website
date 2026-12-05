import { useState } from 'react';
import { Menu, X, ChefHat } from 'lucide-react';

const links = [
  ['Beranda', '#beranda'],
  ['Tentang', '#tentang'],
  ['Produk', '#produk'],
  ['Ulasan', '#ulasan'],
  ['Lokasi', '#lokasi'],
];

export default function Navbar({ businessName, logoUrl }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e9dfd1]/80 bg-[#fbf8f1]/90 backdrop-blur-xl">
      <nav className="site-container flex h-[76px] items-center justify-between" aria-label="Navigasi utama">
        <a href="#beranda" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-[#934a2b] text-[#fff7e8] shadow-lg shadow-[#934a2b]/15">
            {logoUrl ? <img src={logoUrl} alt={`Logo ${businessName}`} className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none'; }} /> : <ChefHat size={22} strokeWidth={1.8} />}
          </span>
          <span className="max-w-[190px] truncate text-base font-extrabold tracking-tight text-[#38291f] sm:max-w-[260px]">
            {businessName}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </div>

        <a href="#ulasan" className="button-primary hidden md:inline-flex">Beri Penilaian</a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e4d8c9] text-[#49372b] md:hidden"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-[#e9dfd1] bg-[#fbf8f1] px-5 py-4 shadow-xl md:hidden">
          <div className="site-container flex flex-col gap-1">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="rounded-xl px-3 py-3 text-sm font-semibold text-[#554235] hover:bg-[#f1e8da]" onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a href="#ulasan" className="button-primary mt-2 justify-center" onClick={closeMenu}>Beri Penilaian</a>
          </div>
        </div>
      )}
    </header>
  );
}
