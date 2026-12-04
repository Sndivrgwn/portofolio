-- Seed Data Contoh untuk Portfolio Sandi Virgiawan
-- Seluruh data contoh dapat diubah langsung lewat /admin

insert into public.profile (
  name,
  role,
  logo_text,
  hero_left_text,
  hero_right_text,
  hero_greeting,
  hero_intro,
  hero_photo_url,
  photo_url,
  bio,
  location,
  email,
  cv_url,
  skills,
  tools,
  experience,
  education,
  socials,
  contact_heading
) values (
  'Sandi Virgiawan',
  'Fullstack Developer',
  'SANDI.dev',
  E'FULLSTACK\nDEVELOPER',
  E'BUILD\nSHIP\nSCALE',
  'HI, I AM SANDI',
  '[Contoh] Fullstack Developer berbasis di Bandung yang membantu bisnis merancang, membangun, dan meluncurkan produk web modern dari arsitektur backend hingga antarmuka presisi.',
  '/placeholders/hero-cutout.svg',
  '/placeholders/avatar-1.svg',
  '[Contoh] Saya adalah Fullstack Developer dari Bandung, Indonesia dengan fokus pada arsitektur Next.js, TypeScript, dan sistem backend berbasis PostgreSQL. Saya percaya produk digital terbaik lahir dari kode yang rapi, performa tinggi, dan desain antarmuka yang tegas tanpa distraksi.',
  'Bandung, Indonesia',
  'sandivirgiawan64@gmail.com',
  '',
  array['Next.js & React', 'TypeScript', 'Node.js & REST/GraphQL', 'PostgreSQL & Supabase', 'Tailwind CSS', 'System Architecture', 'CI/CD & Cloud Deployment'],
  array['VS Code', 'Git & GitHub', 'Docker', 'Vercel', 'Supabase', 'Figma', 'Postman', 'Linux'],
  '[
    {"period": "2023 — Sekarang", "title": "[Contoh] Senior Fullstack Developer", "company": "Studio Digital Nusantara"},
    {"period": "2021 — 2023", "title": "[Contoh] Fullstack Engineer", "company": "Karya Teknologi Bandung"},
    {"period": "2019 — 2021", "title": "[Contoh] Frontend & Backend Developer", "company": "Freelance & Agensi Kreatif"}
  ]'::jsonb,
  '[
    {"period": "2015 — 2019", "title": "[Contoh] S1 Teknik Informatika", "school": "Universitas Teknologi Bandung"}
  ]'::jsonb,
  '[
    {"label": "GitHub", "url": "https://github.com/sandivirgiawan"},
    {"label": "LinkedIn", "url": "https://linkedin.com/in/sandivirgiawan"},
    {"label": "Instagram", "url": "https://instagram.com/sandivirgiawan"},
    {"label": "X", "url": "https://x.com/sandivirgiawan"}
  ]'::jsonb,
  E'HAVE A PROJECT?\nLET''S TALK'
);

insert into public.stats (value, suffix, label, sort_order) values
  (7, '+', 'YEARS OF EXPERIENCE', 1),
  (85, '+', 'PROJECTS DONE', 2),
  (12, '+', 'AWARDS & RECOGNITION', 3),
  (4.9, '', 'OVERALL CLIENT RATING', 4);

insert into public.services (title, description, image_url, link, sort_order) values
  ('Web Development', '[Contoh] Pengembangan aplikasi web modern berbasis Next.js dan React dengan performa tinggi, SEO kuat, dan antarmuka responsif.', '/placeholders/service-web.svg', '#contact', 1),
  ('API & Backend Systems', '[Contoh] Perancangan API yang aman, database PostgreSQL terstruktur, autentikasi, serta integrasi layanan pembayaran dan pihak ketiga.', '/placeholders/service-api.svg', '#contact', 2),
  ('Web App & PWA', '[Contoh] Aplikasi web interaktif setara aplikasi native dengan dukungan offline, sinkronisasi realtime, dan pengalaman mobile-first.', '/placeholders/service-mobile.svg', '#contact', 3),
  ('Deployment & DevOps', '[Contoh] Otomatisasi pipeline CI/CD, optimasi Core Web Vitals, konfigurasi cloud di Vercel/Docker, dan pemantauan produksi.', '/placeholders/service-devops.svg', '#contact', 4);

insert into public.testimonials (name, job_title, company, avatar_url, quote, visible, sort_order) values
  ('Raka Pratama', 'Product Manager', '[Contoh] PT Karsa Digital', '/placeholders/avatar-1.svg', '[Contoh] Sandi tidak hanya menulis kode yang bersih, tapi juga memahami kebutuhan bisnis secara menyeluruh. Platform SaaS kami meluncur lebih cepat dari jadwal dengan skor performa di atas 95.', true, 1),
  ('Nadia Kusuma', 'Founder & CEO', '[Contoh] RuangKarya Studio', '/placeholders/avatar-2.svg', '[Contoh] Komunikasi sangat jelas dari tahap desain teknis hingga rilis produksi. Dashboard CMS yang dibangun memudahkan tim kami mengelola konten harian tanpa bantuan teknis.', true, 2),
  ('Dimas Mahendra', 'CTO', '[Contoh] Logistik Cepat ID', '/placeholders/avatar-1.svg', '[Contoh] Migrasi sistem backend dan antarmuka operasional kami berjalan mulus tanpa downtime. Sangat direkomendasikan untuk proyek fullstack yang menuntut ketepatan.', true, 3);

