"use client";

import { Badge } from "@/components/ui/badge";
import { useChatStore } from "@/store/chat-store";
import type { ChatMessage } from "@/store/types";

function getModelColor(modelId: string | undefined) {
  const participants = useChatStore.getState().session.participants;
  return participants.find((p) => p.id === modelId);
}

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const model = !isUser ? getModelColor(message.modelId) : null;

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-primary-foreground">
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  const isError = message.content.startsWith("[Error:");

  return (
    <div className="flex justify-start">
      <div
        className={`max-w-[75%] rounded-2xl rounded-bl-sm border-l-4 bg-card px-4 py-2.5 ${
          model?.borderColor ?? "border-muted"
        }`}
      >
        {message.modelName && (
          <Badge
            variant="secondary"
            className={`mb-1.5 text-xs ${model?.textColor ?? ""}`}
          >
            {message.modelName}
          </Badge>
        )}
        <p
          className={`text-sm whitespace-pre-wrap ${
            isError ? "text-destructive" : ""
          }`}
        >
          {message.content || (
            <span className="animate-pulse text-muted-foreground">...</span>
          )}
        </p>
        {message.tokenUsage && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {message.tokenUsage.promptTokens} prompt +{" "}
            {message.tokenUsage.completionTokens} completion ={" "}
            {message.tokenUsage.totalTokens} tokens
          </p>
        )}
      </div>
    </div>
  );
}
