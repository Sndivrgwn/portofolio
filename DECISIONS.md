# Keputusan Arsitektur & Implementasi (DECISIONS.md)

Dokumen ini mencatat keputusan teknis yang diambil saat membangun website portofolio dan Dashboard CMS untuk **Sandi Virgiawan** berdasarkan `docs/PORTFOLIO_SPEC.md`.

## 1. Next.js 16.5 Conventions (`proxy.ts` & `cacheComponents`)
- **Proteksi Route Admin menggunakan `proxy.ts`**: Pada Next.js 16.5, konvensi `middleware.ts` telah dideprekasi dan diganti menjadi `proxy.ts` dengan export `proxy()`. Proteksi route `/admin/*` diimplementasikan di `proxy.ts` yang memanggil `updateSession()` dari `lib/supabase/middleware.ts`.
- **Caching & On-Demand Revalidation**: Karena `cacheComponents: true` aktif di `next.config.ts`, pengambilan data publik di `lib/data.ts` menggunakan direktif `'use cache'` dengan `cacheTag('portfolio')` dan klien Supabase stateless tanpa cookie (`createPublicSupabaseClient`). Setiap kali admin menyimpan perubahan di `/admin`, klien memanggil `POST /api/revalidate` yang memicu `revalidateTag('portfolio', 'max')` dan `revalidatePath()` sehingga perubahan tampil tanpa deploy ulang.

## 2. Fallback Seed Data Tanpa Konfigurasi Supabase
- Agar proyek langsung bisa dijalankan dan ditinjau segera setelah `npm install && npm run dev`, `lib/data.ts` otomatis menyajikan data contoh dari `lib/seed-data.ts` (identik dengan `supabase/seed.sql`) apabila variabel lingkungan Supabase belum diisi.
- Begitu `.env.local` diisi dan migrasi SQL dijalankan, seluruh tampilan publik otomatis membaca langsung dari PostgreSQL Supabase.

## 3. Aset Visual Placeholder Flat 2D
- Sesuai larangan 3D/shadow/gradient pada tampilan publik, dibuat aset SVG flat di `public/placeholders/` hanya menggunakan palet token desain (`#4468D8`, `#2F4FB8`, `#8FA6E8`, `#FFE81F`, `#0B0B0B`, `#FFFFFF`, `#EDEDED`).
- Foto Hero sebelum diisi menampilkan siluet cutout transparan (`public/placeholders/hero-cutout.svg`) di depan teks Display XL.

## 4. Drag-and-Drop Urutan Proyek
- Pengurutan proyek di `/admin/projects` menggunakan native HTML5 Drag and Drop (tanpa library pihak ketiga yang berpotensi konflik peer dependency dengan React 19.3) dan langsung menyimpan `sort_order` ke Supabase sekaligus memicu revalidasi.

## 5. Kompresi WebP di Sisi Client
- `lib/image-compress.ts` mengonversi gambar unggahan ke format `image/webp` menggunakan Canvas API dengan `ctx.clearRect()` agar kanal transparansi (alpha) pada foto cutout Hero tetap terjaga dan ukuran file tetap ringan (< 200KB).

## 6. Struktur Multi-Bahasa (Siap Dikembangkan)
- Konten awal ditulis dalam Bahasa Indonesia (`lang="id"`). Struktur tabel dan komponen memisahkan teks UI dan konten database sehingga penambahan kolom/locale Inggris di masa depan dapat dilakukan tanpa merombak layout.
