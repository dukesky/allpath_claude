"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatStore } from "@/store/chat-store";
import { MODEL_COLORS, DEFAULT_MODEL_IDS } from "@/lib/constants";
import type { ModelParticipant, AvailableModel } from "@/store/types";

export function ModelSelector() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AvailableModel[]>([]);

  const availableModels = useChatStore((s) => s.availableModels);
  const setParticipants = useChatStore((s) => s.setParticipants);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    const models = availableModels.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.id.toLowerCase().includes(query)
    );
    // Sort: default models first, then alphabetically
    return models.sort((a, b) => {
      const aDefault = DEFAULT_MODEL_IDS.includes(a.id) ? 0 : 1;
      const bDefault = DEFAULT_MODEL_IDS.includes(b.id) ? 0 : 1;
      if (aDefault !== bDefault) return aDefault - bDefault;
      return a.name.localeCompare(b.name);
    });
  }, [availableModels, search]);

  const toggleModel = (model: AvailableModel) => {
    setSelected((prev) => {
      const exists = prev.find((m) => m.id === model.id);
      if (exists) return prev.filter((m) => m.id !== model.id);
      if (prev.length >= 4) return prev;
      return [...prev, model];
    });
  };

  const handleStart = () => {
    const participants: ModelParticipant[] = selected.map((model, i) => {
      const color = MODEL_COLORS[i % MODEL_COLORS.length];
      return {
        id: model.id,
        name: model.name,
        color: color.bg,
        borderColor: color.border,
        textColor: color.text,
        lightBg: color.lightBg,
      };
    });
    setParticipants(participants);
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Select Models</CardTitle>
        <CardDescription>
          Choose 2-4 models for the round table. Each model will respond
          sequentially, seeing previous responses.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Selected models */}
        {selected.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selected.map((model, i) => {
              const color = MODEL_COLORS[i % MODEL_COLORS.length];
              return (
                <Badge
                  key={model.id}
                  variant="outline"
                  className={`cursor-pointer ${color.badgeBg}`}
                  onClick={() => toggleModel(model)}
                >
                  {model.name} &times;
                </Badge>
              );
            })}
          </div>
        )}

        {/* Search */}
        <Input
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Model list */}
        <ScrollArea className="h-64 rounded-md border">
          <div className="p-2">
            {filtered.map((model) => {
              const isSelected = selected.some((m) => m.id === model.id);
              const isDefault = DEFAULT_MODEL_IDS.includes(model.id);
              return (
                <button
                  key={model.id}
                  onClick={() => toggleModel(model)}
                  disabled={!isSelected && selected.length >= 4}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    isSelected
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-muted disabled:opacity-40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{model.name}</span>
                    {isDefault && (
                      <Badge variant="secondary" className="text-xs">
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {model.id} &middot; {(model.contextLength / 1000).toFixed(0)}k
                    context
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollArea>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {selected.length}/4 models selected
          </span>
          <Button onClick={handleStart} disabled={selected.length < 2}>
            Start Round Table
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
