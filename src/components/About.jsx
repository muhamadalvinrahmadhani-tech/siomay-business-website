import { HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';

const values = [
  { icon: HeartHandshake, title: 'Dekat dengan pelanggan', text: 'Ruang untuk mengenal bisnis dan menyampaikan pengalaman.' },
  { icon: Leaf, title: 'Informasi yang jelas', text: 'Detail produk ditampilkan sesuai informasi yang diberikan pemilik.' },
  { icon: ShieldCheck, title: 'Ulasan yang dikelola', text: 'Ulasan ditampilkan setelah disetujui oleh pengelola bisnis.' },
];

export default function About({ business }) {
  return (
    <section id="tentang" className="section-space bg-white">
      <div className="site-container grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
        <div>
          <div className="eyebrow">Tentang kami</div>
          <h2 className="section-title mt-5">Lebih dekat dengan cerita di balik setiap sajian.</h2>
          <div className="mt-7 h-1 w-16 rounded-full bg-[#b96837]" />
        </div>
        <div>
          <p className="text-lg leading-9 text-[#766657]">
            {business?.business_description || 'Deskripsi bisnis belum ditambahkan. Pemilik dapat mengisi bagian business_description pada sheet Business_Info agar cerita bisnis tampil di sini.'}
          </p>
          {business?.business_story && (
            <p className="mt-5 text-base leading-8 text-[#8a796b]">{business.business_story}</p>
          )}
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-[#e9dfd1] pt-5">
                <Icon size={22} className="text-[#a35a34]" strokeWidth={1.7} />
                <h3 className="mt-4 text-sm font-bold text-[#463429]">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#8b7a6b]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
