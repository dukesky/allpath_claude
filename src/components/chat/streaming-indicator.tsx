"use client";

import { useChatStore } from "@/store/chat-store";

export function StreamingIndicator() {
  const round = useChatStore((s) => s.round);
  const participants = useChatStore((s) => s.session.participants);

  if (round.status !== "streaming") return null;

  const currentModel = participants[round.currentModelIndex];
  if (!currentModel) return null;

  return (
    <div className="px-4 py-2 max-w-3xl mx-auto w-full">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        <span>
          <span className={currentModel.textColor}>{currentModel.name}</span> is
          responding...
          <span className="ml-2 text-xs">
            ({round.currentModelIndex + 1} of {participants.length})
          </span>
        </span>
      </div>
    </div>
  );
}
