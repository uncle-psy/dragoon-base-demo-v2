"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ChatTab from "@/components/ChatTab";
import FlowTab from "@/components/FlowTab";
import HistoryTab from "@/components/HistoryTab";
import ServiceTab from "@/components/ServiceTab";
import ConnectTab from "@/components/ConnectTab";

export default function Home() {
  const [activeTab, setActiveTab] = useState("history");

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <Header />

      <main className="max-w-lg mx-auto pt-[60px] pb-[80px]">
        <div className="py-3">
          {activeTab === "chat" && <ChatTab />}
          {activeTab === "flow" && <FlowTab />}
          {activeTab === "history" && <HistoryTab />}
          {activeTab === "service" && <ServiceTab />}
          {activeTab === "connect" && <ConnectTab />}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
