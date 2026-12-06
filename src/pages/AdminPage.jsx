import { useEffect, useState } from 'react';
import { ArrowLeft, LoaderCircle, LogOut, Save, ShieldCheck } from 'lucide-react';
import { getWebsiteData } from '../services/api';

const FIELDS = [
  { key: 'business_name', label: 'Nama bisnis', maxLength: 120 },
  { key: 'business_description', label: 'Deskripsi singkat', maxLength: 2000, multiline: true },
  { key: 'business_story', label: 'Cerita bisnis', maxLength: 4000, multiline: true },
  { key: 'address', label: 'Alamat', maxLength: 600, multiline: true },
  { key: 'phone', label: 'Nomor telepon', maxLength: 80 },
  { key: 'opening_hours', label: 'Jam operasional', maxLength: 1000, multiline: true },
  { key: 'maps_url', label: 'Link petunjuk arah Google Maps', maxLength: 2048, type: 'url' },
  { key: 'maps_review_url', label: 'Link ulasan Google Maps', maxLength: 2048, type: 'url' },
  { key: 'logo_url', label: 'URL logo (opsional)', maxLength: 2048, type: 'url' },
  { key: 'hero_image_url', label: 'URL foto utama (opsional)', maxLength: 2048, type: 'url' },
];
const EMPTY_BUSINESS = Object.fromEntries(FIELDS.map(({ key }) => [key, '']));

async function requestAdmin(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'same-origin',
    cache: 'no-store',
    ...options,
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('Respons admin tidak valid. Pastikan API admin sudah ter-deploy di Vercel.');
  }
  if (!response.ok) throw new Error(result.error || 'Permintaan admin gagal.');
  return result;
}

async function loadBusinessInfo() {
  const result = await getWebsiteData();
  return Object.fromEntries(FIELDS.map(({ key }) => {
    const value = result.business && result.business[key];
    return [key, value === null || value === undefined ? '' : String(value)];
  }));
}

export default function AdminPage() {
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [business, setBusiness] = useState(EMPTY_BUSINESS);
  const [password, setPassword] = useState('');
  const [busyAction, setBusyAction] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const session = await requestAdmin('/api/admin/session');
        if (!active) return;
        setIsAuthenticated(Boolean(session.authenticated));
        if (session.authenticated) {
          try {
            setBusiness(await loadBusinessInfo());
          } catch (loadError) {
            if (active) setError(loadError.message || 'Informasi bisnis tidak dapat dimuat.');
          }
        }
      } catch (sessionError) {
        if (active) setError(sessionError.message || 'Status login admin tidak dapat diperiksa.');
      } finally {
        if (active) setIsCheckingSession(false);
      }
    }

    checkSession();
    return () => { active = false; };
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setBusyAction('login');
    setError('');
    setNotice('');
    try {
      await requestAdmin('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      setIsAuthenticated(true);
      setPassword('');
      setBusiness(await loadBusinessInfo());
    } catch (loginError) {
      setError(loginError.message || 'Login admin gagal.');
    } finally {
      setBusyAction('');
    }
  }

  async function handleSave(event) {
    event.preventDefault();
    setBusyAction('save');
    setError('');
    setNotice('');
    try {
      await requestAdmin('/api/admin/business', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business }),
      });
      setNotice('Informasi bisnis berhasil disimpan. Muat ulang halaman utama untuk melihat perubahannya.');
    } catch (saveError) {
      if (saveError.message.includes('Sesi admin berakhir')) setIsAuthenticated(false);
      setError(saveError.message || 'Informasi bisnis gagal disimpan.');
    } finally {
      setBusyAction('');
    }
  }

  async function handleLogout() {
    setBusyAction('logout');
    setError('');
    setNotice('');
    try {
      await requestAdmin('/api/admin/logout', { method: 'POST' });
      setIsAuthenticated(false);
    } catch (logoutError) {
      setError(logoutError.message || 'Logout gagal.');
    } finally {
      setBusyAction('');
    }
  }

  return (
    <main className="min-h-screen bg-[#fbf8f1] px-4 py-8 text-[#443328] sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#8e4a2b] hover:text-[#6f371f]">
          <ArrowLeft size={17} /> Kembali ke website
        </a>

        <header className="mt-8 rounded-[2rem] bg-[#f7f1e7] p-7 sm:p-9">
          <div className="flex items-center gap-3 text-[#a45b34]">
            <ShieldCheck size={23} />
            <span className="eyebrow">Area pengelola</span>
          </div>
          <h1 className="mt-4 font-display text-4xl text-[#3f2e23] sm:text-5xl">Kelola informasi bisnis</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#817162]">
            Perubahan disimpan ke Spreadsheet dan digunakan pada halaman website.
          </p>
        </header>

        {error && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        {notice && <p role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{notice}</p>}

        {isCheckingSession ? (
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-6 text-sm text-[#817162]">
            <LoaderCircle size={18} className="animate-spin" /> Memeriksa sesi admin...
          </div>
        ) : !isAuthenticated ? (
          <form onSubmit={handleLogin} className="mt-8 rounded-[2rem] border border-[#eee5d9] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-[#463429]">Login admin</h2>
            <label htmlFor="admin-password" className="form-label mt-6">Password admin</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="form-input mt-2"
              required
            />
            <button type="submit" disabled={busyAction === 'login'} className="button-primary mt-6 w-full disabled:opacity-60">
              {busyAction === 'login' ? <><LoaderCircle size={17} className="animate-spin" /> Memeriksa...</> : 'Masuk'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSave} className="mt-8 rounded-[2rem] border border-[#eee5d9] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-[#463429]">Informasi bisnis</h2>
              <button type="button" onClick={handleLogout} disabled={busyAction !== ''} className="inline-flex items-center gap-2 text-sm font-bold text-[#8e4a2b] disabled:opacity-50">
                <LogOut size={16} /> Keluar
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {FIELDS.map(({ key, label, maxLength, multiline, type }) => (
                <div key={key}>
                  <label htmlFor={`business-${key}`} className="form-label">{label}</label>
                  {multiline ? (
                    <textarea
                      id={`business-${key}`}
                      name={key}
                      value={business[key] || ''}
                      onChange={(event) => setBusiness((current) => ({ ...current, [key]: event.target.value }))}
                      maxLength={maxLength}
                      rows={key === 'business_story' || key === 'business_description' ? 4 : 3}
                      className="form-input mt-2 resize-y"
                    />
                  ) : (
                    <input
                      id={`business-${key}`}
                      name={key}
                      type={type || 'text'}
                      value={business[key] || ''}
                      onChange={(event) => setBusiness((current) => ({ ...current, [key]: event.target.value }))}
                      maxLength={maxLength}
                      className="form-input mt-2"
                    />
                  )}
                </div>
              ))}
            </div>

            <button type="submit" disabled={busyAction === 'save'} className="button-primary mt-8 w-full disabled:opacity-60">
              {busyAction === 'save' ? <><LoaderCircle size={17} className="animate-spin" /> Menyimpan...</> : <><Save size={17} /> Simpan perubahan</>}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
