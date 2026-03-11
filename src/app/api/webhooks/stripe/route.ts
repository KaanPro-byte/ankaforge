// ============================================================================
// ANKAFORGE — STRIPE WEBHOOK (Otonom Matbaa Tetikleyicisi)
// POST /api/webhooks/stripe
// SRS 6.1.3: checkout.session.completed → Printify sipariş → DB kayıt
// Kalp Atışı: Stripe → AnkaForge → Printify → Müşteri
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase/admin";

// ─── STRIPE SDK (Lazy — build sırasında env boş olabilir) ─────────────────────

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

function getWebhookSecret(): string {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not configured");
  return secret;
}

// ─── PRİNTİFY SİPARİŞ OLUŞTURMA ─────────────────────────────────────────

interface PrintifyOrderPayload {
  external_id: string;
  label: string;
  line_items: Array<{
    print_provider_id: number;
    blueprint_id: number;
    variant_id: number;
    print_areas: {
      front: string;
    };
    quantity: number;
  }>;
  shipping_method: number;
  address_to: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    country: string;
    region: string;
    address1: string;
    address2: string;
    city: string;
    zip: string;
  };
}

async function createPrintifyOrder(
  session: Stripe.Checkout.Session
): Promise<{ orderId: string; status: string }> {
  const printifyKey = process.env.PRINTIFY_API_KEY;
  const shopId = process.env.PRINTIFY_SHOP_ID;

  if (!printifyKey || !shopId) {
    console.warn("[Webhook] ⚠️ Printify credentials not configured, skipping order creation");
    return { orderId: "PRINTIFY_NOT_CONFIGURED", status: "skipped" };
  }

  const metadata = session.metadata!;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const shipping = (session as any).collected_information?.shipping_details || (session as any).shipping_details;
  const customer = session.customer_details;

  // Printify sipariş payload'ı
  const orderPayload: PrintifyOrderPayload = {
    external_id: session.id,
    label: `AnkaForge #${metadata.design_id?.substring(0, 8)}`,
    line_items: [
      {
        print_provider_id: 99, // Printify provider — gerçek ID projeye göre ayarlanacak
        blueprint_id: 6,       // Unisex Heavyweight T-Shirt blueprint
        variant_id: parseInt(metadata.printify_variant_id || "17791", 10),
        print_areas: {
          front: metadata.image_url || "",
        },
        quantity: 1,
      },
    ],
    shipping_method: 1, // Standard shipping
    address_to: {
      first_name: customer?.name?.split(" ")[0] || "Customer",
      last_name: customer?.name?.split(" ").slice(1).join(" ") || "",
      email: customer?.email || "",
      phone: customer?.phone || "",
      country: shipping?.address?.country || "US",
      region: shipping?.address?.state || "",
      address1: shipping?.address?.line1 || "",
      address2: shipping?.address?.line2 || "",
      city: shipping?.address?.city || "",
      zip: shipping?.address?.postal_code || "",
    },
  };

  console.log("[Webhook] Creating Printify order:", JSON.stringify(orderPayload, null, 2));

  const response = await fetch(
    `https://api.printify.com/v1/shops/${shopId}/orders.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${printifyKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderPayload),
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Printify API error ${response.status}: ${errorBody}`);
  }

  const printifyOrder = await response.json();
  console.log("[Webhook] ✅ Printify order created:", printifyOrder.id);

  return {
    orderId: printifyOrder.id,
    status: "processing",
  };
}

// ─── ANA WEBHOOK HANDLER ─────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  let event: Stripe.Event;

  try {
    // ── 1. Webhook imza doğrulama ──
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      console.error("[Webhook] ❌ Missing stripe-signature header");
      return NextResponse.json(
        { error: "Missing signature" },
        { status: 400 }
      );
    }

    try {
      event = getStripe().webhooks.constructEvent(body, signature, getWebhookSecret());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      console.error("[Webhook] ❌ Signature verification failed:", errorMessage);
      return NextResponse.json(
        { error: `Webhook signature verification failed: ${errorMessage}` },
        { status: 400 }
      );
    }

    console.log("[Webhook] ═══════════════════════════════════════");
    console.log("[Webhook] Event received:", event.type);
    console.log("[Webhook] Event ID:", event.id);
    console.log("[Webhook] ═══════════════════════════════════════");

    // ── 2. Olay türüne göre işlem ──
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const metadata = session.metadata || {};

        console.log("[Webhook] Payment successful for session:", session.id);
        console.log("[Webhook] Metadata:", JSON.stringify(metadata));

        // ── İdempotency kontrolü — Aynı sipariş iki kez oluşturulmasın ──
        const { data: existingOrder } = await supabaseAdmin
          .from("orders")
          .select("id")
          .eq("stripe_session_id", session.id)
          .single();

        if (existingOrder) {
          console.warn("[Webhook] ⚠️ Duplicate event — order already exists:", existingOrder.id);
          return NextResponse.json({ received: true, status: "duplicate" });
        }

        // ── Printify siparişi oluştur ──
        let printifyResult: { orderId: string; status: string };
        try {
          printifyResult = await createPrintifyOrder(session);
        } catch (error) {
          console.error("[Webhook] Printify order creation failed:", error);
          printifyResult = {
            orderId: "PRINTIFY_FAILED",
            status: "printify_error",
          };
          // Printify başarısız olsa bile ödeme alındı — siparişi DB'ye yaz
        }

        // ── Supabase orders tablosuna kaydet ──
        const { error: insertError } = await supabaseAdmin
          .from("orders")
          .insert({
            user_id: metadata.user_id !== "anonymous" ? metadata.user_id : null,
            design_id: metadata.design_id || null,
            stripe_session_id: session.id,
            printify_order_id: printifyResult.orderId,
            status: printifyResult.status === "processing" ? "paid" : "pending",
            total_price: (session.amount_total || 3999) / 100,
            production_cost: 12.95, // Printify ortalama baskı maliyeti
          });

        if (insertError) {
          console.error("[Webhook] DB insert error:", insertError);
          // Ödeme ve Printify başarılı olsa da DB hatası — kritik log
          return NextResponse.json(
            { received: true, error: "DB insert failed" },
            { status: 500 }
          );
        }

        console.log("[Webhook] ✅ Order saved to database");
        console.log("[Webhook] Stripe:", session.id);
        console.log("[Webhook] Printify:", printifyResult.orderId);

        break;
      }

      case "checkout.session.expired": {
        console.log("[Webhook] Session expired:", (event.data.object as Stripe.Checkout.Session).id);
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.error("[Webhook] ❌ Payment failed:", paymentIntent.id);
        console.error("[Webhook] Failure reason:", paymentIntent.last_payment_error?.message);

        // Admin analytics'e kaydet
        await supabaseAdmin.from("admin_analytics").insert({
          event_type: "payment_failed",
          user_id: null,
          metadata: {
            payment_intent_id: paymentIntent.id,
            error: paymentIntent.last_payment_error?.message,
          },
        });
        break;
      }

      default:
        console.log("[Webhook] Unhandled event type:", event.type);
    }

    // ── 3. Stripe'a başarılı alındı yanıtı ──
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Webhook] Unexpected error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
