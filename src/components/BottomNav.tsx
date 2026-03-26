"use client";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "chat", label: "Chat", icon: "◎" },
  { id: "flow", label: "Flow", icon: "◈" },
  { id: "history", label: "History", icon: "⚔" },
  { id: "service", label: "Service", icon: "★" },
  { id: "connect", label: "Connect", icon: "◐" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t"
      style={{
        background: "rgba(8,8,15,0.95)",
        backdropFilter: "blur(20px)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-lg mx-auto flex justify-around py-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{
              color: activeTab === tab.id ? "var(--accent-gold)" : "var(--text-muted)",
            }}
          >
            <span className="text-lg">{tab.icon}</span>
            <span className="text-[10px] font-medium tracking-wide uppercase">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="w-1 h-1 rounded-full mt-0.5" style={{ background: "var(--accent-gold)" }} />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
