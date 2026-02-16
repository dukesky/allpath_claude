# Allpath

A multi-LLM chat platform that brings multiple AI models into a single conversation. Models respond sequentially in a "round table" format, each seeing prior models' responses — producing richer, more diverse output than any single model alone.

## How It Works

1. **Enter your OpenRouter API key** — gives access to 400+ models through one API
2. **Pick 2-4 models** (e.g. Claude + GPT-4o + Gemini)
3. **Send a message** — each model responds in turn, building on what previous models said

Each model sees the full conversation history including other models' responses, creating a genuine collaborative discussion.

## Tech Stack

- **Next.js 15** (App Router, TypeScript, Turbopack)
- **Tailwind CSS + shadcn/ui**
- **Zustand** for client state
- **Vercel AI SDK** + `@openrouter/ai-sdk-provider` for streaming
- **OpenRouter** as the unified LLM gateway

## Setup

### 1. Get an OpenRouter API Key

- Create an account at [openrouter.ai](https://openrouter.ai/)
- Generate a key at [openrouter.ai/keys](https://openrouter.ai/keys)
- Add credits (pay-as-you-go, no minimum)

### 2. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), paste your API key, select models, and start chatting.

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts       # Streaming chat endpoint (one model per call)
│   ├── api/models/route.ts     # Fetch available models from OpenRouter
│   ├── page.tsx                # Main page
│   └── layout.tsx              # Root layout
├── components/
│   ├── chat/                   # Message bubbles, input, streaming indicator
│   ├── setup/                  # API key entry, model selector
│   └── layout/                 # Header
├── hooks/
│   └── use-round-table.ts     # Round table orchestration (sequential model calls)
├── store/
│   ├── chat-store.ts          # Zustand store
│   └── types.ts               # TypeScript interfaces
└── lib/
    ├── stream-parser.ts       # Client-side text stream consumer
    └── constants.ts           # Model colors, defaults
```

## Architecture

- **Client-driven orchestration** — each model call is a separate fetch from the browser, avoiding serverless timeout limits
- **Streaming** — responses appear token-by-token via ReadableStream
- **API key in memory only** — never persisted to disk or sent to any server other than OpenRouter

## License

MIT
