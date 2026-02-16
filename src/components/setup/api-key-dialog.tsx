"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useChatStore } from "@/store/chat-store";

export function ApiKeyDialog() {
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setApiKey = useChatStore((s) => s.setApiKey);
  const setAvailableModels = useChatStore((s) => s.setAvailableModels);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!key.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: key.trim() }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Invalid API key");
      }

      const data = await response.json();
      setApiKey(key.trim());
      setAvailableModels(data.models);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to validate key");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Connect to OpenRouter</CardTitle>
        <CardDescription>
          Enter your OpenRouter API key to get started. Get one at{" "}
          <a
            href="https://openrouter.ai/keys"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-medium"
          >
            openrouter.ai/keys
          </a>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="password"
            placeholder="sk-or-..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            disabled={loading}
          />
          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}
          <p className="text-xs text-muted-foreground">
            Your key is stored in memory only and never persisted.
          </p>
          <Button type="submit" disabled={loading || !key.trim()}>
            {loading ? "Validating..." : "Connect"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
