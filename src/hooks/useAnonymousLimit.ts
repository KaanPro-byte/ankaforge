"use client";

// ============================================================================
// ANKAFORGE — ANONIM KULLANICI LİMİT HOOK'U
// SRS 3.1: Anonim kullanıcı maksimum 2 kez ücretsiz AI tasarımı yapabilir.
// 3. denemede "Soft Wall" çıkar → Auth akışına yönlendir.
// ============================================================================

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "ankaforge_anon_credits";
const MAX_FREE_CREDITS = 2;

interface AnonymousLimitState {
  /** Kalan ücretsiz hak sayısı */
  remainingCredits: number;
  /** Toplam kullanılan hak sayısı */
  usedCredits: number;
  /** Limit aşıldı mı? (Soft Wall gösterilmeli mi?) */
  isLimitReached: boolean;
  /** Soft Wall modal'ı açık mı? */
  showSoftWall: boolean;
  /** Bir hak tüket (tasarım üretildiğinde çağır) */
  consumeCredit: () => boolean;
  /** Soft Wall modal'ını kapat */
  dismissSoftWall: () => void;
  /** Limiti sıfırla (kullanıcı giriş yaptığında) */
  resetLimit: () => void;
}

export function useAnonymousLimit(): AnonymousLimitState {
  const [usedCredits, setUsedCredits] = useState(0);
  const [showSoftWall, setShowSoftWall] = useState(false);

  // LocalStorage'dan mevcut durumu oku
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed)) {
          setUsedCredits(parsed);
        }
      }
    } catch {
      // localStorage erişim hatası (SSR veya private mode) — sessizce geç
    }
  }, []);

  // Bir hak tüket — başarılıysa true döner, limit aşıldıysa false + modal
  const consumeCredit = useCallback((): boolean => {
    const currentUsed = (() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? parseInt(stored, 10) || 0 : 0;
      } catch {
        return usedCredits;
      }
    })();

    // Limit kontrolü
    if (currentUsed >= MAX_FREE_CREDITS) {
      setShowSoftWall(true);
      return false; // İzin verme — Soft Wall göster
    }

    // Hakkı tüket
    const newUsed = currentUsed + 1;
    setUsedCredits(newUsed);

    try {
      localStorage.setItem(STORAGE_KEY, String(newUsed));
    } catch {
      // localStorage yazma hatası — bellekte devam et
    }

    // Yeni kullanım sonrası son hak mı kontrolü (bilgilendirme amaçlı)
    return true;
  }, [usedCredits]);

  const dismissSoftWall = useCallback(() => {
    setShowSoftWall(false);
  }, []);

  // Kullanıcı giriş yaptığında limiti sıfırla
  const resetLimit = useCallback(() => {
    setUsedCredits(0);
    setShowSoftWall(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Sessizce geç
    }
  }, []);

  return {
    remainingCredits: Math.max(0, MAX_FREE_CREDITS - usedCredits),
    usedCredits,
    isLimitReached: usedCredits >= MAX_FREE_CREDITS,
    showSoftWall,
    consumeCredit,
    dismissSoftWall,
    resetLimit,
  };
}
