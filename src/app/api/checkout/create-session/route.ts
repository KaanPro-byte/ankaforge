// ============================================================================
// ANKAFORGE — GERÇEK STRIPE CHECKOUT SESSION (Production)
// POST /api/checkout/create-session
// SRS 6.1.2: Stripe Checkout Session oluşturma
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// ─── STRIPE SDK (Lazy — build sırasında env boş olabilir) ─────────────────

let _stripe: Stripe | null = null;
function getStripe(): Stripe {
  if (!_stripe) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-02-25.clover",
    });
  }
  return _stripe;
}
// ─── TİP TANIMLARI ───────────────────────────────────────────────────────

interface CheckoutRequestBody {
  designId: string;
  userId?: string;
  color: string;
  size: string;
  imageUrl: string;
  printifyVariantId?: string;
}

// ─── ANA ROUTE HANDLER ───────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // ── 1. İstek gövdesini parse et ──
    const body: CheckoutRequestBody = await request.json();
    const { designId, userId, color, size, imageUrl, printifyVariantId } = body;

    // ── 2. Girdi doğrulama ──
    if (!designId || !color || !size) {
      return NextResponse.json(
        {
          status: "error",
          message: "Eksik alanlar: designId, color ve size gereklidir.",
        },
        { status: 400 }
      );
    }

    // ── 3. Origin URL (redirect'ler için) ──
    const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // ── 4. Stripe Checkout Session oluştur ──
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],

      // ─── ÜRÜN BİLGİLERİ ───
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `AnkaForge Custom T-Shirt (${size})`,
              description: `AI-designed premium cotton t-shirt — ${color}, Size ${size}`,
              images: imageUrl ? [imageUrl] : [],
              metadata: {
                design_id: designId,
              },
            },
            unit_amount: 3999, // $39.99 cent cinsinden
          },
          quantity: 1,
        },
      ],

      // ─── HAYATI METADATA — Webhook'da kullanılacak ───
      metadata: {
        user_id: userId || "anonymous",
        design_id: designId,
        color,
        size,
        printify_variant_id: printifyVariantId || "default",
        image_url: imageUrl || "",
      },

      // ─── YÖNLENDİRME URL'LERİ ───
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}&design_id=${designId}`,
      cancel_url: `${origin}/design/${designId}?checkout=cancelled`,

      // ─── EK AYARLAR ───
      customer_email: undefined, // Auth'lu kullanıcı ise otomatik doldurulabilir
      allow_promotion_codes: true,
      shipping_address_collection: {
        allowed_countries: [
          "US", "CA", "GB", "DE", "FR", "TR", "AU", "NL", "SE", "NO",
          "DK", "FI", "ES", "IT", "PT", "AT", "CH", "BE", "IE", "NZ",
        ],
      },
    });

    console.log("[Checkout] ✅ Session created:", session.id);
    console.log("[Checkout] Design:", designId, "| Size:", size, "| Color:", color);

    // ── 5. Session URL'ini döndür ──
    return NextResponse.json({
      status: "success",
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("[Checkout] Session creation failed:", error);

    // Stripe-specifik hata kontrolü
    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        {
          status: "error",
          message: "Ödeme sistemiyle bağlantıda bir sorun oluştu. Lütfen tekrar deneyin.",
          code: "STRIPE_ERROR",
          detail: error.message,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        status: "error",
        message: "Checkout oturumu oluşturulamadı. Lütfen tekrar deneyin.",
        code: "CHECKOUT_FAILED",
      },
      { status: 500 }
    );
  }
}
