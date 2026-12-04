# PORTFOLIO WEBSITE + DASHBOARD CMS: SPEC UNTUK AI
**Pemilik: Sandi Virgiawan, Fullstack Developer**

> Dokumen ini adalah brief lengkap untuk AI coding assistant (Claude Code, Cursor, dll.).
> Bangun SELURUH proyek sesuai spesifikasi di bawah. Jika ada hal yang ambigu, ambil keputusan yang paling masuk akal, tulis di `DECISIONS.md`, lalu lanjut. Jangan berhenti untuk bertanya kecuali benar-benar buntu.
> Referensi visual: gaya "bold typographic + flat color blocking" (blok biru dan putih berselang-seling, judul condensed uppercase raksasa, aksen kuning, foto cutout di depan teks). Jika gambar referensi ikut dilampirkan, jadikan acuan utama untuk nuansa dan komposisi.

---

## 0. DATA PEMILIK

| Field | Isi |
|---|---|
| Nama lengkap | Sandi Virgiawan |
| Spesialisasi | Fullstack Developer |
| Kota / Negara | Bandung, Indonesia |
| Email | sandivirgiawan64@gmail.com |
| Bahasa konten | Indonesia (siapkan struktur agar bisa ditambah Inggris nanti) |
| Warna utama | Biru `#4468D8` (mendekati referensi; alternatif yang lebih menyala: `#2B6BFF`) |
| Warna aksen | Kuning `#FFE81F` |

Untuk konten yang belum tersedia (bio, proyek, pengalaman, testimoni, dll.), gunakan data contoh yang jelas ditandai "Contoh" dan pastikan semuanya bisa diganti lewat dashboard. Foto Sandi dipasang lewat dashboard; sebelum ada foto, tampilkan placeholder siluet.

---

## 1. TUJUAN

Bangun website portofolio **fullstack developer** dengan:

1. **Tampilan publik**: gaya **bold typographic + flat color blocking**, dengan **animasi berbasis scroll** ala halaman peluncuran produk (seperti halaman iPhone atau Samsung Galaxy): sticky section, parallax berlapis, counter angka, zoom dan reveal, teks raksasa yang bergerak saat scroll.
2. **Dashboard admin**: tempat pemilik mengisi dan mengubah seluruh konten tanpa menyentuh kode.

**Tidak ada elemen 3D.** Jangan pakai Three.js, Spline, WebGL, atau model 3D. Semua efek dibuat dengan HTML, CSS, SVG, gambar, dan GSAP.

---

## 2. TECH STACK (WAJIB)

| Kebutuhan | Pilihan |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS + CSS variables untuk design token |
| Animasi scroll | GSAP + ScrollTrigger |
| Smooth scroll | Lenis (terhubung ke ScrollTrigger) |
| Database, Auth, Storage | Supabase (Postgres, Auth, Storage) |
| Form dan validasi | React Hook Form + Zod |
| Upload gambar | Supabase Storage, kompresi dan konversi ke WebP di sisi client sebelum upload (foto cutout memakai WebP dengan transparansi) |
| Deploy target | Vercel |

Gunakan `next/image` untuk semua gambar dan `next/font` untuk font.

---

## 3. DESIGN SYSTEM

### 3.1 Prinsip
- **Color blocking**: setiap section satu blok warna penuh. Berselang-seling antara biru (section "panggung") dan putih/abu terang (section "konten").
- **Tipografi sebagai visual utama**: judul uppercase, condensed, sangat besar, rapat.
- **Flat**: tanpa shadow, tanpa gradient, tanpa glassmorphism. Kedalaman hanya dari layering (foto di depan teks) dan parallax.
- Kuning dipakai hemat sebagai penanda aksi (tombol, menu aktif, lingkaran CTA). Maksimal 2 elemen kuning per layar.

### 3.2 Design token

```css
:root {
  --blue: #4468D8;
  --blue-deep: #2F4FB8;     /* untuk kartu di atas blok biru, atau hover */
  --blue-soft: #8FA6E8;     /* panel gambar bernuansa biru muda */
  --yellow: #FFE81F;
  --ink: #0B0B0B;           /* teks gelap */
  --paper: #FFFFFF;
  --gray: #EDEDED;          /* kartu testimoni, panel abu */
  --muted: #6F6F6F;
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-pill: 999px;
}
```

