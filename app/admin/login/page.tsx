"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Lock } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { loginSchema, type LoginFormValues } from "@/lib/validators";

export default function AdminLoginPage() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    if (!configured) {
      setAuthError(
        "Supabase belum dikonfigurasi. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local terlebih dahulu."
      );
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        setAuthError(error.message || "Email atau password salah.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setAuthError("Terjadi kesalahan saat masuk. Coba lagi.");
    }
  };

  return (
    <div
      data-tone="blue"
      className="min-h-screen flex flex-col justify-between bg-brand-blue text-brand-paper p-6"
    >
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 label-caps text-brand-paper/85 hover:text-brand-yellow"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>KEMBALI KE WEBSITE</span>
        </Link>
      </div>

      <div className="mx-auto w-full max-w-md rounded-[20px] bg-brand-paper text-brand-ink p-7 sm:p-9">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-brand-yellow">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <span className="label-caps text-brand-blue">SANDI.CMS</span>
            <h1 className="font-display-title text-3xl text-brand-ink">
              ADMIN LOGIN
            </h1>
          </div>
        </div>

        {!configured && (
          <div className="mb-5 rounded-[12px] bg-brand-gray p-4 text-xs leading-relaxed text-brand-ink">
            <p className="font-bold text-brand-blue uppercase mb-1">
              Setup Supabase Diperlukan
            </p>
            Salin <code className="font-mono">.env.example</code> menjadi{" "}
            <code className="font-mono">.env.local</code>, isi kredensial
            Supabase, jalankan migrasi SQL di{" "}
            <code className="font-mono">supabase/migrations/</code>, lalu buat
            akun admin di Supabase Auth. Lihat <code className="font-mono">README.md</code>.
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="login-email"
              className="label-caps text-brand-ink/80 block mb-1.5"
            >
              EMAIL ADMIN
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="sandivirgiawan64@gmail.com"
              {...register("email")}
              className="w-full rounded-[12px] border-2 border-brand-ink/15 px-4 py-3 text-sm text-brand-ink focus:border-brand-blue focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="label-caps text-brand-ink/80 block mb-1.5"
            >
              PASSWORD
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              {...register("password")}
              className="w-full rounded-[12px] border-2 border-brand-ink/15 px-4 py-3 text-sm text-brand-ink focus:border-brand-blue focus:outline-none"
            />
            {errors.password && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {authError && (
            <p
              role="alert"
              className="rounded-[10px] bg-red-600 px-3.5 py-2.5 text-xs font-semibold text-white"
            >
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-full bg-brand-yellow py-3.5 text-sm font-bold uppercase tracking-wider text-brand-ink hover:scale-[1.02] transition-transform disabled:opacity-60"
          >
            {isSubmitting ? "MEMVERIFIKASI..." : "MASUK DASHBOARD"}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-brand-paper/70">
        © 2026 Sandi Virgiawan Portfolio CMS
      </p>
    </div>
  );
}
