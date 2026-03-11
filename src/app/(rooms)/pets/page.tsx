"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useDesignStore } from "@/stores/useDesignStore";
import { useAnonymousLimit } from "@/hooks/useAnonymousLimit";
import { PipelineLoader } from "@/components/design/PipelineLoader";
import { AuthModal } from "@/components/auth/AuthModal";

// ============================================================================
// ANKAFORGE — EVCİL HAYVAN ODASI (/pets)
// SRS 5.1.1: Kapalı uçlu, yönlendirmeli dinamik kullanıcı arayüzü
// Açık uçlu metin girişi YASAK — sadece butonlarla seçim
// ============================================================================

// ─── HAYVAN TÜRLERİ ──────────────────────────────────────────────────────

const ANIMALS = [
  { id: "cat", label: "Kedi", emoji: "🐱", promptInput: "cat" },
  { id: "dog", label: "Köpek", emoji: "🐕", promptInput: "dog" },
  { id: "rabbit", label: "Tavşan", emoji: "🐰", promptInput: "rabbit" },
  { id: "parrot", label: "Papağan", emoji: "🦜", promptInput: "parrot" },
  { id: "hamster", label: "Hamster", emoji: "🐹", promptInput: "hamster" },
  { id: "fish", label: "Balık", emoji: "🐠", promptInput: "tropical fish" },
  { id: "horse", label: "At", emoji: "🐴", promptInput: "horse" },
  { id: "turtle", label: "Kaplumbağa", emoji: "🐢", promptInput: "turtle" },
];

// ─── SANAT STİLLERİ ──────────────────────────────────────────────────────

const STYLES = [
  { id: "cyberpunk", label: "Cyberpunk", emoji: "🌆", description: "Neon + Fütüristik" },
  { id: "renaissance", label: "Rönesans", emoji: "🖼️", description: "Klasik Yağlıboya" },
  { id: "watercolor", label: "Suluboya", emoji: "🎨", description: "Yumuşak Tonlar" },
  { id: "neon", label: "Neon Art", emoji: "💜", description: "Parlak + Elektrik" },
  { id: "minimal", label: "Minimal", emoji: "◻️", description: "Temiz + Sade" },
  { id: "anime", label: "Anime", emoji: "⚡", description: "Japon Animasyonu" },
  { id: "retro", label: "Retro 80s", emoji: "🌅", description: "Synthwave" },
  { id: "geometric", label: "Geometrik", emoji: "🔷", description: "Low-Poly Sanat" },
];

