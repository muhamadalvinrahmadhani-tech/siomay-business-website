import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, LoaderCircle, RefreshCw } from 'lucide-react';
import { APP_CONFIG, hasApiConfiguration } from './config/config';
import { getWebsiteData } from './services/api';
import AdminPage from './pages/AdminPage';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductSection from './components/ProductSection';
import ReviewSection from './components/ReviewSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin') return <AdminPage />;
  return <PublicWebsite />;
}

function PublicWebsite() {
  const [business, setBusiness] = useState(null);
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(hasApiConfiguration);
  const [loadError, setLoadError] = useState('');

  const loadData = useCallback(async () => {
    if (!hasApiConfiguration) {
      setIsLoading(false);
      setLoadError('URL Google Apps Script belum diatur. Tampilan dapat dilihat, tetapi data dan form ulasan belum aktif.');
      return;
    }
    setIsLoading(true);
    setLoadError('');
    try {
      const result = await getWebsiteData();
      setBusiness(result.business || null);
      setProducts(Array.isArray(result.products) ? result.products : []);
      setReviews(Array.isArray(result.reviews) ? result.reviews : []);
    } catch (error) {
      setLoadError(error.message || 'Data website tidak dapat dimuat.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const businessName = business?.business_name || APP_CONFIG.businessNameFallback;

  return (
    <div className="min-h-screen bg-[#fbf8f1] text-[#443328]">
      <Navbar businessName={businessName} logoUrl={business?.logo_url} />
      {!hasApiConfiguration && (
        <div className="border-b border-[#e9d6b8] bg-[#fff3d9] px-4 py-3 text-center text-xs leading-5 text-[#815b2e] sm:text-sm">
          Mode pratinjau: isi <code className="font-bold">VITE_APPS_SCRIPT_URL</code> pada <code className="font-bold">.env.local</code> untuk mengaktifkan koneksi Spreadsheet.
        </div>
      )}
      {loadError && hasApiConfiguration && (
        <div className="site-container pt-5">
          <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
            <span className="flex items-start gap-2"><AlertCircle size={18} className="mt-0.5 shrink-0" />{loadError}</span>
            <button type="button" onClick={loadData} className="inline-flex shrink-0 items-center gap-2 font-bold"><RefreshCw size={15} /> Coba lagi</button>
          </div>
        </div>
      )}
      {isLoading && (
        <div className="site-container flex items-center justify-center gap-3 py-4 text-xs font-semibold text-[#997c62]"><LoaderCircle size={16} className="animate-spin" /> Memuat informasi bisnis...</div>
      )}
      <main>
        <Hero businessName={businessName} business={business} />
        <About business={business} />
        <ProductSection products={products} />
        <ReviewSection reviews={reviews} business={business} isConnected={hasApiConfiguration && !loadError} />
        <LocationSection business={business} />
      </main>
      <Footer business={business} />
    </div>
  );
}
