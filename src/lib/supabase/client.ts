import { createBrowserClient } from "@supabase/ssr";

// ============================================================================
// ANKAFORGE — SUPABASE CLIENT (Tarayıcı Tarafı)
// SRS 2.1: Supabase Auth + RLS entegrasyonu
// ============================================================================

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
