"use client";

import { MessageList } from "./message-list";
import { StreamingIndicator } from "./streaming-indicator";
import { ChatInput } from "./chat-input";
import { useChatStore } from "@/store/chat-store";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function ChatContainer() {
  const participants = useChatStore((s) => s.session.participants);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Participant bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b bg-muted/30">
        <span className="text-xs text-muted-foreground mr-1">Models:</span>
        {participants.map((p) => (
          <Badge key={p.id} variant="outline" className={p.textColor}>
            {p.name}
          </Badge>
        ))}
      </div>
      <Separator />
      <MessageList />
      <StreamingIndicator />
      <ChatInput />
    </div>
  );
}
