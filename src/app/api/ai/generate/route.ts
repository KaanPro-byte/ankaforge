// ============================================================================
// ANKAFORGE — GERÇEK AI PİPELINE API ROTASI (Production)
// POST /api/ai/generate
// SRS 4.1-4.5: DALL-E 3 → Remove.bg → Supabase Storage
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildPrompt, DALLE_CONFIG } from "@/lib/ai/prompt-engine";
import { checkBlacklist, getBlockedMessage } from "@/lib/ai/blacklist";
import { supabaseAdmin } from "@/lib/supabase/admin";

// ─── TİP TANIMLARI ───────────────────────────────────────────────────────

interface GenerateRequestBody {
  category: string;
  style: string;
  userInput: string;
  userId?: string;
}

// ─── SDK INSTANCES (Lazy — build sırasında env boş olabilir) ─────────────

let _openai: OpenAI | null = null;
function getOpenAI(): OpenAI {
  if (!_openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY is not configured");
    }
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _openai;
}

// ─── STAGE 1: DALL-E 3 GÖRSEL ÜRETİMİ ────────────────────────────────────

async function generateImage(prompt: string): Promise<string> {
  console.log("[Pipeline] Stage 1: DALL-E 3 generating...", {
    model: DALLE_CONFIG.model,
    size: DALLE_CONFIG.size,
    quality: DALLE_CONFIG.quality,
  });

  const response = await getOpenAI().images.generate({
    model: DALLE_CONFIG.model,
    prompt,
    n: DALLE_CONFIG.n,
    size: DALLE_CONFIG.size,
    quality: DALLE_CONFIG.quality,
  });

  const imageUrl = response.data?.[0]?.url;
  if (!imageUrl) {
    throw new Error("DALL-E did not return an image URL");
  }

  console.log("[Pipeline] Stage 1: ✅ Image generated");
  return imageUrl;
}

// ─── STAGE 2: ARKA PLAN TEMİZLEME (Remove.bg) ──────────────────────────

