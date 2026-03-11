"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// ============================================================================
// ANKAFORGE — SİPARİŞ YÖNETİM TABLOSU (Data Table)
// SRS 3.3: Stripe + Printify sipariş durumlarını gösteren veri tablosu
// Mock data — gerçek Supabase sorguları son fazda bağlanacak
// ============================================================================

// ─── MOCK SİPARİŞ VERİLERİ ───────────────────────────────────────────────

interface Order {
  id: string;
  customer: string;
  email: string;
  designName: string;
  category: string;
  amount: string;
  stripeStatus: "paid" | "pending" | "refunded";
  printifyStatus: "processing" | "shipped" | "delivered" | "pending";
  stripeSessionId: string;
  printifyOrderId: string;
  date: string;
}

const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-001",
    customer: "Ahmet Yılmaz",
    email: "ahmet@gmail.com",
    designName: "Cyberpunk Kedi",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "shipped",
    stripeSessionId: "cs_live_1a2b...x9z",
    printifyOrderId: "PRTF-8847",
    date: "2024-03-10",
  },
  {
    id: "ORD-002",
    customer: "Elif Demir",
    email: "elif@outlook.com",
    designName: "Neon Köpek",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "processing",
    stripeSessionId: "cs_live_3c4d...y8w",
    printifyOrderId: "PRTF-8848",
    date: "2024-03-10",
  },
  {
    id: "ORD-003",
    customer: "Mehmet Kaya",
    email: "mehmet@yahoo.com",
    designName: "Rönesans Tavşan",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "delivered",
    stripeSessionId: "cs_live_5e6f...v7u",
    printifyOrderId: "PRTF-8845",
    date: "2024-03-09",
  },
  {
    id: "ORD-004",
    customer: "Ayşe Çelik",
    email: "ayse@gmail.com",
    designName: "Anime Papağan",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "pending",
    printifyStatus: "pending",
    stripeSessionId: "cs_live_7g8h...t6s",
    printifyOrderId: "—",
    date: "2024-03-10",
  },
  {
    id: "ORD-005",
    customer: "Can Özkan",
    email: "can@hotmail.com",
    designName: "Geometric At",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "shipped",
    stripeSessionId: "cs_live_9i0j...r5q",
    printifyOrderId: "PRTF-8842",
    date: "2024-03-09",
  },
  {
    id: "ORD-006",
    customer: "Zeynep Arslan",
    email: "zeynep@gmail.com",
    designName: "Retro Hamster",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "refunded",
    printifyStatus: "pending",
    stripeSessionId: "cs_live_bk1l...p4o",
    printifyOrderId: "—",
    date: "2024-03-08",
  },
  {
    id: "ORD-007",
    customer: "Burak Şahin",
    email: "burak@proton.me",
    designName: "Watercolor Balık",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "processing",
    stripeSessionId: "cs_live_mn2o...n3m",
    printifyOrderId: "PRTF-8849",
    date: "2024-03-10",
  },
  {
    id: "ORD-008",
    customer: "Selin Aydın",
    email: "selin@icloud.com",
    designName: "Minimal Kaplumbağa",
    category: "Pets",
    amount: "$39.99",
    stripeStatus: "paid",
    printifyStatus: "shipped",
    stripeSessionId: "cs_live_qr4s...l2k",
    printifyOrderId: "PRTF-8843",
    date: "2024-03-09",
  },
];

// ─── DURUM BADGE BİLEŞENİ ─────────────────────────────────────────────────

