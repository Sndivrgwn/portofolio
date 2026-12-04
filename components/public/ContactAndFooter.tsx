"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Grid } from "@/components/ui/Grid";
import { CircleCTA } from "@/components/ui/CircleCTA";
import { PillButton } from "@/components/ui/PillButton";
import { contactFormSchema, type ContactFormValues } from "@/lib/validators";
import type { Profile } from "@/lib/types";

interface ContactAndFooterProps {
  profile: Profile;
}

export function ContactAndFooter({ profile }: ContactAndFooterProps) {
  const [copied, setCopied] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const email = profile.email || "sandivirgiawan64@gmail.com";
  const headingLines = (profile.contact_heading || "HAVE A PROJECT?\nLET'S TALK").split("\n");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus("idle");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim pesan.");
      }
      setSubmitStatus("success");
      reset();
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Terjadi kesalahan saat mengirim pesan."
      );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Contact Section (White Block) */}
      <Section id="contact" tone="white" aria-labelledby="contact-heading">
        <Grid asGrid={false}>
          {/* Big Offset Typographic Headline + Circle CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-brand-ink/15">
            <div className="flex-1">
              <span className="label-caps text-brand-blue">GET IN TOUCH</span>
              <h2
                id="contact-heading"
                className="mt-3 font-display-xl text-brand-ink"
              >
                <span className="block">{headingLines[0] || "HAVE A PROJECT?"}</span>
                {headingLines[1] && (
                  <span className="block sm:pl-16 md:pl-32 text-brand-blue">
                    {headingLines[1]}
                  </span>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <CircleCTA label="HIRE ME" href="#contact-form" size="lg" />
            </div>
          </div>

          {/* Contact Form + Quick Pitch */}
          <div
            id="contact-form"
            className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-lg md:text-xl font-medium leading-relaxed text-brand-ink">
                  Ceritakan ide, kebutuhan aplikasi, atau proyek yang sedang kamu rencanakan. Saya biasanya membalas dalam 1x24 jam kerja.
                </p>
                <p className="mt-4 text-sm text-brand-muted">
                  Lokasi: {profile.location || "Bandung, Indonesia"} — Tersedia untuk proyek remote &amp; kolaborasi jangka panjang.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="lg:col-span-7 flex flex-col gap-5 rounded-[20px] bg-brand-gray p-6 md:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="label-caps text-brand-ink block mb-2"
                  >
                    NAMA LENGKAP
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Nama kamu"
                    {...register("name")}
                    className="w-full rounded-[12px] border-2 border-brand-ink/15 bg-brand-paper px-4 py-3 text-base text-brand-ink focus:border-brand-blue focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="label-caps text-brand-ink block mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="nama@email.com"
                    {...register("email")}
                    className="w-full rounded-[12px] border-2 border-brand-ink/15 bg-brand-paper px-4 py-3 text-base text-brand-ink focus:border-brand-blue focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="label-caps text-brand-ink block mb-2"
                >
                  PESAN / DETAIL PROYEK
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Ceritakan singkat tentang proyek, target waktu, atau pertanyaanmu..."
                  {...register("message")}
                  className="w-full rounded-[12px] border-2 border-brand-ink/15 bg-brand-paper px-4 py-3 text-base text-brand-ink focus:border-brand-blue focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitStatus === "success" && (
                <div
                  role="status"
                  className="rounded-[12px] bg-brand-blue px-4 py-3 text-sm font-semibold text-brand-paper"
                >
                  Terima kasih! Pesan kamu sudah tersimpan dan akan segera dibalas.
                </div>
              )}

              {submitStatus === "error" && (
                <div
                  role="alert"
                  className="rounded-[12px] bg-brand-ink px-4 py-3 text-sm font-semibold text-brand-yellow"
                >
                  {errorMessage}
                </div>
              )}

              <div className="pt-1">
                <PillButton
                  type="submit"
                  variant="yellow"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "MENGIRIM..." : "KIRIM PESAN"}
                </PillButton>
              </div>
            </form>
          </div>
        </Grid>
      </Section>

      {/* Footer (Blue Block) */}
      <Section as="footer" tone="blue" padded={false} className="pt-16 pb-10 md:pt-24">
        <Grid asGrid={false}>
          <div className="border-b border-brand-paper/20 pb-12">
            <span className="label-caps text-brand-yellow">
              EMAIL ME FOR ANY QUERIES
            </span>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group text-left font-display-h2 text-brand-paper hover:text-brand-yellow transition-colors break-all"
                aria-label={`Salin alamat email ${email}`}
              >
                {email}
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-paper/60 px-4 py-2 label-caps text-brand-paper hover:bg-brand-yellow hover:border-brand-yellow hover:text-brand-ink transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Nav Links */}
            <nav
              aria-label="Navigasi footer"
              className="md:col-span-5 flex flex-wrap gap-6"
            >
              <Link href="/#home" className="label-caps hover:text-brand-yellow">
                Home
              </Link>
              <Link href="/#services" className="label-caps hover:text-brand-yellow">
                Services
              </Link>
              <Link href="/#works" className="label-caps hover:text-brand-yellow">
                Works
              </Link>
              <Link href="/#testimonial" className="label-caps hover:text-brand-yellow">
                Testimonial
              </Link>
              <Link href="/#contact" className="label-caps hover:text-brand-yellow">
                Contact
              </Link>
            </nav>

            {/* Social Links */}
            <div className="md:col-span-5 flex flex-wrap gap-2">
              {profile.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-brand-paper/50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider hover:bg-brand-yellow hover:border-brand-yellow hover:text-brand-ink transition-colors"
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Back to top */}
            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue-deep px-4 py-2.5 label-caps text-brand-paper hover:bg-brand-yellow hover:text-brand-ink transition-colors"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-brand-paper/15 pt-6 text-xs text-brand-paper/75">
            <p>© 2026 {profile.name}. All rights reserved.</p>
            <Link
              href="/admin"
              className="label-caps text-brand-paper/65 hover:text-brand-yellow"
            >
              ADMIN DASHBOARD
            </Link>
          </div>
        </Grid>
      </Section>
    </>
  );
}