async function removeBackground(imageUrl: string): Promise<Buffer> {
  console.log("[Pipeline] Stage 2: Removing background...");

  const removeBgKey = process.env.REMOVEBG_API_KEY;
  if (!removeBgKey) {
    // Remove.bg key yoksa, orijinal görseli direkt indir
    console.warn("[Pipeline] Stage 2: ⚠️ REMOVEBG_API_KEY not set, skipping bg removal");
    const imageRes = await fetch(imageUrl);
    if (!imageRes.ok) throw new Error(`Failed to fetch image: ${imageRes.status}`);
    return Buffer.from(await imageRes.arrayBuffer());
  }

  const response = await fetch("https://api.remove.bg/v1.0/removebg", {
    method: "POST",
    headers: {
      "X-Api-Key": removeBgKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      image_url: imageUrl,
      size: "auto",
      format: "png",
      type: "auto",
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Remove.bg API error ${response.status}: ${errorBody}`);
  }

  console.log("[Pipeline] Stage 2: ✅ Background removed");
  return Buffer.from(await response.arrayBuffer());
}

// ─── STAGE 3: SUPABASE STORAGE YÜKLEME ─────────────────────────────────

async function uploadToStorage(
  imageBuffer: Buffer,
  userId: string,
  designId: string
): Promise<string> {
  console.log("[Pipeline] Stage 3: Uploading to Supabase Storage...");

  const filePath = `${userId}/${designId}.png`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from("designs")
    .upload(filePath, imageBuffer, {
      contentType: "image/png",
      cacheControl: "31536000", // 1 yıl cache
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Supabase upload error: ${uploadError.message}`);
  }

  const { data: publicUrlData } = supabaseAdmin.storage
    .from("designs")
    .getPublicUrl(filePath);

  console.log("[Pipeline] Stage 3: ✅ Uploaded:", publicUrlData.publicUrl);
  return publicUrlData.publicUrl;
}

// ─── ANA ROUTE HANDLER ───────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    // ── 1. İstek gövdesini parse et ──
    const body: GenerateRequestBody = await request.json();
    const { category, style, userInput, userId } = body;

    // ── 2. Girdi doğrulama ──
    if (!category || !style || !userInput) {
      return NextResponse.json(
        {
          status: "error",
          message: "Eksik alanlar: category, style ve userInput gereklidir.",
        },
        { status: 400 }
      );
    }

    if (userInput.length > 200) {
      return NextResponse.json(
        {
          status: "error",
          message: "Girdi çok uzun. Maksimum 200 karakter.",
        },
        { status: 400 }
      );
    }

    // ── 3. Blacklist kontrolü ──
    const blacklistCheck = checkBlacklist(userInput);
    if (blacklistCheck.isBlocked) {
      return NextResponse.json(
        {
          status: "error",
          message: getBlockedMessage(blacklistCheck),
          code: "CONTENT_BLOCKED",
        },
        { status: 400 }
      );
    }

    // ── 4. Prompt enjeksiyonu ──
    const enrichedPrompt = buildPrompt({ category, style, userInput });

    console.log("[Pipeline] ═══════════════════════════════════════");
    console.log("[Pipeline] New Generation Request");
    console.log("[Pipeline] Category:", category, "| Style:", style);
    console.log("[Pipeline] User:", userId || "anonymous");
    console.log("[Pipeline] ═══════════════════════════════════════");

    // ── 5. 3 AŞAMALI PRODUCTION PİPELINE ──

    // STAGE 1: DALL-E 3
    let rawImageUrl: string;
    try {
      rawImageUrl = await generateImage(enrichedPrompt);
    } catch (error) {
      console.error("[Pipeline] Stage 1 FAILED:", error);
      return NextResponse.json(
        {
          status: "error",
          message: "Sanatçımız fırçasını düşürdü. Lütfen tekrar deneyin. 🎨",
          code: "DALLE_FAILED",
          stage: "generating",
        },
        { status: 503 }
      );
    }

    // STAGE 2: Remove.bg
    let cleanImageBuffer: Buffer;
    try {
      cleanImageBuffer = await removeBackground(rawImageUrl);
    } catch (error) {
      console.error("[Pipeline] Stage 2 FAILED:", error);
      return NextResponse.json(
        {
          status: "error",
          message:
            "Arka plan temizleme sırasında bir sorun oluştu. Lütfen tekrar deneyin. ✨",
          code: "REMOVEBG_FAILED",
          stage: "removing-bg",
        },
        { status: 503 }
      );
    }

    // STAGE 3: Supabase Storage + DB
    const generatedDesignId = crypto.randomUUID();
    const effectiveUserId =
      userId || "anonymous-" + crypto.randomUUID().substring(0, 8);
    let finalPublicUrl: string;

    try {
      finalPublicUrl = await uploadToStorage(
        cleanImageBuffer,
        effectiveUserId,
        generatedDesignId
      );
    } catch (error) {
      console.error("[Pipeline] Stage 3 FAILED:", error);
      return NextResponse.json(
        {
          status: "error",
          message:
            "Dosya yükleme sırasında bir sorun oluştu. Lütfen tekrar deneyin. ☁️",
          code: "STORAGE_FAILED",
          stage: "uploading",
        },
        { status: 503 }
      );
    }

    // ── 6. Veritabanına kaydet ──
    const totalTime = Date.now() - startTime;

    const { error: dbError } = await supabaseAdmin.from("designs").insert({
      id: generatedDesignId,
      user_id: effectiveUserId,
      prompt: enrichedPrompt,
      image_url: rawImageUrl,
      printify_ready_url: finalPublicUrl,
      style,
      category,
    });

    if (dbError) {
      console.error("[Pipeline] DB insert error:", dbError);
      // Storage'a yüklendi ama DB'ye yazılamadı — yine de görseli döndür
    }

    console.log(`[Pipeline] ✅ COMPLETE in ${totalTime}ms`);
    console.log("[Pipeline] Design ID:", generatedDesignId);

    // ── 7. Başarılı yanıt (SRS 6.1.1) ──
    return NextResponse.json({
      status: "success",
      final_image_url: finalPublicUrl,
      design_id: generatedDesignId,
      generation_time_ms: totalTime,
    });
  } catch (error) {
    console.error("[Pipeline] Unexpected error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}
