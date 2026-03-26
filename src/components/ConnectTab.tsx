"use client";

const groups = [
  { name: "Border Patrol", members: 390, active: true, desc: "Cold War border patrollers" },
  { name: "Bindlach", members: 337, active: true, desc: "Christensen Barracks" },
  { name: "Amberg", members: 287, active: true, desc: "Pond Barracks" },
  { name: "Oldtimers", members: 268, active: false, desc: "Cold War veterans" },
  { name: "3rd Squadron", members: 262, active: true, desc: "Guardians of Peace to Gulf War" },
  { name: "Bamberg", members: 198, active: false, desc: "Bamberg veterans" },
  { name: "Desert Storm", members: 93, active: true, desc: "Storm/Shield/Sabre" },
  { name: "Fiddler's Green", members: 67, active: false, desc: "Remembering the fallen" },
];

const upcomingEvents = [
  {
    date: "MAY 7-9",
    year: "2026",
    title: "Palo Alto 180th Anniversary",
    location: "McAllen, Texas",
    rsvp: 6,
  },
  {
    date: "MAY 23",
    year: "2026",
    title: "190th Birthday Celebration",
    location: "Teams (Virtual)",
    rsvp: 0,
  },
  {
    date: "APR 22-25",
    year: "2027",
    title: "2d Cavalry Reunion",
    location: "Charleston, SC",
    rsvp: 0,
  },
];

const recentMembers = [
  { initials: "JD", name: "Joe Deskevich", role: "Leadership" },
  { initials: "TW", name: "Tim White", role: "President" },
  { initials: "TD", name: "Tacoma Dave", role: "Admin" },
  { initials: "HW", name: "Harry Warner", role: "Admin" },
  { initials: "JH", name: "Jay Hill", role: "Volunteer" },
];

export default function ConnectTab() {
  return (
    <div className="space-y-4 px-3">
      <div className="text-center py-2">
        <h2 className="text-lg font-black tracking-wider" style={{ color: "var(--accent-gold)" }}>
          CONNECT
        </h2>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          4,377 Members · 68+ Groups · Since 1899
        </p>
      </div>

      {/* Upcoming Events */}
      <div>
        <h3 className="text-xs font-bold tracking-widest mb-2 px-1" style={{ color: "var(--accent-gold)" }}>
          UPCOMING EVENTS
        </h3>
        <div className="space-y-2">
          {upcomingEvents.map((event, i) => (
            <div
              key={i}
              className="rounded-xl p-3 border card-hover cursor-pointer"
              style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="shrink-0 rounded-lg p-2 text-center min-w-[52px]"
                  style={{ background: "rgba(196,164,74,0.1)", border: "1px solid rgba(196,164,74,0.2)" }}
                >
                  <span className="text-[10px] font-bold block" style={{ color: "var(--accent-gold)" }}>
                    {event.date}
                  </span>
                  <span className="text-[9px]" style={{ color: "var(--text-muted)" }}>
                    {event.year}
                  </span>
                </div>
                <div className="flex-1">
                  <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                    {event.title}
                  </span>
                  <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                    📍 {event.location}
                  </p>
                </div>
                <button
                  className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
                  style={{ background: "var(--accent-gold)", color: "#000" }}
                >
                  RSVP
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Groups */}
      <div>
        <h3 className="text-xs font-bold tracking-widest mb-2 px-1" style={{ color: "var(--accent-gold)" }}>
          GROUPS · 68+
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {groups.map((group, i) => (
            <div
              key={i}
              className="rounded-xl p-3 border card-hover cursor-pointer"
              style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
                  {group.name}
                </span>
                {group.active && (
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent-green-bright)" }} />
                )}
              </div>
              <p className="text-[9px] mb-1" style={{ color: "var(--text-muted)" }}>
                {group.desc}
              </p>
              <span className="text-[10px] font-bold" style={{ color: "var(--accent-gold)" }}>
                {group.members} members
              </span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-center mt-2" style={{ color: "var(--text-muted)" }}>
          + 60 more groups → Tap to browse all
        </p>
      </div>

      {/* Active Members */}
      <div
        className="rounded-xl p-4 border"
        style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}
      >
        <h3 className="text-xs font-bold tracking-widest mb-3" style={{ color: "var(--accent-gold)" }}>
          COMMUNITY LEADERS
        </h3>
        <div className="flex gap-3 overflow-x-auto">
          {recentMembers.map((m, i) => (
            <div key={i} className="flex flex-col items-center shrink-0">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "var(--accent-green)", color: "#fff" }}
              >
                {m.initials}
              </div>
              <span className="text-[9px] mt-1 font-semibold text-center" style={{ color: "var(--text-primary)" }}>
                {m.name.split(" ")[0]}
              </span>
              <span className="text-[8px]" style={{ color: "var(--text-muted)" }}>
                {m.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Association Info */}
      <div
        className="rounded-xl p-4 border text-center"
        style={{
          background: "linear-gradient(135deg, rgba(196,164,74,0.05), rgba(196,164,74,0.01))",
          borderColor: "rgba(196,164,74,0.15)",
        }}
      >
        <p className="text-xs font-bold" style={{ color: "var(--accent-gold)" }}>
          2nd Cavalry Association
        </p>
        <p className="text-[10px] mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          The nation&apos;s oldest unit-specific veterans&apos; organization, dating to 1899. No dues. Voluntary fundraising. Members in every state, Guam, Puerto Rico, and seven countries.
        </p>
        <div className="flex justify-center gap-3 mt-3">
          <button
            className="text-[10px] font-bold px-4 py-1.5 rounded-full"
            style={{ background: "var(--accent-gold)", color: "#000" }}
          >
            Join Free
          </button>
          <button
            className="text-[10px] font-bold px-4 py-1.5 rounded-full"
            style={{ background: "var(--bg-secondary)", color: "var(--accent-gold)", border: "1px solid var(--accent-gold)" }}
          >
            Donate
          </button>
        </div>
      </div>
    </div>
  );
}
