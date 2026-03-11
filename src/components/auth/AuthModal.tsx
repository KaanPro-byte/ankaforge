"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";

// ============================================================================
// ANKAFORGE — AUTH MODAL (Soft Wall)
// SRS 3.1: Anonim kullanıcı 2 ücretsiz hak sonrası Auth'a yönlendirilir.
// Glassmorphic, neon vurgulu — UI/UX Manifestosuna uygun
// ============================================================================

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess?: () => void;
}

type AuthMode = "login" | "register" | "magic-link";

export function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const supabase = createClient();

  // ─── E-POSTA/ŞİFRE İLE KAYIT ───────────────────────────────────────────

  const handleRegister = async () => {
    if (!email || !password) {
      setError("Lütfen e-posta ve şifre girin.");
      return;
    }
    if (password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/pets`,
      },
    });

    setLoading(false);

    if (authError) {
      setError(authError.message === "User already registered"
        ? "Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin."
        : "Bir hata oluştu: " + authError.message
      );
      return;
    }

    setSuccess("Hesabın oluşturuldu! E-postanı kontrol et ve onay linkine tıkla. ✉️");
    onAuthSuccess?.();
  };

  // ─── E-POSTA/ŞİFRE İLE GİRİŞ ──────────────────────────────────────────

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Lütfen e-posta ve şifre girin.");
      return;
    }

    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (authError) {
      setError("E-posta veya şifre hatalı. Tekrar deneyin.");
      return;
    }

    setSuccess("Hoş geldin! Sınırsız tasarım gücü seni bekliyor. 🚀");
    onAuthSuccess?.();
    setTimeout(() => {
      onClose();
      window.location.reload();
    }, 1500);
  };

  // ─── MAGİC LINK (Şifresiz Giriş) ───────────────────────────────────────

  const handleMagicLink = async () => {
    if (!email) {
      setError("Lütfen e-posta adresinizi girin.");
      return;
    }

    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/pets`,
      },
    });

    setLoading(false);

    if (authError) {
      setError("Magic link gönderilemedi: " + authError.message);
      return;
    }

    setSuccess("Magic link gönderildi! E-postanı kontrol et. ✨");
  };

  // ─── FORM GÖNDER ───────────────────────────────────────────────────────

  const handleSubmit = () => {
    if (mode === "register") handleRegister();
    else if (mode === "login") handleLogin();
    else handleMagicLink();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-abyss/90 backdrop-blur-xl"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="glass-card max-w-md w-full p-8 relative overflow-hidden"
        >
          {/* Arka plan gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon/5 via-transparent to-forge/5 pointer-events-none" />

          <div className="relative z-10">
            {/* Kapat butonu */}
            <button
              onClick={onClose}
              className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center rounded-lg text-ghost-dark hover:text-white hover:bg-white/5 transition-all"
            >
              ✕
            </button>

            {/* İkon + Başlık */}
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">🔐</div>
              <h2 className="text-xl font-bold text-white mb-2">
                {mode === "register" && "Sanat Eserlerini Koru"}
                {mode === "login" && "Tekrar Hoş Geldin"}
                {mode === "magic-link" && "Şifresiz Giriş"}
              </h2>
              <p className="text-sm text-ghost leading-relaxed">
                {mode === "register" &&
                  "Sanat eserlerini kaybetmemek ve sınırsız üretim yapmak için hesap oluştur."}
                {mode === "login" &&
                  "Hesabına giriş yap ve tasarımlarına kaldığın yerden devam et."}
                {mode === "magic-link" &&
                  "E-postana gelen bağlantıyla şifresiz giriş yap."}
              </p>
            </div>

            {/* Mod Seçici Tablar */}
            <div className="flex gap-1 p-1 rounded-xl bg-white/5 mb-6">
              {[
                { id: "register" as AuthMode, label: "Kayıt Ol" },
                { id: "login" as AuthMode, label: "Giriş Yap" },
                { id: "magic-link" as AuthMode, label: "Magic Link" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setMode(tab.id);
                    setError(null);
                    setSuccess(null);
                  }}
                  className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all duration-300 ${
                    mode === tab.id
                      ? "bg-neon/20 text-neon-light border border-neon/30"
                      : "text-ghost-dark hover:text-ghost"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Alanları */}
            <div className="space-y-4">
              {/* E-posta */}
              <div>
                <label className="block text-xs text-ghost-dark font-medium mb-1.5">
                  E-posta
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="sen@ornek.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ghost-dark/50 focus:border-neon/40 focus:ring-1 focus:ring-neon/20 focus:bg-white/[0.07] outline-none transition-all duration-300 text-sm"
                />
              </div>

              {/* Şifre (Magic Link modunda görünmez) */}
              {mode !== "magic-link" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="block text-xs text-ghost-dark font-medium mb-1.5">
                    Şifre
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    placeholder="En az 6 karakter"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-ghost-dark/50 focus:border-neon/40 focus:ring-1 focus:ring-neon/20 focus:bg-white/[0.07] outline-none transition-all duration-300 text-sm"
                  />
                </motion.div>
              )}
            </div>

            {/* Hata / Başarı Mesajları */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-4 px-4 py-3 rounded-xl bg-ember/10 border border-ember/20 text-sm text-red-300"
                >
                  {error}
                </motion.div>
              )}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-4 px-4 py-3 rounded-xl bg-aurora/10 border border-aurora/20 text-sm text-green-300"
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit CTA */}
            <button
              onClick={handleSubmit}
              disabled={loading || !email}
              className={`mt-6 btn-neon w-full py-3.5 text-sm ${
                loading ? "opacity-60 cursor-wait" : "animate-neon-pulse"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  İşleniyor...
                </span>
              ) : (
                <>
                  {mode === "register" && "✨ Ücretsiz Hesap Oluştur"}
                  {mode === "login" && "🚀 Giriş Yap"}
                  {mode === "magic-link" && "📩 Magic Link Gönder"}
                </>
              )}
            </button>

            {/* Alt bilgi */}
            <p className="mt-4 text-center text-[10px] text-ghost-dark/50">
              Devam ederek{" "}
              <span className="text-ghost-dark hover:text-ghost transition-colors cursor-pointer">
                Kullanım Şartları
              </span>{" "}
              ve{" "}
              <span className="text-ghost-dark hover:text-ghost transition-colors cursor-pointer">
                Gizlilik Politikası
              </span>
              &apos;nı kabul etmiş olursunuz.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
