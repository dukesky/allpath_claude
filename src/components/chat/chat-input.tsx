"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useChatStore } from "@/store/chat-store";
import { useRoundTable } from "@/hooks/use-round-table";

export function ChatInput() {
  const [input, setInput] = useState("");
  const roundStatus = useChatStore((s) => s.round.status);
  const { sendUserMessage } = useRoundTable();
  const isDisabled = roundStatus !== "idle";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isDisabled) return;
    sendUserMessage(input.trim());
    setInput("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t p-4 flex gap-2 max-w-3xl mx-auto w-full"
    >
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={
          isDisabled ? "Waiting for models to respond..." : "Type your message..."
        }
        disabled={isDisabled}
        className="flex-1"
      />
      <Button type="submit" disabled={isDisabled || !input.trim()}>
        Send
      </Button>
    </form>
  );
}