- Teks di atas biru: putih. Teks di atas putih/abu: `--ink`. Teks di atas kuning: `--ink`.
- Kuning jangan dipakai untuk teks paragraf kecil. Hanya untuk teks besar/tebal, pill, dan indikator.
- Light mode saja pada tampilan publik (blok biru dan putih sudah jadi identitas). Dashboard boleh punya dark mode.

### 3.3 Tipografi
- **Display**: font condensed bold, uppercase: **Anton** (utama) atau Bebas Neue / Oswald (alternatif), via `next/font`.
  - Display XL (hero): `clamp(4rem, 15vw, 15rem)`, line-height 0.88, letter-spacing -0.01em
  - H2 (judul section): `clamp(2.5rem, 8vw, 7rem)`, uppercase
  - Angka statistik: `clamp(3.5rem, 10vw, 9rem)`
- **Body/label**: **Inter**. Body 1rem sampai 1.125rem. Label kecil 0.75rem, uppercase, letter-spacing 0.06em.
- Rata kiri sebagai default. Teks besar boleh ditumpuk per baris dan digeser (offset) seperti "HAVE A PROJECT? / LET'S TALK" yang baris keduanya menjorok ke kanan.

### 3.4 Komponen dasar
- **Pill button**: kuning, teks `--ink`, bold, radius pill, dengan ikon panah kecil (↗). Hover: sedikit membesar (scale 1.05) dan panah bergeser.
- **Lingkaran CTA**: lingkaran kuning besar (sekitar 140px sampai 200px) berisi teks "HIRE ME" dan panah, berputar pelan atau bereaksi pada hover.
- **Kartu**: radius `--radius-md`, tanpa shadow, latar abu atau biru muda, dengan gambar di dalam.
- **Ikon sosial**: lingkaran outline putih tipis (di blok biru) berisi ikon.
- **Navigasi**: teks kecil uppercase, item aktif berwarna kuning.

### 3.5 Grid dan spasi
- Mobile: 4 kolom, margin 16px. Tablet: 8 kolom. Desktop: 12 kolom, margin 40px, max-width 1600px.
- Padding vertikal section: `clamp(4rem, 10vw, 9rem)`.
- Buat komponen `<Section tone="blue|white|gray">` dan `<Grid>` agar konsisten.

---

## 4. HALAMAN PUBLIK

Satu halaman utama (`/`) dengan section berikut, plus halaman detail proyek (`/work/[slug]`).

### 4.1 Navigasi
- Header fixed: logo teks `SANDI.dev` (atau dari dashboard) di kiri; menu Home, Services, Works, Testimonial, Contact di tengah/kanan; pill kuning "HIRE ME" di kanan.
- Item menu aktif menjadi kuning mengikuti section yang sedang terlihat (ScrollTrigger).
- Mobile: tombol teks "MENU" membuka overlay biru penuh dengan menu bertipografi besar.
- Header menyembunyikan diri saat scroll turun, muncul saat scroll naik. Garis progress scroll tipis berwarna kuning di tepi atas.

### 4.2 Hero (blok biru)
Komposisi seperti referensi:
- Teks Display XL di kiri (contoh: `FULLSTACK / DEVELOPER`) dan di kanan (contoh: `BUILD / SHIP / SCALE`), semuanya putih, uppercase, ditumpuk. Isi teks diambil dari dashboard.
- **Foto cutout Sandi di tengah, berada DI DEPAN teks** (z-index lebih tinggi) sehingga teks tampak "di belakang" orang. Foto dipotong tanpa background (WebP transparan).
- Kiri bawah: sapaan `HI, I AM SANDI` dan paragraf singkat. Kanan atas: `FOLLOW ME` dengan ikon sosial lingkaran, dan satu kalimat deskripsi.
- **Animasi masuk**: baris teks naik dengan masking (stagger 0.08s), foto naik dan fade in.
- **Animasi scroll (parallax berlapis)**: teks kiri bergerak ke kiri-atas pelan, teks kanan ke kanan-bawah, foto bergerak paling lambat (atau sedikit membesar). Perbedaan kecepatan antar layer menciptakan kedalaman. Saat hero keluar, teks mengecil dan blok biru berganti ke section berikutnya.

