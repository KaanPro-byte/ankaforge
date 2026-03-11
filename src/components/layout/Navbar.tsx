"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// ─── NAVBAR — Glassmorphic, Scroll-Aware ──────────────────────────────────
// Manifestodaki kurallar:
// - Saydam cam efekti (glassmorphism)
// - Scroll olunca daha opak hale gelir
// - Mobilde minimal, masaüstünde genişletilmiş
// - /admin ve /design sayfalarında GÖRÜNMEYecek
// ─────────────────────────────────────────────────────────────────────────────

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Admin panel ve checkout tünelinde Navbar gizle
  // (Hooks'lar üstte çağrıldıktan SONRA return — React kurallarına uygun)
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/design")) {
    return null;
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-bounce-in ${
          scrolled
            ? "glass bg-abyss/80 shadow-glass"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center">
                {/* Logo ikon — Anka kuşu silüeti */}
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon to-forge opacity-80 group-hover:opacity-100 transition-opacity" />
                  <span className="relative text-white font-bold text-sm">A</span>
                </div>
                <span className="ml-2 text-lg font-bold tracking-tight text-white">
                  Anka<span className="text-neon">Forge</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigasyon */}
            <div className="hidden md:flex items-center gap-1">
              <NavLink href="/pets" label="Pets" emoji="🐾" />
              <NavLink href="/gaming" label="Gaming" emoji="🎮" />
              <NavLink href="/couples" label="Couples" emoji="💑" />
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/login"
                className="btn-ghost px-4 py-2 text-sm"
              >
                Giriş Yap
              </Link>
              <Link
                href="/pets"
                className="btn-neon px-5 py-2 text-sm"
              >
                <span>✨</span> Sihri Başlat
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl glass"
              aria-label="Menüyü aç"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0 scale-0" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-abyss/90 backdrop-blur-xl"
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Menu Content */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="relative pt-20 px-6 flex flex-col gap-2"
            >
              <MobileNavLink href="/pets" label="Evcil Hayvanlar" emoji="🐾" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink href="/gaming" label="Gaming" emoji="🎮" onClick={() => setMobileMenuOpen(false)} />
              <MobileNavLink href="/couples" label="Çiftler" emoji="💑" onClick={() => setMobileMenuOpen(false)} />
              <div className="h-px bg-white/10 my-4" />
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-ghost w-full text-center py-3"
              >
                Giriş Yap
              </Link>
              <Link
                href="/pets"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-neon w-full text-center py-3"
              >
                ✨ Sihri Başlat
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Yardımcı Bileşenler ─────────────────────────────────────────────────

function NavLink({ href, label, emoji }: { href: string; label: string; emoji: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm text-ghost-light hover:text-white hover:bg-white/5 transition-all duration-300"
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  emoji,
  onClick,
}: {
  href: string;
  label: string;
  emoji: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-4 rounded-2xl glass-card text-lg text-white"
    >
      <span className="text-2xl">{emoji}</span>
      <span>{label}</span>
    </Link>
  );
}
