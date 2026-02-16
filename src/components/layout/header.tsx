"use client";

import { Button } from "@/components/ui/button";
import { useChatStore } from "@/store/chat-store";

export function Header() {
  const hasSession =
    useChatStore((s) => s.session.participants.length) > 0;
  const clearChat = useChatStore((s) => s.clearChat);
  const resetSession = useChatStore((s) => s.resetSession);

  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold tracking-tight">Allpath</h1>
        <span className="text-xs text-muted-foreground">
          Multi-LLM Round Table
        </span>
      </div>
      {hasSession && (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={clearChat}>
            Clear Chat
          </Button>
          <Button variant="ghost" size="sm" onClick={resetSession}>
            New Session
          </Button>
        </div>
      )}
    </header>
  );
}
