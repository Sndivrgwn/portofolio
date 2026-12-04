import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(120, "Nama terlalu panjang."),
  email: z
    .string()
    .trim()
    .email("Masukkan alamat email yang valid."),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter agar konteksnya jelas.")
    .max(2500, "Pesan maksimal 2500 karakter."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const profileFormSchema = z.object({
  name: z.string().trim().min(2, "Nama wajib diisi."),
  role: z.string().trim().optional().default(""),
  logo_text: z.string().trim().optional().default("SANDI.dev"),
  hero_left_text: z.string().optional().default(""),
  hero_right_text: z.string().optional().default(""),
  hero_greeting: z.string().optional().default(""),
  hero_intro: z.string().optional().default(""),
  hero_photo_url: z.string().optional().default(""),
  photo_url: z.string().optional().default(""),
  bio: z.string().optional().default(""),
  location: z.string().optional().default(""),
  cv_url: z.string().optional().default(""),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;

export const statSchema = z.object({
  value: z.coerce.number().min(0, "Angka minimal 0."),
  suffix: z.string().max(12).optional().default(""),
  label: z.string().trim().min(2, "Label wajib diisi."),
  sort_order: z.coerce.number().int().default(0),
});

export type StatFormValues = z.infer<typeof statSchema>;

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Judul layanan wajib diisi."),
  description: z.string().optional().default(""),
  image_url: z.string().optional().default(""),
  link: z.string().optional().default("#contact"),
  sort_order: z.coerce.number().int().default(0),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;

export const testimonialSchema = z.object({
  name: z.string().trim().min(2, "Nama wajib diisi."),
  job_title: z.string().optional().default(""),
  company: z.string().optional().default(""),
  avatar_url: z.string().optional().default(""),
  quote: z.string().trim().min(10, "Kutipan minimal 10 karakter."),
  visible: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});

export type TestimonialFormValues = z.infer<typeof testimonialSchema>;

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Judul proyek wajib diisi."),
  slug: z
    .string()
    .trim()
    .min(2, "Slug wajib diisi.")
    .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung."),
  category: z.string().optional().default(""),
  year: z.coerce.number().int().min(2000).max(2100).default(2026),
  summary: z.string().optional().default(""),
  role: z.string().optional().default(""),
  client: z.string().optional().default(""),
  duration: z.string().optional().default(""),
  tools: z.array(z.string()).default([]),
  problem: z.string().optional().default(""),
  solution: z.string().optional().default(""),
  result: z.string().optional().default(""),
  cover_url: z.string().optional().default(""),
  gallery_urls: z.array(z.string()).default([]),
  external_links: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        url: z.string().trim().url("URL tidak valid"),
      })
    )
    .default([]),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
  sort_order: z.coerce.number().int().default(0),
  seo_title: z.string().optional().default(""),
  seo_description: z.string().optional().default(""),
  og_image_url: z.string().optional().default(""),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const siteSettingsSchema = z.object({
  site_title: z.string().trim().min(2, "Judul situs wajib diisi."),
  site_description: z.string().optional().default(""),
  favicon_url: z.string().optional().default(""),
  og_image_url: z.string().optional().default(""),
  primary_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Gunakan format hex #RRGGBB."),
  accent_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Gunakan format hex #RRGGBB."),
  animations_enabled: z.boolean().default(true),
});

export type SiteSettingsFormValues = z.infer<typeof siteSettingsSchema>;

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
