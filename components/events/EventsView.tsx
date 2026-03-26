'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, CalendarDays } from 'lucide-react';
import { events } from '@/data/mockData';

export default function EventsView() {
  return (
    <div className="content-area h-full overflow-y-auto">
      {/* Header */}
      <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #2a3a10 0%, #1a2808 100%)', border: '1px solid var(--color-border-subtle)' }}>
        <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>
          Upcoming Events
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
          Reunions, celebrations, and gatherings for the Dragoon community. On Kinship, every event is a first-class experience with live streaming, virtual attendance, and full archival.
        </p>
      </div>

      {/* Countdown Feature */}
      <div className="mx-4 mb-4 p-5 rounded-2xl text-center" style={{ background: 'linear-gradient(135deg, #3a2a10 0%, #2a1a08 100%)', border: '1px solid rgba(197, 163, 77, 0.25)' }}>
        <p className="text-[11px] uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent-gold)' }}>Next Milestone</p>
        <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-brand)' }}>190th Birthday</p>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>May 23, 2026</p>
        <div className="flex justify-center gap-6 mt-4">
          <div>
            <p className="text-2xl font-bold" style={{ color: 'var(--color-accent-gold)' }}>59</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Days</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: 'var(--color-accent-gold)' }}>14</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Hours</p>
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: 'var(--color-accent-gold)' }}>22</p>
            <p className="text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>Minutes</p>
          </div>
        </div>
        <p className="text-[11px] mt-3" style={{ color: 'var(--color-text-tertiary)' }}>
          Continuous active duty since May 23, 1836
        </p>
      </div>

      {/* Events */}
      <div className="px-4 pb-4">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            className="mb-4 rounded-2xl overflow-hidden"
            style={{ background: event.gradient, border: '1px solid var(--color-border-subtle)' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: 'var(--color-accent-gold)' }}>{event.title}</p>
                </div>
                {event.upcoming && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 ml-2" style={{ background: 'rgba(197, 163, 77, 0.2)', color: 'var(--color-accent-gold)', border: '1px solid rgba(197, 163, 77, 0.3)' }}>
                    Upcoming
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 mb-1">
                <CalendarDays size={12} style={{ color: 'var(--color-text-tertiary)' }} />
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{event.date}</p>
              </div>
              <div className="flex items-center gap-1.5 mb-2">
                <MapPin size={12} style={{ color: 'var(--color-text-tertiary)' }} />
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{event.location}</p>
              </div>

              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{event.description}</p>

              {event.rsvpInvited > 0 && (
                <div className="flex items-center gap-3 mt-3 pt-3" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
                  <div className="flex items-center gap-1">
                    <Users size={12} style={{ color: 'var(--color-accent-gold)' }} />
                    <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{event.rsvpGoing} going</span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>&middot;</span>
                  <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>{event.rsvpInvited.toLocaleString()} invited</span>
                  <div className="flex-1" />
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: 'var(--color-accent-gold)', color: '#0a1208' }}
                  >
                    RSVP
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Past Events */}
        <div className="mt-2">
          <p className="text-xs font-medium mb-3" style={{ color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: 1 }}>Past Highlights</p>
          {[
            { title: '188th Birthday Celebration', date: 'May 23, 2024', note: 'Connected Dragoons globally — Mödlareuth to West Point' },
            { title: 'Border Cavalry Get Together', date: 'Aug 2015', note: '~100 attendees, Chattanooga area' },
            { title: '2021 Reunion Dedication of Memorial', date: '2021', note: 'Memorial dedication ceremony' },
          ].map((past, i) => (
            <div key={i} className="py-2.5" style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
              <p className="text-sm font-medium">{past.title}</p>
              <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>{past.date} &middot; {past.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
