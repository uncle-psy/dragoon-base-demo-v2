'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Phone, FileText, Users, ExternalLink } from 'lucide-react';

const serviceCategories = [
  {
    id: 'benefits',
    icon: <FileText size={20} />,
    title: 'VA Benefits Navigator',
    subtitle: 'AI-guided claims assistance',
    color: '#C5A34D',
    description: 'Walk through VA claims, disability ratings, and benefits entitlements step by step. The navigator remembers your situation across conversations.',
    features: ['Claims checklist generator', 'Documentation organizer', 'Plain-language form guidance', 'Eligibility assessment'],
  },
  {
    id: 'wellness',
    icon: <Heart size={20} />,
    title: 'Trooper Wellness',
    subtitle: 'Trauma-informed support (HEARTS)',
    color: '#6B8F5E',
    description: 'Built on the HEARTS framework — Harmony, Empowerment, Artistry, Reason, Trust, Synthesis. Non-judgmental support that connects you to peers who understand.',
    features: ['Peer connection matching', 'Crisis resource directory', 'Transition support', 'Private & secure'],
  },
  {
    id: 'mutual-aid',
    icon: <Users size={20} />,
    title: 'Mutual Aid',
    subtitle: 'Community support network',
    color: '#8B6E3E',
    description: 'Structured mutual aid within the trusted Dragoon community. Request help, coordinate logistics, connect with willing donors — like a private, intelligent GoFundMe for the Regiment.',
    features: ['Emergency assistance', 'Resource matching', 'Logistics coordination', 'Community fundraising'],
  },
  {
    id: 'records',
    icon: <Shield size={20} />,
    title: 'Records & Documentation',
    subtitle: 'NPRC & service records',
    color: '#5A7A50',
    description: 'Help locating and requesting service records through the National Personnel Records Center in St. Louis and other archives.',
    features: ['SF-180 guidance', 'Record request tracking', 'Document digitization', 'Archive search'],
  },
];

const crisisResources = [
  { name: 'Veterans Crisis Line', number: '988 (Press 1)', available: '24/7' },
  { name: 'Crisis Text Line', number: 'Text 838255', available: '24/7' },
  { name: 'VA Caregiver Support', number: '1-855-260-3274', available: 'M-F' },
];

export default function ServiceView() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="content-area h-full overflow-y-auto">
      {/* Header */}
      <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #1a2a10 0%, #0a1808 100%)', border: '1px solid var(--color-border-subtle)' }}>
        <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>
          Service &amp; Support
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
          Taking care of troopers and veterans. AI-powered tools that act as persistent, knowledgeable assistants for navigating complex systems.
        </p>
      </div>

      {/* Crisis Banner */}
      <div className="mx-4 mb-4 p-3 rounded-2xl" style={{ background: 'rgba(139, 46, 46, 0.15)', border: '1px solid rgba(139, 46, 46, 0.3)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Phone size={14} style={{ color: '#E85D5D' }} />
          <p className="text-xs font-bold" style={{ color: '#E85D5D' }}>Crisis Resources — Always Available</p>
        </div>
        {crisisResources.map((r, i) => (
          <div key={i} className="flex items-center justify-between py-1.5">
            <p className="text-xs">{r.name}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium" style={{ color: 'var(--color-accent-gold)' }}>{r.number}</span>
              <span className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>{r.available}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Service Cards */}
      <div className="px-4 pb-4">
        {serviceCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            className="mb-3 rounded-2xl overflow-hidden"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <motion.button
              className="w-full flex items-center gap-3 p-4 text-left"
              onClick={() => setExpandedId(expandedId === cat.id ? null : cat.id)}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${cat.color}22`, color: cat.color }}>
                {cat.icon}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{cat.title}</p>
                <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>{cat.subtitle}</p>
              </div>
              <motion.div animate={{ rotate: expandedId === cat.id ? 90 : 0 }}>
                <ExternalLink size={14} style={{ color: 'var(--color-text-tertiary)' }} />
              </motion.div>
            </motion.button>

            {expandedId === cat.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="px-4 pb-4"
              >
                <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-secondary)' }}>{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.features.map((f, j) => (
                    <span key={j} className="text-[11px] px-3 py-1 rounded-full" style={{ background: `${cat.color}15`, color: cat.color, border: `1px solid ${cat.color}30` }}>
                      {f}
                    </span>
                  ))}
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 w-full py-2.5 rounded-xl text-xs font-medium"
                  style={{ background: cat.color, color: '#0a1208' }}
                >
                  Open {cat.title}
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        ))}

        {/* SSB/VSI Story */}
        <div className="mt-2 p-4 rounded-2xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
          <p className="text-xs font-bold mb-1" style={{ color: 'var(--color-accent-gold)' }}>Why This Matters</p>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            Troopers like Johnny William Phipps received $42,000 in separation benefits during the 1992 drawdown, only to have the VA recoup every dollar when he applied for disability compensation — leaving him homeless for nearly three years. The navigator exists to prevent stories like this.
          </p>
        </div>

        {/* Leadership Training */}
        <div className="mt-3 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #2a2a10 0%, #1a1a08 100%)', border: '1px solid var(--color-border-subtle)' }}>
          <p className="text-xs font-bold mb-1" style={{ color: 'var(--color-accent-gold)' }}>Leadership Training</p>
          <p className="text-xs leading-relaxed mb-2" style={{ color: 'var(--color-text-secondary)' }}>
            Specialized training modules drawn from the Regiment&apos;s 190-year operational history. Learn from CSM Geressy&apos;s defense in Baghdad, SGT Leonard&apos;s stand at Little Blue, and CPT Rodenbough&apos;s actions at Trevillian Station.
          </p>
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(197, 163, 77, 0.15)', color: 'var(--color-accent-gold)' }}>Coming Soon</span>
        </div>
      </div>
    </div>
  );
}
