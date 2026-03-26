'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft } from 'lucide-react';
import { actors, dragoonGuideMessages, type Actor, type Message } from '@/data/mockData';

function ThreadView({ actor, onBack }: { actor: Actor; onBack: () => void }) {
  const [input, setInput] = useState('');
  const messages = actor.id === 'dragoon-guide' ? dragoonGuideMessages : [
    {
      id: 'placeholder',
      senderId: actor.id,
      type: 'text' as const,
      content: actor.lastMessage,
      timestamp: 'Just now',
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Thread Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full" style={{ background: 'var(--color-surface)' }}>
          <ArrowLeft size={16} />
        </motion.button>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: `${actor.color}22`, border: `1px solid ${actor.color}44` }}>
          {actor.avatar}
        </div>
        <div>
          <p className="font-medium text-sm">{actor.name}</p>
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>{actor.type === 'guide' ? 'AI Guide' : actor.type === 'group' ? 'Group' : actor.type === 'concierge' ? 'AI Assistant' : 'Trooper'}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {messages.map((msg: Message, i: number) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`flex ${msg.senderId === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.type === 'action-buttons' ? (
              <div className="flex flex-wrap gap-2 max-w-[85%]">
                {msg.actions?.map((a) => (
                  <motion.button
                    key={a.action}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-full text-xs font-medium"
                    style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-medium)', color: 'var(--color-accent-gold)' }}
                  >
                    {a.label}
                  </motion.button>
                ))}
              </div>
            ) : msg.type === 'history-card' ? (
              <div className="max-w-[85%] rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #2a3a1a 0%, #1a2a10 100%)', border: '1px solid var(--color-border-subtle)' }}>
                <div className="p-4">
                  <p className="text-xs mb-1" style={{ color: 'var(--color-accent-gold)' }}>Interactive Experience</p>
                  <p className="font-medium text-sm">{msg.content}</p>
                  <p className="text-xs mt-2" style={{ color: 'var(--color-text-tertiary)' }}>Tap to explore the battlefield</p>
                </div>
                <div className="h-24 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.3)' }}>
                  <span className="text-3xl">⚔</span>
                </div>
              </div>
            ) : (
              <div className={`chat-bubble ${msg.senderId === 'user' ? 'outgoing' : 'incoming'}`}>
                <p style={{ whiteSpace: 'pre-line' }}>{msg.content}</p>
                <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>{msg.timestamp}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 flex gap-2 items-center" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message..."
          className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none"
          style={{ background: 'var(--color-surface)', color: 'var(--color-text-primary)', border: '1px solid var(--color-border-subtle)' }}
        />
        <motion.button whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--color-accent-gold)' }}>
          <Send size={16} style={{ color: '#0a1208' }} />
        </motion.button>
      </div>
    </div>
  );
}

export default function CommsView() {
  const [selectedActor, setSelectedActor] = useState<Actor | null>(null);

  return (
    <div className="content-area h-full">
      <AnimatePresence mode="wait">
        {selectedActor ? (
          <motion.div key="thread" className="h-full" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.15 }}>
            <ThreadView actor={selectedActor} onBack={() => setSelectedActor(null)} />
          </motion.div>
        ) : (
          <motion.div key="list" className="h-full overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero Banner */}
            <div className="mx-4 mb-3 rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a2a10 0%, #0a1808 100%)', border: '1px solid var(--color-border-subtle)' }}>
              <div className="p-4">
                <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-brand)', color: 'var(--color-accent-gold)' }}>
                  Dragoon Base
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
                  4,377 members &middot; Since 1899 &middot; &quot;Connecting the Troopers of today with the Veterans of yesterday&quot;
                </p>
              </div>
            </div>

            {/* Actor List */}
            <div className="px-4">
              {actors.map((actor, i) => (
                <motion.button
                  key={actor.id}
                  className="w-full flex items-center gap-3 py-3 text-left"
                  onClick={() => setSelectedActor(actor)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
                >
                  <div className="relative">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                      style={{ background: `${actor.color}22`, border: `1px solid ${actor.color}44`, color: actor.color }}
                    >
                      {actor.avatar}
                    </div>
                    {actor.type === 'guide' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: 'var(--color-accent-gold)', boxShadow: '0 0 6px var(--color-accent-gold)' }}>
                        <span className="text-[8px]" style={{ color: '#0a1208' }}>AI</span>
                      </span>
                    )}
                    {actor.type === 'concierge' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: 'var(--color-accent-olive)', boxShadow: '0 0 6px var(--color-accent-olive)' }}>
                        <span className="text-[8px]" style={{ color: 'white' }}>AI</span>
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm truncate">{actor.name}</p>
                      <span className="text-[11px] ml-2 flex-shrink-0" style={{ color: 'var(--color-text-tertiary)' }}>{actor.time}</span>
                    </div>
                    <p className="text-xs truncate mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{actor.lastMessage}</p>
                  </div>
                  {actor.unread > 0 && (
                    <span className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0" style={{ background: 'var(--color-accent-gold)', color: '#0a1208' }}>
                      {actor.unread}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
