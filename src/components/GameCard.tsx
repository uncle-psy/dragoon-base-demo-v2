"use client";

import { useState } from "react";

interface Scenario {
  id: number;
  title: string;
  subtitle: string;
  year: string;
  terrain: string;
  description: string;
  objective: string;
  decisiveMoment: string;
  feelsLike: string;
  icon: string;
  accentColor: string;
  bgGradient: string;
  mechanics: string[];
  sides: { name: string; description: string }[];
}

const scenarios: Scenario[] = [
  {
    id: 1,
    title: "Buena Vista",
    subtitle: "Hold the Line",
    year: "1847",
    terrain: "desert",
    description:
      "You are the Dragoons. Outnumbered. Stretched thin. Mexican forces press from multiple directions across the arid valley.",
    objective:
      "Hold fragile defensive lines. Respond dynamically to multiple attack vectors. Prevent collapse before reinforcements turn the tide.",
    decisiveMoment:
      "Trigger Bragg's artillery impact, then execute a timed cavalry charge. If executed right — enemy collapse cascade.",
    feelsLike: "Controlled chaos → sudden reversal → pursuit",
    icon: "⚔️",
    accentColor: "#C4A44A",
    bgGradient: "linear-gradient(180deg, #2a1f0e 0%, #1a150a 100%)",
    mechanics: ["Multi-front pressure", "Rapid redeployment", "Morale collapse system", "Artillery timing"],
    sides: [
      { name: "2nd Dragoons", description: "Outnumbered but mobile. Use cavalry speed to plug gaps and time the decisive charge." },
      { name: "Mexican Army", description: "Overwhelming numbers. Probe and find the weak point before the Americans can consolidate." },
    ],
  },
  {
    id: 2,
    title: "73 Easting",
    subtitle: "See Through the Storm",
    year: "1991",
    terrain: "sandstorm",
    description:
      "Modern warfare. Near-zero visibility. Overwhelming enemy armor formations hidden in the swirling sand of the Iraqi desert.",
    objective:
      "Detect and destroy enemy brigades before being overrun. Use superior coordination and tactics in limited visibility.",
    decisiveMoment:
      "First confirmed contact. Rapid chain of engagements. Momentum builds — enemy collapses faster than expected.",
    feelsLike: "Blind navigation → sudden contact → overwhelming precision",
    icon: "🌪️",
    accentColor: "#4A7AC4",
    bgGradient: "linear-gradient(180deg, #1a2030 0%, #0e1520 100%)",
    mechanics: ["Extreme fog of war", "Sensor pings / brief reveals", "Ambush positioning", "Speed = survival"],
    sides: [
      { name: "2nd ACR (Eagle Troop)", description: "Superior tech & training. Navigate the storm, locate the enemy, and unleash precision devastation." },
      { name: "Tawakalna Division", description: "Fortified positions in depth. Use the sandstorm as cover to ambush advancing forces." },
    ],
  },
  {
    id: 3,
    title: "Operation Cowboy",
    subtitle: "Rescue Under Tension",
    year: "1945",
    terrain: "european",
    description:
      "A strange, beautiful mission — war meets preservation. The Lipizzaner stallions must be saved as WWII draws to a close.",
    objective:
      "Secure and extract the Lipizzaner stallions. Avoid escalation with Soviet forces. Balance diplomacy and defense.",
    decisiveMoment:
      "Crossing contested territory. Enemy encounter: intimidate, evade, or engage. Multiple endings based on choices.",
    feelsLike: "Fragile mission → moral tension → narrow success",
    icon: "🐎",
    accentColor: "#22A04D",
    bgGradient: "linear-gradient(180deg, #0a1f0e 0%, #051510 100%)",
    mechanics: ["Escort + protection", "Non-lethal vs lethal decisions", "Tension meter", "Multiple endings"],
    sides: [
      { name: "2nd Cavalry", description: "Execute a daring rescue across contested ground. Every decision affects the outcome." },
      { name: "Soviet Forces", description: "Secure the territory. The stallions are war prizes. Will you let them pass?" },
    ],
  },
];

type GameView = "card" | "scenarios" | "detail" | "play";

