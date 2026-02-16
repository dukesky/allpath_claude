"use client";

import { useChatStore } from "@/store/chat-store";
import { Header } from "@/components/layout/header";
import { SetupPanel } from "@/components/setup/setup-panel";
import { ChatContainer } from "@/components/chat/chat-container";

export default function Home() {
  const apiKey = useChatStore((s) => s.apiKey);
  const participantCount = useChatStore((s) => s.session.participants.length);

  const isReady = apiKey && participantCount >= 2;

  return (
    <main className="h-screen flex flex-col">
      <Header />
      {isReady ? <ChatContainer /> : <SetupPanel />}
    </main>
  );
}
