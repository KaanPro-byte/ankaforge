"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

// ─── KATEGORI ODALARI VERİSİ ─────────────────────────────────────────────
const rooms = [
  {
    slug: "pets",
    emoji: "🐾",
    title: "Evcil Hayvanlar",
    subtitle: "Kedini, köpeğini efsaneye dönüştür",
    gradient: "from-violet-600/20 to-indigo-600/20",
    borderGlow: "hover:shadow-neon",
  },
  {
    slug: "gaming",
    emoji: "🎮",
    title: "Gaming",
    subtitle: "Kendi efsanevi karakterini oluştur",
    gradient: "from-indigo-600/20 to-blue-600/20",
    borderGlow: "hover:shadow-neon-forge",
  },
  {
    slug: "couples",
    emoji: "💑",
    title: "Çiftler",
    subtitle: "Aşkınızı sanata dönüştürün",
    gradient: "from-pink-600/20 to-violet-600/20",
    borderGlow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]",
  },
];

// ─── PİPELİNE METRAJ ADIMLARI ────────────────────────────────────────────
const pipelineSteps = [
  { icon: "🧠", label: "Yapay zeka hayal gücünü harekete geçirir" },
  { icon: "🎨", label: "Fırçalar dijital tuvale dokunur" },
  { icon: "✨", label: "Arka plan sihirle temizlenir" },
  { icon: "👕", label: "Sanat premium kumaşla buluşur" },
];

