# Portofolio Website + Dashboard CMS — Sandi Virgiawan

Website portofolio **Fullstack Developer** bergaya **bold typographic + flat color blocking** (blok biru & putih berselang-seling, tipografi Anton raksasa, aksen kuning `#FFE81F`, foto cutout di depan teks, animasi scroll berbasis GSAP + ScrollTrigger + Lenis) lengkap dengan **Dashboard Admin CMS** berbasis Next.js App Router dan Supabase.

---

## Fitur Utama

- **Tampilan Publik (`/`)**:
  - Header fixed dengan garis progress scroll kuning, indikator menu aktif (ScrollTrigger), auto-hide saat scroll turun, dan overlay biru penuh di mobile.
  - Hero dengan teks Display XL di belakang foto cutout transparan serta parallax berlapis.
  - Stats dengan animasi angka naik (`CountUp`).
  - Services dengan scroll-snap horizontal di mobile dan parallax ringan di desktop.
  - Selected Work bergaya halaman peluncuran produk: sticky section berselang-seling biru/putih, zoom + parallax berlapis, indikator nomor proyek di sisi layar, serta tabel indeks proyek lainnya dengan hover preview di desktop.
  - Testimonial slider 2 kartu (mendukung swipe mobile & navigasi keyboard).
  - Workstation / Process dengan langkah kerja bernomor.
  - About (Bio, Skills, Tools, Experience, Education, tombol unduh CV).
  - Contact dengan Circle CTA "HIRE ME", form kontak tersimpan ke database, dan Footer biru dengan fitur salin email sekali klik.
- **Halaman Detail Proyek (`/work/[slug]`)**: Hero biru, Problem/Solution/Result, Content Blocks dinamis (teks, gambar penuh, grid 2/3 gambar, video, kutipan, code snippet), dan tombol `NEXT PROJECT ↗`.
- **Dashboard CMS (`/admin`)**: Terproteksi Supabase Auth, CRUD penuh untuk seluruh konten, kompresi gambar otomatis ke WebP (menjaga transparansi cutout), drag-and-drop urutan proyek, autosave draft, Media Library, Kotak Masuk pesan, dan revalidasi cache instan tanpa deploy ulang.

---

## 1. Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Tanpa konfigurasi Supabase pun, website sudah menampilkan data contoh yang lengkap.

---

## 2. Setup Supabase (Database, Auth, Storage)

1. Buat proyek baru di [Supabase](https://supabase.com).
2. Salin `.env.example` menjadi `.env.local` dan isi kredensial dari **Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3. Buka **SQL Editor** di dashboard Supabase, lalu jalankan isi file migrasi:
   - `supabase/migrations/20260412000001_initial_schema.sql` (membuat seluruh tabel, index, kebijakan RLS, dan bucket storage `media`).
4. (Opsional, disarankan) Jalankan file seed agar database langsung terisi data contoh:
   - `supabase/seed.sql`

---

## 3. Membuat Akun Admin

1. Di dashboard Supabase, buka menu **Authentication → Users**.
2. Klik **Add user → Create new user**.
3. Masukkan email (misal `sandivirgiawan64@gmail.com`) dan password yang kuat, centang **Auto Confirm User**, lalu klik **Create user**.
4. Buka `/admin/login` di website kamu dan masuk menggunakan akun tersebut.

---

## 4. Cara Mengisi & Mengubah Konten Lewat Dashboard

Setelah login ke `/admin`:
- **Hero & Profile**: ubah teks hero kiri/kanan (gunakan Enter untuk baris baru), upload foto cutout hero, bio, dan file CV (PDF).
- **Stats**: tambah/edit/urutkan angka statistik pengalaman kerja.
- **Services**: kelola kartu layanan dan gambarnya.
- **Projects**: tambah proyek baru, aktifkan **Featured** agar tampil sebagai sticky section, susun blok konten dengan **Content Blocks Builder**, dan seret baris (drag & drop) untuk mengatur urutan.
- **Testimonials / Workstation / About / Contact & Social**: ubah seluruh bagian website tanpa menyentuh kode.
- **Site Settings**: ubah judul SEO, deskripsi, OG image, warna utama/aksen, atau matikan animasi global.
- **Messages**: baca dan kelola pesan masuk dari form kontak.

Setiap kali tombol **Simpan** ditekan, dashboard otomatis memanggil `/api/revalidate` sehingga perubahan langsung tampil di halaman publik.

---

## 5. Cara Membuat Foto Cutout Hero (WebP Transparan < 200KB)

Agar efek foto berada **di depan teks raksasa** pada Hero terlihat maksimal:
1. Ambil foto setengah badan dengan pencahayaan merata dan pose tegap menghadap kamera.
2. Hapus background menggunakan alat seperti [remove.bg](https://www.remove.bg), Figma, atau Photoshop, lalu simpan sebagai **PNG transparan** (resolusi disarankan tinggi 900–1200px).
3. Masuk ke `/admin/profile` dan unggah foto PNG tersebut pada kolom **Foto Cutout Hero**.
4. Dashboard akan **otomatis mengompresi dan mengonversi** file ke format **WebP dengan transparansi** (umumnya di bawah 150KB) sebelum menyimpannya ke Supabase Storage.

---

## 6. Deploy ke Vercel

1. Push repositori ini ke GitHub.
2. Impor proyek di [Vercel](https://vercel.com).
3. Tambahkan Environment Variables berikut di **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (isi dengan domain produksi, misal `https://sandivirgiawan.vercel.app`)
4. Klik **Deploy**. Setelah live, tambahkan domain produksi ke **Supabase → Authentication → URL Configuration → Site URL**.
