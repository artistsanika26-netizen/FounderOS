"use client";

import * as React from "react";
import type { AgentResultMap, AgentType, FounderResults, HistoryRecord } from "@/lib/types";
import { deriveStartupName } from "@/lib/startup";
import { cn } from "@/lib/utils";

type Toast = {
  id: string;
  title: string;
  description?: string;
  tone?: "success" | "error" | "neutral";
};

type FounderContextValue = {
  idea: string;
  setFounderIdea: (idea: string) => void;
  results: FounderResults;
  saveResult: <T extends AgentType>(agent: T, result: AgentResultMap[T]) => void;
  history: HistoryRecord[];
  restoreRecord: (record: HistoryRecord) => void;
  clearHistory: () => void;
  toast: (toast: Omit<Toast, "id">) => void;
};

const STORAGE_KEY = "founderos-codex-state";

const FounderContext = React.createContext<FounderContextValue | null>(null);

export function FounderProvider({ children }: { children: React.ReactNode }) {
  const [idea, setIdea] = React.useState("");
  const [results, setResults] = React.useState<FounderResults>({});
  const [history, setHistory] = React.useState<HistoryRecord[]>([]);
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as {
        idea?: string;
        results?: FounderResults;
        history?: HistoryRecord[];
      };
      setIdea(parsed.idea || "");
      setResults(parsed.results || {});
      setHistory(parsed.history || []);
    }
    setLoaded(true);
  }, []);

  React.useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ idea, results, history }));
  }, [history, idea, loaded, results]);

  const toast = React.useCallback((next: Omit<Toast, "id">) => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { ...next, id }].slice(-4));
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const upsertHistory = React.useCallback((nextIdea: string, nextResults: FounderResults) => {
    const now = new Date().toISOString();
    setHistory((current) => {
      const existing = current.find((record) => record.idea === nextIdea);
      const record: HistoryRecord = {
        id: existing?.id || crypto.randomUUID(),
        idea: nextIdea,
        startupName: deriveStartupName(nextIdea),
        createdAt: existing?.createdAt || now,
        updatedAt: now,
        results: nextResults
      };

      return [record, ...current.filter((item) => item.id !== record.id)].slice(0, 12);
    });
  }, []);

  const setFounderIdea = React.useCallback(
    (nextIdea: string) => {
      const normalized = nextIdea.trim();
      setIdea(normalized);
      setResults({});
      if (normalized) {
        upsertHistory(normalized, {});
      }
    },
    [upsertHistory]
  );

  const saveResult = React.useCallback(
    <T extends AgentType>(agent: T, result: AgentResultMap[T]) => {
      setResults((current) => {
        const next = { ...current, [agent]: result };
        if (idea) upsertHistory(idea, next);
        return next;
      });
    },
    [idea, upsertHistory]
  );

  const restoreRecord = React.useCallback(
    (record: HistoryRecord) => {
      setIdea(record.idea);
      setResults(record.results);
      toast({ title: "History restored", description: record.startupName, tone: "success" });
    },
    [toast]
  );

  const clearHistory = React.useCallback(() => {
    setHistory([]);
    toast({ title: "History cleared", tone: "neutral" });
  }, [toast]);

  const value = React.useMemo(
    () => ({
      idea,
      setFounderIdea,
      results,
      saveResult,
      history,
      restoreRecord,
      clearHistory,
      toast
    }),
    [clearHistory, history, idea, restoreRecord, results, saveResult, setFounderIdea, toast]
  );

  return (
    <FounderContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-20 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col gap-3">
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-lg border bg-card/95 p-4 shadow-glow backdrop-blur animate-fade-up",
              item.tone === "success" && "border-primary/30",
              item.tone === "error" && "border-destructive/40",
              item.tone === "neutral" && "border-white/10"
            )}
          >
            <p className="text-sm font-medium">{item.title}</p>
            {item.description ? (
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            ) : null}
          </div>
        ))}
      </div>
    </FounderContext.Provider>
  );
}

export function useFounder() {
  const context = React.useContext(FounderContext);
  if (!context) {
    throw new Error("useFounder must be used inside FounderProvider");
  }
  return context;
}
