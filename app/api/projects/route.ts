import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
import { slugify } from "@/lib/types";

export const runtime = "nodejs";

export async function GET() {
  const db = supabaseServer();
  const { data, error } = await db
    .from("projects")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ projects: data ?? [] });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { name?: string } | null;
  const name = body?.name?.trim();
  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  const db = supabaseServer();
  const baseSlug = slugify(name);

  // Seed config so the editor opens already personalized with the
  // business name the user typed at creation — everything else stays
  // as the template's generic placeholder defaults.
  const seedConfig = { business: { name } };

  for (let attempt = 0; attempt < 5; attempt++) {
    const slug = attempt === 0 ? baseSlug : `${baseSlug}-${attempt + 1}`;
    const { data, error } = await db
      .from("projects")
      .insert({ name, slug, template_id: "positively-clean", config: seedConfig })
      .select("id")
      .single();

    if (!error && data) return NextResponse.json({ id: data.id, slug });
    if (error && !error.message.toLowerCase().includes("duplicate")) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
  return NextResponse.json({ error: "Slug collision — try a different name." }, { status: 409 });
}
