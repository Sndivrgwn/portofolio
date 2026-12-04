import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validators";
import { createPublicSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data formulir tidak valid.",
          issues: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: true,
          demo: true,
          message:
            "Mode demo: Supabase belum dikonfigurasi. Lengkapi .env.local untuk menyimpan pesan ke database.",
        },
        { status: 200 }
      );
    }

    const { error } = await supabase.from("messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Gagal menyimpan pesan ke database." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
