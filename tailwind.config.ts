import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ─── ANKAFORGE RENK PALETİ ─────────────────────────────────────
      // Deep Dark + Neon Vurgular (Apple x Cyberpunk felsefesi)
      colors: {
        // Abisal Karanlık Arka Planlar
        abyss: {
          DEFAULT: "#09090b", // zinc-950
          50: "#18181b",      // zinc-900 — kart arka planları
          100: "#27272a",     // zinc-800 — hover/active durumlar
          200: "#3f3f46",     // zinc-700 — border, divider
        },
        // Neon Mor Vurgu (Ana CTA, sihir hissi)
        neon: {
          DEFAULT: "#7c3aed", // violet-600
          light: "#8b5cf6",   // violet-500
          dark: "#6d28d9",    // violet-700
          glow: "#7c3aed80",  // %50 opaklık — glow efektleri
          muted: "#7c3aed1a", // %10 opaklık — hover arka planları
        },
        // İndigo Mavi (İkincil vurgu, linkler)
        forge: {
          DEFAULT: "#6366f1", // indigo-500
          light: "#818cf8",   // indigo-400
          dark: "#4f46e5",    // indigo-600
          glow: "#6366f180",
        },
        // Durum Renkleri
        ember: {
          DEFAULT: "#ef4444", // Hata, ban, tehlike
          glow: "#ef444440",
        },
        aurora: {
          DEFAULT: "#22c55e", // Başarı, onay
          glow: "#22c55e40",
        },
        sun: {
          DEFAULT: "#f59e0b", // Uyarı, beklemede
          glow: "#f59e0b40",
        },
        // Metin Renkleri
        ghost: {
          DEFAULT: "#a1a1aa", // zinc-400 — ikincil metin
          light: "#d4d4d8",   // zinc-300 — birincil metin
          dark: "#71717a",    // zinc-500 — gölge metin
        },
      },

      // ─── TİPOGRAFİ ──────────────────────────────────────────────────
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },

      fontSize: {
        "hero": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "hero-sub": ["clamp(1rem, 2.5vw, 1.25rem)", { lineHeight: "1.6" }],
      },

      // ─── BOŞLUKLAR ──────────────────────────────────────────────────
      spacing: {
        "safe-bottom": "env(safe-area-inset-bottom, 0px)", // iPhone notch güvenliği
        "bottom-bar": "5rem", // MobileBottomBar yüksekliği
      },

      // ─── GÖLGELER ───────────────────────────────────────────────────
      boxShadow: {
        "neon": "0 0 20px rgba(124, 58, 237, 0.3), 0 0 60px rgba(124, 58, 237, 0.15)",
        "neon-lg": "0 0 30px rgba(124, 58, 237, 0.4), 0 0 80px rgba(124, 58, 237, 0.2)",
        "neon-forge": "0 0 20px rgba(99, 102, 241, 0.3), 0 0 60px rgba(99, 102, 241, 0.15)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "glass-lg": "0 16px 64px rgba(0, 0, 0, 0.5)",
        "inner-glow": "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      },

      // ─── BORDER RADIUS ──────────────────────────────────────────────
      borderRadius: {
        "glass": "1rem",
        "glass-lg": "1.5rem",
        "glass-xl": "2rem",
      },

      // ─── BACKDROP BLUR ──────────────────────────────────────────────
      backdropBlur: {
        "glass": "16px",
        "glass-lg": "24px",
        "glass-xl": "40px",
      },

      // ─── ANİMASYONLAR ───────────────────────────────────────────────
      keyframes: {
        // Neon nabız (CTA butonları için)
        "neon-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(124, 58, 237, 0.3), 0 0 60px rgba(124, 58, 237, 0.1)",
          },
          "50%": {
            boxShadow: "0 0 30px rgba(124, 58, 237, 0.5), 0 0 80px rgba(124, 58, 237, 0.25)",
          },
        },
        // Dalgalanan parlama (arka plan dekorasyon)
        "glow-drift": {
          "0%": { transform: "translate(0%, 0%) scale(1)", opacity: "0.4" },
          "33%": { transform: "translate(10%, -15%) scale(1.1)", opacity: "0.6" },
          "66%": { transform: "translate(-5%, 10%) scale(0.95)", opacity: "0.35" },
          "100%": { transform: "translate(0%, 0%) scale(1)", opacity: "0.4" },
        },
        // Giriş animasyonu — aşağıdan yukarı kayarak belirme
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Giriş animasyonu — ölçeklenerek belirme
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        // Shimmer (skeleton loader + parlama)
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        // Ripple tıklama efekti
        "ripple": {
          "0%": { transform: "scale(0)", opacity: "0.5" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
        // Metin geçişi (pipeline loader)
        "text-reveal": {
          "0%": { opacity: "0", filter: "blur(8px)", transform: "translateY(10px)" },
          "20%": { opacity: "1", filter: "blur(0px)", transform: "translateY(0)" },
          "80%": { opacity: "1", filter: "blur(0px)", transform: "translateY(0)" },
          "100%": { opacity: "0", filter: "blur(8px)", transform: "translateY(-10px)" },
        },
        // Yüzen parlama orb'ları
        "float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
      },
      animation: {
        "neon-pulse": "neon-pulse 2.5s ease-in-out infinite",
        "glow-drift": "glow-drift 15s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in": "scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "shimmer": "shimmer 2s linear infinite",
        "ripple": "ripple 0.6s linear",
        "text-reveal": "text-reveal 3s ease-in-out",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-slower": "float 10s ease-in-out infinite",
      },

      // ─── GEÇİŞLER ───────────────────────────────────────────────────
      transitionTimingFunction: {
        "bounce-in": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [
    // ─── GLASSMORPHISM UTILITY PLUGIN ─────────────────────────────────
    plugin(function ({ addUtilities }) {
      addUtilities({
        // Cam efekti — kartlar, modallar, menüler
        ".glass": {
          background: "rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        },
        ".glass-light": {
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.06)",
        },
        ".glass-neon": {
          background: "rgba(124, 58, 237, 0.08)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(124, 58, 237, 0.2)",
        },
        // Neon metin efekti
        ".text-glow": {
          textShadow: "0 0 20px rgba(124, 58, 237, 0.5), 0 0 40px rgba(124, 58, 237, 0.2)",
        },
        ".text-glow-forge": {
          textShadow: "0 0 20px rgba(99, 102, 241, 0.5), 0 0 40px rgba(99, 102, 241, 0.2)",
        },
        // Parlama çizgisi — kartların üstünde ince ışık
        ".shine-line": {
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: "0",
            left: "0",
            right: "0",
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          },
        },
      });
    }),
  ],
};

export default config;
