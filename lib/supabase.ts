import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseBrowser(): SupabaseClient {
  return createClient(url, anonKey, { auth: { persistSession: false } });
}

export function supabaseServer(): SupabaseClient {
  return createClient(url, serviceKey ?? anonKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

export const ASSETS_BUCKET =
  process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ?? "project-assets";
