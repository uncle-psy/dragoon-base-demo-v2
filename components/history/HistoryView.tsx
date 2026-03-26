'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search } from 'lucide-react';
import { historyItems, mohRecipients, type HistoryItem } from '@/data/mockData';
import FieldOfAction from './FieldOfAction';

const filters = ['All', 'Battles', 'Stories', 'Memoirs', 'Medal of Honor', 'Videos'];
const filterMap: Record<string, string[]> = {
  'All': [],
  'Battles': ['battle'],
  'Stories': ['story'],
  'Memoirs': ['memoir'],
  'Medal of Honor': ['moh'],
  'Videos': ['video'],
};

function MOHDetail({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--color-surface)' }}>
          <ArrowLeft size={16} />
        </motion.button>
        <div>
          <p className="font-medium text-sm" style={{ color: 'var(--color-accent-gold)' }}>Medal of Honor Recipients</p>
          <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>18 troopers, 19 citations</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="text-center mb-6">
          <span className="text-5xl">🎖</span>
          <p className="text-lg font-bold mt-2" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>Congressional Medal of Honor</p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>2nd Cavalry Regiment — 1862 to 1880</p>
        </div>
        {mohRecipients.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="mb-4 p-4 rounded-2xl"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold text-sm" style={{ color: 'var(--color-accent-gold)' }}>{r.rank} {r.name}</p>
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>{r.date} &middot; {r.location}</p>
              </div>
              <span className="text-lg">🎖</span>
            </div>
            <p className="text-xs mt-2" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{r.citation}</p>
          </motion.div>
        ))}
        <div className="text-center py-4">
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>+ 12 more recipients in full archive</p>
        </div>
      </div>
    </div>
  );
}

