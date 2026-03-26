"use client";

const chatItems = [
  {
    icon: "⚔",
    name: "Dragoon Guide",
    preview: "The 190th Birthday Celebration is coming up May 23, 2026 — here's what you need to know...",
    time: "2m",
    badge: 3,
    color: "#C4A44A",
  },
  {
    icon: "🎖",
    name: "Regiment News",
    preview: "CSM (R) Eric Geressy awarded Distinguished Service Cross for heroic actions in Baghdad...",
    time: "15m",
    badge: 1,
    color: "#22A04D",
  },
  {
    icon: "◈",
    name: "Reunion Planning",
    preview: "Palo Alto 180th Anniversary — May 7-9, 2026. Embassy Suites McAllen. RSVP now!",
    time: "1h",
    badge: 0,
    color: "#4A7AC4",
  },
  {
    icon: "👥",
    name: "Border Patrol Group",
    preview: "New photos uploaded from the East German border patrol, winter 1984...",
    time: "2h",
    badge: 0,
    color: "#9898A6",
  },
  {
    icon: "🏛",
    name: "History Center",
    preview: "Medal of Honor spotlight: Sgt. Leonard's defense at Little Blue, 1870...",
    time: "5h",
    badge: 0,
    color: "#C4A44A",
  },
  {
    icon: "◎",
    name: "Tacoma Dave",
    preview: "Welcome new members! Don't forget to check out the Groups section...",
    time: "1d",
    badge: 0,
    color: "#166a32",
  },
  {
    icon: "📸",
    name: "Photo Archives",
    preview: "Camp Gates video walkthrough restored — the billets, gym, messhall, and arms room...",
    time: "2d",
    badge: 0,
    color: "#C44A4A",
  },
];

export default function ChatTab() {
  return (
    <div className="space-y-1 px-3">
      {/* Search */}
      <div className="mb-3">
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm"
          style={{ background: "var(--bg-card)", color: "var(--text-muted)" }}
        >
          <span>🔍</span>
          <span>Search Dragoon Base...</span>
        </div>
      </div>

      {/* AI Assistant Banner */}
      <div
        className="rounded-xl p-3 mb-3 border animate-pulse-glow"
        style={{
          background: "linear-gradient(135deg, rgba(196,164,74,0.08), rgba(196,164,74,0.02))",
          borderColor: "rgba(196,164,74,0.2)",
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, var(--accent-gold), #8B6914)" }}
          >
            <span className="text-white text-lg">⚔</span>
          </div>
          <div>
            <p className="text-xs font-semibold" style={{ color: "var(--accent-gold)" }}>
              Dragoon AI Assistant
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
              Ask me anything about the Regiment&apos;s 190-year history, upcoming events, VA benefits, or finding fellow troopers.
            </p>
          </div>
        </div>
      </div>

      {/* Chat list */}
      {chatItems.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-3 py-3 rounded-xl card-hover cursor-pointer"
          style={{
            background: "var(--bg-card)",
            borderLeft: `3px solid ${item.color}`,
            animationDelay: `${i * 0.05}s`,
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg"
            style={{ background: "var(--bg-secondary)" }}
          >
            {item.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                {item.name}
              </span>
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                {item.time}
              </span>
            </div>
            <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-secondary)" }}>
              {item.preview}
            </p>
          </div>
          {item.badge > 0 && (
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
              style={{ background: "var(--accent-gold)", color: "#000" }}
            >
              {item.badge}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
