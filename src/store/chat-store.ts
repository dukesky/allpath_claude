import { create } from "zustand";
import type {
  ChatStore,
  RoundState,
  RoundStatus,
  ModelParticipant,
  AvailableModel,
  ChatMessage,
} from "./types";

const initialRound: RoundState = {
  status: "idle",
  currentModelIndex: 0,
  currentModelId: null,
};

export const useChatStore = create<ChatStore>((set) => ({
  apiKey: null,
  setApiKey: (key: string) => set({ apiKey: key }),

  availableModels: [],
  setAvailableModels: (models: AvailableModel[]) =>
    set({ availableModels: models }),

  session: {
    participants: [],
    systemPrompt:
      "You are a helpful assistant participating in a round table discussion with other AI models. Be concise and add unique value. When you see responses from other models, build on their ideas or offer different perspectives.",
  },
  setParticipants: (models: ModelParticipant[]) =>
    set((state) => ({ session: { ...state.session, participants: models } })),
  setSystemPrompt: (prompt: string) =>
    set((state) => ({ session: { ...state.session, systemPrompt: prompt } })),

  messages: [],
  addMessage: (message: ChatMessage) =>
    set((state) => ({ messages: [...state.messages, message] })),
  updateMessageContent: (id: string, content: string) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, content } : m
      ),
    })),
  setMessageTokenUsage: (
    id: string,
    usage: NonNullable<ChatMessage["tokenUsage"]>
  ) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, tokenUsage: usage } : m
      ),
    })),

  round: initialRound,
  setRoundStatus: (status: RoundStatus) =>
    set((state) => ({ round: { ...state.round, status } })),
  setCurrentModel: (index: number, modelId: string) =>
    set({
      round: { status: "streaming", currentModelIndex: index, currentModelId: modelId },
    }),
  resetRound: () => set({ round: initialRound }),

  clearChat: () => set({ messages: [], round: initialRound }),
  resetSession: () =>
    set({
      apiKey: null,
      availableModels: [],
      session: {
        participants: [],
        systemPrompt:
          "You are a helpful assistant participating in a round table discussion with other AI models. Be concise and add unique value. When you see responses from other models, build on their ideas or offer different perspectives.",
      },
      messages: [],
      round: initialRound,
    }),
}));
