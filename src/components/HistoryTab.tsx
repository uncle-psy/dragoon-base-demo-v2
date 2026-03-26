"use client";

import GameCard from "./GameCard";

const timelineEvents = [
  {
    year: "1836",
    title: "Regiment Activated",
    desc: "2nd Regiment of Dragoons established May 23, 1836 for the Second Seminole War. Colonel David E. Twiggs commanding.",
    icon: "🏴",
  },
  {
    year: "1846",
    title: "Battle of Palo Alto",
    desc: "The Regiment's first major engagement in the Mexican-American War. May 8, 1846 — the beginning of a 190-year legacy.",
    icon: "⚔",
  },
  {
    year: "1862-65",
    title: "Civil War Service",
    desc: "Fredericksburg, Trevillian Station, Winchester. Sgt. Hagan holds position and withdraws across the Rappahannock under fire.",
    icon: "🎖",
  },
  {
    year: "1870-80",
    title: "Indian Wars",
    desc: "Little Blue, Little Muddy Creek, O'Fallons Creek. Sgt. Leonard's legendary defense with 4 men against 50 — saving 2 women and 2 children.",
    icon: "🦅",
  },
  {
    year: "1945",
    title: "Operation Cowboy",
    desc: "The daring rescue of the Lipizzaner stallions in the final days of WWII. War meets preservation in one of history's most unusual missions.",
    icon: "🐎",
  },
  {
    year: "1946-91",
    title: "Cold War Border Patrol",
    desc: "Decades patrolling the Iron Curtain. Christensen Barracks, Pond Barracks, the divided village of Mödlareuth. The Two Beer Limit.",
    icon: "🛡",
  },
  {
    year: "1991",
    title: "Battle of 73 Easting",
    desc: "Eagle Troop's devastating engagement in the sandstorm. The most decisive armored battle since WWII.",
    icon: "🌪",
  },
  {
    year: "2007",
    title: "Baghdad — Eagle Company",
    desc: "1SG Geressy organizes defense against company-sized enemy force in Al Hadar district. 18 al Qaeda KIA. Distinguished Service Cross.",
    icon: "💫",
  },
  {
    year: "2026",
    title: "190th Anniversary",
    desc: "The Regiment continues on continuous active duty from Vilseck, Germany. The oldest continuously serving regiment in the U.S. Army.",
    icon: "⭐",
  },
];

const mohRecipients = [
  { name: "Sgt. Martin Hagan", year: "1862", location: "Fredericksburg, VA" },
  { name: "Cpt. Theophilus Rodenbough", year: "1864", location: "Trevillian Station, VA" },
  { name: "1Sgt. Conrad Schmidt", year: "1864", location: "Winchester, VA" },
  { name: "Sgt. Patrick Leonard", year: "1870", location: "Little Blue, NE" },
  { name: "Lt. Edward McCLernand", year: "1877", location: "Bear Paw Mountain, MT" },
  { name: "Lt. Lloyd Brett", year: "1880", location: "O'Fallons Creek, MT" },
];

export default function HistoryTab() {
  return (
    <div className="space-y-4 px-3">
      {/* Section Header */}
      <div className="text-center py-2">
        <h2 className="text-lg font-black tracking-wider" style={{ color: "var(--accent-gold)" }}>
          HISTORY
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          190 Years of Continuous Active Duty
        </p>
      </div>

      {/* ═══ GAME CARD ═══ */}
      <GameCard />

      {/* Interactive Environments Banner */}
      <div
        className="rounded-xl p-4 border"
        style={{
          background: "linear-gradient(135deg, rgba(22,106,50,0.08), rgba(22,106,50,0.02))",
          borderColor: "rgba(22,106,50,0.2)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">🗺</span>
          <h3 className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
            Interactive Historical Environments
          </h3>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Walk the Cold War border. Explore abandoned Camp Gates. Navigate the Battle of Palo Alto with an AI guide trained on primary sources. Coming soon to Kinship.
        </p>
        <div className="flex gap-2 mt-2">
          {["Border Patrol", "Camp Gates", "Palo Alto"].map((env) => (
            <span
              key={env}
              className="text-[9px] px-2 py-1 rounded-full"
              style={{
                background: "rgba(22,106,50,0.1)",
                color: "var(--accent-green-bright)",
                border: "1px solid rgba(22,106,50,0.2)",
              }}
            >
              {env}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h3 className="text-xs font-bold tracking-widest mb-3 px-1" style={{ color: "var(--accent-gold)" }}>
          REGIMENT TIMELINE
        </h3>
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-[18px] top-2 bottom-2 w-px"
            style={{ background: "var(--border-subtle)" }}
          />

          <div className="space-y-3">
            {timelineEvents.map((event, i) => (
              <div
                key={i}
                className="flex gap-3 items-start animate-fade-in-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Year dot */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-base z-10"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}
                  >
                    {event.icon}
                  </div>
                </div>

                {/* Content */}
                <div
                  className="flex-1 rounded-xl p-3 border card-hover cursor-pointer"
                  style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-mono font-bold" style={{ color: "var(--accent-gold)" }}>
                      {event.year}
                    </span>
                    <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
                      {event.title}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Medal of Honor Recipients */}
      <div
        className="rounded-xl p-4 border"
        style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
      >
        <h3 className="text-xs font-bold tracking-widest mb-3" style={{ color: "var(--accent-gold)" }}>
          🎖 MEDAL OF HONOR RECIPIENTS — 18 TROOPERS, 19 CITATIONS
        </h3>
        <div className="space-y-2">
          {mohRecipients.map((r, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-1.5 border-b last:border-0"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div>
                <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                  {r.name}
                </span>
                <span className="text-[10px] ml-1.5" style={{ color: "var(--text-muted)" }}>
                  {r.location}
                </span>
              </div>
              <span className="text-[10px] font-mono" style={{ color: "var(--accent-gold)" }}>
                {r.year}
              </span>
            </div>
          ))}
          <p className="text-[10px] text-center pt-1" style={{ color: "var(--text-muted)" }}>
            + 12 more recipients → Tap to explore full list
          </p>
        </div>
      </div>

      {/* Conversational Historical Figures teaser */}
      <div
        className="rounded-xl p-4 border"
        style={{
          background: "linear-gradient(135deg, rgba(196,164,74,0.05), rgba(196,164,74,0.01))",
          borderColor: "rgba(196,164,74,0.15)",
        }}
      >
        <h3 className="text-xs font-bold tracking-widest mb-2" style={{ color: "var(--accent-gold)" }}>
          💬 TALK TO HISTORY
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          AI-powered conversational avatars of significant historical figures from the Regiment&apos;s past. Trained on verified historical data, unit diaries, and after-action reports.
        </p>
        <div className="flex gap-2 mt-3">
          {["Col. Twiggs", "Sgt. Leonard", "Eagle Troop 1SG"].map((fig) => (
            <div
              key={fig}
              className="flex-1 rounded-lg p-2 text-center cursor-pointer card-hover"
              style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-subtle)" }}
            >
              <div className="text-lg mb-0.5">🗣</div>
              <span className="text-[9px] font-bold" style={{ color: "var(--text-primary)" }}>
                {fig}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
