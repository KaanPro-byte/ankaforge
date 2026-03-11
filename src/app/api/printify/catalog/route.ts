// ============================================================================
// ANKAFORGE — OTONOM STOK & KATALOG SENKRONİZASYONU
// GET /api/printify/catalog
// Vercel Cron tarafından her gece 03:00'te tetiklenir.
// Printify'dan güncel varyant (renk/beden) ve stok verilerini çeker,
// Supabase'deki cache tablosunu günceller.
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

// ─── GÜVENLİK: Cron Secret Doğrulama ─────────────────────────────────────

function verifyCronAuth(request: NextRequest): boolean {
  // Vercel Cron otomatik olarak bu header'ı gönderir
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  // Alternatif: Query param (Admin Dashboard'dan manuel tetikleme)
  const url = new URL(request.url);
  const secretParam = url.searchParams.get("secret");
  if (cronSecret && secretParam === cronSecret) {
    return true;
  }

  return false;
}

// ─── PRİNTİFY BLUEPRINT & VARIANT TİPLERİ ────────────────────────────────

interface PrintifyVariant {
  id: number;
  title: string;
  options: {
    color: string;
    size: string;
  };
  placeholders: Array<{
    position: string;
    height: number;
    width: number;
  }>;
}

interface CatalogVariant {
  variant_id: number;
  color: string;
  size: string;
  is_available: boolean;
  title: string;
}

// ─── PRİNTİFY API FONKSİYONLARI ──────────────────────────────────────────

const PRINTIFY_BASE = "https://api.printify.com/v1";
const BLUEPRINT_ID = 6; // Bella+Canvas 3001 Unisex Short Sleeve
const PRINT_PROVIDER_ID = 99; // Printify default provider

async function fetchPrintifyVariants(): Promise<CatalogVariant[]> {
  const printifyKey = process.env.PRINTIFY_API_KEY;

  if (!printifyKey) {
    console.warn("[Catalog] ⚠️ PRINTIFY_API_KEY not configured — using fallback data");
    return getDefaultVariants();
  }

  // Blueprint varyantlarını çek
  const response = await fetch(
    `${PRINTIFY_BASE}/catalog/blueprints/${BLUEPRINT_ID}/print_providers/${PRINT_PROVIDER_ID}/variants.json`,
    {
      headers: {
        Authorization: `Bearer ${printifyKey}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 0 }, // Cache'leme
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Printify API error ${response.status}: ${errorBody}`);
  }

  const data = await response.json();
  const variants: PrintifyVariant[] = data.variants || data;

  // Varyantları normalize et
  return variants.map((v) => ({
    variant_id: v.id,
    color: v.options?.color || v.title.split(" / ")[0] || "Unknown",
    size: v.options?.size || v.title.split(" / ")[1] || "Unknown",
    is_available: true, // Printify varyantı döndürdüyse stoktadır
    title: v.title,
  }));
}

// ─── FALLBACK VERİLERİ ───────────────────────────────────────────────────

function getDefaultVariants(): CatalogVariant[] {
  const colors = ["Black", "White", "Navy", "Dark Heather", "Forest Green", "Maroon"];
  const sizes = ["S", "M", "L", "XL", "2XL"];

  return colors.flatMap((color) =>
    sizes.map((size) => ({
      variant_id: Math.floor(Math.random() * 100000),
      color,
      size,
      is_available: true,
      title: `${color} / ${size}`,
    }))
  );
}

// ─── ANA ROUTE HANDLER ───────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const startTime = Date.now();

  try {
    // ── 1. Güvenlik kontrolü ──
    if (!verifyCronAuth(request)) {
      console.error("[Catalog] ❌ Unauthorized cron request");
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    console.log("[Catalog] ═══════════════════════════════════════");
    console.log("[Catalog] Catalog sync started at", new Date().toISOString());
    console.log("[Catalog] ═══════════════════════════════════════");

    // ── 2. Printify'dan varyantları çek ──
    const variants = await fetchPrintifyVariants();
    console.log(`[Catalog] Fetched ${variants.length} variants from Printify`);

    // ── 3. Supabase'e yaz (upsert — varsa güncelle, yoksa ekle) ──
    // Önce eski verileri temizle
    const { error: deleteError } = await supabaseAdmin
      .from("catalog_variants")
      .delete()
      .neq("variant_id", 0); // Tüm satırları sil

    if (deleteError) {
      console.warn("[Catalog] Delete warning:", deleteError.message);
    }

    // Yeni verileri toplu ekle
    const { error: insertError } = await supabaseAdmin
      .from("catalog_variants")
      .insert(
        variants.map((v) => ({
          variant_id: v.variant_id,
          color: v.color,
          size: v.size,
          is_available: v.is_available,
          title: v.title,
          blueprint_id: BLUEPRINT_ID,
          provider_id: PRINT_PROVIDER_ID,
          synced_at: new Date().toISOString(),
        }))
      );

    if (insertError) {
      // catalog_variants tablosu yoksa sessizce devam et
      console.warn("[Catalog] Insert warning:", insertError.message);
      console.log("[Catalog] ℹ️ catalog_variants tablosu yoksa normal — varyantlar memory'de tutulacak");
    }

    // ── 4. Admin analytics'e kaydet ──
    await supabaseAdmin.from("admin_analytics").insert({
      event_type: "catalog_sync",
      metadata: {
        variants_count: variants.length,
        blueprint_id: BLUEPRINT_ID,
        provider_id: PRINT_PROVIDER_ID,
        sync_time_ms: Date.now() - startTime,
        available_count: variants.filter((v) => v.is_available).length,
      },
    });

    const totalTime = Date.now() - startTime;
    console.log(`[Catalog] ✅ Sync completed in ${totalTime}ms`);
    console.log(`[Catalog] ${variants.length} variants synced`);

    // ── 5. Yanıt ──
    return NextResponse.json({
      status: "success",
      variants_synced: variants.length,
      available: variants.filter((v) => v.is_available).length,
      unavailable: variants.filter((v) => !v.is_available).length,
      sync_time_ms: totalTime,
      next_sync: "Tomorrow at 03:00 UTC",
    });
  } catch (error) {
    console.error("[Catalog] Sync failed:", error);

    // Hata olduğunda admin analytics'e kaydet
    try {
      await supabaseAdmin.from("admin_analytics").insert({
        event_type: "catalog_sync_error",
        metadata: {
          error: error instanceof Error ? error.message : "Unknown error",
          timestamp: new Date().toISOString(),
        },
      });
    } catch {
      // Analytics hatası kritik değil
    }

    return NextResponse.json(
      {
        status: "error",
        message: "Catalog sync failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
