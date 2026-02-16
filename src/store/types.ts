export interface ModelParticipant {
  id: string;
  name: string;
  color: string;
  borderColor: string;
  textColor: string;
  lightBg: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  modelId?: string;
  modelName?: string;
  timestamp: number;
  tokenUsage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export type RoundStatus = "idle" | "streaming" | "error";

export interface RoundState {
  status: RoundStatus;
  currentModelIndex: number;
  currentModelId: string | null;
}

export interface SessionConfig {
  participants: ModelParticipant[];
  systemPrompt: string;
}

export interface AvailableModel {
  id: string;
  name: string;
  contextLength: number;
  pricing: {
    prompt: string;
    completion: string;
  };
}

export interface ChatStore {
  apiKey: string | null;
  setApiKey: (key: string) => void;

  availableModels: AvailableModel[];
  setAvailableModels: (models: AvailableModel[]) => void;

  session: SessionConfig;
  setParticipants: (models: ModelParticipant[]) => void;
  setSystemPrompt: (prompt: string) => void;

  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  updateMessageContent: (id: string, content: string) => void;
  setMessageTokenUsage: (
    id: string,
    usage: NonNullable<ChatMessage["tokenUsage"]>
  ) => void;

  round: RoundState;
  setRoundStatus: (status: RoundStatus) => void;
  setCurrentModel: (index: number, modelId: string) => void;
  resetRound: () => void;

  clearChat: () => void;
  resetSession: () => void;
}
