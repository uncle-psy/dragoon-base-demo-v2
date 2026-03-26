"use client";

const flowItems = [
  {
    author: "JOE DESKEVICH",
    role: "Association Leadership",
    time: "2h",
    title: "Save the Dates – Big Dragoon Events Ahead!",
    content: "Multiple events celebrating 190 years of the Dragoons in 2026. Palo Alto 180th Anniversary May 7-9, Regiment's 190th Birthday May 23, and the 2027 Reunion in Charleston.",
    tags: ["Events", "Reunion"],
    reactions: { fire: 12, salute: 8 },
    image: "🏛",
  },
  {
    author: "Tim White",
    role: "Association President",
    time: "3d",
    title: "From the President — October Update",
    content: "Jay Hill and volunteers restored Trooper Samuel Glass's gravesite. John Walker leading effort to place Cold War service markers at six locations in Germany including Amberg, Bindlach, and Bayreuth.",
    tags: ["President", "Heritage"],
    reactions: { fire: 24, salute: 31 },
    image: "⭐",
  },
  {
    author: "Regiment News",
    role: "Official",
    time: "1w",
    title: "CSM (R) Eric Geressy Awarded DSC",
    content: "Retired Sgt. Maj. Eric Geressy received the Distinguished Service Cross for heroic actions in Baghdad's Al Hadar district, 2007. Eagle Company killed 18 al Qaeda fighters with zero additional wounded.",
    tags: ["Valor", "Eagle Troop"],
    reactions: { fire: 67, salute: 94 },
    image: "🎖",
  },
  {
    author: "Border Patrol Group",
    role: "390 Members",
    time: "2w",
    title: "Cold War Photo Collection Update",
    content: "New batch of photos from the Czechoslovakian border, 1983-1985. Observation posts, patrol routes, and daily life at the camps. Two Beer Limit rules still in effect. 📸",
    tags: ["Cold War", "Photos"],
    reactions: { fire: 18, salute: 12 },
    image: "📸",
  },
];

export default function FlowTab() {
  return (
    <div className="space-y-3 px-3">
      {/* Section header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-bold tracking-wide" style={{ color: "var(--text-primary)" }}>
          Activity Feed
        </h2>
        <div className="flex gap-2">
          {["All", "News", "Groups", "Events"].map((f) => (
            <button
              key={f}
              className="text-[10px] px-2 py-1 rounded-full"
              style={{
                background: f === "All" ? "var(--accent-gold)" : "var(--bg-card)",
                color: f === "All" ? "#000" : "var(--text-secondary)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {flowItems.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border p-4 card-hover cursor-pointer animate-fade-in-up"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
            animationDelay: `${i * 0.1}s`,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              {item.image}
            </div>
            <div className="flex-1">
              <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                {item.author}
              </span>
              <span className="text-[10px] ml-1" style={{ color: "var(--text-muted)" }}>
                · {item.role}
              </span>
            </div>
            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{item.time}</span>
          </div>

          <h3 className="text-sm font-bold mb-1" style={{ color: "var(--text-primary)" }}>
            {item.title}
          </h3>
          <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>
            {item.content}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(196,164,74,0.1)",
                    color: "var(--accent-gold)",
                    border: "1px solid rgba(196,164,74,0.2)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
              <span>🔥 {item.reactions.fire}</span>
              <span>🫡 {item.reactions.salute}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