function StatusBadge({
  status,
}: {
  status: string;
  type?: "stripe" | "printify";
}) {
  const configs: Record<string, { bg: string; text: string; label: string }> = {
    // Stripe durumları
    paid: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-400", label: "Ödendi" },
    pending: { bg: "bg-amber-500/10 border-amber-500/20", text: "text-amber-400", label: "Bekliyor" },
    refunded: { bg: "bg-red-500/10 border-red-500/20", text: "text-red-400", label: "İade Edildi" },
    // Printify durumları
    processing: { bg: "bg-blue-500/10 border-blue-500/20", text: "text-blue-400", label: "İşleniyor" },
    shipped: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-400", label: "Kargolandı" },
    delivered: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-300", label: "Teslim Edildi" },
  };

  const config = configs[status] || configs.pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[10px] font-mono font-medium ${config.bg} ${config.text}`}
    >
      <span
        className={`w-1 h-1 rounded-full ${
          status === "paid" || status === "shipped" || status === "delivered"
            ? "bg-emerald-400"
            : status === "pending"
              ? "bg-amber-400"
              : status === "refunded"
                ? "bg-red-400"
                : "bg-blue-400"
        }`}
      />
      {config.label}
    </span>
  );
}

// ─── SAYFA ────────────────────────────────────────────────────────────────

export default function AdminOrdersPage() {
  const [filter, setFilter] = useState<"all" | "paid" | "pending" | "refunded">("all");

  const filteredOrders =
    filter === "all"
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((o) => o.stripeStatus === filter);

  const stats = {
    total: MOCK_ORDERS.length,
    paid: MOCK_ORDERS.filter((o) => o.stripeStatus === "paid").length,
    pending: MOCK_ORDERS.filter((o) => o.stripeStatus === "pending").length,
    refunded: MOCK_ORDERS.filter((o) => o.stripeStatus === "refunded").length,
  };

  return (
    <div className="space-y-6">
      {/* ═══ ÜST İSTATİSTİKLER ═══ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Toplam", value: stats.total, color: "zinc" },
          { label: "Ödendi", value: stats.paid, color: "emerald" },
          { label: "Bekliyor", value: stats.pending, color: "amber" },
          { label: "İade", value: stats.refunded, color: "red" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-zinc-800/30 bg-[#0a0a0f] p-3 flex items-center justify-between"
          >
            <span className="text-xs text-zinc-500">{stat.label}</span>
            <span className={`text-lg font-mono font-bold ${
              stat.color === "emerald"
                ? "text-emerald-400"
                : stat.color === "amber"
                  ? "text-amber-400"
                  : stat.color === "red"
                    ? "text-red-400"
                    : "text-zinc-300"
            }`}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* ═══ FİLTRE TABLARI ═══ */}
      <div className="flex gap-1 p-1 rounded-lg bg-zinc-900/50 border border-zinc-800/30 w-fit">
        {[
          { id: "all" as const, label: "Tümü" },
          { id: "paid" as const, label: "Ödendi" },
          { id: "pending" as const, label: "Bekliyor" },
          { id: "refunded" as const, label: "İade" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-1.5 rounded-md text-[11px] font-medium transition-all duration-200 ${
              filter === tab.id
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : "text-zinc-600 hover:text-zinc-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ═══ VERİ TABLOSU ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-xl border border-zinc-800/50 bg-[#0a0a0f] overflow-hidden"
      >
        {/* Tablo Başlıkları */}
        <div className="grid grid-cols-[100px_1fr_140px_100px_110px_110px_100px] gap-3 px-5 py-3 border-b border-zinc-800/50 text-[10px] text-zinc-600 uppercase font-mono tracking-wider">
          <span>Sipariş ID</span>
          <span>Müşteri</span>
          <span>Tasarım</span>
          <span className="text-right">Tutar</span>
          <span className="text-center">Stripe</span>
          <span className="text-center">Printify</span>
          <span className="text-right">Tarih</span>
        </div>

        {/* Satırlar */}
        <div className="divide-y divide-zinc-800/30">
          {filteredOrders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-[100px_1fr_140px_100px_110px_110px_100px] gap-3 px-5 py-3.5 items-center hover:bg-zinc-800/10 transition-colors cursor-pointer group"
            >
              {/* Sipariş ID */}
              <span className="text-xs font-mono text-emerald-400/70">
                {order.id}
              </span>

              {/* Müşteri */}
              <div className="min-w-0">
                <div className="text-[13px] text-zinc-300 truncate">
                  {order.customer}
                </div>
                <div className="text-[10px] text-zinc-700 truncate">
                  {order.email}
                </div>
              </div>

              {/* Tasarım */}
              <div className="min-w-0">
                <div className="text-[12px] text-zinc-400 truncate">
                  {order.designName}
                </div>
                <div className="text-[10px] text-zinc-700">
                  {order.category}
                </div>
              </div>

              {/* Tutar */}
              <span className="text-sm font-mono text-zinc-200 text-right font-medium">
                {order.amount}
              </span>

              {/* Stripe Durumu */}
              <div className="text-center">
                <StatusBadge status={order.stripeStatus} type="stripe" />
              </div>

              {/* Printify Durumu */}
              <div className="text-center">
                <StatusBadge status={order.printifyStatus} type="printify" />
              </div>

              {/* Tarih */}
              <span className="text-[11px] font-mono text-zinc-600 text-right">
                {order.date}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Alt bilgi */}
        <div className="px-5 py-3 border-t border-zinc-800/50 flex items-center justify-between">
          <span className="text-[10px] text-zinc-700 font-mono">
            {filteredOrders.length} sipariş gösteriliyor
          </span>
          <span className="text-[10px] text-zinc-700 font-mono">
            Toplam: ${(filteredOrders.length * 39.99).toFixed(2)}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
