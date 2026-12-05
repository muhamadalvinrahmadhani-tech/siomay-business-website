import { Clock3, ExternalLink, MapPin, Phone } from 'lucide-react';
import { getMapsDirectionsUrl, getMapsEmbedUrl } from '../utils/format';

export default function LocationSection({ business }) {
  const address = business?.address || '';
  const directionsUrl = getMapsDirectionsUrl(business);
  const embedUrl = getMapsEmbedUrl(business);
  const phone = business?.phone || '';

  return (
    <section id="lokasi" className="section-space bg-[#f7f3eb]">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-center">
          <div>
            <div className="eyebrow">Temukan kami</div>
            <h2 className="section-title mt-5">Berada lebih dekat dengan Anda.</h2>
            <p className="mt-4 leading-7 text-[#817162]">Kunjungi lokasi bisnis atau lihat petunjuk arah melalui Google Maps.</p>
            <div className="mt-9 space-y-6">
              <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#a45b34]"><MapPin size={20} /></span><div><h3 className="text-sm font-bold text-[#4a382c]">Alamat</h3><p className="mt-1 text-sm leading-6 text-[#847466]">{address || 'Alamat belum ditambahkan oleh pemilik bisnis.'}</p></div></div>
              <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#a45b34]"><Clock3 size={20} /></span><div><h3 className="text-sm font-bold text-[#4a382c]">Jam operasional</h3><p className="mt-1 whitespace-pre-line text-sm leading-6 text-[#847466]">{business?.opening_hours || 'Jam operasional belum ditambahkan.'}</p></div></div>
              <div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#a45b34]"><Phone size={20} /></span><div><h3 className="text-sm font-bold text-[#4a382c]">Kontak</h3><p className="mt-1 text-sm leading-6 text-[#847466]">{phone || 'Kontak belum ditambahkan.'}</p>{phone && <a className="mt-1 inline-block text-xs font-bold text-[#a45b34]" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>Hubungi bisnis</a>}</div></div>
            </div>
            {directionsUrl && <a href={directionsUrl} target="_blank" rel="noreferrer" className="button-primary mt-9">Petunjuk Arah <ExternalLink size={16} /></a>}
          </div>

          <div className="overflow-hidden rounded-[2rem] border-[8px] border-white bg-[#eee4d5] shadow-[0_30px_80px_-50px_rgba(65,43,25,.4)]">
            {embedUrl ? (
              <iframe title="Peta lokasi bisnis" src={embedUrl} className="h-[390px] w-full sm:h-[470px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            ) : (
              <div className="flex h-[390px] flex-col items-center justify-center px-8 text-center sm:h-[470px]">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#a45b34]"><MapPin size={28} /></span>
                <h3 className="mt-5 font-bold text-[#4a382c]">Peta akan ditampilkan di sini</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#8b7b6c]">Isi kolom address pada sheet Business_Info untuk menampilkan lokasi Google Maps.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
