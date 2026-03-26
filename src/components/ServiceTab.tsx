"use client";

const serviceItems = [
  {
    icon: "🏥",
    title: "VA Benefits Navigator",
    desc: "AI-powered guide to VA benefits, claims, and eligibility. Ask anything about your benefits.",
    tag: "AI Assistant",
    color: "#22A04D",
  },
  {
    icon: "📋",
    title: "Claims Status Tracker",
    desc: "Real-time tracking of VA disability claims, appeals, and supplemental requests.",
    tag: "Connected",
    color: "#4A7AC4",
  },
  {
    icon: "🧠",
    title: "Wellness Resources",
    desc: "Mental health support, crisis lines, peer support groups, and counseling referrals.",
    tag: "24/7",
    color: "#C44A4A",
  },
  {
    icon: "🎓",
    title: "Education & Career",
    desc: "GI Bill guidance, vocational training, civilian career transition support, and resume help.",
    tag: "Resources",
    color: "#C4A44A",
  },
  {
    icon: "🏠",
    title: "Housing Assistance",
    desc: "VA home loan guidance, emergency housing programs, and homelessness prevention.",
    tag: "Support",
    color: "#9898A6",
  },
  {
    icon: "⚖️",
    title: "Legal Aid",
    desc: "Pro bono legal referrals for service-related legal matters, discharge upgrades, and more.",
    tag: "Free",
    color: "#C4A44A",
  },
];

const quickLinks = [
  { label: "Veterans Crisis Line", value: "988 (Press 1)", emergency: true },
  { label: "VA Benefits Hotline", value: "1-800-827-1000", emergency: false },
  { label: "NPRC St. Louis", value: "Records Request", emergency: false },
  { label: "eBenefits Portal", value: "Online Access", emergency: false },
];

export default function ServiceTab() {
  return (
    <div className="space-y-4 px-3">
      <div className="text-center py-2">
        <h2 className="text-lg font-black tracking-wider" style={{ color: "var(--accent-gold)" }}>
          SERVICE
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Resources for Troopers & Veterans
        </p>
      </div>

      {/* Emergency Banner */}
      <div
        className="rounded-xl p-3 border"
        style={{
          background: "linear-gradient(135deg, rgba(196,68,74,0.1), rgba(196,68,74,0.02))",
          borderColor: "rgba(196,68,74,0.3)",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">🆘</span>
          <div>
            <p className="text-xs font-bold" style={{ color: "#C44A4A" }}>
              Veterans Crisis Line — Available 24/7
            </p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              Call 988, Press 1 · Text 838255 · Chat online
            </p>
          </div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="space-y-2">
        {serviceItems.map((item, i) => (
          <div
            key={i}
            className="rounded-xl p-3 border card-hover cursor-pointer animate-fade-in-up"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-subtle)",
              borderLeft: `3px solid ${item.color}`,
              animationDelay: `${i * 0.05}s`,
            }}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">{item.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </span>
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full"
                    style={{ background: `${item.color}22`, color: item.color }}
                  >
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div
        className="rounded-xl p-4 border"
        style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
      >
        <h3 className="text-xs font-bold tracking-widest mb-3" style={{ color: "var(--accent-gold)" }}>
          QUICK CONTACTS
        </h3>
        {quickLinks.map((link, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2 border-b last:border-0"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <span className="text-xs" style={{ color: "var(--text-primary)" }}>
              {link.label}
            </span>
            <span
              className="text-xs font-bold"
              style={{ color: link.emergency ? "#C44A4A" : "var(--accent-gold)" }}
            >
              {link.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