### 4.3 Stats (blok biru lebih tua atau biru yang sama)
- Judul `MY WORK EXPERIENCE`.
- Empat statistik: angka raksasa + label kecil (contoh: `07+ YEARS OF EXPERIENCE`, `270+ PROJECTS DONE`, `12+ AWARDS WON`, `4.8 OVERALL RATING`). Seluruhnya dari dashboard (angka, sufiks, label).
- **Animasi**: counter naik dari 0 ke nilai akhir saat masuk viewport (sekali jalan, easing `power2.out`, durasi 1.5s).

### 4.4 Services (blok putih)
- Judul `MY SERVICES` dalam hitam.
- Daftar layanan (contoh: Web Development, API & Backend, Mobile/App, Deployment & DevOps) sebagai kartu: panel biru muda berisi screenshot/ilustrasi, judul tebal, deskripsi singkat, dan pill kuning `SEE DETAILS ↗`.
- Kartu bergulir horizontal di mobile (scroll-snap). Di desktop, kartu masuk berurutan dengan stagger dan parallax kecil pada gambar.

### 4.5 Selected Work (inti, sticky scroll ala halaman produk)
Untuk **setiap proyek unggulan**, buat satu **sticky section** setinggi sekitar 250vh sampai 300vh, latar bergantian biru dan putih:
1. Layar dikunci (pinned) selama scroll.
2. Nomor proyek raksasa (`01`, `02`, ...) dengan font Display, dan judul proyek, kategori, tahun muncul dengan reveal teks.
3. Screenshot aplikasi (dalam frame browser atau perangkat 2D sederhana) masuk dari bawah dengan parallax, lalu **zoom pelan** (scale 1 → 1.12) selama pin.
4. Dua sampai tiga gambar sekunder muncul berlapis dengan kecepatan parallax berbeda.
5. Tech stack ditampilkan sebagai deretan pill outline kecil.
6. Akhir pin: pill kuning `VIEW CASE STUDY ↗`.
7. Transisi ke proyek berikutnya: gambar mengecil keluar, blok warna berganti.

Indeks proyek tetap (`01 02 03 04`) di sisi layar, yang aktif berwarna kuning (di blok biru) atau biru (di blok putih).

Proyek non-unggulan ditampilkan sebagai **tabel indeks**: baris besar dengan nomor, judul uppercase, kategori, tahun. Hover (desktop) menampilkan preview gambar yang mengikuti kursor dan baris berubah biru.

### 4.6 Testimonial (blok putih)
- Slider dua kartu abu terang berdampingan: kutipan, foto kecil, nama, jabatan, perusahaan.
- Tombol navigasi: dua lingkaran kuning dengan panah kiri dan kanan. Mendukung swipe di mobile dan navigasi keyboard.

### 4.7 Process / Workstation (blok biru)
- Judul `MY WORKSTATION` (atau `MY PROCESS`), berisi foto meja kerja dan teks singkat, dan opsional langkah kerja bernomor (1. Discover, 2. Build, 3. Test, 4. Launch & Deliver). Konten dari dashboard.
- Gambar bergerak dengan parallax ringan.

### 4.8 About singkat (blok putih, opsional di atas Contact)
- Bio, skills, tools, pengalaman, pendidikan dalam daftar bergaris tipis. Tombol unduh CV (pill kuning).

### 4.9 Contact + Footer
- Blok putih: teks Display `HAVE A PROJECT?` dan `LET'S TALK` (baris kedua menjorok ke kanan), paragraf pendek, dan **lingkaran kuning "HIRE ME"** yang bisa diklik (menuju form/email).
- Form kontak sederhana (nama, email, pesan) yang tersimpan ke database.
- Blok biru footer: `EMAIL ME FOR ANY QUERIES`, email besar yang bisa disalin dengan sekali klik (feedback "Copied"), link navigasi, link sosial, `© 2026 Sandi Virgiawan`, tombol "Back to top ↑".

