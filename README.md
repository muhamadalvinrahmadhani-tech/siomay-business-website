# Siomay Business Website

Website profil bisnis, katalog produk siomay, dan sistem rating/ulasan pelanggan. Project ini menggunakan **React + Vite + Tailwind CSS** untuk frontend, **Google Apps Script** untuk backend/API, dan **Google Spreadsheet** sebagai database.

> Website ini **bukan e-commerce**. Tidak ada keranjang, pemesanan, checkout, pembayaran online, atau transaksi.
>
> **Status integrasi:** seluruh kode frontend dan Apps Script sudah disiapkan. Koneksi nyata ke Spreadsheet baru aktif setelah Anda membuat Spreadsheet, mengisi ID di `Code.gs`, melakukan deployment Apps Script, dan memasukkan URL deployment ke `.env.local`. Saya tidak dapat menguji penulisan data ke Spreadsheet milik Anda sebelum konfigurasi tersebut tersedia.

## 1. Fitur yang tersedia

- Profil bisnis: nama, deskripsi, alamat, nomor telepon, jam operasional, dan foto hero.
- Katalog produk dinamis dari sheet `Products`.
- Produk aktif/nonaktif melalui kolom `is_active` dan pengurutan melalui `display_order`.
- Form ulasan: nama pelanggan, rating 1–5, dan komentar.
- Validasi frontend dan backend, batas panjang input, honeypot, serta pencegahan duplikasi singkat.
- Review baru otomatis tersimpan dengan status `pending`.
- Hanya review dengan status `published` yang ditampilkan ke publik.
- Rata-rata rating, total review, dan distribusi bintang dihitung dari review yang dipublikasikan.
- Lokasi bisnis melalui Google Maps Embed berdasarkan alamat pada Spreadsheet.
- Tombol petunjuk arah dan tombol menuju halaman Google Maps Review.
- Pencatatan klik tombol Google Maps ke kolom `google_maps_clicked`.
- Tampilan responsif desktop dan mobile.

## 2. Teknologi dan kebutuhan

- Node.js **20.19+ atau 22.12+** (sesuaikan dengan persyaratan Vite yang terpasang).
- npm.
- Visual Studio Code.
- Akun Google untuk Google Spreadsheet dan Google Apps Script.

## 3. Menjalankan frontend di VS Code

1. Ekstrak folder project ini.
2. Buka folder `siomay-business-website` melalui VS Code.
3. Buka terminal VS Code (`Terminal > New Terminal`).
4. Jalankan:

   ```bash
   npm install
   ```

5. Salin `.env.example` menjadi `.env.local`.
6. Untuk sementara, biarkan `VITE_APPS_SCRIPT_URL` kosong. Website tetap dapat dibuka dalam mode pratinjau, tetapi data dan form ulasan belum aktif.
7. Jalankan:

   ```bash
   npm run dev
   ```

8. Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.

Untuk memeriksa hasil build produksi:

```bash
npm run build
npm run preview
```

## 4. Membuat Google Spreadsheet

1. Buat Google Spreadsheet baru, misalnya bernama **Database Website Siomay**.
2. Salin Spreadsheet ID dari URL. Contoh URL:

   `https://docs.google.com/spreadsheets/d/1AbC_defGhIjKLmnOPqrSTuvWXyz1234567890/edit`

   Spreadsheet ID adalah bagian di antara `/d/` dan `/edit`.
3. Buat project Google Apps Script di <https://script.google.com>.
4. Buka file `apps-script/Code.gs` dari project ini, salin seluruh isinya ke editor Apps Script.
5. Pada bagian paling atas `Code.gs`, ubah:

   ```js
   spreadsheetId: 'PASTE_SPREADSHEET_ID_HERE',
   ```

   menjadi ID Spreadsheet Anda. Jangan gunakan URL lengkap; cukup ID-nya.
6. Pastikan zona waktu project Apps Script adalah **Asia/Jakarta** melalui `Project Settings`.
7. Pilih fungsi `setupProject` di editor Apps Script, lalu klik **Run**.
8. Berikan izin akses yang diminta Google. Fungsi ini akan membuat empat tab berikut beserta header-nya:

   - `Business_Info`
   - `Products`
   - `Reviews`
   - `Settings`

### Struktur database

#### Sheet `Business_Info`

| Kolom | Kegunaan |
|---|---|
| `business_name` | Nama bisnis yang tampil pada navbar dan footer |
| `logo_url` | URL logo bisnis (opsional; disiapkan untuk pengembangan tampilan) |
| `business_description` | Deskripsi singkat bisnis |
| `business_story` | Cerita/sejarah bisnis tambahan (opsional) |
| `address` | Alamat lengkap, digunakan pada bagian lokasi dan peta |
| `phone` | Nomor telepon bisnis |
| `opening_hours` | Jam operasional |
| `maps_url` | Link Google Maps untuk petunjuk arah |
| `maps_review_url` | Link resmi Google Maps untuk menulis ulasan |
| `hero_image_url` | URL foto utama bisnis/produk |

Isi informasi bisnis pada baris kedua (tepat di bawah header). Gunakan URL gambar publik HTTPS untuk `logo_url` dan `hero_image_url`.

