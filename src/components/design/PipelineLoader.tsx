"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useDesignStore, type PipelineStage } from "@/stores/useDesignStore";

// ============================================================================
// ANKAFORGE — PSİKOLOJİK BEKLEME EKRANI (Pipeline Loader)
// SRS 5.1.2: Spinner KESİNLİKLE YASAK.
// "Müşteri beklediğini anlamayacak, şovu izleyecek."
// ============================================================================

// ─── AŞAMA METİNLERİ ─────────────────────────────────────────────────────
// 3-4 saniyede bir değişen, hipnotik metinler

interface StageConfig {
  stage: PipelineStage;
  messages: string[];
  icon: string;
  progress: number;
  color: string;
}

const STAGE_CONFIGS: StageConfig[] = [
  {
    stage: "generating",
    messages: [
      "Yapay zeka fırçalarını hazırlıyor...",
      "Sanatçı hayal gücünü canlandırıyor...",
      "Dijital tuval hazırlanıyor...",
      "Fırçalar dijital tuvale dokunuyor...",
    ],
    icon: "🎨",
    progress: 25,
    color: "from-violet-600 to-purple-600",
  },
  {
    stage: "removing-bg",
    messages: [
      "Arka plan sihirle temizleniyor...",
      "Sanat eserinin kenarları kusursuzlaştırılıyor...",
      "Şeffaf tuval oluşturuluyor...",
    ],
    icon: "✨",
    progress: 55,
    color: "from-indigo-600 to-blue-600",
  },
  {
    stage: "upscaling",
    messages: [
      "Yüksek çözünürlüğe (300 DPI) işleniyor...",
      "Her piksel mükemmelleştiriliyor...",
      "Premium baskı kalitesine ulaşılıyor...",
    ],
    icon: "🔬",
    progress: 80,
    color: "from-blue-600 to-cyan-600",
  },
  {
    stage: "uploading",
    messages: [
      "Sanat eseri güvenli kasaya yükleniyor...",
      "Tasarımın kalıcı hale getiriliyor...",
    ],
    icon: "☁️",
    progress: 95,
    color: "from-cyan-600 to-emerald-600",
  },
];

// ─── ANA BİLEŞEN ─────────────────────────────────────────────────────────

export function PipelineLoader() {
  const { pipelineStage } = useDesignStore();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mevcut aşamanın config'ini bul
  const currentConfig = STAGE_CONFIGS.find((s) => s.stage === pipelineStage);

  // 3.5 saniyede bir mesajı değiştir
  useEffect(() => {
    if (!currentConfig) return;

    setCurrentMessageIndex(0);

    intervalRef.current = setInterval(() => {
      setCurrentMessageIndex((prev) =>
        (prev + 1) % currentConfig.messages.length
      );
    }, 3500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [pipelineStage, currentConfig]);

  // Pipeline aktif değilse render etme
  if (
    !currentConfig ||
    pipelineStage === "idle" ||
    pipelineStage === "complete" ||
    pipelineStage === "error"
  ) {
    return null;
  }

  const currentMessage = currentConfig.messages[currentMessageIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-abyss/95 backdrop-blur-xl"
    >
      <div className="w-full max-w-md mx-auto px-6 text-center">
        {/* ─── Dönen Neon Halka ───────────────────────────────── */}
        <div className="relative w-32 h-32 mx-auto mb-10">
          {/* Dış halka — yavaş dönüş */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon/60 border-r-forge/40 animate-spin" style={{ animationDuration: "3s" }} />
          {/* Orta halka — ters yönde */}
          <div className="absolute inset-3 rounded-full border-2 border-transparent border-b-neon-light/50 border-l-forge/30 animate-spin" style={{ animationDuration: "2s", animationDirection: "reverse" }} />
          {/* İç halka — nabız */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-neon/10 to-forge/10 animate-pulse" />
          {/* Merkez ikon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentConfig.stage}
                initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.5, opacity: 0, rotate: 180 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl"
              >
                {currentConfig.icon}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* ─── Aşama İlerleme Çubuğu ─────────────────────────── */}
        <div className="mb-8">
          {/* Progress bar arka plan */}
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-3">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${currentConfig.color}`}
              initial={{ width: "0%" }}
              animate={{ width: `${currentConfig.progress}%` }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>
          {/* Aşama noktaları */}
          <div className="flex justify-between px-1">
            {STAGE_CONFIGS.map((stage, i) => {
              const isActive = stage.stage === pipelineStage;
              const isPast =
                STAGE_CONFIGS.findIndex((s) => s.stage === pipelineStage) > i;
              return (
                <div
                  key={stage.stage}
                  className={`flex flex-col items-center gap-1 transition-all duration-500 ${
                    isActive
                      ? "text-neon-light scale-110"
                      : isPast
                        ? "text-aurora"
                        : "text-ghost-dark/40"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      isActive
                        ? "bg-neon shadow-neon"
                        : isPast
                          ? "bg-aurora"
                          : "bg-white/10"
                    }`}
                  />
                  <span className="text-[9px] font-mono hidden sm:block">
                    {stage.icon}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Hipnotik Değişen Metin ─────────────────────────── */}
        <div className="h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${pipelineStage}-${currentMessageIndex}`}
              initial={{ opacity: 0, filter: "blur(8px)", y: 15 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(8px)", y: -15 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-ghost-light font-medium"
            >
              {currentMessage}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* ─── Skeleton Dalga Animasyonu ───────────────────────── */}
        <div className="mt-10 space-y-3">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="h-3 rounded-full shimmer-bg"
              style={{
                width: `${85 - i * 15}%`,
                marginLeft: "auto",
                marginRight: "auto",
                animationDelay: `${i * 0.3}s`,
              }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          ))}
        </div>

        {/* ─── "Lütfen Sekmeyi Kapatmayın" Uyarısı ────────────── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-8 text-xs text-ghost-dark/60"
        >
          🔒 Sihir gerçekleşiyor — lütfen sekmeyi kapatmayın
        </motion.p>
      </div>
    </motion.div>
  );
}
