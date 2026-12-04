import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sandi Virgiawan — Fullstack Developer",
    template: "%s | Sandi Virgiawan",
  },
  description:
    "Portofolio resmi Sandi Virgiawan, Fullstack Developer dari Bandung, Indonesia. Membangun aplikasi web cepat, terukur, dan berkarakter.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Sandi Virgiawan — Fullstack Developer",
    title: "Sandi Virgiawan — Fullstack Developer",
    description:
      "Portofolio resmi Sandi Virgiawan, Fullstack Developer dari Bandung, Indonesia.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-paper text-brand-ink font-sans">
        {children}
      </body>
    </html>
  );
}
