"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TOSCheckbox } from "@/components/checkout/TOSCheckbox";
import { PulsePayButton } from "@/components/checkout/PulsePayButton";

// ============================================================================
// ANKAFORGE — TASARIM DETAY + CANLI MOCKUP SAYFASı
// SRS 5.1.3: "Tünel Vizyonu" — Dikkat dağıtıcı her şey kaldırılır.
// Tişört mockup + beden/renk seçici + TOS + Nabız CTA
// ============================================================================

// ─── TİŞÖRT RENK PALETİ ──────────────────────────────────────────────────

const TSHIRT_COLORS = [
  { id: "black", label: "Siyah", hex: "#1a1a1a", textColor: "text-white" },
  { id: "white", label: "Beyaz", hex: "#f5f5f5", textColor: "text-zinc-900" },
  { id: "navy", label: "Lacivert", hex: "#1e293b", textColor: "text-white" },
  { id: "charcoal", label: "Antrasit", hex: "#374151", textColor: "text-white" },
  { id: "forest", label: "Orman Yeşili", hex: "#14532d", textColor: "text-white" },
  { id: "burgundy", label: "Bordo", hex: "#7f1d1d", textColor: "text-white" },
];

// ─── BEDEN SEÇENEKLERİ ───────────────────────────────────────────────────

const SIZES = [
  { id: "S", label: "S" },
  { id: "M", label: "M" },
  { id: "L", label: "L" },
  { id: "XL", label: "XL" },
  { id: "2XL", label: "2XL" },
];

// ─── SAYFA BİLEŞENİ ──────────────────────────────────────────────────────

