"use client";

import { useCallback } from "react";
import { useChatStore } from "@/store/chat-store";
import { consumeTextStream } from "@/lib/stream-parser";
import type { ChatMessage } from "@/store/types";

export function useRoundTable() {
  const sendUserMessage = useCallback(async (userText: string) => {
    const {
      apiKey,
      session,
      addMessage,
      updateMessageContent,
      setCurrentModel,
      resetRound,
    } = useChatStore.getState();

    if (!apiKey || session.participants.length === 0) return;

    // 1. Add user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: userText,
      timestamp: Date.now(),
    };
    addMessage(userMessage);

    // 2. Build conversation history for the API
    const currentMessages = useChatStore.getState().messages;
    const coreMessages = currentMessages.map((m) => ({
      role: m.role as "user" | "assistant",
      content:
        m.role === "assistant" && m.modelName
          ? `[${m.modelName}]: ${m.content}`
          : m.content,
    }));

    // 3. Sequentially call each model
    for (let i = 0; i < session.participants.length; i++) {
      const model = session.participants[i];
      setCurrentModel(i, model.id);

      // Create a placeholder message for streaming
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        modelId: model.id,
        modelName: model.name,
        timestamp: Date.now(),
      };
      addMessage(assistantMessage);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: coreMessages,
            modelId: model.id,
            apiKey,
            systemPrompt: session.systemPrompt,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            (errorData as { error?: string }).error || `HTTP ${response.status}`
          );
        }

        // Stream tokens into the placeholder message
        let fullContent = "";
        await consumeTextStream(response, {
          onToken: (token) => {
            fullContent += token;
            updateMessageContent(assistantMessage.id, fullContent);
          },
          onFinish: () => {
            // Stream complete for this model
          },
          onError: (error) => {
            updateMessageContent(
              assistantMessage.id,
              `[Error: ${error.message}]`
            );
          },
        });

        // Add completed response to history for the next model
        coreMessages.push({
          role: "assistant" as const,
          content: `[${model.name}]: ${fullContent}`,
        });
      } catch (error) {
        updateMessageContent(
          assistantMessage.id,
          `[Error: ${error instanceof Error ? error.message : "Unknown error"}]`
        );
        // Continue to next model even if one fails
        coreMessages.push({
          role: "assistant" as const,
          content: `[${model.name}]: [Error occurred]`,
        });
      }
    }

    // 4. Round complete
    resetRound();
  }, []);

  return { sendUserMessage };
}