insert into public.workstation (title, body, image_url, steps) values (
  'MY WORKSTATION',
  '[Contoh] Ruang kerja minimalis di Bandung tempat setiap arsitektur aplikasi dirancang, diuji, dan diluncurkan. Proses kerja yang terstruktur memastikan setiap proyek transparan dan terukur.',
  '/placeholders/workstation.svg',
  '[
    {"title": "Discover", "description": "[Contoh] Memetakan kebutuhan bisnis, alur pengguna, dan spesifikasi teknis secara rinci sebelum menulis baris kode pertama."},
    {"title": "Build", "description": "[Contoh] Mengembangkan frontend dan backend secara paralel dengan komponen modular, validasi ketat, dan skema database yang skalabel."},
    {"title": "Test", "description": "[Contoh] Pengujian fungsional, responsivitas lintas perangkat, aksesibilitas, serta audit kecepatan dan keamanan."},
    {"title": "Launch & Deliver", "description": "[Contoh] Deploy ke produksi dengan monitoring, dokumentasi lengkap, dan pendampingan serah terima dashboard."}
  ]'::jsonb
);

insert into public.projects (
  slug, title, category, year, summary, role, client, duration, tools,
  problem, solution, result, cover_url, gallery_urls, external_links, blocks,
  featured, status, sort_order, seo_title, seo_description
) values
(
  'kasirku-pos-cloud',
  'KasirKu POS Cloud [Contoh]',
  'Fullstack SaaS',
  2026,
  '[Contoh] Sistem kasir berbasis cloud dan manajemen inventori multi-cabang untuk jaringan kedai kopi dan ritel modern.',
  'Lead Fullstack Developer',
  '[Contoh] KasirKu Indonesia',
  '12 Minggu',
  array['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
  '[Contoh] Jaringan kedai dengan 15 cabang mengalami keterlambatan sinkronisasi stok dan laporan penjualan harian yang masih direkap manual lewat spreadsheet.',
  '[Contoh] Membangun aplikasi POS web-first dengan sinkronisasi realtime berbasis Postgres, manajemen peran kasir/manajer, serta analitik penjualan otomatis.',
  '[Contoh] Waktu tutup buku harian turun 78%, akurasi stok meningkat hingga 99,4%, dan digunakan oleh lebih dari 40 gerai aktif.',
  '/placeholders/project-1.svg',
  array['/placeholders/project-detail-a.svg', '/placeholders/project-detail-b.svg'],
  '[{"label": "Live Demo", "url": "https://example.com"}, {"label": "GitHub", "url": "https://github.com/sandivirgiawan"}]'::jsonb,
  '[
    {"id": "b1", "type": "text", "heading": "Arsitektur Realtime Multi-Cabang", "content": "[Contoh] Setiap transaksi kasir langsung mencatat mutasi stok secara atomik di PostgreSQL menggunakan Row Level Security untuk memisahkan data antar tenant."},
    {"id": "b2", "type": "image_full", "url": "/placeholders/project-detail-a.svg", "caption": "[Contoh] Tampilan dasbor ringkasan omzet dan pergerakan stok harian."},
    {"id": "b3", "type": "quote", "content": "[Contoh] Tim operasional kami kini bisa memantau performa 15 cabang secara langsung dari ponsel tanpa menunggu laporan malam.", "author": "Operasional KasirKu"},
    {"id": "b4", "type": "code", "language": "sql", "code": "create policy \"Tenant isolation\" on sales\n  for select using (auth.jwt() ->> ''tenant_id'' = tenant_id::text);"}
  ]'::jsonb,
  true,
  'published',
  1,
  'KasirKu POS Cloud — Studi Kasus Fullstack SaaS',
  'Studi kasus pembangunan sistem POS berbasis cloud dengan Next.js dan PostgreSQL oleh Sandi Virgiawan.'
),
(
  'karyahub-workspace',
  'KaryaHub Workspace [Contoh]',
  'Web Platform',
  2025,
  '[Contoh] Platform kolaborasi proyek, penagihan invoice otomatis, dan portal klien untuk agensi kreatif dan konsultan.',
  'Fullstack Engineer',
  '[Contoh] KaryaHub Studio',
  '10 Minggu',
  array['Next.js', 'React', 'Node.js', 'PostgreSQL', 'GSAP'],
  '[Contoh] Agensi kreatif kesulitan melacak revisi desain, persetujuan klien, dan status pembayaran yang tersebar di email dan chat.',
  '[Contoh] Merancang portal terpadu dengan timeline proyek interaktif, unggah aset terkompresi otomatis, dan generator invoice PDF sekali klik.',
  '[Contoh] Mempercepat persetujuan klien hingga 2,5x lipat dan mengurangi keterlambatan pembayaran invoice sebesar 45%.',
  '/placeholders/project-2.svg',
  array['/placeholders/project-detail-b.svg', '/placeholders/project-detail-a.svg'],
  '[{"label": "Live Demo", "url": "https://example.com"}]'::jsonb,
  '[
    {"id": "b1", "type": "text", "heading": "Portal Klien Tanpa Hambatan", "content": "[Contoh] Klien dapat meninjau progres milestone, memberikan komentar kontekstual, dan mengunduh tagihan dari satu tautan aman."},
    {"id": "b2", "type": "image_grid_2", "images": [{"url": "/placeholders/project-detail-a.svg", "caption": "Ringkasan Milestone"}, {"url": "/placeholders/project-detail-b.svg", "caption": "Manajemen Invoice"}]}
  ]'::jsonb,
  true,
  'published',
  2,
  'KaryaHub Workspace — Studi Kasus Web Platform',
  'Platform kolaborasi proyek dan portal klien untuk agensi kreatif.'
),
(
  'bandung-transit-live',
  'Bandung Transit Live [Contoh]',
  'PWA & Mobility',
  2025,
  '[Contoh] Aplikasi web progresif untuk pelacakan rute transportasi publik, estimasi kedatangan, dan panduan koridor di Bandung.',
  'Fullstack Developer',
  '[Contoh] Inisiatif Mobilitas Bandung',
  '8 Minggu',
  array['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase Realtime'],
  '[Contoh] Penumpang kesulitan mengetahui jadwal kedatangan angkutan koridor dan titik transit terdekat secara akurat di perangkat seluler kelas menengah.',
  '[Contoh] Membangun PWA ringan di bawah 120KB dengan peta rute 2D cepat, pencarian halte instan, dan mode hemat data.',
  '[Contoh] Mencapai skor Lighthouse Performance 97 di mobile dengan lebih dari 18.000 pengguna aktif bulanan.',
  '/placeholders/project-3.svg',
  array['/placeholders/project-detail-a.svg', '/placeholders/project-detail-b.svg'],
  '[{"label": "GitHub", "url": "https://github.com/sandivirgiawan"}]'::jsonb,
  '[
    {"id": "b1", "type": "text", "heading": "Optimasi Mobile Kelas Menengah", "content": "[Contoh] Seluruh aset ikon menggunakan SVG ringan dan caching agresif agar tetap dapat dibuka pada koneksi 3G yang tidak stabil."}
  ]'::jsonb,
  true,
  'published',
  3,
  'Bandung Transit Live — Studi Kasus PWA',
  'Aplikasi web progresif untuk pelacakan transportasi publik di Bandung.'
),
(
  'docflow-headless-cms',
  'DocFlow Headless Studio [Contoh]',
  'Developer Tool',
  2024,
  '[Contoh] Editor dokumentasi teknis dan sistem manajemen konten modular dengan pratinjau instan dan API siap pakai.',
  'Solo Creator',
  '[Contoh] Proyek Internal',
  '6 Minggu',
  array['TypeScript', 'Next.js', 'PostgreSQL', 'Zod'],
  '[Contoh] Tim developer sering menghabiskan waktu berulang kali menyiapkan panel admin dan validasi konten untuk setiap proyek klien baru.',
  '[Contoh] Menciptakan starter CMS modular dengan blok konten fleksibel, validasi skema Zod, dan revalidasi cache on-demand.',
  '[Contoh] Memangkas waktu setup proyek baru hingga 60% dan menjadi fondasi bagi lebih dari 10 proyek produksi.',
  '/placeholders/project-4.svg',
  array['/placeholders/project-detail-b.svg'],
  '[{"label": "GitHub", "url": "https://github.com/sandivirgiawan"}]'::jsonb,
  '[
    {"id": "b1", "type": "text", "heading": "Modularitas Blok Konten", "content": "[Contoh] Setiap halaman disusun dari blok JSON tervalidasi yang dapat diurutkan ulang tanpa menyentuh kode."}
  ]'::jsonb,
  false,
  'published',
  4,
  'DocFlow Headless Studio — Studi Kasus Developer Tool',
  'Editor dokumentasi dan sistem manajemen konten modular.'
);

insert into public.site_settings (
  site_title,
  site_description,
  favicon_url,
  og_image_url,
  primary_color,
  accent_color,
  animations_enabled
) values (
  'Sandi Virgiawan — Fullstack Developer',
  'Portofolio resmi Sandi Virgiawan, Fullstack Developer dari Bandung, Indonesia. Spesialis Next.js, TypeScript, dan sistem web modern.',
  '/favicon.ico',
  '/placeholders/project-1.svg',
  '#4468D8',
  '#FFE81F',
  true
);
