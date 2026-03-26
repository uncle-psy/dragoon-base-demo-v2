'use client';

import { MessageCircle, BookOpen, Users, Calendar, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export type TabId = 'comms' | 'history' | 'community' | 'events' | 'service';

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; Icon: typeof MessageCircle }[] = [
  { id: 'comms',     label: 'Comms',     Icon: MessageCircle },
  { id: 'history',   label: 'History',   Icon: BookOpen },
  { id: 'community', label: 'Community', Icon: Users },
  { id: 'events',    label: 'Events',    Icon: Calendar },
  { id: 'service',   label: 'Service',   Icon: Shield },
];

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <div className="bottom-nav">
      {tabs.map(({ id, label, Icon }) => (
        <motion.button
          key={id}
          className={`nav-item ${active === id ? 'active' : ''}`}
          onClick={() => onChange(id)}
          whileTap={{ scale: 0.85 }}
          style={{ color: active === id ? 'var(--color-accent-gold)' : 'var(--color-text-tertiary)' }}
        >
          <Icon size={22} strokeWidth={active === id ? 2 : 1.5} />
          <span className="nav-label">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
