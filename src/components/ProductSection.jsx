import { PackageOpen } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductSection({ products = [] }) {
  return (
    <section id="produk" className="section-space bg-[#f7f3eb]">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-[650px]">
            <div className="eyebrow">Pilihan produk</div>
            <h2 className="section-title mt-5">Kenali produk yang tersedia.</h2>
            <p className="mt-4 max-w-[540px] leading-7 text-[#817162]">Katalog ini berisi informasi produk. Website tidak menyediakan pemesanan atau transaksi online.</p>
          </div>
          <span className="text-sm font-semibold text-[#a36a48]">{products.length} produk tersedia</span>
        </div>

        {products.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.product_id || product.product_name} product={product} />)}
          </div>
        ) : (
          <div className="mt-12 rounded-[1.8rem] border border-dashed border-[#d9cbb9] bg-white/70 px-6 py-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3e8d8] text-[#a45a34]"><PackageOpen size={25} /></span>
            <h3 className="mt-5 text-lg font-bold text-[#4a382b]">Produk belum ditambahkan</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#8c7a69]">Tambahkan data produk pada sheet Products di Google Spreadsheet. Produk aktif akan muncul otomatis di bagian ini.</p>
          </div>
        )}
      </div>
    </section>
  );
}