function HistoryDetail({ item, onBack }: { item: HistoryItem; onBack: () => void }) {
  const details: Record<string, string> = {
    'h1': 'On May 8, 1846, the 2nd Dragoons fought their first major engagement at Palo Alto, near present-day Brownsville, Texas. Under the command of General Zachary Taylor, American forces engaged a larger Mexican army on an open prairie. The battle demonstrated the effectiveness of American artillery — "flying artillery" batteries decimated the Mexican lines while the Dragoons held the flanks.\n\nThe 2nd Dragoons\' performance at Palo Alto established the Regiment\'s combat reputation that would endure for 190 years. The victory opened the way for the advance into Mexico and ultimately the capture of Mexico City.',
    'h3': 'The Battle of 73 Easting, February 26, 1991, was one of the last great tank battles in history. Eagle Troop, 2nd Armored Cavalry Regiment, led by Captain H.R. McMaster, advanced through a sandstorm into the teeth of the Tawakalna Division of the Iraqi Republican Guard.\n\nIn 23 minutes, Eagle Troop destroyed over 30 Iraqi tanks (T-72s), 20 APCs, and 30 trucks — with zero American casualties. The M1A1 Abrams proved devastatingly effective, engaging targets at ranges the Iraqi tankers could not match.\n\nThe battle became a case study at every military academy in the world.',
    'h4': 'From 1947 to 1991, the 2nd Armored Cavalry Regiment patrolled the border between West Germany and East Germany/Czechoslovakia — the Iron Curtain. Troopers manned observation posts, conducted mounted and dismounted patrols, and served as the tripwire force that would have been the first to engage a Soviet invasion of Western Europe.\n\nThe Border Patrol group on Dragoon Base has 390 members. The divided village of Mödlareuth, the OPs, the patrol routes — all preserved in the collective memory of those who walked the line.',
    'h6': 'On September 3-4, 2007, then-First Sergeant Eric Geressy of Eagle Company, 2nd Squadron, 2nd Stryker Cavalry Regiment, organized a hasty defense against a company-sized al Qaeda force in Baghdad\'s Al Hadar district.\n\nGeressy personally engaged the enemy, organized evacuation of wounded soldiers, and directed air weapons team Hellfire missile strikes that destroyed the enemy position. Eagle Company killed 18 al Qaeda fighters with no additional wounded soldiers.\n\nOriginally awarded the Silver Star in 2011, the award was upgraded to the Distinguished Service Cross — the nation\'s second-highest award for valor — in a Pentagon ceremony on March 18, 2025.',
    'h7': 'On May 15, 1870, at Little Blue, Nebraska, Sergeant Patrick Leonard and four privates — Canfield, Himmelsback, Hubbard, and Thompson — encountered approximately 50 Sioux warriors.\n\nThe five men formed a circular breastwork and repulsed multiple attacks, killing and wounding five of the enemy. They then escorted two women and two children to safety.\n\nAll five men received the Medal of Honor. Leonard\'s citation specifically notes his leadership in forming the breastwork and conducting the escort under fire.',
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--color-surface)' }}>
          <ArrowLeft size={16} />
        </motion.button>
        <p className="font-medium text-sm">{item.title}</p>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="h-40 flex items-center justify-center" style={{ background: item.gradient }}>
          <span className="text-6xl">{item.icon}</span>
        </div>
        <div className="px-4 py-4">
          <p className="text-xs mb-1" style={{ color: 'var(--color-accent-gold)' }}>{item.date}</p>
          <h2 className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-brand)' }}>{item.title}</h2>
          <p className="text-xs mb-4" style={{ color: 'var(--color-text-secondary)' }}>{item.subtitle}</p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)', whiteSpace: 'pre-line' }}>
            {details[item.id] || `${item.subtitle}\n\nFull interactive experience coming soon. This content will be powered by the Kinship AI Guide, drawing on primary historical sources, unit diaries, after-action reports, and the collective memory of the Dragoon Base community.`}
          </p>
          {item.type === 'battle' && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="mt-6 w-full py-3 rounded-2xl text-sm font-medium"
              style={{ background: 'var(--color-accent-gold)', color: '#0a1208' }}
            >
              Ask the Dragoon Guide About This
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HistoryView() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [showMOH, setShowMOH] = useState(false);
  const [showGame, setShowGame] = useState(false);

  const filtered = activeFilter === 'All' ? historyItems : historyItems.filter(h => filterMap[activeFilter]?.includes(h.type));

  return (
    <div className="content-area h-full">
      <AnimatePresence mode="wait">
        {showGame ? (
          <motion.div key="game" className="h-full" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <FieldOfAction />
          </motion.div>
        ) : showMOH ? (
          <motion.div key="moh" className="h-full" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <MOHDetail onBack={() => setShowMOH(false)} />
          </motion.div>
        ) : selectedItem ? (
          <motion.div key="detail" className="h-full" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <HistoryDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
          </motion.div>
        ) : (
          <motion.div key="list" className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Search */}
            <div className="px-4 mb-3">
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                <input placeholder="Search 190 years of history..." className="text-sm outline-none bg-transparent flex-1" style={{ color: 'var(--color-text-primary)' }} />
              </div>
            </div>

            {/* Filters */}
            <div className="px-4 mb-4 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {filters.map(f => (
                <button key={f} onClick={() => setActiveFilter(f)} className={`gathering-pill ${activeFilter === f ? 'active' : ''}`}>
                  {f}
                </button>
              ))}
            </div>

            {/* Stats Banner */}
            <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #1a2a10 0%, #0a1808 100%)', border: '1px solid var(--color-border-subtle)' }}>
              <div className="flex justify-between text-center">
                <div>
                  <p className="text-lg font-bold" style={{ color: 'var(--color-accent-gold)' }}>190</p>
                  <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Years</p>
                </div>
                <div>
                  <p className="text-lg font-bold" style={{ color: 'var(--color-accent-gold)' }}>18</p>
                  <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>MOH</p>
                </div>
                <div>
                  <p className="text-lg font-bold" style={{ color: 'var(--color-accent-gold)' }}>14,567</p>
                  <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Photos</p>
                </div>
                <div>
                  <p className="text-lg font-bold" style={{ color: 'var(--color-accent-gold)' }}>126</p>
                  <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Videos</p>
                </div>
              </div>
            </div>

            {/* Items — Game card first, then history items */}
            <div className="px-4 pb-4">
              {/* ═══ DRAGOON: FIELD OF ACTION ═══ */}
              <FieldOfAction />

              {filtered.map((item, i) => (
                <motion.button
                  key={item.id}
                  className="w-full mb-3 rounded-2xl overflow-hidden text-left"
                  style={{ background: item.gradient, border: '1px solid var(--color-border-subtle)' }}
                  onClick={() => item.type === 'moh' ? setShowMOH(true) : setSelectedItem(item)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-4 p-4">
                    <span className="text-3xl flex-shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs mb-0.5" style={{ color: 'var(--color-accent-gold)' }}>{item.date}</p>
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-secondary)' }}>{item.subtitle}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
