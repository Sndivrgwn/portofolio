import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    let slug: string | undefined;
    try {
      const body = await request.json();
      if (typeof body?.slug === "string") {
        slug = body.slug;
      }
    } catch {
      // Optional JSON body
    }

    revalidateTag("portfolio", "max");
    revalidatePath("/", "layout");
    revalidatePath("/work/[slug]", "page");
    if (slug) {
      revalidateTag(`project-${slug}`, "max");
      revalidatePath(`/work/${slug}`);
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json(
      { error: "Gagal melakukan revalidasi cache." },
      { status: 500 }
    );
  }
}
