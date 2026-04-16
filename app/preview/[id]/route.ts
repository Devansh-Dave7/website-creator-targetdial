import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
import { renderTemplate } from "@/lib/render";
import type { ProjectRow, TemplateId } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = supabaseServer();
  const { data, error } = await db.from("projects").select("*").eq("id", id).maybeSingle();
  if (error) {
    return new NextResponse(`DB error: ${error.message}`, { status: 500 });
  }
  if (!data) {
    return new NextResponse("Project not found.", { status: 404 });
  }

  const project = data as ProjectRow;
  try {
    const { html } = await renderTemplate(
      project.template_id as TemplateId,
      project.config ?? {},
      { inline: true }
    );
    return new NextResponse(html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  } catch (e) {
    return new NextResponse(`Render error: ${(e as Error).message}`, { status: 500 });
  }
}
