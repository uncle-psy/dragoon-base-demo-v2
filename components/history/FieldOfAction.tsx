'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface Scenario {
  id: number;
  title: string;
  subtitle: string;
  year: string;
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
    title: 'Buena Vista',
    subtitle: 'Hold the Line',
    year: '1847',
    description: 'You are the Dragoons. Outnumbered. Stretched thin. Mexican forces press from multiple directions across the arid valley.',
    objective: 'Hold fragile defensive lines. Respond dynamically to multiple attack vectors. Prevent collapse before reinforcements turn the tide.',
    decisiveMoment: "Trigger Bragg's artillery impact, then execute a timed cavalry charge. If executed right — enemy collapse cascade.",
    feelsLike: 'Controlled chaos → sudden reversal → pursuit',
    icon: '⚔️',
    accentColor: '#C5A34D',
    bgGradient: 'linear-gradient(180deg, #2a1f0e 0%, #1a150a 100%)',
    mechanics: ['Multi-front pressure', 'Rapid redeployment', 'Morale collapse system', 'Artillery timing'],
    sides: [
      { name: '2nd Dragoons', description: 'Outnumbered but mobile. Use cavalry speed to plug gaps and time the decisive charge.' },
      { name: 'Mexican Army', description: 'Overwhelming numbers. Probe and find the weak point before the Americans can consolidate.' },
    ],
  },
  {
    id: 2,
    title: '73 Easting',
    subtitle: 'See Through the Storm',
    year: '1991',
    description: 'Modern warfare. Near-zero visibility. Overwhelming enemy armor formations hidden in the swirling sand of the Iraqi desert.',
    objective: 'Detect and destroy enemy brigades before being overrun. Use superior coordination and tactics in limited visibility.',
    decisiveMoment: 'First confirmed contact. Rapid chain of engagements. Momentum builds — enemy collapses faster than expected.',
    feelsLike: 'Blind navigation → sudden contact → overwhelming precision',
    icon: '🌪️',
    accentColor: '#5A8AC4',
    bgGradient: 'linear-gradient(180deg, #1a2030 0%, #0e1520 100%)',
    mechanics: ['Extreme fog of war', 'Sensor pings / brief reveals', 'Ambush positioning', 'Speed = survival'],
    sides: [
      { name: '2nd ACR (Eagle Troop)', description: 'Superior tech & training. Navigate the storm, locate the enemy, and unleash precision devastation.' },
      { name: 'Tawakalna Division', description: 'Fortified positions in depth. Use the sandstorm as cover to ambush advancing forces.' },
    ],
  },
  {
    id: 3,
    title: 'Operation Cowboy',
    subtitle: 'Rescue Under Tension',
    year: '1945',
    description: "A strange, beautiful mission — war meets preservation. The Lipizzaner stallions must be saved as WWII draws to a close.",
    objective: 'Secure and extract the Lipizzaner stallions. Avoid escalation with Soviet forces. Balance diplomacy and defense.',
    decisiveMoment: 'Crossing contested territory. Enemy encounter: intimidate, evade, or engage. Multiple endings based on choices.',
    feelsLike: 'Fragile mission → moral tension → narrow success',
    icon: '🐎',
    accentColor: '#6B8F5E',
    bgGradient: 'linear-gradient(180deg, #0a1f0e 0%, #051510 100%)',
    mechanics: ['Escort + protection', 'Non-lethal vs lethal decisions', 'Tension meter', 'Multiple endings'],
    sides: [
      { name: '2nd Cavalry', description: 'Execute a daring rescue across contested ground. Every decision affects the outcome.' },
      { name: 'Soviet Forces', description: 'Secure the territory. The stallions are war prizes. Will you let them pass?' },
    ],
  },
];

type GameView = 'card' | 'scenarios' | 'detail' | 'play';

