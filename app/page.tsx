'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PhoneFrame from '@/components/PhoneFrame';
import TopBar from '@/components/TopBar';
import BottomNav, { type TabId } from '@/components/BottomNav';
import CommsView from '@/components/chat/CommsView';
import HistoryView from '@/components/history/HistoryView';
import CommunityView from '@/components/community/CommunityView';
import EventsView from '@/components/events/EventsView';
import ServiceView from '@/components/service/ServiceView';
import SettingsView from '@/components/settings/SettingsView';

const tabTitles: Record<TabId, string> = {
  comms:     'Comms',
  history:   'History',
  community: 'Community',
  events:    'Events',
  service:   'Service',
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('comms');
  const [showSettings, setShowSettings] = useState(false);

  return (
    <PhoneFrame>
      <TopBar title={tabTitles[activeTab]} onOpenSettings={() => setShowSettings(true)} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="flex-1 overflow-hidden relative"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'comms'     && <CommsView />}
          {activeTab === 'history'   && <HistoryView />}
          {activeTab === 'community' && <CommunityView />}
          {activeTab === 'events'    && <EventsView />}
          {activeTab === 'service'   && <ServiceView />}
        </motion.div>
      </AnimatePresence>

      <BottomNav active={activeTab} onChange={setActiveTab} />

      <AnimatePresence>
        {showSettings && (
          <SettingsView onClose={() => setShowSettings(false)} />
        )}
      </AnimatePresence>
    </PhoneFrame>
  );
}
