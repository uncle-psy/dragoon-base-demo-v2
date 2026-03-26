"use client";

export default function Header() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: "rgba(8,8,15,0.92)",
        backdropFilter: "blur(20px)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-bold"
            style={{
              background: "linear-gradient(135deg, var(--accent-gold), #8B6914)",
              color: "#fff",
            }}
          >
            ⚔
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide" style={{ color: "var(--text-primary)" }}>
              DRAGOON BASE
            </h1>
            <p className="text-[10px] tracking-widest uppercase" style={{ color: "var(--accent-gold)" }}>
              Toujours Prêt
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--bg-card)" }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>🔔</span>
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: "var(--accent-green)", color: "#fff" }}
          >
            DB
          </div>
        </div>
      </div>
    </header>
  );
}
