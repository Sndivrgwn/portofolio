import type { PortfolioData } from "./types";

export const SEED_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    id: "seed-profile-1",
    name: "Sandi Virgiawan",
    role: "Fullstack Developer",
    logo_text: "SANDI.dev",
    hero_left_text: "FULLSTACK\nDEVELOPER",
    hero_right_text: "BUILD\nSHIP\nSCALE",
    hero_greeting: "HI, I AM SANDI",
    hero_intro:
      "[Contoh] Fullstack Developer berbasis di Bandung yang membantu bisnis merancang, membangun, dan meluncurkan produk web modern dari arsitektur backend hingga antarmuka presisi.",
    hero_photo_url: "/placeholders/hero-cutout.svg",
    photo_url: "/placeholders/avatar-1.svg",
    bio: "[Contoh] Saya adalah Fullstack Developer dari Bandung, Indonesia dengan fokus pada arsitektur Next.js, TypeScript, dan sistem backend berbasis PostgreSQL. Saya percaya produk digital terbaik lahir dari kode yang rapi, performa tinggi, dan desain antarmuka yang tegas tanpa distraksi.",
    location: "Bandung, Indonesia",
    email: "sandivirgiawan64@gmail.com",
    cv_url: "",
    skills: [
      "Next.js & React",
      "TypeScript",
      "Node.js & REST/GraphQL",
      "PostgreSQL & Supabase",
      "Tailwind CSS",
      "System Architecture",
      "CI/CD & Cloud Deployment",
    ],
    tools: [
      "VS Code",
      "Git & GitHub",
      "Docker",
      "Vercel",
      "Supabase",
      "Figma",
      "Postman",
      "Linux",
    ],
    experience: [
      {
        period: "2023 — Sekarang",
        title: "[Contoh] Senior Fullstack Developer",
        company: "Studio Digital Nusantara",
      },
      {
        period: "2021 — 2023",
        title: "[Contoh] Fullstack Engineer",
        company: "Karya Teknologi Bandung",
      },
      {
        period: "2019 — 2021",
        title: "[Contoh] Frontend & Backend Developer",
        company: "Freelance & Agensi Kreatif",
      },
    ],
    education: [
      {
        period: "2015 — 2019",
        title: "[Contoh] S1 Teknik Informatika",
        school: "Universitas Teknologi Bandung",
      },
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/sandivirgiawan" },
      { label: "LinkedIn", url: "https://linkedin.com/in/sandivirgiawan" },
      { label: "Instagram", url: "https://instagram.com/sandivirgiawan" },
      { label: "X", url: "https://x.com/sandivirgiawan" },
    ],
    contact_heading: "HAVE A PROJECT?\nLET'S TALK",
  },
  stats: [
    { id: "seed-stat-1", value: 7, suffix: "+", label: "YEARS OF EXPERIENCE", sort_order: 1 },
    { id: "seed-stat-2", value: 85, suffix: "+", label: "PROJECTS DONE", sort_order: 2 },
    { id: "seed-stat-3", value: 12, suffix: "+", label: "AWARDS & RECOGNITION", sort_order: 3 },
    { id: "seed-stat-4", value: 4.9, suffix: "", label: "OVERALL CLIENT RATING", sort_order: 4 },
  ],
  services: [
    {
      id: "seed-svc-1",
      title: "Web Development",
      description:
        "[Contoh] Pengembangan aplikasi web modern berbasis Next.js dan React dengan performa tinggi, SEO kuat, dan antarmuka responsif.",
      image_url: "/placeholders/service-web.svg",
      link: "#contact",
      sort_order: 1,
    },
    {
      id: "seed-svc-2",
      title: "API & Backend Systems",
      description:
        "[Contoh] Perancangan API yang aman, database PostgreSQL terstruktur, autentikasi, serta integrasi layanan pembayaran dan pihak ketiga.",
      image_url: "/placeholders/service-api.svg",
      link: "#contact",
      sort_order: 2,
    },
    {
      id: "seed-svc-3",
      title: "Web App & PWA",
      description:
        "[Contoh] Aplikasi web interaktif setara aplikasi native dengan dukungan offline, sinkronisasi realtime, dan pengalaman mobile-first.",
      image_url: "/placeholders/service-mobile.svg",
      link: "#contact",
      sort_order: 3,
    },
    {
      id: "seed-svc-4",
      title: "Deployment & DevOps",
      description:
        "[Contoh] Otomatisasi pipeline CI/CD, optimasi Core Web Vitals, konfigurasi cloud di Vercel/Docker, dan pemantauan produksi.",
      image_url: "/placeholders/service-devops.svg",
      link: "#contact",
      sort_order: 4,
    },
  ],
  testimonials: [
    {
      id: "seed-testi-1",
      name: "Raka Pratama",
      job_title: "Product Manager",
      company: "[Contoh] PT Karsa Digital",
      avatar_url: "/placeholders/avatar-1.svg",
      quote:
        "[Contoh] Sandi tidak hanya menulis kode yang bersih, tapi juga memahami kebutuhan bisnis secara menyeluruh. Platform SaaS kami meluncur lebih cepat dari jadwal dengan skor performa di atas 95.",
      visible: true,
      sort_order: 1,
    },
    {
      id: "seed-testi-2",
      name: "Nadia Kusuma",
      job_title: "Founder & CEO",
      company: "[Contoh] RuangKarya Studio",
      avatar_url: "/placeholders/avatar-2.svg",
      quote:
        "[Contoh] Komunikasi sangat jelas dari tahap desain teknis hingga rilis produksi. Dashboard CMS yang dibangun memudahkan tim kami mengelola konten harian tanpa bantuan teknis.",
      visible: true,
      sort_order: 2,
    },
    {
      id: "seed-testi-3",
      name: "Dimas Mahendra",
      job_title: "CTO",
      company: "[Contoh] Logistik Cepat ID",
      avatar_url: "/placeholders/avatar-1.svg",
      quote:
        "[Contoh] Migrasi sistem backend dan antarmuka operasional kami berjalan mulus tanpa downtime. Sangat direkomendasikan untuk proyek fullstack yang menuntut ketepatan.",
      visible: true,
      sort_order: 3,
    },
  ],
  workstation: {
    id: "seed-ws-1",
    title: "MY WORKSTATION",
    body: "[Contoh] Ruang kerja minimalis di Bandung tempat setiap arsitektur aplikasi dirancang, diuji, dan diluncurkan. Proses kerja yang terstruktur memastikan setiap proyek transparan dan terukur.",
    image_url: "/placeholders/workstation.svg",
    steps: [
      {
        title: "Discover",
        description:
          "[Contoh] Memetakan kebutuhan bisnis, alur pengguna, dan spesifikasi teknis secara rinci sebelum menulis baris kode pertama.",
      },
      {
        title: "Build",
        description:
          "[Contoh] Mengembangkan frontend dan backend secara paralel dengan komponen modular, validasi ketat, dan skema database yang skalabel.",
      },
      {
        title: "Test",
        description:
          "[Contoh] Pengujian fungsional, responsivitas lintas perangkat, aksesibilitas, serta audit kecepatan dan keamanan.",
      },
      {
        title: "Launch & Deliver",
        description:
          "[Contoh] Deploy ke produksi dengan monitoring, dokumentasi lengkap, dan pendampingan serah terima dashboard.",
      },
    ],
  },
  projects: [
    {
      id: "seed-proj-1",
      slug: "kasirku-pos-cloud",
      title: "KasirKu POS Cloud [Contoh]",
      category: "Fullstack SaaS",
      year: 2026,
      summary:
        "[Contoh] Sistem kasir berbasis cloud dan manajemen inventori multi-cabang untuk jaringan kedai kopi dan ritel modern.",
      role: "Lead Fullstack Developer",
      client: "[Contoh] KasirKu Indonesia",
      duration: "12 Minggu",
      tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
      problem:
        "[Contoh] Jaringan kedai dengan 15 cabang mengalami keterlambatan sinkronisasi stok dan laporan penjualan harian yang masih direkap manual lewat spreadsheet.",
      solution:
        "[Contoh] Membangun aplikasi POS web-first dengan sinkronisasi realtime berbasis Postgres, manajemen peran kasir/manajer, serta analitik penjualan otomatis.",
      result:
        "[Contoh] Waktu tutup buku harian turun 78%, akurasi stok meningkat hingga 99,4%, dan digunakan oleh lebih dari 40 gerai aktif.",
      cover_url: "/placeholders/project-1.svg",
      gallery_urls: [
        "/placeholders/project-detail-a.svg",
        "/placeholders/project-detail-b.svg",
      ],
      external_links: [
        { label: "Live Demo", url: "https://example.com" },
        { label: "GitHub", url: "https://github.com/sandivirgiawan" },
      ],
      blocks: [
        {
          id: "b1",
          type: "text",
          heading: "Arsitektur Realtime Multi-Cabang",
          content:
            "[Contoh] Setiap transaksi kasir langsung mencatat mutasi stok secara atomik di PostgreSQL menggunakan Row Level Security untuk memisahkan data antar tenant.",
        },
        {
          id: "b2",
          type: "image_full",
          url: "/placeholders/project-detail-a.svg",
          caption: "[Contoh] Tampilan dasbor ringkasan omzet dan pergerakan stok harian.",
        },
        {
          id: "b3",
          type: "quote",
          content:
            "[Contoh] Tim operasional kami kini bisa memantau performa 15 cabang secara langsung dari ponsel tanpa menunggu laporan malam.",
          author: "Operasional KasirKu",
        },
        {
          id: "b4",
          type: "code",
          language: "sql",
          code: `create policy "Tenant isolation" on sales\n  for select using (auth.jwt() ->> 'tenant_id' = tenant_id::text);`,
        },
      ],
      featured: true,
      status: "published",
      sort_order: 1,
      seo_title: "KasirKu POS Cloud — Studi Kasus Fullstack SaaS",
      seo_description:
        "Studi kasus pembangunan sistem POS berbasis cloud dengan Next.js dan PostgreSQL oleh Sandi Virgiawan.",
      og_image_url: "/placeholders/project-1.svg",
    },
    {
      id: "seed-proj-2",
      slug: "karyahub-workspace",
      title: "KaryaHub Workspace [Contoh]",
      category: "Web Platform",
      year: 2025,
      summary:
        "[Contoh] Platform kolaborasi proyek, penagihan invoice otomatis, dan portal klien untuk agensi kreatif dan konsultan.",
      role: "Fullstack Engineer",
      client: "[Contoh] KaryaHub Studio",
      duration: "10 Minggu",
      tools: ["Next.js", "React", "Node.js", "PostgreSQL", "GSAP"],
      problem:
        "[Contoh] Agensi kreatif kesulitan melacak revisi desain, persetujuan klien, dan status pembayaran yang tersebar di email dan chat.",
      solution:
        "[Contoh] Merancang portal terpadu dengan timeline proyek interaktif, unggah aset terkompresi otomatis, dan generator invoice PDF sekali klik.",
      result:
        "[Contoh] Mempercepat persetujuan klien hingga 2,5x lipat dan mengurangi keterlambatan pembayaran invoice sebesar 45%.",
      cover_url: "/placeholders/project-2.svg",
      gallery_urls: [
        "/placeholders/project-detail-b.svg",
        "/placeholders/project-detail-a.svg",
      ],
      external_links: [{ label: "Live Demo", url: "https://example.com" }],
      blocks: [
        {
          id: "b1",
          type: "text",
          heading: "Portal Klien Tanpa Hambatan",
          content:
            "[Contoh] Klien dapat meninjau progres milestone, memberikan komentar kontekstual, dan mengunduh tagihan dari satu tautan aman.",
        },
        {
          id: "b2",
          type: "image_grid_2",
          images: [
            { url: "/placeholders/project-detail-a.svg", caption: "Ringkasan Milestone" },
            { url: "/placeholders/project-detail-b.svg", caption: "Manajemen Invoice" },
          ],
        },
      ],
      featured: true,
      status: "published",
      sort_order: 2,
      seo_title: "KaryaHub Workspace — Studi Kasus Web Platform",
      seo_description:
        "Platform kolaborasi proyek dan portal klien untuk agensi kreatif.",
      og_image_url: "/placeholders/project-2.svg",
    },
    {
      id: "seed-proj-3",
      slug: "bandung-transit-live",
      title: "Bandung Transit Live [Contoh]",
      category: "PWA & Mobility",
      year: 2025,
      summary:
        "[Contoh] Aplikasi web progresif untuk pelacakan rute transportasi publik, estimasi kedatangan, dan panduan koridor di Bandung.",
      role: "Fullstack Developer",
      client: "[Contoh] Inisiatif Mobilitas Bandung",
      duration: "8 Minggu",
      tools: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase Realtime"],
      problem:
        "[Contoh] Penumpang kesulitan mengetahui jadwal kedatangan angkutan koridor dan titik transit terdekat secara akurat di perangkat seluler kelas menengah.",
      solution:
        "[Contoh] Membangun PWA ringan di bawah 120KB dengan peta rute 2D cepat, pencarian halte instan, dan mode hemat data.",
      result:
        "[Contoh] Mencapai skor Lighthouse Performance 97 di mobile dengan lebih dari 18.000 pengguna aktif bulanan.",
      cover_url: "/placeholders/project-3.svg",
      gallery_urls: [
        "/placeholders/project-detail-a.svg",
        "/placeholders/project-detail-b.svg",
      ],
      external_links: [
        { label: "GitHub", url: "https://github.com/sandivirgiawan" },
      ],
      blocks: [
        {
          id: "b1",
          type: "text",
          heading: "Optimasi Mobile Kelas Menengah",
          content:
            "[Contoh] Seluruh aset ikon menggunakan SVG ringan dan caching agresif agar tetap dapat dibuka pada koneksi 3G yang tidak stabil.",
        },
      ],
      featured: true,
      status: "published",
      sort_order: 3,
      seo_title: "Bandung Transit Live — Studi Kasus PWA",
      seo_description:
        "Aplikasi web progresif untuk pelacakan transportasi publik di Bandung.",
      og_image_url: "/placeholders/project-3.svg",
    },
    {
      id: "seed-proj-4",
      slug: "docflow-headless-cms",
      title: "DocFlow Headless Studio [Contoh]",
      category: "Developer Tool",
      year: 2024,
      summary:
        "[Contoh] Editor dokumentasi teknis dan sistem manajemen konten modular dengan pratinjau instan dan API siap pakai.",
      role: "Solo Creator",
      client: "[Contoh] Proyek Internal",
      duration: "6 Minggu",
      tools: ["TypeScript", "Next.js", "PostgreSQL", "Zod"],
      problem:
        "[Contoh] Tim developer sering menghabiskan waktu berulang kali menyiapkan panel admin dan validasi konten untuk setiap proyek klien baru.",
      solution:
        "[Contoh] Menciptakan starter CMS modular dengan blok konten fleksibel, validasi skema Zod, dan revalidasi cache on-demand.",
      result:
        "[Contoh] Memangkas waktu setup proyek baru hingga 60% dan menjadi fondasi bagi lebih dari 10 proyek produksi.",
      cover_url: "/placeholders/project-4.svg",
      gallery_urls: ["/placeholders/project-detail-b.svg"],
      external_links: [
        { label: "GitHub", url: "https://github.com/sandivirgiawan" },
      ],
      blocks: [
        {
          id: "b1",
          type: "text",
          heading: "Modularitas Blok Konten",
          content:
            "[Contoh] Setiap halaman disusun dari blok JSON tervalidasi yang dapat diurutkan ulang tanpa menyentuh kode.",
        },
      ],
      featured: false,
      status: "published",
      sort_order: 4,
      seo_title: "DocFlow Headless Studio — Studi Kasus Developer Tool",
      seo_description: "Editor dokumentasi dan sistem manajemen konten modular.",
      og_image_url: "/placeholders/project-4.svg",
    },
  ],
  settings: {
    id: "seed-settings-1",
    site_title: "Sandi Virgiawan — Fullstack Developer",
    site_description:
      "Portofolio resmi Sandi Virgiawan, Fullstack Developer dari Bandung, Indonesia. Spesialis Next.js, TypeScript, dan sistem web modern.",
    favicon_url: "/favicon.ico",
    og_image_url: "/placeholders/project-1.svg",
    primary_color: "#4468D8",
    accent_color: "#FFE81F",
    animations_enabled: true,
  },
};
