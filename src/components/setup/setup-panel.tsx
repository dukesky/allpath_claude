"use client";

import { useChatStore } from "@/store/chat-store";
import { ApiKeyDialog } from "./api-key-dialog";
import { ModelSelector } from "./model-selector";

export function SetupPanel() {
  const apiKey = useChatStore((s) => s.apiKey);

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      {!apiKey ? <ApiKeyDialog /> : <ModelSelector />}
    </div>
  );
}
