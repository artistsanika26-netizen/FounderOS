"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Clock3, Download, FileText, Layers3, Rocket } from "lucide-react";
import { useFounder } from "@/components/founder-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { deriveStartupName, readinessScore, serializeResult, validationStatus } from "@/lib/startup";
import type { AgentType } from "@/lib/types";

const steps: Array<{ agent: AgentType; label: string; href: string; icon: typeof BarChart3 }> = [
  { agent: "analyst", label: "Validation", href: "/analyst", icon: BarChart3 },
  { agent: "architect", label: "Architecture", href: "/architect", icon: Layers3 },
  { agent: "builder", label: "Build Plan", href: "/builder", icon: Rocket }
];

export function FounderDashboard() {
  const { idea, results, history, restoreRecord, clearHistory, toast } = useFounder();
  const startupName = idea ? deriveStartupName(idea) : "No startup selected";
  const score = readinessScore(results);
  const status = validationStatus(results);

  const exportDashboard = () => {
    const popup = window.open("", "_blank", "width=920,height=720");
    if (!popup) {
      toast({ title: "Allow popups to export PDF", tone: "error" });
      return;
    }

    popup.document.write(`
      <html>
        <head>
          <title>${startupName} FounderOS Dashboard</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
            h1 { font-size: 30px; margin-bottom: 4px; }
            pre { white-space: pre-wrap; background: #f3f4f6; padding: 20px; border-radius: 8px; line-height: 1.5; }
          </style>
        </head>
        <body>
          <h1>${startupName}</h1>
          <p>Status: ${status}</p>
          <p>MVP readiness: ${score}/100</p>
          <pre>${escapeHtml(serializeResult(results as never))}</pre>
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
        <div>
          <p className="mb-3 text-sm font-medium text-primary">Founder Dashboard</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">{startupName}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            {idea || "Submit an idea to start building a venture plan."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={exportDashboard} disabled={!idea}>
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button asChild>
            <Link href="/idea">
              New Idea
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard title="Validation Status" value={status} icon={CheckCircle2} />
        <MetricCard title="MVP Readiness Score" value={`${score}/100`} icon={Rocket}>
          <Progress value={score} className="mt-4" />
        </MetricCard>
        <MetricCard title="Generated Deliverables" value={String(Object.keys(results).length)} icon={FileText} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card>
          <CardHeader>
            <CardTitle>Progress Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {steps.map((step, index) => {
                const complete = Boolean(results[step.agent]);
                return (
                  <Link
                    href={step.href}
                    key={step.agent}
                    className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-black/25">
                      <step.icon className={complete ? "h-5 w-5 text-primary" : "h-5 w-5 text-muted-foreground"} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{step.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {complete ? "Generated and saved locally" : "Ready for agent run"}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">0{index + 1}</span>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>History</CardTitle>
            <Button variant="ghost" size="sm" onClick={clearHistory} disabled={!history.length}>
              Clear
            </Button>
          </CardHeader>
          <CardContent>
            {history.length ? (
              <div className="space-y-3">
                {history.map((record) => (
                  <button
                    key={record.id}
                    onClick={() => restoreRecord(record)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] p-3 text-left transition hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">{record.startupName}</p>
                      <Clock3 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{record.idea}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-6 text-muted-foreground">
                Saved startup plans will appear here after you submit an idea.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <Card key={step.agent}>
            <CardHeader>
              <step.icon className="h-5 w-5 text-primary" />
              <CardTitle>{step.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {results[step.agent] ? "Deliverable generated." : "No deliverable yet."}
              </p>
              <Button variant="outline" className="mt-4 w-full" asChild>
                <Link href={step.href}>
                  Open
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function MetricCard({
  title,
  value,
  icon: Icon,
  children
}: {
  title: string;
  value: string;
  icon: typeof BarChart3;
  children?: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <Icon className="h-5 w-5 text-primary" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
        {children}
      </CardContent>
    </Card>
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