// ─── SOSYAL KANIT SAYILARI ────────────────────────────────────────────────
const stats = [
  { value: "50K+", label: "Tasarım Üretildi" },
  { value: "%99", label: "Memnuniyet" },
  { value: "3sn", label: "Ortalama Süre" },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Ambient Glow Orbs — Arka plan neon parlamaları */}
      <div className="ambient-glow">
        <div
          className="glow-orb glow-orb--violet animate-glow-drift w-[600px] h-[600px]"
          style={{ top: "-10%", left: "-10%" }}
        />
        <div
          className="glow-orb glow-orb--indigo animate-glow-drift w-[500px] h-[500px]"
          style={{ top: "40%", right: "-15%", animationDelay: "-5s" }}
        />
        <div
          className="glow-orb glow-orb--violet animate-glow-drift w-[400px] h-[400px]"
          style={{ bottom: "10%", left: "20%", animationDelay: "-10s" }}
        />
      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* HERO SECTION — İlk 3 saniyede "Vay canına" hissi             */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <HeroSection />

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* NASIL ÇALIŞIR — Pipeline adımları                            */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <HowItWorksSection />

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ODALAR — Kategori kartları                                    */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <RoomsSection />

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SOSYAL KANIT + FİNAL CTA                                      */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <FinalCTASection />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HERO SECTION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
      >
        {/* ─── Sol: Metin Alanı ─────────────────────────────────── */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          {/* Küçük badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-neon text-sm text-neon-light font-medium">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              Yapay Zeka Sanatı
            </span>
          </motion.div>

          {/* Ana Başlık */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-hero font-bold text-white leading-tight"
          >
            Hayal Et.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-forge to-neon-light">
              Forge&apos;la.
            </span>
            <br />
            <span className="text-ghost-light">Giyin.</span>
          </motion.h1>

          {/* Alt Başlık */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-hero-sub text-ghost max-w-md mx-auto lg:mx-0"
          >
            Yapay zeka ile saniyeler içinde benzersiz sanat eserleri oluştur.
            Premium tişörtlere bas. Tasarım yeteneği gereksiz.
          </motion.p>

          {/* CTA Butonları */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
          >
            <Link
              href="/pets"
              className="btn-neon px-8 py-4 text-lg animate-neon-pulse"
            >
              <span className="text-xl">✨</span>
              Sihri Başlat
            </Link>
            <a
              href="#how-it-works"
              className="btn-ghost px-8 py-4 text-lg"
            >
              Nasıl Çalışır?
            </a>
          </motion.div>

          {/* Mini İstatistikler */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-8 justify-center lg:justify-start pt-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-ghost-dark">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─── Sağ: Dönüşüm Animasyonu ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 w-full max-w-md lg:max-w-lg"
        >
          <MorphShowcase />
        </motion.div>
      </motion.div>

      {/* Scroll İndikatörü */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-ghost-dark">Keşfet</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-neon" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MORPH SHOWCASE — Sıradan → Cyberpunk dönüşüm illüzyonu
// CSS animasyonları ile fotoğrafın AI sanatına dönüşüm efekti
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function MorphShowcase() {
  return (
    <div className="morph-container">
      {/* Dönüşüm parlama efekti */}
      <div className="morph-flash" />

      {/* ─── "ÖNCE" Durumu — Sıradan metin placeholder ─────────── */}
      <div className="morph-before">
        <div className="w-full h-full bg-abyss-50 flex flex-col items-center justify-center p-8 gap-4">
          <div className="text-6xl">🐕</div>
          <div className="space-y-3 w-full max-w-[200px]">
            <div className="h-2 bg-white/10 rounded-full w-full" />
            <div className="h-2 bg-white/10 rounded-full w-3/4 mx-auto" />
            <div className="h-2 bg-white/10 rounded-full w-1/2 mx-auto" />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs">📝</div>
            <span className="text-sm text-ghost-dark">&quot;Köpeğim&quot;</span>
          </div>
        </div>
      </div>

      {/* ─── "SONRA" Durumu — Cyberpunk sanat eseri ───────────── */}
      <div className="morph-after">
        <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
          {/* Gradient arka plan (gerçek AI görseli yerine premium gradient) */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900 via-indigo-800 to-purple-900" />

          {/* Cyberpunk grid overlay */}
          <div className="cyber-grid" />

          {/* Neon çizgiler — dekoratif */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" fill="none" preserveAspectRatio="none">
            {/* Yatay neon çizgiler */}
            <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(124,58,237,0.15)" strokeWidth="0.5" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(99,102,241,0.15)" strokeWidth="0.5" />
            <line x1="0" y1="300" x2="400" y2="300" stroke="rgba(124,58,237,0.15)" strokeWidth="0.5" />
            {/* Dikey neon çizgiler */}
            <line x1="100" y1="0" x2="100" y2="400" stroke="rgba(124,58,237,0.1)" strokeWidth="0.5" />
            <line x1="200" y1="0" x2="200" y2="400" stroke="rgba(99,102,241,0.1)" strokeWidth="0.5" />
            <line x1="300" y1="0" x2="300" y2="400" stroke="rgba(124,58,237,0.1)" strokeWidth="0.5" />

            {/* Dekoratif çerçeve */}
            <rect x="60" y="60" width="280" height="280" rx="20"
              stroke="url(#neonGrad)" strokeWidth="1" fill="none" opacity="0.4" />
            <defs>
              <linearGradient id="neonGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Merkez — Cyberpunk köpek silüeti */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <div className="text-8xl mb-2 drop-shadow-[0_0_30px_rgba(124,58,237,0.8)]">
              🐕
            </div>
            <div className="text-xs font-mono text-neon/60 tracking-widest uppercase">
              Cyberpunk Edition
            </div>
            {/* Neon ring etrafında */}
            <div className="absolute w-40 h-40 rounded-full border border-neon/20 animate-pulse" />
            <div className="absolute w-52 h-52 rounded-full border border-forge/10" style={{ animationDelay: "-1s" }} />
          </div>

          {/* Parıltı overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      </div>

      {/* ─── Köşe Dekorasyonları ──────────────────────────────── */}
      {/* Sol üst — "Before" etiketi */}
      <div className="absolute -top-3 -left-3 z-20">
        <div className="glass-card px-3 py-1.5 text-xs text-ghost font-medium">
          📷 Önce
        </div>
      </div>

      {/* Sağ alt — "After" etiketi (neon vurgu) */}
      <div className="absolute -bottom-3 -right-3 z-20">
        <div className="glass-neon rounded-xl px-3 py-1.5 text-xs text-neon-light font-medium border border-neon/30">
          ✨ AI Sonra
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NASIL ÇALIŞIR SEKSİYONU
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Başlık */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-ghost font-medium mb-4"
          >
            ⚡ 4 Adım — 0 Zorluk
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white"
          >
            Büyü Nasıl{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-forge">
              Gerçekleşir?
            </span>
          </motion.h2>
        </div>

        {/* 4 Adım Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {pipelineSteps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="glass-card p-6 sm:p-8 text-center h-full hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-1">
                {/* Adım numarası */}
                <div className="absolute top-3 right-3 text-xs font-mono text-ghost-dark/50">
                  0{i + 1}
                </div>

                {/* İkon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">
                  {step.icon}
                </div>

                {/* Açıklama */}
                <p className="text-sm text-ghost leading-relaxed">
                  {step.label}
                </p>

                {/* Bağlantı çizgisi (son adım hariç, sadece desktop) */}
                {i < pipelineSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-white/10 to-transparent" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// KATEGORİ ODALARI SEKSİYONU
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function RoomsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Başlık */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-ghost font-medium mb-4"
          >
            🚀 Odanı Seç
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white"
          >
            Hangi Evrene{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-forge">
              Dalacaksın?
            </span>
          </motion.h2>
        </div>

        {/* Oda Kartları */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {rooms.map((room, i) => (
            <motion.div
              key={room.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link
                href={`/${room.slug}`}
                className={`group block relative glass-card overflow-hidden p-8 sm:p-10 text-center hover:-translate-y-2 transition-all duration-500 ${room.borderGlow}`}
              >
                {/* Gradient arka plan */}
                <div className={`absolute inset-0 bg-gradient-to-br ${room.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* İçerik */}
                <div className="relative z-10">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">
                    {room.emoji}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {room.title}
                  </h3>
                  <p className="text-sm text-ghost">
                    {room.subtitle}
                  </p>

                  {/* "Giriş Yap" bağlantı göstergesi */}
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-neon-light opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <span>Keşfet</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FİNAL CTA SEKSİYONU — Son dönüşüm bariyeri
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function FinalCTASection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10 sm:p-16 overflow-hidden relative"
        >
          {/* Arka plan gradient parlaması */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon/5 via-transparent to-forge/5" />

          <div className="relative z-10">
            <div className="text-5xl mb-6">🔥</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Hayal gücüne{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-forge">
                form ver
              </span>
            </h2>
            <p className="text-ghost mb-8 max-w-md mx-auto">
              İlk 2 tasarım tamamen ücretsiz. Kredi kartı gerekmez.
              Sadece hayal gücün yeterli.
            </p>
            <Link
              href="/pets"
              className="btn-neon px-10 py-4 text-lg animate-neon-pulse inline-flex"
            >
              <span className="text-xl">✨</span>
              Hemen Başla — Ücretsiz
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Alt marjinal boşluk (footer için yer) */}
      <div className="h-16" />
    </section>
  );
}
