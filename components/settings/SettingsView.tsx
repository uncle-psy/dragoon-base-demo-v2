'use client';

import { motion } from 'framer-motion';
import { X, ChevronRight, Shield, Lock, LogOut } from 'lucide-react';

interface SettingsViewProps {
  onClose: () => void;
}

export default function SettingsView({ onClose }: SettingsViewProps) {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col"
      style={{ background: 'var(--color-background)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-16 pb-4">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>Profile</h2>
        <motion.button whileTap={{ scale: 0.9 }} onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--color-surface)' }}>
          <X size={16} />
        </motion.button>
      </div>

      <div className="flex-1 overflow-y-auto px-5">
        {/* Profile Card */}
        <div className="flex items-center gap-4 mb-6 p-4 rounded-2xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold" style={{ background: 'rgba(197, 163, 77, 0.15)', border: '2px solid var(--color-accent-gold)', color: 'var(--color-accent-gold)' }}>
            DB
          </div>
          <div>
            <p className="font-bold text-base">Demo Trooper</p>
            <p className="text-xs" style={{ color: 'var(--color-accent-gold)' }}>Dragoon for Life</p>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Member since 2024</p>
          </div>
        </div>

        {/* Service Info */}
        <div className="mb-6 p-4 rounded-2xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
          <p className="text-xs font-medium mb-3" style={{ color: 'var(--color-accent-gold)' }}>Service History</p>
          {[
            ['Unit', '2nd Armored Cavalry Regiment'],
            ['Troop', 'Eagle Troop, 2nd Squadron'],
            ['Location', 'Bindlach / Christensen Barracks'],
            ['Era', 'Cold War — 1984–1990'],
            ['Groups', 'Border Patrol, Bindlach, Oldtimers'],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between py-1.5">
              <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>{label}</span>
              <span className="text-xs">{value}</span>
            </div>
          ))}
        </div>

        {/* Membership */}
        <div className="mb-6 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #2a3a10 0%, #1a2808 100%)', border: '1px solid rgba(197, 163, 77, 0.25)' }}>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium" style={{ color: 'var(--color-accent-gold)' }}>2nd Cavalry Association</p>
            <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(197, 163, 77, 0.2)', color: 'var(--color-accent-gold)' }}>Active</span>
          </div>
          <p className="text-[11px]" style={{ color: 'var(--color-text-secondary)' }}>No dues required. Voluntary fundraising only.</p>
          <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>Nation&apos;s oldest unit-specific veterans&apos; org &middot; Est. 1899</p>
        </div>

        {/* Settings Items */}
        <div className="mb-6">
          {[
            { icon: <Shield size={16} />, label: 'Privacy & Security', sub: 'Cryptographic data protection' },
            { icon: <Lock size={16} />, label: 'Data Ownership', sub: 'You own your data' },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center gap-3 py-3 text-left" style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--color-surface)', color: 'var(--color-text-secondary)' }}>
                {item.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm">{item.label}</p>
                <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>{item.sub}</p>
              </div>
              <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)' }} />
            </button>
          ))}
        </div>

        {/* Kinship Branding */}
        <div className="text-center mb-6 py-4">
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Powered by</p>
          <p className="text-sm font-bold mt-0.5" style={{ color: 'var(--color-accent-gold)', fontFamily: 'var(--font-brand)' }}>Kinship Agents</p>
          <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>Kinship Systems</p>
        </div>

        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl mb-8" style={{ border: '1px solid var(--color-border-subtle)' }}>
          <LogOut size={14} style={{ color: 'var(--color-accent-red)' }} />
          <span className="text-sm" style={{ color: 'var(--color-accent-red)' }}>Sign Out</span>
        </button>
      </div>
    </motion.div>
  );
}
