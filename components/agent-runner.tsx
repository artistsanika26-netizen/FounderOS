"use client";

import Link from "next/link";
import * as React from "react";
import { ArrowRight, Clipboard, Download, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { agentMeta } from "@/lib/agent-copy";
import type { AgentResultMap, AgentType } from "@/lib/types";
import { serializeResult } from "@/lib/startup";
import { useFounder } from "@/components/founder-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnalystOutput } from "@/components/outputs/analyst-output";
import { ArchitectOutput } from "@/components/outputs/architect-output";
import { BuilderOutput } from "@/components/outputs/builder-output";

type ApiResponse<T extends AgentType> = {
  result?: AgentResultMap[T];
  error?: string;
  notice?: string;
};

export function AgentRunner({ agent }: { agent: AgentType }) {
  const meta = agentMeta[agent];
  const Icon = meta.icon as React.ComponentType<{ className?: string }>;
  const { idea, results, saveResult, toast } = useFounder();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const result = results[agent] as AgentResultMap[typeof agent] | undefined;

  const runAgent = React.useCallback(async () => {
    if (!idea) {
      toast({
        title: "Submit an idea first",
        description: "Start with the founder intake page.",
        tone: "error"
      });
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent, idea })
      });
      const payload = (await response.json()) as ApiResponse<typeof agent>;

      if (!response.ok || !payload.result) {
        throw new Error(payload.error || "The agent returned no output.");
      }

      saveResult(agent, payload.result);
      toast({
        title: payload.notice ? "Demo output generated" : `${meta.title} complete`,
        description: payload.notice || "Generated output saved locally.",
        tone: payload.notice ? "neutral" : "success"
      });
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Something went wrong.";
      setError(message);
      toast({ title: "Agent run failed", description: message, tone: "error" });
    } finally {
      setLoading(false);
    }
  }, [agent, idea, meta.title, saveResult, toast]);

  const copyAll = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(serializeResult(result));
    toast({ title: "Copied generated output", tone: "success" });
  };

  const exportPdf = () => {
    if (!result) return;
    const popup = window.open("", "_blank", "width=920,height=720");
    if (!popup) {
      toast({ title: "Allow popups to export PDF", tone: "error" });
      return;
    }
    popup.document.write(`
      <html>
        <head>
          <title>${meta.title}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
            h1 { font-size: 28px; margin-bottom: 8px; }
            pre { white-space: pre-wrap; background: #f3f4f6; padding: 20px; border-radius: 8px; line-height: 1.5; }
          </style>
        </head>
        <body>
          <h1>${meta.title}</h1>
          <p>${idea}</p>
          <pre>${escapeHtml(serializeResult(result))}</pre>
        </body>
      </html>
    `);
    popup.document.close();
    popup.focus();
    popup.print();
  };

  return (
    <section className="container py-10 sm:py-14">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <Badge tone="primary" className="mb-4 gap-2">
            <Icon className="h-4 w-4" />
            {meta.eyebrow as string}
          </Badge>
          <h1 className="text-4xl font-semibold sm:text-5xl">{meta.title as string}</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {meta.description as string}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={runAgent} disabled={loading || !idea}>
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {loading ? "Founder agents are working..." : (result ? "Regenerate" : meta.action) as string}
          </Button>
          <Button variant="outline" onClick={copyAll} disabled={!result}>
            <Clipboard className="h-4 w-4" />
            Copy
          </Button>
          <Button variant="outline" onClick={exportPdf} disabled={!result}>
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {!idea ? (
        <div className="rounded-lg border border-amber-400/20 bg-amber-400/10 p-5 text-amber-100">
          Submit a startup idea before running this agent.
          <Button variant="outline" className="mt-4 w-full sm:w-auto" asChild>
            <Link href="/idea">
              Open Idea Submission
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mb-6 rounded-lg border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm text-muted-foreground">Current startup idea</p>
          <p className="mt-2 text-lg font-medium">{idea}</p>
        </div>
      )}

      {error ? (
        <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-5 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      {loading ? <AgentLoading /> : null}

      {result ? (
        <div className="animate-fade-up">
          {agent === "analyst" ? <AnalystOutput result={result as AgentResultMap["analyst"]} /> : null}
          {agent === "architect" ? (
            <ArchitectOutput result={result as AgentResultMap["architect"]} />
          ) : null}
          {agent === "builder" ? <BuilderOutput result={result as AgentResultMap["builder"]} /> : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={runAgent} disabled={loading}>
              <RefreshCw className="h-4 w-4" />
              Run Again
            </Button>
            <Button asChild>
              <Link href={meta.nextHref as string}>
                {meta.nextLabel as string}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function AgentLoading() {
  return (
    <div className="mb-6 overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6">
      <div className="flex items-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span className="font-medium">Founder agents are working...</span>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="shimmer h-full animate-shimmer rounded-full" />
      </div>
    </div>
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
