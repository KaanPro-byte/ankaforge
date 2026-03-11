"use client";

import { motion } from "framer-motion";

// ============================================================================
// ANKAFORGE — FİNANSAL KOMUTA MERKEZİ (Dashboard)
// SRS 3.3: Toplam Ciro, Maliyet, Net Kâr + Kategori dönüşüm oranları
// Mock data — gerçek Supabase sorguları son fazda bağlanacak
// ============================================================================

// ─── MOCK VERİLER ─────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Toplam Brüt Ciro",
    value: "$12,847.00",
    change: "+23.4%",
    changeType: "up" as const,
    icon: "💰",
    subtext: "321 sipariş",
    color: "emerald",
  },
  {
    label: "OpenAI Maliyeti",
    value: "$1,284.50",
    change: "-8.2%",
    changeType: "down" as const,
    icon: "🤖",
    subtext: "~$4.00 / tasarım",
    color: "amber",
  },
  {
    label: "Printify Maliyeti",
    value: "$4,157.00",
    change: "+12.1%",
    changeType: "up" as const,
    icon: "🏭",
    subtext: "~$12.95 / ürün",
    color: "blue",
  },
  {
    label: "Net Kâr",
    value: "$7,405.50",
    change: "+31.7%",
    changeType: "up" as const,
    icon: "📈",
    subtext: "~$23.07 / sipariş",
    color: "emerald",
  },
];

const CATEGORY_PERFORMANCE = [
  { category: "🐾 Evcil Hayvanlar", designs: 487, orders: 198, conversion: 40.6, revenue: "$7,920.00", barWidth: 100 },
  { category: "🎮 Gaming", designs: 312, orders: 89, conversion: 28.5, revenue: "$3,560.00", barWidth: 70 },
  { category: "💑 Çiftler", designs: 145, orders: 34, conversion: 23.4, revenue: "$1,367.00", barWidth: 45 },
];

const RECENT_ACTIVITY = [
  { time: "2 dk önce", event: "Yeni sipariş", detail: "Cyberpunk Kedi — $39.99", type: "order" },
  { time: "5 dk önce", event: "Tasarım oluşturuldu", detail: "Neon Köpek — Pets", type: "design" },
  { time: "12 dk önce", event: "Kullanıcı kaydı", detail: "user@example.com", type: "user" },
  { time: "18 dk önce", event: "Ödeme onaylandı", detail: "Stripe #pi_3Ox...cNf", type: "payment" },
  { time: "25 dk önce", event: "Kargo gönderildi", detail: "Printify #ORD-8847", type: "shipping" },
  { time: "32 dk önce", event: "Tasarım oluşturuldu", detail: "Rönesans Tavşan — Pets", type: "design" },
];

// ─── RENK YARDIMCILARI ────────────────────────────────────────────────────

function getStatColors(color: string) {
  switch (color) {
    case "emerald":
      return {
        bg: "bg-emerald-500/5",
        border: "border-emerald-500/10",
        text: "text-emerald-400",
        badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      };
    case "amber":
      return {
        bg: "bg-amber-500/5",
        border: "border-amber-500/10",
        text: "text-amber-400",
        badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      };
    case "blue":
      return {
        bg: "bg-blue-500/5",
        border: "border-blue-500/10",
        text: "text-blue-400",
        badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      };
    default:
      return {
        bg: "bg-zinc-800/30",
        border: "border-zinc-700/30",
        text: "text-zinc-400",
        badge: "bg-zinc-700/20 text-zinc-400 border-zinc-600/20",
      };
  }
}