#### Sheet `Products`

| Kolom | Kegunaan |
|---|---|
| `product_id` | ID unik produk |
| `product_name` | Nama produk |
| `category` | Kategori produk (opsional) |
| `description` | Deskripsi produk |
| `price` | Harga (boleh dikosongkan) |
| `image_url` | URL foto produk publik HTTPS |
| `is_active` | `TRUE` untuk tampil, `FALSE` untuk disembunyikan |
| `display_order` | Urutan tampil; angka lebih kecil muncul lebih dahulu |

Tambahkan satu produk per baris. Tidak ada data contoh/fiktif yang dimasukkan ke Spreadsheet.

#### Sheet `Reviews`

| Kolom | Kegunaan |
|---|---|
| `review_id` | ID ulasan yang dibuat backend |
| `customer_name` | Nama pelanggan |
| `rating` | Rating 1 sampai 5 |
| `comment` | Isi ulasan |
| `created_at` | Waktu pengiriman (zona waktu Asia/Jakarta) |
| `status` | `pending` atau `published` |
| `google_maps_clicked` | `TRUE` jika tombol Google Maps pada konfirmasi diklik |
| `request_id` | ID teknis untuk memastikan browser dapat mengonfirmasi penyimpanan |

Kolom `request_id` merupakan tambahan teknis yang diperlukan untuk verifikasi pengiriman. Kolom ini dibuat otomatis oleh `setupProject()`.

**Moderasi ulasan:** ulasan baru berstatus `pending`. Pemilik bisnis perlu memeriksa ulasan lalu mengubah `status` menjadi `published` agar ulasan tampil di website. Jangan mengubahnya menjadi `published` sebelum diperiksa.

#### Sheet `Settings`

Sheet ini disediakan untuk konfigurasi tambahan di masa mendatang dengan kolom `key` dan `value`. Versi awal project belum membutuhkan isian pada sheet ini.

## 5. Deployment Google Apps Script

1. Setelah `setupProject()` selesai, kembali ke editor Apps Script.
2. Pilih **Deploy > New deployment**.
3. Klik ikon jenis deployment dan pilih **Web app**.
4. Isi pengaturan:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Klik **Deploy**, lalu selesaikan otorisasi jika diminta.
6. Salin URL Web App yang berakhiran `/exec`.
7. Saat melakukan perubahan pada Code.gs, buat deployment versi baru melalui **Deploy > Manage deployments > Edit > New version > Deploy**. URL Web App biasanya tetap sama.

> Catatan akses: Spreadsheet tidak perlu dibagikan kepada publik. Web App berjalan atas izin pemilik script. Namun, karena halaman pengunjung perlu membaca data publik dan mengirim ulasan, endpoint Web App dapat diakses publik. Jangan menambahkan fungsi administratif atau fungsi edit data bisnis ke endpoint publik ini.

## 6. Menghubungkan frontend ke Apps Script

1. Pada folder utama project, buat atau buka file `.env.local`.
2. Isi:

   ```env
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/PASTE_DEPLOYMENT_ID/exec
   ```

3. Ganti URL contoh dengan URL Web App hasil deployment Anda.
4. Simpan file, lalu **restart** server Vite (`Ctrl+C`, kemudian `npm run dev`).
5. Muat ulang website. Data bisnis, produk aktif, dan review published akan dimuat dari Spreadsheet.

### Cara komunikasi dan penanganan CORS

- Pembacaan data menggunakan JSONP melalui `<script>` dengan callback yang dibuat secara dinamis.
- Pengiriman ulasan menggunakan HTML form POST yang ditargetkan ke iframe tersembunyi. Request ini tidak memakai `mode: no-cors`.
- Browser tidak menganggap event iframe sebagai bukti penyimpanan. Setelah POST dikirim, browser melakukan polling action `reviewStatus` melalui JSONP menggunakan `request_id`.
- Backend hanya mengembalikan status `saved` apabila `request_id` benar-benar ditemukan pada sheet `Reviews`.
- Jika konfirmasi tidak diterima sampai batas waktu, website menampilkan pesan bahwa status belum terkonfirmasi. Periksa Spreadsheet terlebih dahulu sebelum pelanggan mencoba mengirim ulang.

Pola ini menghindari ketergantungan pada pembacaan response POST lintas-domain yang dibatasi browser. Tetap lakukan pengujian pada deployment Web App dan domain hosting yang benar-benar akan digunakan.

## 7. Memasukkan Google Maps

Isi kolom berikut pada baris bisnis di `Business_Info`:

- `address`: alamat yang akan dicari pada peta.
- `maps_url`: link Google Maps untuk petunjuk arah (opsional; jika kosong, link petunjuk arah dibentuk dari alamat).
- `maps_review_url`: link Google Maps Review bisnis Anda.

Peta embed dibuat dari nilai `address`. Untuk tautan review, gunakan link resmi yang Anda salin dari Google Business Profile/Google Maps. Project tidak mengirim review ke Google Maps secara otomatis.

**Alur yang benar:**