export default function PetsPage() {
  const {
    selectedAnimal,
    selectedStyle,
    pipelineStage,
    result,
    error,
    setAnimal,
    setStyle,
    startPipeline,
    updateStage,
    setResult,
    setError,
    reset,
  } = useDesignStore();

  const {
    remainingCredits,
    isLimitReached,
    showSoftWall,
    consumeCredit,
    dismissSoftWall,
  } = useAnonymousLimit();

  const [isGenerating, setIsGenerating] = useState(false);

  // ─── SİHRİ BAŞLAT — Pipeline Tetikleme ─────────────────────────────────

  const handleGenerate = useCallback(async () => {
    if (!selectedAnimal || !selectedStyle) return;
    if (isGenerating) return;

    // Anonim limit kontrolü
    const canProceed = consumeCredit();
    if (!canProceed) return; // Soft Wall gösterilecek

    setIsGenerating(true);
    startPipeline();

    try {
      // Stage updates — kullanıcı PipelineLoader'da görecek
      // API çağrısı sürerken stage'leri zamanlayıcıyla ilerlet
      const stageTimers = [
        setTimeout(() => updateStage("generating", 15), 500),
        setTimeout(() => updateStage("removing-bg", 40), 4500),
        setTimeout(() => updateStage("upscaling", 65), 7500),
        setTimeout(() => updateStage("uploading", 90), 11500),
      ];

      // API çağrısı
      const animal = ANIMALS.find((a) => a.id === selectedAnimal);
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "pets",
          style: selectedStyle,
          userInput: animal?.promptInput || selectedAnimal,
        }),
      });

      // Zamanlayıcıları temizle
      stageTimers.forEach(clearTimeout);

      const data = await response.json();

      if (!response.ok || data.status === "error") {
        setError(data.message || "Bir hata oluştu. Lütfen tekrar deneyin.");
        return;
      }

      // Başarılı!
      setResult({
        designId: data.design_id,
        finalImageUrl: data.final_image_url,
        prompt: `${animal?.label} - ${STYLES.find(s => s.id === selectedStyle)?.label}`,
        category: "pets",
        style: selectedStyle,
      });
    } catch (err) {
      console.error("[Pets Page] Generation error:", err);
      setError("Sanatçımız fırçasını düşürdü veya şu an çok yoğun. Lütfen birkaç saniye sonra tekrar dene. 🎨");
    } finally {
      setIsGenerating(false);
    }
  }, [selectedAnimal, selectedStyle, isGenerating, consumeCredit, startPipeline, updateStage, setResult, setError]);

  // ─── SONUÇ EKRANI ──────────────────────────────────────────────────────

  if (pipelineStage === "complete" && result) {
    return (
      <div className="min-h-screen pt-20 pb-24 px-4 sm:px-6">
        <div className="max-w-lg mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Başarı badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-neon text-sm text-neon-light font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-aurora animate-pulse" />
              Tasarım Hazır!
            </div>

            {/* Mock Görsel Kartı */}
            <div className="glass-card p-4 mb-8">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-violet-900/40 via-indigo-800/30 to-purple-900/40 flex items-center justify-center overflow-hidden relative">
                {/* Cyberpunk grid overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(124, 58, 237, 0.08) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(124, 58, 237, 0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: "25px 25px",
                  }}
                />
                {/* Merkez ikon */}
                <div className="relative z-10 text-center">
                  <div className="text-8xl mb-3 drop-shadow-[0_0_30px_rgba(124,58,237,0.6)]">
                    {ANIMALS.find((a) => a.id === selectedAnimal)?.emoji || "🎨"}
                  </div>
                  <span className="text-xs font-mono text-neon/70 tracking-widest uppercase">
                    {STYLES.find((s) => s.id === selectedStyle)?.label} Edition
                  </span>
                </div>
                {/* Neon ring */}
                <div className="absolute w-40 h-40 rounded-full border border-neon/20 animate-pulse" />
              </div>

              {/* Tasarım Bilgisi */}
              <div className="mt-4 flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-white font-semibold">{result.prompt}</h3>
                  <p className="text-xs text-ghost-dark mt-0.5">AI Design by AnkaForge</p>
                </div>
                <div className="text-right text-xs text-ghost-dark font-mono">
                  #{result.designId.substring(0, 8)}
                </div>
              </div>
            </div>

            {/* CTA Butonları */}
            <div className="flex flex-col gap-3">
              <Link
                href={`/design/${result.designId}`}
                className="btn-neon animate-neon-pulse w-full py-4 text-lg text-center block"
              >
                <span className="text-xl">👕</span>
                Tişörtte Gör — 39.99$
              </Link>
              <button
                onClick={() => reset()}
                className="btn-ghost w-full"
              >
                🎨 Yeni Tasarım Oluştur
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── HATA EKRANI ────────────────────────────────────────────────────────

  if (pipelineStage === "error" && error) {
    return (
      <div className="min-h-screen pt-20 pb-24 px-4 sm:px-6 flex items-center">
        <div className="max-w-md mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-6xl mb-6">😅</div>
            <h2 className="text-xl font-bold text-white mb-3">Ups!</h2>
            <p className="text-ghost mb-8">{error}</p>
            <button
              onClick={() => reset()}
              className="btn-neon px-8 py-3"
            >
              🔄 Tekrar Dene
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── ANA SEÇİM ARAYÜZÜ ─────────────────────────────────────────────────

  return (
    <>
      {/* Pipeline Loader (Fullscreen overlay) */}
      <AnimatePresence>
        {pipelineStage !== "idle" &&
          pipelineStage !== "complete" &&
          pipelineStage !== "error" && <PipelineLoader />}
      </AnimatePresence>

      {/* Soft Wall Modal — Anonim limit aşıldı → AuthModal */}
      <AuthModal isOpen={showSoftWall} onClose={dismissSoftWall} />

      <div className="min-h-screen pt-20 pb-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Sayfa Başlığı */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-ghost font-medium mb-4">
              🐾 Evcil Hayvan Odası
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Dostunu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-forge">
                Efsaneye
              </span>{" "}
              Dönüştür
            </h1>
            <p className="text-ghost text-sm sm:text-base">
              Hayvan türünü ve sanat stilini seç,{" "}
              <span className="text-neon-light">yapay zeka</span> gerisini
              halleder.
            </p>

            {/* Kalan hak göstergesi */}
            {!isLimitReached && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 inline-flex items-center gap-2 text-xs text-ghost-dark"
              >
                <div className="flex gap-1">
                  {[...Array(2)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full transition-all duration-500 ${
                        i < remainingCredits
                          ? "bg-neon shadow-neon"
                          : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
                <span>
                  {remainingCredits} ücretsiz hak kaldı
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* ═══════ ADIM 1: HAYVAN TÜRÜ SEÇİMİ ═══════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <h2 className="text-sm font-semibold text-ghost uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-neon/10 border border-neon/20 flex items-center justify-center text-xs text-neon-light">
                1
              </span>
              Hayvan Türü
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ANIMALS.map((animal, i) => (
                <motion.button
                  key={animal.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => setAnimal(animal.id)}
                  className={`group relative glass-card p-4 sm:p-5 text-center transition-all duration-300 hover:-translate-y-1 ${
                    selectedAnimal === animal.id
                      ? "!border-neon/40 !bg-neon/[0.08] shadow-neon"
                      : "hover:border-white/10"
                  }`}
                >
                  {/* Seçim göstergesi */}
                  {selectedAnimal === animal.id && (
                    <motion.div
                      layoutId="animal-selected"
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-neon flex items-center justify-center"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </motion.div>
                  )}

                  <div className="text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {animal.emoji}
                  </div>
                  <span className="text-sm text-ghost-light font-medium">
                    {animal.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* ═══════ ADIM 2: SANAT STİLİ SEÇİMİ ═══════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-sm font-semibold text-ghost uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-neon/10 border border-neon/20 flex items-center justify-center text-xs text-neon-light">
                2
              </span>
              Sanat Stili
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STYLES.map((style, i) => (
                <motion.button
                  key={style.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  onClick={() => setStyle(style.id)}
                  className={`group relative glass-card p-4 sm:p-5 text-center transition-all duration-300 hover:-translate-y-1 ${
                    selectedStyle === style.id
                      ? "!border-neon/40 !bg-neon/[0.08] shadow-neon"
                      : "hover:border-white/10"
                  }`}
                >
                  {/* Seçim göstergesi */}
                  {selectedStyle === style.id && (
                    <motion.div
                      layoutId="style-selected"
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-neon flex items-center justify-center"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </motion.div>
                  )}

                  <div className="text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {style.emoji}
                  </div>
                  <span className="text-sm text-ghost-light font-medium block">
                    {style.label}
                  </span>
                  <span className="text-[10px] text-ghost-dark mt-0.5 block">
                    {style.description}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* ═══════ SİHRİ BAŞLAT BUTONU ═══════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            {/* Seçim özeti */}
            <AnimatePresence>
              {selectedAnimal && selectedStyle && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6"
                >
                  <div className="glass-card inline-flex items-center gap-3 px-5 py-3">
                    <span className="text-2xl">
                      {ANIMALS.find((a) => a.id === selectedAnimal)?.emoji}
                    </span>
                    <span className="text-ghost-dark">×</span>
                    <span className="text-2xl">
                      {STYLES.find((s) => s.id === selectedStyle)?.emoji}
                    </span>
                    <span className="text-sm text-ghost-light">
                      {ANIMALS.find((a) => a.id === selectedAnimal)?.label}{" "}
                      +{" "}
                      {STYLES.find((s) => s.id === selectedStyle)?.label}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleGenerate}
              disabled={!selectedAnimal || !selectedStyle || isGenerating}
              className={`btn-neon w-full sm:w-auto px-12 py-5 text-xl transition-all duration-500 ${
                selectedAnimal && selectedStyle && !isGenerating
                  ? "animate-neon-pulse"
                  : "opacity-40 cursor-not-allowed !shadow-none"
              }`}
            >
              <span className="text-2xl">✨</span>
              Sihri Başlat
            </button>

            {(!selectedAnimal || !selectedStyle) && (
              <p className="mt-4 text-xs text-ghost-dark">
                {!selectedAnimal
                  ? "Hayvan türü seç"
                  : "Sanat stili seç"}{" "}
                → Sihri Başlat
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}