export default function FieldOfAction() {
  const [view, setView] = useState<GameView>('card');
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [selectedSide, setSelectedSide] = useState<number | null>(null);
  const [gameMode, setGameMode] = useState<'solo' | 'online' | null>(null);

  // ───── CARD VIEW (collapsed in list) ─────
  if (view === 'card') {
    return (
      <motion.button
        className="w-full mb-3 rounded-2xl overflow-hidden text-left"
        style={{ border: '1px solid rgba(197, 163, 77, 0.35)' }}
        onClick={() => setView('scenarios')}
        whileTap={{ scale: 0.98 }}
      >
        {/* Banner */}
        <div className="relative p-4" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #1a1a2e 100%)' }}>
          {/* Iso grid overlay */}
          <div className="absolute inset-0 opacity-[0.07]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="isoGrid" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                  <path d="M 40 0 L 0 20 L 40 40" fill="none" stroke="#C5A34D" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#isoGrid)" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(197,163,77,0.2)', color: 'var(--color-accent-gold)' }}>
                NEW
              </span>
              <span className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Interactive Experience</span>
            </div>
            <p className="text-[17px] font-black tracking-wider" style={{ color: 'var(--color-accent-gold-light)', textShadow: '0 0 30px rgba(197,163,77,0.3)' }}>
              DRAGOON: FIELD OF ACTION
            </p>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
              Isometric real-time tactics &middot; 3 historical scenarios &middot; Play both sides
            </p>
          </div>

          {/* Three mini scenario previews */}
          <div className="relative z-10 flex gap-2 mt-3">
            {scenarios.map((s) => (
              <div key={s.id} className="flex-1 rounded-lg p-2 text-center" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(197,163,77,0.12)' }}>
                <span className="text-base block">{s.icon}</span>
                <span className="text-[9px] font-bold block mt-0.5" style={{ color: 'var(--color-text-primary)' }}>{s.title}</span>
                <span className="text-[8px]" style={{ color: 'var(--color-text-tertiary)' }}>{s.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-4 py-2.5" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2">
            <span className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>🎮 Solo & Multiplayer</span>
            <span className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>&middot; ⏱ 3-6 min</span>
          </div>
          <span className="text-[10px] font-bold px-3 py-1 rounded-full" style={{ background: 'var(--color-accent-gold)', color: '#0a1208' }}>
            PLAY →
          </span>
        </div>
      </motion.button>
    );
  }

  // ───── SCENARIOS LIST ─────
  if (view === 'scenarios') {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setView('card')} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--color-surface)' }}>
            <ArrowLeft size={16} />
          </motion.button>
          <div>
            <p className="font-medium text-sm" style={{ color: 'var(--color-accent-gold)' }}>FIELD OF ACTION</p>
            <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>Choose Your Battle</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <p className="text-xs mb-4" style={{ color: 'var(--color-text-secondary)' }}>
            Three decisive moments from the Regiment&apos;s 190-year history. Pick a side. Command the outcome.
          </p>

          {scenarios.map((scenario, i) => (
            <motion.button
              key={scenario.id}
              className="w-full mb-3 rounded-2xl overflow-hidden text-left"
              style={{ border: `1px solid ${scenario.accentColor}30` }}
              onClick={() => {
                setSelectedScenario(scenario);
                setSelectedSide(null);
                setGameMode(null);
                setView('detail');
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative p-4" style={{ background: scenario.bgGradient }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{scenario.icon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${scenario.accentColor}20`, color: scenario.accentColor }}>
                        SCENARIO {scenario.id}
                      </span>
                    </div>
                    <p className="font-bold text-base">{scenario.title}</p>
                    <p className="text-xs font-medium" style={{ color: scenario.accentColor }}>{scenario.subtitle}</p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--color-text-tertiary)' }}>{scenario.year}</span>
                </div>
                <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{scenario.description}</p>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: 'var(--color-surface)' }}>
                <div className="flex gap-1.5">
                  {scenario.mechanics.slice(0, 2).map((m) => (
                    <span key={m} className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: 'var(--color-background)', color: 'var(--color-text-tertiary)' }}>{m}</span>
                  ))}
                </div>
                <span className="text-[10px] font-bold" style={{ color: scenario.accentColor }}>SELECT →</span>
              </div>
            </motion.button>
          ))}

          {/* Multiplayer banner */}
          <div className="rounded-2xl p-3 text-center mt-1" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
            <p className="text-xs font-bold">🏆 1v1 Multiplayer — Asymmetric Warfare</p>
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Each side has different visibility, objectives, and win conditions</p>
          </div>
        </div>
      </div>
    );
  }

  // ───── SCENARIO DETAIL ─────
  if (view === 'detail' && selectedScenario) {
    const sc = selectedScenario;
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setView('scenarios')} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--color-surface)' }}>
            <ArrowLeft size={16} />
          </motion.button>
          <div>
            <p className="font-medium text-sm">{sc.icon} {sc.title}</p>
            <p className="text-[11px]" style={{ color: sc.accentColor }}>{sc.subtitle} &middot; {sc.year}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Hero */}
          <div className="p-5" style={{ background: sc.bgGradient }}>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{sc.description}</p>
          </div>

          <div className="px-4 py-4 space-y-4">
            {/* Objective */}
            <div>
              <p className="text-[10px] font-bold tracking-widest mb-1.5" style={{ color: sc.accentColor }}>🎯 OBJECTIVE</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{sc.objective}</p>
            </div>

            {/* Mechanics */}
            <div>
              <p className="text-[10px] font-bold tracking-widest mb-1.5" style={{ color: sc.accentColor }}>⚙️ MECHANICS</p>
              <div className="flex flex-wrap gap-1.5">
                {sc.mechanics.map((m) => (
                  <span key={m} className="text-[10px] px-2 py-1 rounded-lg" style={{ background: `${sc.accentColor}15`, color: sc.accentColor, border: `1px solid ${sc.accentColor}25` }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Decisive moment */}
            <div className="rounded-2xl p-3" style={{ background: `${sc.accentColor}08`, border: `1px solid ${sc.accentColor}20` }}>
              <p className="text-[10px] font-bold tracking-widest mb-1" style={{ color: sc.accentColor }}>🔥 DECISIVE MOMENT</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{sc.decisiveMoment}</p>
              <p className="text-[10px] mt-2 italic" style={{ color: 'var(--color-text-tertiary)' }}>Feels like: {sc.feelsLike}</p>
            </div>

            {/* Choose Side */}
            <div>
              <p className="text-[10px] font-bold tracking-widest mb-2">CHOOSE YOUR SIDE</p>
              {sc.sides.map((side, i) => (
                <motion.button
                  key={i}
                  className="w-full mb-2 rounded-2xl p-3 text-left"
                  style={{
                    background: selectedSide === i ? `${sc.accentColor}12` : 'var(--color-surface)',
                    border: `1px solid ${selectedSide === i ? sc.accentColor : 'var(--color-border-subtle)'}`,
                  }}
                  onClick={() => setSelectedSide(i)}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold">{i === 0 ? '⚔ ' : '🛡 '}{side.name}</span>
                    <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center" style={{ borderColor: selectedSide === i ? sc.accentColor : 'var(--color-text-tertiary)' }}>
                      {selectedSide === i && <div className="w-2 h-2 rounded-full" style={{ background: sc.accentColor }} />}
                    </div>
                  </div>
                  <p className="text-[10px] leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{side.description}</p>
                </motion.button>
              ))}
            </div>

            {/* Game Mode */}
            <AnimatePresence>
              {selectedSide !== null && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <p className="text-[10px] font-bold tracking-widest mb-2">GAME MODE</p>
                  <div className="flex gap-2">
                    {[
                      { key: 'solo' as const, icon: '🤖', label: 'vs AI', sub: 'Solo Tactics' },
                      { key: 'online' as const, icon: '🌐', label: 'Online', sub: '1v1 Live' },
                    ].map((m) => (
                      <motion.button
                        key={m.key}
                        className="flex-1 rounded-2xl p-3 text-center"
                        style={{
                          background: gameMode === m.key ? `${sc.accentColor}12` : 'var(--color-surface)',
                          border: `1px solid ${gameMode === m.key ? sc.accentColor : 'var(--color-border-subtle)'}`,
                        }}
                        onClick={() => setGameMode(m.key)}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="text-lg block">{m.icon}</span>
                        <span className="text-[10px] font-bold block mt-1">{m.label}</span>
                        <span className="text-[9px] block" style={{ color: 'var(--color-text-tertiary)' }}>{m.sub}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Deploy */}
            <AnimatePresence>
              {selectedSide !== null && gameMode && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <motion.button
                    className="w-full py-3 rounded-2xl font-bold text-sm tracking-wide"
                    style={{ background: sc.accentColor, color: '#0a1208' }}
                    onClick={() => setView('play')}
                    whileTap={{ scale: 0.95 }}
                  >
                    ⚔ DEPLOY — {sc.title} ({sc.sides[selectedSide].name})
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // ───── PLAY VIEW (isometric battlefield) ─────
  if (view === 'play' && selectedScenario) {
    const sc = selectedScenario;
    return (
      <div className="h-full flex flex-col">
        {/* HUD top */}
        <div className="flex items-center justify-between px-4 py-2 z-10" style={{ background: 'rgba(10,18,8,0.9)', borderBottom: '1px solid var(--color-border-subtle)' }}>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setView('detail')} className="text-[10px] px-2 py-1 rounded" style={{ background: 'var(--color-surface)', color: 'var(--color-text-secondary)' }}>
            ✕ EXIT
          </motion.button>
          <div className="text-right">
            <p className="text-[9px] font-mono" style={{ color: sc.accentColor }}>{sc.title.toUpperCase()} &middot; {sc.year}</p>
            <p className="text-[9px]" style={{ color: 'var(--color-text-tertiary)' }}>
              {selectedSide !== null ? sc.sides[selectedSide].name : ''} &middot; {gameMode === 'solo' ? 'vs AI' : 'Online'}
            </p>
          </div>
        </div>

        {/* Battlefield */}
        <div className="flex-1 relative" style={{ background: sc.bgGradient }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="340" height="400" viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
              {/* Isometric ground grid */}
              {Array.from({ length: 9 }).map((_, row) =>
                Array.from({ length: 7 }).map((_, col) => {
                  const x = 170 + (col - row) * 26;
                  const y = 50 + (col + row) * 15;
                  return (
                    <path
                      key={`${row}-${col}`}
                      d={`M ${x} ${y} L ${x + 26} ${y + 15} L ${x} ${y + 30} L ${x - 26} ${y + 15} Z`}
                      fill="none"
                      stroke={`${sc.accentColor}12`}
                      strokeWidth="0.5"
                    />
                  );
                })
              )}

              {/* Enemy units (top) */}
              {[
                [145, 50], [175, 60], [130, 75], [190, 80], [160, 90],
              ].map(([cx, cy], i) => (
                <rect key={`e${i}`} x={cx} y={cy} width="14" height="14" rx="2" fill="#8B2E2E88" stroke="#8B2E2E" strokeWidth="1" />
              ))}

              {/* Friendly units (bottom) */}
              {[
                [140, 275], [170, 285], [155, 305], [185, 300],
              ].map(([cx, cy], i) => (
                <rect key={`f${i}`} x={cx} y={cy} width="16" height="16" rx="2" fill={`${sc.accentColor}88`} stroke={sc.accentColor} strokeWidth="1.5" />
              ))}

              {/* Fog */}
              <defs>
                <radialGradient id="fog">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="65%" stopColor="transparent" />
                  <stop offset="100%" stopColor={sc.id === 2 ? '#0e1520dd' : '#0a0a12aa'} />
                </radialGradient>
              </defs>
              <rect width="340" height="400" fill="url(#fog)" />
            </svg>
          </div>
        </div>

        {/* Command bar */}
        <div className="px-4 py-3 z-10" style={{ background: 'rgba(10,18,8,0.95)', borderTop: '1px solid var(--color-border-subtle)' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-surface)' }}>
              <div className="h-full rounded-full" style={{ width: '72%', background: sc.accentColor }} />
            </div>
            <span className="text-[9px] font-mono" style={{ color: sc.accentColor }}>MORALE 72%</span>
          </div>
          <div className="flex gap-1.5">
            {['CHARGE', 'HOLD', 'FLANK', 'WITHDRAW'].map((cmd) => (
              <motion.button
                key={cmd}
                className="flex-1 py-2 rounded-xl text-[10px] font-bold tracking-wide"
                style={{
                  background: cmd === 'CHARGE' ? `${sc.accentColor}30` : 'var(--color-surface)',
                  color: cmd === 'CHARGE' ? sc.accentColor : 'var(--color-text-tertiary)',
                  border: cmd === 'CHARGE' ? `1px solid ${sc.accentColor}44` : '1px solid transparent',
                }}
                whileTap={{ scale: 0.92 }}
              >
                {cmd}
              </motion.button>
            ))}
          </div>
          <p className="text-center text-[9px] mt-2 italic" style={{ color: 'var(--color-text-tertiary)' }}>
            Drag to move units &middot; Tap to issue commands &middot; Prototype
          </p>
        </div>
      </div>
    );
  }

  return null;
}
