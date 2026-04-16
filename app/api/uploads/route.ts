import { NextResponse } from "next/server";
import { ASSETS_BUCKET, supabaseServer } from "@/lib/supabase";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif"
]);

function sanitize(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Expected multipart/form-data" }, { status: 400 });

  const file = form.get("file");
  const projectId = form.get("projectId");
  const field = form.get("field") ?? "asset";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }
  if (typeof projectId !== "string" || !projectId) {
    return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: `Unsupported type: ${file.type}` }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File exceeds 8MB" }, { status: 400 });
  }

  const ext = (file.name.split(".").pop() || "bin").toLowerCase();
  const fieldKey = sanitize(String(field)).replace(/\./g, "-");
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 8);
  const key = `projects/${projectId}/${fieldKey}-${ts}-${rand}.${ext}`;

  const db = supabaseServer();
  const buf = Buffer.from(await file.arrayBuffer());
  const { error: upErr } = await db.storage
    .from(ASSETS_BUCKET)
    .upload(key, buf, {
      contentType: file.type,
      upsert: false,
      cacheControl: "31536000"
    });
  if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });

  const { data } = db.storage.from(ASSETS_BUCKET).getPublicUrl(key);
  return NextResponse.json({ url: data.publicUrl, key });
}