export default function DesignDetailPage({
  params,
}: {
  params: { designId: string };
}) {
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedSize, setSelectedSize] = useState("M");
  const [tosAccepted, setTosAccepted] = useState(false);

  const currentColor = useMemo(
    () => TSHIRT_COLORS.find((c) => c.id === selectedColor) || TSHIRT_COLORS[0],
    [selectedColor]
  );

  return (
    <div className="min-h-screen bg-abyss">
      {/* ═══ MİNİMAL CHECKOUT HEADER ═══ */}
      <header className="fixed top-0 inset-x-0 z-50 h-14 flex items-center justify-between px-4 sm:px-6 bg-abyss/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-neon flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
          <span className="text-sm font-bold text-white">
            Anka<span className="text-neon">Forge</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-ghost-dark">
          <span className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
          Güvenli Checkout
        </div>
      </header>

      {/* ═══ ANA İÇERİK ═══ */}
      <main className="pt-14 pb-32 sm:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 py-6 sm:py-10">

            {/* ═══ SOL: CANLI TİŞÖRT MOCKUP ═══ */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Tişört SVG Mockup */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedColor}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden"
                    style={{ backgroundColor: currentColor.hex }}
                  >
                    {/* Tişört yapısı — CSS-based */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* Yaka */}
                      <div
                        className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[22%] h-[8%] rounded-b-[50%] border-b-2 border-x-2"
                        style={{
                          borderColor:
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.08)"
                              : "rgba(255,255,255,0.08)",
                        }}
                      />
                      {/* Sol Kol Silüeti */}
                      <div
                        className="absolute top-[15%] left-[5%] w-[18%] h-[25%] rounded-bl-3xl"
                        style={{
                          borderLeft: `2px solid ${
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.06)"
                              : "rgba(255,255,255,0.06)"
                          }`,
                          borderBottom: `2px solid ${
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.06)"
                              : "rgba(255,255,255,0.06)"
                          }`,
                        }}
                      />
                      {/* Sağ Kol Silüeti */}
                      <div
                        className="absolute top-[15%] right-[5%] w-[18%] h-[25%] rounded-br-3xl"
                        style={{
                          borderRight: `2px solid ${
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.06)"
                              : "rgba(255,255,255,0.06)"
                          }`,
                          borderBottom: `2px solid ${
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.06)"
                              : "rgba(255,255,255,0.06)"
                          }`,
                        }}
                      />
                      {/* Gövde dikiş çizgisi */}
                      <div
                        className="absolute top-[14%] bottom-[5%] left-[23%] right-[23%] rounded-b-xl border-x border-b"
                        style={{
                          borderColor:
                            selectedColor === "white"
                              ? "rgba(0,0,0,0.04)"
                              : "rgba(255,255,255,0.04)",
                        }}
                      />

                      {/* ═══ TASARIM GÖRSELİ — Göğse Monte ═══ */}
                      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[45%] aspect-square">
                        {/* Mock AI tasarım placeholder */}
                        <div className="w-full h-full rounded-xl bg-gradient-to-br from-violet-500/20 via-indigo-500/15 to-purple-500/20 border border-white/5 flex items-center justify-center overflow-hidden relative">
                          {/* Cyberpunk grid */}
                          <div
                            className="absolute inset-0 opacity-30"
                            style={{
                              backgroundImage: `
                                linear-gradient(rgba(124, 58, 237, 0.15) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(124, 58, 237, 0.15) 1px, transparent 1px)
                              `,
                              backgroundSize: "12px 12px",
                            }}
                          />
                          {/* Merkez tasarım */}
                          <div className="relative text-center">
                            <div className="text-6xl mb-1 drop-shadow-[0_0_20px_rgba(124,58,237,0.5)]">
                              🐱
                            </div>
                            <span className="text-[8px] font-mono text-neon/70 tracking-[0.2em] uppercase">
                              Cyberpunk
                            </span>
                          </div>
                          {/* Neon ring */}
                          <div className="absolute w-20 h-20 rounded-full border border-neon/20 animate-pulse" />
                        </div>
                      </div>
                    </div>

                    {/* Kumaş dokusu overlay */}
                    <div
                      className="absolute inset-0 mix-blend-overlay opacity-[0.03]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Crect x='0' y='0' width='1' height='1'/%3E%3Crect x='3' y='3' width='1' height='1'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Görüntü etiketi */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-ghost-dark font-mono">
                    #{params.designId.substring(0, 8)}
                  </span>
                  <span className="text-xs text-ghost-dark">
                    Premium Cotton T-Shirt
                  </span>
                </div>
              </div>
            </div>

            {/* ═══ SAĞ: YAPPILANDIRMA PANELİ ═══ */}
            <div className="flex flex-col justify-center">
              {/* Başlık */}
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-ghost mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-aurora" />
                  AI Tasarım
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Cyberpunk Kedi
                </h1>
                <p className="text-ghost text-sm">
                  Yapay zeka ile sana özel üretilmiş premium tişört tasarımı.
                </p>
              </div>

              {/* Fiyat */}
              <div className="flex items-end gap-2 mb-8">
                <span className="text-3xl font-bold text-white">39.99$</span>
                <span className="text-sm text-ghost-dark line-through mb-1">
                  59.99$
                </span>
                <span className="text-xs bg-aurora/10 text-aurora px-2 py-0.5 rounded-full font-medium mb-1">
                  -33%
                </span>
              </div>

              {/* ─── RENK SEÇİCİ ───────────────────────────────── */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-ghost uppercase tracking-wider mb-3">
                  Renk:{" "}
                  <span className="text-neon-light normal-case">{currentColor.label}</span>
                </h3>
                <div className="flex gap-2">
                  {TSHIRT_COLORS.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.id)}
                      className={`relative w-9 h-9 rounded-xl transition-all duration-300 hover:scale-110 ${
                        selectedColor === color.id
                          ? "ring-2 ring-neon ring-offset-2 ring-offset-abyss shadow-neon scale-110"
                          : "ring-1 ring-white/10"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.label}
                    >
                      {selectedColor === color.id && (
                        <motion.div
                          layoutId="color-check"
                          className="absolute inset-0 flex items-center justify-center"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <svg
                            className={`w-4 h-4 ${color.textColor}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m4.5 12.75 6 6 9-13.5"
                            />
                          </svg>
                        </motion.div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* ─── BEDEN SEÇİCİ ──────────────────────────────── */}
              <div className="mb-8">
                <h3 className="text-xs font-semibold text-ghost uppercase tracking-wider mb-3">
                  Beden
                </h3>
                <div className="flex gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`relative w-12 h-12 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        selectedSize === size.id
                          ? "bg-neon/20 border-neon/40 text-neon-light border shadow-neon"
                          : "bg-white/5 border border-white/10 text-ghost hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sipariş Özeti */}
              <div className="glass-card p-4 mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-ghost">Premium Tişört ({selectedSize})</span>
                  <span className="text-white font-medium">39.99$</span>
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-ghost">Kargo</span>
                  <span className="text-aurora font-medium">Ücretsiz</span>
                </div>
                <div className="border-t border-white/5 pt-2 mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Toplam</span>
                  <span className="text-lg font-bold text-white">39.99$</span>
                </div>
              </div>

              {/* TOS Checkbox */}
              <div className="mb-6">
                <TOSCheckbox checked={tosAccepted} onChange={setTosAccepted} />
              </div>

              {/* Pulse Pay Button */}
              <PulsePayButton
                price="39.99$"
                disabled={!tosAccepted}
                designId={params.designId}
              />

              {/* Güvenlik rozetleri */}
              <div className="mt-6 flex items-center justify-center gap-6 text-[10px] text-ghost-dark/60">
                <span className="flex items-center gap-1">
                  🔒 SSL Korumalı
                </span>
                <span className="flex items-center gap-1">
                  🛡️ Stripe Güvenli Ödeme
                </span>
                <span className="flex items-center gap-1">
                  📦 3-7 Gün Teslimat
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
