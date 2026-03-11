// ============================================================================
// ANKAFORGE — ODALAR (ROOMS) LAYOUT
// SRS 5.1.1: Dinamik Kategori Odaları ortak layout
// MobileBottomBar zaten root layout'ta, burada oda-spesifik UI eklenir
// ============================================================================

export default function RoomsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      {/* Ambient neon arka plan */}
      <div className="ambient-glow">
        <div
          className="glow-orb glow-orb--violet animate-glow-drift w-[500px] h-[500px]"
          style={{ top: "10%", right: "-10%" }}
        />
        <div
          className="glow-orb glow-orb--indigo animate-glow-drift w-[400px] h-[400px]"
          style={{ bottom: "20%", left: "-5%", animationDelay: "-7s" }}
        />
      </div>

      {/* Oda içeriği */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