### 4.10 Halaman Detail Proyek (`/work/[slug]`)
1. Hero biru: judul Display, meta (peran, klien, tahun, durasi, tech stack).
2. Ringkasan: Problem, Solution, Result (tiga kolom).
3. Blok konten dinamis dari dashboard: teks, gambar penuh, grid 2 gambar, grid 3 gambar, video, kutipan, code snippet.
4. `NEXT PROJECT ↗` dengan judul proyek berikutnya dalam ukuran Display.
Animasi: reveal gambar saat masuk viewport, parallax ringan pada gambar penuh.

---

## 5. SPESIFIKASI ANIMASI

### 5.1 Setup
- `gsap.registerPlugin(ScrollTrigger)`. Integrasikan Lenis dengan ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` dan `gsap.ticker.add`).
- Gunakan `gsap.matchMedia()` untuk memisahkan perilaku desktop, mobile, dan reduced-motion.
- Bersihkan semua trigger saat unmount (`useGSAP` atau `gsap.context`).
- Komponen dan hook reusable: `useScrollReveal`, `<Parallax speed={0.3}>`, `<SplitLines>`, `<StickyScene>`, `<CountUp>`.

### 5.2 Aturan
- Hanya animasikan `transform` dan `opacity`. Jangan animasikan `width`, `height`, `top`, `left`.
- `will-change: transform` secukupnya.
- Easing: `power3.out` untuk masuk, `none` untuk scrubbed.
- Durasi reveal 0.8s sampai 1.2s, stagger 0.05s sampai 0.1s.
- Kecepatan parallax: layer jauh 0.1 sampai 0.2, layer dekat 0.3 sampai 0.5. Foto hero paling lambat.
- Pergantian blok warna antar section terjadi lewat batas section yang tegas (bukan fade warna).

### 5.3 Reduced motion dan mobile
- `prefers-reduced-motion: reduce`: matikan Lenis, parallax, pin, dan counter animasi (langsung tampil angka akhir). Fade sederhana saja.
- Mobile: tinggi pin maksimal 200vh, kurangi jumlah layer parallax, matikan hover-preview.
- Konten teks tetap terbaca tanpa JavaScript.

---

## 6. DASHBOARD ADMIN (`/admin`)

### 6.1 Autentikasi
- Login email dan password (Supabase Auth), satu admin. Semua route `/admin/*` diproteksi middleware, redirect ke `/admin/login` jika belum login.
- **Row Level Security**: publik hanya bisa `SELECT` data yang published, hanya admin yang bisa menulis.

### 6.2 Menu dan fitur

**Overview**: ringkasan jumlah proyek (published/draft), pesan masuk, tombol cepat "Tambah proyek" dan "Lihat website".

**Hero & Profile**
- Nama, spesialisasi, teks hero kiri dan kanan (multi-baris), sapaan, paragraf hero, teks logo.
- Upload foto cutout hero (WebP transparan) dan foto profil. Preview langsung.
- Bio, lokasi, upload CV (PDF).

**Stats**: daftar dinamis (angka, sufiks, label), bisa diurutkan.

**Services**: tambah, edit, hapus, urutkan layanan (judul, deskripsi, gambar, link detail).

**Projects**
- Tabel: thumbnail, judul, kategori, tahun, status (Draft/Published), Featured (toggle). Tambah, edit, hapus (dengan konfirmasi), duplikat, **drag and drop urutan**.
- Form: judul, slug otomatis, kategori, tahun, ringkasan, peran, klien, durasi, tech stack (tag input), Problem, Solution, Result, cover, gambar sekunder (upload, urutkan, alt text), link eksternal (GitHub, live demo), **content blocks builder** (teks, gambar penuh, grid 2/3 gambar, video, kutipan, code snippet), status, featured, SEO (title, description, OG image).
- Autosave draft dan tombol "Preview".

**Testimonials**: nama, jabatan, perusahaan, foto, kutipan, urutan, tampil/sembunyi.

**Workstation / Process**: judul, teks, foto, langkah kerja bernomor.

**About**: skills, tools, experience (periode, posisi, perusahaan), education.

**Contact & Social**: email, heading kontak, daftar link sosial (GitHub, LinkedIn, Instagram, dll.).

**Messages**: daftar pesan dari form kontak, tandai dibaca, hapus.

**Site Settings**: judul situs, deskripsi, favicon, OG image, warna utama dan aksen (color picker, default biru `#4468D8` dan kuning `#FFE81F`), toggle animasi global.

**Media Library**: grid semua gambar, hapus, salin URL.

### 6.3 Tampilan dashboard
- Pakai bahasa visual yang sama tapi lebih fungsional: font Anton hanya untuk judul halaman, Inter untuk sisanya; tombol utama kuning, sidebar biru.
- Sidebar kiri (desktop), bottom bar atau drawer (mobile). Form satu kolom di HP dengan tombol besar.
- Toast sukses/error, skeleton loading, empty state, validasi Zod dengan pesan di bawah field.
- Perubahan tampil di website tanpa deploy ulang (`revalidatePath` / ISR on-demand).

---

## 7. SKEMA DATABASE (SUPABASE / POSTGRES)

```sql
create table profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  logo_text text,
  hero_left_text text,        -- multi-baris, dipisah newline
  hero_right_text text,
  hero_greeting text,
  hero_intro text,
  hero_photo_url text,        -- WebP transparan
  photo_url text,
  bio text,
  location text,
  email text,
  cv_url text,
  skills text[] default '{}',
  tools text[] default '{}',
  experience jsonb default '[]',   -- [{period, title, company}]
  education jsonb default '[]',    -- [{period, title, school}]
  socials jsonb default '[]',      -- [{label, url}]
  contact_heading text,
  updated_at timestamptz default now()
);

create table stats (
  id uuid primary key default gen_random_uuid(),
  value numeric not null,
  suffix text default '',
  label text not null,
  sort_order int default 0
);

create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  link text,
  sort_order int default 0
);

create table testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  job_title text,
  company text,
  avatar_url text,
  quote text not null,
  visible boolean default true,
  sort_order int default 0
);

create table workstation (
  id uuid primary key default gen_random_uuid(),
  title text,
  body text,
  image_url text,
  steps jsonb default '[]'          -- [{title, description}]
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  year int,
  summary text,
  role text,
  client text,
  duration text,
  tools text[] default '{}',
  problem text,
  solution text,
  result text,
  cover_url text,
  gallery_urls text[] default '{}',
  external_links jsonb default '[]',
  blocks jsonb default '[]',
  featured boolean default false,
  status text default 'draft' check (status in ('draft','published')),
  sort_order int default 0,
  seo_title text,
  seo_description text,
  og_image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

create table site_settings (
  id uuid primary key default gen_random_uuid(),
  site_title text,
  site_description text,
  favicon_url text,
  og_image_url text,
  primary_color text default '#4468D8',
  accent_color text default '#FFE81F',
  animations_enabled boolean default true
);
```

Sertakan file migrasi SQL, kebijakan RLS, dan **seed data contoh** (1 profil, 4 statistik, 4 layanan, 2 testimoni, 1 workstation, 4 proyek, semua dengan gambar placeholder) agar website langsung terlihat penuh setelah setup.

Buat Supabase Storage bucket `media` (public read, write hanya admin).

---

## 8. PERFORMA, AKSESIBILITAS, SEO

**Performa**
- Target Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- Gambar WebP/AVIF, `sizes` benar, `priority` hanya untuk hero, lazy load sisanya. Foto cutout hero dikompres agar kurang dari 200KB.
- Hindari layout shift (dimensi atau aspect-ratio untuk semua gambar). Muat GSAP hanya di halaman yang butuh.

**Aksesibilitas**
- Kontras: putih di atas `#4468D8` sekitar 5:1 (lulus AA); teks `--ink` di atas kuning sangat tinggi. Jangan pakai kuning untuk teks kecil di latar putih.
- Navigasi keyboard penuh, focus ring jelas (outline 3px kuning di blok biru, biru tua di blok putih).
- Semantik HTML benar, heading berurutan, alt text semua gambar, hormati `prefers-reduced-motion`.
- Slider testimoni bisa dipakai dengan keyboard dan screen reader (`aria-live`, tombol berlabel).

**SEO**
- Metadata dinamis, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD tipe `Person`.

---

## 9. STRUKTUR FOLDER

```
/app
  /(public)
    page.tsx
    /work/[slug]/page.tsx
  /admin
    /login/page.tsx
    layout.tsx
    page.tsx
    /profile  /stats  /services  /projects  /testimonials
    /workstation  /about  /contact  /messages  /settings  /media
  /api
/components
  /ui          (PillButton, CircleCTA, Card, Input, Toast, Dialog, dll.)
  /public      (Header, Hero, Stats, Services, SelectedWork, StickyScene,
                Testimonials, Workstation, About, Contact, Footer)
  /admin       (Sidebar, ProjectForm, BlockBuilder, ImageUploader, dll.)
/lib
  supabase/ (client, server, middleware)
  gsap.ts
  validators.ts
/supabase
  migrations/
  seed.sql
DECISIONS.md
README.md
```

---

## 10. URUTAN PENGERJAAN

1. Setup proyek, Tailwind, design token, font (Anton + Inter), komponen UI dasar (PillButton, CircleCTA, Section, Grid).
2. Supabase: skema, RLS, storage, seed, klien server dan client.
3. Auth admin dan layout dashboard.
4. CRUD Profile/Hero, Stats, Services, Testimonials, Workstation, Contact, Settings.
5. CRUD Projects, uploader gambar, content block builder, drag and drop urutan.
6. Halaman publik statis dulu dengan data dari database: Header, Hero, Stats, Services, Testimonials, Workstation, Contact, Footer.
7. Selected Work: sticky section, parallax berlapis, indikator proyek, tabel indeks.
8. Halaman detail proyek dan blok konten dinamis.
9. Animasi lanjutan: parallax hero berlapis, counter, slider, transisi blok warna, reduced-motion, optimasi mobile.
10. Revalidate, SEO, aksesibilitas, tes performa, `README.md`.

---

## 11. DELIVERABLES

- Kode lengkap yang bisa dijalankan dengan `npm install && npm run dev`.
- `.env.example` berisi `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- `README.md` bahasa Indonesia: setup Supabase, migrasi dan seed, membuat akun admin, deploy ke Vercel, cara mengisi konten lewat dashboard, cara membuat foto cutout (hapus background lalu simpan sebagai WebP transparan).
- `DECISIONS.md` berisi keputusan yang kamu ambil sendiri.

## 12. KRITERIA SELESAI (CHECKLIST)

- [ ] Tampilan sesuai gaya referensi: blok biru/putih berselang-seling, judul condensed uppercase raksasa, aksen kuning, foto cutout di depan teks
- [ ] Hero dengan parallax berlapis, Stats dengan counter, Services, Selected Work (sticky + parallax), Testimonial slider, Workstation, Contact berfungsi
- [ ] Tidak ada library atau elemen 3D
- [ ] Semua konten (teks, angka, gambar, urutan, status) bisa diubah dari `/admin`
- [ ] Perubahan di dashboard muncul di website tanpa deploy ulang
- [ ] Dashboard terproteksi login dan nyaman dipakai di HP
- [ ] Animasi mulus 60fps di HP kelas menengah
- [ ] `prefers-reduced-motion` dihormati dan konten tetap terbaca
- [ ] Lighthouse mobile memenuhi target di bagian 8
- [ ] README lengkap dan proyek berjalan dari awal tanpa error

## 13. LARANGAN

- Jangan pakai 3D, WebGL, Three.js, Spline, atau Lottie yang berat.
- Jangan pakai shadow, gradient, glassmorphism, atau neumorphism di tampilan publik.
- Jangan tambah warna di luar biru, putih, abu, hitam, dan kuning.
- Jangan pakai lebih dari satu font display (Anton) dan satu font body (Inter).
- Jangan hardcode konten. Semua teks, angka, dan gambar harus berasal dari database.
- Jangan simpan kunci rahasia di kode client.
