"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

// ============================================================================
// ANKAFORGE — PULSE PAY BUTTON (Nabız Atan Ödeme CTA)
// SRS 5.1.3: Devasa, nabız atan, dikkat çekici ödeme butonu.
// TOS onaylanmadan disabled kalır.
// ============================================================================

interface PulsePayButtonProps {
  price: string;
  disabled: boolean;
  designId: string;
}

export function PulsePayButton({ price, disabled, designId }: PulsePayButtonProps) {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (disabled || isProcessing) return;

    setIsProcessing(true);

    // ═══ MOCK: Gerçek Stripe Checkout buraya gelecek ═══
    // const response = await fetch("/api/checkout/create-session", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ designId, size, color }),
    // });
    // const { url } = await response.json();
    // window.location.href = url;

    console.log("🛒 Stripe Checkout Tetiklendi", {
      designId,
      price,
      timestamp: new Date().toISOString(),
    });

    // Mock ödeme gecikmesi (Stripe Checkout Session simülasyonu)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock başarılı ödeme → Success sayfasına yönlendir
    router.push(`/checkout/success?design_id=${designId}&mock=true`);
  };

  return (
    <motion.button
      onClick={handlePayment}
      disabled={disabled || isProcessing}
      whileTap={!disabled ? { scale: 0.97 } : undefined}
      className={`relative w-full py-5 rounded-2xl text-lg font-bold text-white overflow-hidden transition-all duration-500 ${
        disabled
          ? "bg-white/5 border border-white/10 text-ghost-dark cursor-not-allowed"
          : isProcessing
            ? "bg-neon/80 cursor-wait"
            : "bg-gradient-to-r from-neon via-forge to-neon-light shadow-neon-lg animate-neon-pulse cursor-pointer"
      }`}
    >
      {/* Parlama efekti overlay */}
      {!disabled && !isProcessing && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent animate-shimmer" />
      )}

      {/* İçerik */}
      <div className="relative z-10 flex items-center justify-center gap-3">
        {isProcessing ? (
          <>
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Ödeme Hazırlanıyor...</span>
          </>
        ) : disabled ? (
          <>
            <span className="text-xl">🔒</span>
            <span>Önce Koşulları Kabul Edin</span>
          </>
        ) : (
          <>
            <span className="text-xl">🛡️</span>
            <span>Güvenli Ödeme Yap — {price}</span>
          </>
        )}
      </div>

      {/* Alt güvenlik notu */}
      {!disabled && !isProcessing && (
        <div className="absolute bottom-1 inset-x-0 text-[9px] text-white/40 text-center">
          🔐 256-bit SSL | Stripe ile güvenli ödeme
        </div>
      )}
    </motion.button>
  );
}
