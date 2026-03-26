'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { groups, communityStats } from '@/data/mockData';

const sections = ['Groups', 'Members', 'Forum'];

export default function CommunityView() {
  const [activeSection, setActiveSection] = useState('Groups');

  return (
    <div className="content-area h-full overflow-y-auto">
      {/* Community Stats */}
      <div className="mx-4 mb-3 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #1a2a10 0%, #0a1808 100%)', border: '1px solid var(--color-border-subtle)' }}>
        <p className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>
          The Regiment&apos;s Community
        </p>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div>
            <p className="text-base font-bold">{communityStats.totalMembers.toLocaleString()}</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Members</p>
          </div>
          <div>
            <p className="text-base font-bold">{communityStats.totalGroups}+</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Groups</p>
          </div>
          <div>
            <p className="text-base font-bold">{communityStats.activeDuty}+</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Active Duty</p>
          </div>
          <div>
            <p className="text-base font-bold">{communityStats.countries}</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Countries</p>
          </div>
        </div>
        <p className="text-[11px] mt-3 text-center" style={{ color: 'var(--color-text-tertiary)' }}>
          Nation&apos;s oldest unit-specific veterans&apos; organization &middot; Est. {communityStats.foundedYear}
        </p>
      </div>

      {/* Search */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
          <Search size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          <input placeholder="Find a trooper or group..." className="text-sm outline-none bg-transparent flex-1" style={{ color: 'var(--color-text-primary)' }} />
        </div>
      </div>

      {/* Section Tabs */}
      <div className="px-4 mb-4 flex gap-2">
        {sections.map(s => (
          <button key={s} onClick={() => setActiveSection(s)} className={`gathering-pill ${activeSection === s ? 'active' : ''}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeSection === 'Groups' && (
        <div className="px-4 pb-4">
          {groups.map((group, i) => (
            <motion.button
              key={group.id}
              className="w-full flex items-center gap-3 py-3 text-left"
              style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
                {group.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{group.name}</p>
                <p className="text-[11px] truncate" style={{ color: 'var(--color-text-secondary)' }}>{group.description}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-xs font-medium" style={{ color: 'var(--color-accent-gold)' }}>{group.members}</span>
                <ChevronRight size={14} style={{ color: 'var(--color-text-tertiary)' }} />
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {activeSection === 'Members' && (
        <div className="px-4 pb-4">
          {[
            { name: '"Tacoma Dave" Gettman', role: 'Admin', era: 'Cold War', avatar: 'TD' },
            { name: 'Harry Warner', role: 'Admin', era: '', avatar: 'HW' },
            { name: 'Joe Deskevich', role: 'Notes Editor', era: '', avatar: 'JD' },
            { name: 'Tim White', role: 'Association President', era: '', avatar: 'TW' },
            { name: 'Gray Worcester', role: 'AI & Technology', era: '', avatar: 'GW' },
            { name: 'Frank Podlaha', role: 'Salesforce', era: '', avatar: 'FP' },
            { name: 'Gerard Kaminski', role: 'Memoir Author', era: 'F Troop, 1976-77', avatar: 'GK' },
            { name: 'Jay Hill', role: 'Historian', era: 'Grave restoration', avatar: 'JH' },
            { name: 'John Walker', role: 'Cold War Markers', era: 'Germany', avatar: 'JW' },
          ].map((member, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3 py-3"
              style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-medium)', color: 'var(--color-accent-gold)' }}>
                {member.avatar}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{member.name}</p>
                <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>
                  {member.role}{member.era ? ` · ${member.era}` : ''}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="text-center py-6">
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>+ 4,368 more members</p>
          </div>
        </div>
      )}

      {activeSection === 'Forum' && (
        <div className="px-4 pb-4">
          {[
            { title: 'Looking for Civil War History of the Regiment', author: 'Joshua A. Bailey', replies: 1, views: 201, category: 'General' },
            { title: 'Fort Laramie — Company K in the 1870s', author: 'Edward N. Voke', replies: 2, views: 135, category: 'General' },
            { title: 'Border Cavalry Get Together — Chattanooga', author: 'Jeffre M Jarriel', replies: 1, views: 331, category: 'Reunions' },
            { title: 'For sale: "The Major Training Areas" 1984 edition', author: 'Glen Golightly', replies: 0, views: 123, category: 'For Sale' },
            { title: 'Where is Gene Beck?', author: 'Robb Russell', replies: 6, views: 165, category: 'Where Is' },
            { title: 'Updates & Changes to Dragoon Base', author: 'Robb Russell', replies: 3, views: 73, category: "SOP'S" },
          ].map((post, i) => (
            <motion.div
              key={i}
              className="py-3"
              style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full mr-2" style={{ background: 'var(--color-surface)', color: 'var(--color-accent-gold)' }}>{post.category}</span>
                  <p className="font-medium text-sm mt-1">{post.title}</p>
                  <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                    {post.author} &middot; {post.replies} replies &middot; {post.views} views
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