1. Pelanggan mengirim review pada website.
2. Backend menyimpan review ke Spreadsheet sebagai `pending`.
3. Website mengonfirmasi bahwa data berhasil tersimpan.
4. Pelanggan dapat menekan tombol menuju Google Maps.
5. Pelanggan menulis dan mengirim review Google Maps sendiri menggunakan akun Google.

Review pada website dan review Google Maps adalah dua sistem terpisah. Kolom `google_maps_clicked` hanya mencatat klik tombol, bukan bukti review Google Maps sudah dipublikasikan.

## 8. Mengelola konten

- **Mengubah nama/deskripsi/cerita/alamat/jam:** edit baris kedua di `Business_Info`.
- **Menambah produk:** tambahkan baris di `Products`.
- **Mengubah foto produk:** isi `image_url` dengan URL gambar HTTPS yang dapat diakses publik.
- **Menyembunyikan produk:** ubah `is_active` menjadi `FALSE`.
- **Mengurutkan produk:** atur angka pada `display_order`.
- **Mempublikasikan review:** periksa baris pada `Reviews`, lalu ubah `status` dari `pending` menjadi `published`.
- **Menyembunyikan review:** ubah `status` kembali menjadi `pending`.

Website hanya menampilkan produk aktif dan review published.

## 9. Deployment frontend

Project dapat di-build menjadi file statis:

```bash
npm run build
```

Folder hasil build adalah `dist/`. Upload folder tersebut ke layanan hosting statis seperti Netlify, Vercel, atau hosting lain yang mendukung Vite.

Pada pengaturan environment variable di hosting, tambahkan:

- Name: `VITE_APPS_SCRIPT_URL`
- Value: URL Web App Google Apps Script yang berakhiran `/exec`

Lakukan build/deploy ulang setelah mengubah environment variable. Jangan mengunggah file `.env.local` ke repositori publik.

## 10. Keamanan dan batasan

- Spreadsheet tidak dibagikan langsung kepada pengunjung.
- Validasi nama, rating, komentar, ID permintaan, dan URL gambar dilakukan di backend.
- Review pengunjung disimpan sebagai teks; React merender teks secara escaped, bukan sebagai HTML.
- Ada honeypot dan penahan duplikasi berdasarkan kombinasi nama/komentar dalam jangka waktu singkat.
- Google Apps Script tidak menyediakan alamat IP pengunjung pada event `doPost` standar. Karena itu, proteksi spam dasar ini bukan pengganti CAPTCHA/WAF. Jika endpoint mulai menerima spam, tambahkan verifikasi server-side seperti Cloudflare Turnstile sebelum dipakai secara luas.
- Jangan pernah menambahkan API key rahasia, token admin, atau fungsi administratif pada frontend.
- `maps_review_url` hanya mengarahkan pengguna ke halaman review Google Maps; aplikasi ini tidak mempublikasikan ulasan ke Google Maps melalui API.

## 11. Troubleshooting

**Data tidak muncul / pesan server tidak merespons**
- Pastikan `VITE_APPS_SCRIPT_URL` berakhiran `/exec`, bukan `/dev`.
- Pastikan akses Web App adalah `Anyone` dan deployment dijalankan sebagai pemilik script.
- Pastikan `spreadsheetId` di `Code.gs` benar.
- Pastikan fungsi `setupProject()` sudah dijalankan.
- Setelah mengubah Apps Script, buat deployment versi baru.
- Restart Vite setelah mengubah `.env.local`.

**Review tidak mendapat konfirmasi**
- Periksa apakah baris review masuk di sheet `Reviews`.
- Pastikan header `request_id` ada. Jalankan `setupProject()` jika sheet belum dibuat oleh project ini.
- Pastikan URL yang dipakai frontend mengarah ke deployment versi terbaru.
- Jangan mengirim ulang sebelum memeriksa Spreadsheet karena request pertama mungkin sudah tersimpan.

**Produk tidak terlihat**
- Pastikan `product_name` terisi.
- Pastikan `is_active` bernilai `TRUE`, `true`, `1`, `yes`, atau `aktif`.
- Pastikan `image_url` menggunakan HTTPS jika foto ingin dimunculkan.

**Review tidak terlihat**
- Review baru memang berstatus `pending`.
- Ubah `status` menjadi `published` setelah melakukan moderasi.

## 12. Struktur folder

```text
siomay-business-website/
├── public/
│   ├── images/
│   │   └── siomay-illustration.svg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LocationSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductSection.jsx
│   │   ├── RatingForm.jsx
│   │   ├── ReviewCard.jsx
│   │   ├── ReviewSection.jsx
│   │   ├── ReviewSuccessModal.jsx
│   │   └── StarRating.jsx
│   ├── config/config.js
│   ├── services/api.js
│   ├── utils/format.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── apps-script/
│   ├── Code.gs
│   └── appsscript.json
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 13. Sumber dokumentasi teknologi

- [Vite — Getting Started](https://vite.dev/guide/)
- [Tailwind CSS — Install with Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Google Apps Script — Web Apps](https://developers.google.com/apps-script/guides/web)
- [Google Apps Script — Content Service](https://developers.google.com/apps-script/guides/content)