export default function GameCard() {
  const [view, setView] = useState<GameView>("card");
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [selectedSide, setSelectedSide] = useState<number | null>(null);
  const [gameMode, setGameMode] = useState<"solo" | "online" | null>(null);

  if (view === "card") {
    return (
      <div
        className="rounded-2xl border overflow-hidden cursor-pointer card-hover animate-pulse-glow"
        style={{ borderColor: "rgba(196,164,74,0.3)" }}
        onClick={() => setView("scenarios")}
      >
        {/* Game Banner */}
        <div
          className="relative p-5"
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #1a1a2e 100%)",
          }}
        >
          {/* Isometric grid decoration */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="isoGrid" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                  <path d="M 40 0 L 0 20 L 40 40" fill="none" stroke="#C4A44A" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#isoGrid)" />
            </svg>
          </div>

          {/* Unit silhouettes */}
          <div className="absolute top-3 right-4 opacity-20 text-4xl">⚔</div>
          <div className="absolute bottom-3 left-4 opacity-10 text-2xl">🐎</div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: "rgba(196,164,74,0.2)", color: "var(--accent-gold)" }}>
                NEW
              </span>
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                Interactive Experience
              </span>
            </div>
            <h3
              className="text-xl font-black tracking-wider mb-1"
              style={{
                color: "var(--accent-gold-bright)",
                textShadow: "0 0 30px rgba(196,164,74,0.3)",
              }}
            >
              DRAGOON: FIELD OF ACTION
            </h3>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              Isometric real-time tactics · 3 historical scenarios · Play both sides
            </p>
          </div>

          {/* Three mini scenario previews */}
          <div className="relative z-10 flex gap-2 mt-4">
            {scenarios.map((s) => (
              <div
                key={s.id}
                className="flex-1 rounded-lg p-2 text-center"
                style={{ background: "rgba(0,0,0,0.4)", border: `1px solid rgba(196,164,74,0.15)` }}
              >
                <span className="text-lg block">{s.icon}</span>
                <span className="text-[9px] font-bold block mt-0.5" style={{ color: "var(--text-primary)" }}>
                  {s.title}
                </span>
                <span className="text-[8px]" style={{ color: "var(--text-muted)" }}>{s.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border-subtle)" }}
        >
          <div className="flex items-center gap-2">
            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              🎮 Solo & Multiplayer
            </span>
            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              · ⏱ 3-6 min
            </span>
          </div>
          <span
            className="text-[10px] font-bold px-3 py-1 rounded-full"
            style={{ background: "var(--accent-gold)", color: "#000" }}
          >
            PLAY →
          </span>
        </div>
      </div>
    );
  }

  if (view === "scenarios") {
    return (
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(196,164,74,0.3)" }}>
        {/* Header */}
        <div className="p-4" style={{ background: "linear-gradient(135deg, #1a1a2e, #0f3460)" }}>
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setView("card")}
              className="text-xs flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              ← Back
            </button>
            <span className="text-[10px] font-bold tracking-widest" style={{ color: "var(--accent-gold)" }}>
              FIELD OF ACTION
            </span>
          </div>
          <h3 className="text-lg font-black tracking-wide" style={{ color: "var(--text-primary)" }}>
            Choose Your Battle
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
            Three decisive moments from the Regiment&apos;s 190-year history. Pick a side. Command the outcome.
          </p>
        </div>

        {/* Scenario Cards */}
        <div className="p-3 space-y-3" style={{ background: "var(--bg-secondary)" }}>
          {scenarios.map((scenario, i) => (
            <div
              key={scenario.id}
              className="rounded-xl border overflow-hidden cursor-pointer card-hover animate-fade-in-up"
              style={{
                borderColor: `${scenario.accentColor}33`,
                animationDelay: `${i * 0.1}s`,
              }}
              onClick={() => {
                setSelectedScenario(scenario);
                setSelectedSide(null);
                setGameMode(null);
                setView("detail");
              }}
            >
              {/* Scenario terrain header */}
              <div className="relative p-4" style={{ background: scenario.bgGradient }}>
                {/* Terrain pattern overlay */}
                <div className="absolute inset-0 opacity-5">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id={`terrain${scenario.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill={scenario.accentColor} />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#terrain${scenario.id})`} />
                  </svg>
                </div>

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{scenario.icon}</span>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ background: `${scenario.accentColor}22`, color: scenario.accentColor }}
                      >
                        SCENARIO {scenario.id}
                      </span>
                    </div>
                    <h4 className="text-base font-black" style={{ color: "var(--text-primary)" }}>
                      {scenario.title}
                    </h4>
                    <p className="text-xs font-medium" style={{ color: scenario.accentColor }}>
                      {scenario.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    {scenario.year}
                  </span>
                </div>
                <p className="relative z-10 text-xs mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {scenario.description}
                </p>
              </div>

              {/* Mechanics preview */}
              <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "var(--bg-card)" }}>
                <div className="flex gap-1.5 flex-wrap">
                  {scenario.mechanics.slice(0, 2).map((m) => (
                    <span
                      key={m}
                      className="text-[9px] px-1.5 py-0.5 rounded"
                      style={{ background: "var(--bg-secondary)", color: "var(--text-muted)" }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-bold" style={{ color: scenario.accentColor }}>
                  SELECT →
                </span>
              </div>
            </div>
          ))}

          {/* Multiplayer banner */}
          <div
            className="rounded-xl p-3 border text-center"
            style={{
              background: "linear-gradient(135deg, rgba(196,164,74,0.05), rgba(74,122,196,0.05))",
              borderColor: "var(--border-subtle)",
            }}
          >
            <p className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
              🏆 1v1 Multiplayer — Asymmetric Warfare
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              Each side has different visibility, objectives, and win conditions
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (view === "detail" && selectedScenario) {
    return (
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: `${selectedScenario.accentColor}33` }}>
        {/* Scenario header */}
        <div className="relative p-5" style={{ background: selectedScenario.bgGradient }}>
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="detailGrid" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path d="M 0 15 L 30 15" fill="none" stroke={selectedScenario.accentColor} strokeWidth="0.3" />
                  <path d="M 15 0 L 15 30" fill="none" stroke={selectedScenario.accentColor} strokeWidth="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#detailGrid)" />
            </svg>
          </div>

          <button
            onClick={() => setView("scenarios")}
            className="relative z-10 text-xs mb-3 flex items-center gap-1"
            style={{ color: "var(--text-secondary)" }}
          >
            ← Back to Scenarios
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl">{selectedScenario.icon}</span>
              <span className="text-xs font-mono" style={{ color: selectedScenario.accentColor }}>
                {selectedScenario.year}
              </span>
            </div>
            <h3 className="text-xl font-black tracking-wide" style={{ color: "var(--text-primary)" }}>
              {selectedScenario.title}
            </h3>
            <p className="text-sm font-medium" style={{ color: selectedScenario.accentColor }}>
              {selectedScenario.subtitle}
            </p>
          </div>
        </div>

        <div className="p-4 space-y-4" style={{ background: "var(--bg-card)" }}>
          {/* Objective */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest mb-1.5" style={{ color: selectedScenario.accentColor }}>
              🎯 OBJECTIVE
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {selectedScenario.objective}
            </p>
          </div>

          {/* Mechanics */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest mb-1.5" style={{ color: selectedScenario.accentColor }}>
              ⚙️ MECHANICS
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedScenario.mechanics.map((m) => (
                <span
                  key={m}
                  className="text-[10px] px-2 py-1 rounded-lg"
                  style={{
                    background: `${selectedScenario.accentColor}11`,
                    color: selectedScenario.accentColor,
                    border: `1px solid ${selectedScenario.accentColor}22`,
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Decisive moment */}
          <div
            className="rounded-xl p-3 border"
            style={{
              background: `${selectedScenario.accentColor}08`,
              borderColor: `${selectedScenario.accentColor}20`,
            }}
          >
            <h4 className="text-[10px] font-bold tracking-widest mb-1" style={{ color: selectedScenario.accentColor }}>
              🔥 DECISIVE MOMENT
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {selectedScenario.decisiveMoment}
            </p>
            <p className="text-[10px] mt-2 italic" style={{ color: "var(--text-muted)" }}>
              Feels like: {selectedScenario.feelsLike}
            </p>
          </div>

          {/* Choose Side */}
          <div>
            <h4 className="text-[10px] font-bold tracking-widest mb-2" style={{ color: "var(--text-primary)" }}>
              CHOOSE YOUR SIDE
            </h4>
            <div className="space-y-2">
              {selectedScenario.sides.map((side, i) => (
                <div
                  key={i}
                  className="rounded-xl p-3 border cursor-pointer transition-all duration-200"
                  style={{
                    background: selectedSide === i ? `${selectedScenario.accentColor}15` : "var(--bg-secondary)",
                    borderColor: selectedSide === i ? selectedScenario.accentColor : "var(--border-subtle)",
                    transform: selectedSide === i ? "scale(1.01)" : "scale(1)",
                  }}
                  onClick={() => setSelectedSide(i)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
                      {i === 0 ? "⚔ " : "🛡 "}{side.name}
                    </span>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: selectedSide === i ? selectedScenario.accentColor : "var(--text-muted)" }}
                    >
                      {selectedSide === i && (
                        <div className="w-2 h-2 rounded-full" style={{ background: selectedScenario.accentColor }} />
                      )}
                    </div>
                  </div>
                  <p className="text-[10px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {side.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Game Mode */}
          {selectedSide !== null && (
            <div className="animate-fade-in-up">
              <h4 className="text-[10px] font-bold tracking-widest mb-2" style={{ color: "var(--text-primary)" }}>
                GAME MODE
              </h4>
              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-xl p-3 border text-center transition-all"
                  style={{
                    background: gameMode === "solo" ? `${selectedScenario.accentColor}15` : "var(--bg-secondary)",
                    borderColor: gameMode === "solo" ? selectedScenario.accentColor : "var(--border-subtle)",
                  }}
                  onClick={() => setGameMode("solo")}
                >
                  <span className="text-lg block">🤖</span>
                  <span className="text-[10px] font-bold block mt-1" style={{ color: "var(--text-primary)" }}>
                    vs AI
                  </span>
                  <span className="text-[9px] block" style={{ color: "var(--text-muted)" }}>
                    Solo Tactics
                  </span>
                </button>
                <button
                  className="flex-1 rounded-xl p-3 border text-center transition-all"
                  style={{
                    background: gameMode === "online" ? `${selectedScenario.accentColor}15` : "var(--bg-secondary)",
                    borderColor: gameMode === "online" ? selectedScenario.accentColor : "var(--border-subtle)",
                  }}
                  onClick={() => setGameMode("online")}
                >
                  <span className="text-lg block">🌐</span>
                  <span className="text-[10px] font-bold block mt-1" style={{ color: "var(--text-primary)" }}>
                    Online
                  </span>
                  <span className="text-[9px] block" style={{ color: "var(--text-muted)" }}>
                    1v1 Live
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Launch Button */}
          {selectedSide !== null && gameMode && (
            <button
              className="w-full py-3 rounded-xl font-bold text-sm tracking-wide animate-fade-in-up transition-all"
              style={{
                background: `linear-gradient(135deg, ${selectedScenario.accentColor}, ${selectedScenario.accentColor}88)`,
                color: "#000",
              }}
              onClick={() => setView("play")}
            >
              ⚔ DEPLOY — {selectedScenario.title} ({selectedScenario.sides[selectedSide].name})
            </button>
          )}
        </div>
      </div>
    );
  }

  if (view === "play" && selectedScenario) {
    return (
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: `${selectedScenario.accentColor}33` }}>
        {/* Game viewport */}
        <div
          className="relative"
          style={{ background: selectedScenario.bgGradient, minHeight: "420px" }}
        >
          {/* Isometric battlefield */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="320" height="380" viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg">
              {/* Ground grid (isometric) */}
              {Array.from({ length: 8 }).map((_, row) =>
                Array.from({ length: 6 }).map((_, col) => {
                  const x = 160 + (col - row) * 28;
                  const y = 60 + (col + row) * 16;
                  return (
                    <g key={`${row}-${col}`}>
                      <path
                        d={`M ${x} ${y} L ${x + 28} ${y + 16} L ${x} ${y + 32} L ${x - 28} ${y + 16} Z`}
                        fill="none"
                        stroke={`${selectedScenario.accentColor}15`}
                        strokeWidth="0.5"
                      />
                      {/* Random terrain features */}
                      {Math.random() > 0.8 && (
                        <circle cx={x} cy={y + 16} r="2" fill={`${selectedScenario.accentColor}20`} />
                      )}
                    </g>
                  );
                })
              )}

              {/* Enemy units (top) */}
              <g>
                <rect x="135" y="55" width="14" height="14" rx="2" fill="#C44A4A88" stroke="#C44A4A" strokeWidth="1" />
                <rect x="165" y="65" width="14" height="14" rx="2" fill="#C44A4A88" stroke="#C44A4A" strokeWidth="1" />
                <rect x="120" y="80" width="14" height="14" rx="2" fill="#C44A4A88" stroke="#C44A4A" strokeWidth="1" />
                <rect x="180" y="85" width="14" height="14" rx="2" fill="#C44A4A88" stroke="#C44A4A" strokeWidth="1" />
                <rect x="150" y="95" width="14" height="14" rx="2" fill="#C44A4A88" stroke="#C44A4A" strokeWidth="1" />
              </g>

              {/* Friendly units (bottom) */}
              <g>
                <rect x="130" y="280" width="16" height="16" rx="2" fill={`${selectedScenario.accentColor}88`} stroke={selectedScenario.accentColor} strokeWidth="1.5" />
                <rect x="160" y="290" width="16" height="16" rx="2" fill={`${selectedScenario.accentColor}88`} stroke={selectedScenario.accentColor} strokeWidth="1.5" />
                <rect x="145" y="310" width="16" height="16" rx="2" fill={`${selectedScenario.accentColor}88`} stroke={selectedScenario.accentColor} strokeWidth="1.5" />
                <rect x="175" y="305" width="16" height="16" rx="2" fill={`${selectedScenario.accentColor}88`} stroke={selectedScenario.accentColor} strokeWidth="1.5" />
              </g>

              {/* Fog of war gradient */}
              <defs>
                <radialGradient id="fogGrad">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="70%" stopColor="transparent" />
                  <stop offset="100%" stopColor={selectedScenario.id === 2 ? "#0e1520ee" : "#0a0a12aa"} />
                </radialGradient>
              </defs>
              <rect width="320" height="380" fill="url(#fogGrad)" />
            </svg>
          </div>

          {/* HUD overlay */}
          <div className="absolute top-0 left-0 right-0 p-3 flex items-start justify-between z-10">
            <button
              onClick={() => setView("detail")}
              className="text-[10px] px-2 py-1 rounded"
              style={{ background: "rgba(0,0,0,0.6)", color: "var(--text-secondary)" }}
            >
              ✕ EXIT
            </button>
            <div className="text-right">
              <div className="text-[9px] font-mono" style={{ color: selectedScenario.accentColor }}>
                {selectedScenario.title.toUpperCase()} · {selectedScenario.year}
              </div>
              <div className="text-[9px]" style={{ color: "var(--text-muted)" }}>
                {selectedSide !== null ? selectedScenario.sides[selectedSide].name : ""} · {gameMode === "solo" ? "vs AI" : "Online"}
              </div>
            </div>
          </div>

          {/* Command bar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 z-10" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.8))" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
                <div className="h-full rounded-full" style={{ width: "72%", background: selectedScenario.accentColor }} />
              </div>
              <span className="text-[9px] font-mono" style={{ color: selectedScenario.accentColor }}>MORALE 72%</span>
            </div>

            <div className="flex gap-1.5">
              {["CHARGE", "HOLD", "FLANK", "WITHDRAW"].map((cmd) => (
                <button
                  key={cmd}
                  className="flex-1 py-2 rounded-lg text-[10px] font-bold tracking-wide transition-all active:scale-95"
                  style={{
                    background: cmd === "CHARGE" ? `${selectedScenario.accentColor}33` : "rgba(255,255,255,0.05)",
                    color: cmd === "CHARGE" ? selectedScenario.accentColor : "var(--text-secondary)",
                    border: `1px solid ${cmd === "CHARGE" ? selectedScenario.accentColor + "44" : "transparent"}`,
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <p className="text-center text-[9px] mt-2 italic" style={{ color: "var(--text-muted)" }}>
              Drag to move units · Tap to issue commands · Prototype demo
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
