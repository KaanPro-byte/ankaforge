"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Suspense } from "react";

// ============================================================================
// ANKAFORGE — CHECKOUT SUCCESS SAYFASI
// Mock ödeme sonrası teşekkür + sipariş onayı ekranı
// ============================================================================

function SuccessContent() {
  const searchParams = useSearchParams();
  const designId = searchParams.get("design_id") || "unknown";
  const isMock = searchParams.get("mock") === "true";

  return (
    <div className="min-h-screen bg-abyss flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full text-center"
      >
        {/* Başarı animasyonu */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-aurora/10 border-2 border-aurora/30 flex items-center justify-center"
        >
          <motion.svg
            className="w-12 h-12 text-aurora"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 12.75 6 6 9-13.5"
            />
          </motion.svg>
        </motion.div>

        {/* Başlık */}
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Siparişin Alındı! 🎉
        </h1>
        <p className="text-ghost text-sm leading-relaxed mb-6">
          Yapay zeka ile üretilmiş benzersiz tasarımın en kısa sürede
          baskıya gönderilecek. Kargo takip bilgileri e-postana iletilecek.
        </p>

        {/* Sipariş detayları */}
        <div className="glass-card p-5 mb-8 text-left">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-ghost-dark">Sipariş No</span>
            <span className="text-xs font-mono text-neon-light">
              #{designId.substring(0, 8).toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-ghost-dark">Durum</span>
            <span className="text-xs text-aurora font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
              İşleniyor
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-ghost-dark">Tahmini Teslimat</span>
            <span className="text-xs text-ghost-light">3-7 İş Günü</span>
          </div>

          {isMock && (
            <div className="mt-4 pt-3 border-t border-white/5">
              <span className="text-[10px] text-ghost-dark/50 flex items-center gap-1">
                ⚠️ Bu bir test siparişidir — gerçek ödeme alınmadı.
              </span>
            </div>
          )}
        </div>

        {/* CTA'lar */}
        <div className="flex flex-col gap-3">
          <Link href="/pets" className="btn-neon py-3.5 text-center block">
            🎨 Yeni Tasarım Oluştur
          </Link>
          <Link href="/" className="btn-ghost py-3 text-center block">
            Ana Sayfaya Dön
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-abyss flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-neon/30 border-t-neon rounded-full animate-spin" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