// ─── SAYFA ────────────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* ═══ İSTATİSTİK KARTLARI ═══ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat, i) => {
          const colors = getStatColors(stat.color);
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl border ${colors.border} ${colors.bg} p-5`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                  {stat.label}
                </span>
                <span className="text-lg">{stat.icon}</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-2xl font-bold text-zinc-100 font-mono tracking-tight">
                    {stat.value}
                  </div>
                  <span className="text-[11px] text-zinc-600 mt-1 block">
                    {stat.subtext}
                  </span>
                </div>
                <span
                  className={`text-xs font-mono px-2 py-0.5 rounded-md border ${colors.badge}`}
                >
                  {stat.changeType === "up" ? "↑" : "↓"} {stat.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ═══ KATEGORİ PERFORMANSI + SON AKTİVİTE ═══ */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Kategori Dönüşüm Oranları — 2/3 genişlik */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="xl:col-span-2 rounded-xl border border-zinc-800/50 bg-[#0a0a0f] p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-zinc-300">
              Kategori Performansı
            </h3>
            <span className="text-[10px] text-zinc-600 font-mono">
              SON 30 GÜN
            </span>
          </div>

          {/* Tablo Başlıkları */}
          <div className="grid grid-cols-[1fr_80px_80px_100px_120px_1fr] gap-3 text-[10px] text-zinc-600 uppercase font-mono tracking-wider mb-3 px-1">
            <span>Kategori</span>
            <span className="text-right">Tasarım</span>
            <span className="text-right">Sipariş</span>
            <span className="text-right">Dönüşüm</span>
            <span className="text-right">Gelir</span>
            <span>Oran Grafiği</span>
          </div>

          {/* Satırlar */}
          <div className="space-y-3">
            {CATEGORY_PERFORMANCE.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="grid grid-cols-[1fr_80px_80px_100px_120px_1fr] gap-3 items-center px-3 py-3 rounded-lg bg-zinc-900/30 border border-zinc-800/30 hover:border-zinc-700/50 transition-colors"
              >
                <span className="text-sm text-zinc-300">{cat.category}</span>
                <span className="text-sm text-zinc-400 text-right font-mono">
                  {cat.designs}
                </span>
                <span className="text-sm text-zinc-400 text-right font-mono">
                  {cat.orders}
                </span>
                <span
                  className={`text-sm text-right font-mono font-medium ${
                    cat.conversion > 30
                      ? "text-emerald-400"
                      : cat.conversion > 25
                        ? "text-amber-400"
                        : "text-zinc-400"
                  }`}
                >
                  {cat.conversion}%
                </span>
                <span className="text-sm text-zinc-200 text-right font-mono font-medium">
                  {cat.revenue}
                </span>
                {/* Bar grafik */}
                <div className="h-2 bg-zinc-800/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.barWidth}%` }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                    className={`h-full rounded-full ${
                      cat.conversion > 30
                        ? "bg-gradient-to-r from-emerald-600 to-emerald-400"
                        : cat.conversion > 25
                          ? "bg-gradient-to-r from-amber-600 to-amber-400"
                          : "bg-gradient-to-r from-zinc-600 to-zinc-500"
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Son Aktivite — 1/3 genişlik */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-zinc-800/50 bg-[#0a0a0f] p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-zinc-300">
              Son Aktivite
            </h3>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          <div className="space-y-1">
            {RECENT_ACTIVITY.map((activity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.07 }}
                className="flex items-start gap-3 px-2 py-2.5 rounded-lg hover:bg-zinc-800/20 transition-colors"
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                    activity.type === "order"
                      ? "bg-emerald-400"
                      : activity.type === "payment"
                        ? "bg-blue-400"
                        : activity.type === "shipping"
                          ? "bg-amber-400"
                          : activity.type === "user"
                            ? "bg-purple-400"
                            : "bg-zinc-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-400">
                      {activity.event}
                    </span>
                    <span className="text-[10px] text-zinc-700 font-mono">
                      {activity.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-600 truncate mt-0.5">
                    {activity.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ═══ SİSTEM DURUM PANELİ ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          { label: "DALL-E API", status: "operational", latency: "1.2s" },
          { label: "Remove.bg", status: "operational", latency: "0.8s" },
          { label: "Stripe", status: "operational", latency: "0.3s" },
          { label: "Printify", status: "operational", latency: "0.5s" },
        ].map((service) => (
          <div
            key={service.label}
            className="rounded-lg border border-zinc-800/30 bg-[#0a0a0f] p-3 flex items-center justify-between"
          >
            <div>
              <span className="text-[11px] text-zinc-500 font-mono block">
                {service.label}
              </span>
              <span className="text-[10px] text-zinc-700 font-mono">
                {service.latency} avg
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[9px] text-emerald-400/70 font-mono uppercase">
                {service.status}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
