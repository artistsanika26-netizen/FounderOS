"use client";

import { Gauge } from "lucide-react";
import { analystCards } from "@/lib/agent-copy";
import type { AnalystResult } from "@/lib/types";
import { OutputCard } from "@/components/output-card";
import { Progress } from "@/components/ui/progress";

export function AnalystOutput({ result }: { result: AnalystResult }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
      <OutputCard title="Opportunity Score" icon={Gauge} copyValue={`${result.opportunityScore}/100`}>
        <div className="flex items-end gap-3">
          <span className="text-5xl font-semibold">{Math.round(result.opportunityScore)}</span>
          <span className="pb-2 text-muted-foreground">/ 100</span>
        </div>
        <Progress className="mt-5" value={result.opportunityScore} />
      </OutputCard>

      <div className="grid gap-4 sm:grid-cols-2">
        {analystCards.map((card) => {
          const value = result[card.key];
          return (
            <OutputCard key={card.key} title={card.title} icon={card.icon} copyValue={value}>
              <p className="text-sm leading-6 text-muted-foreground">{value}</p>
            </OutputCard>
          );
        })}
      </div>
    </div>
  );
}
