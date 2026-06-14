"use client";

import { CheckCircle2, FolderTree } from "lucide-react";
import { builderCards } from "@/lib/agent-copy";
import type { BuilderResult } from "@/lib/types";
import { OutputCard } from "@/components/output-card";

export function BuilderOutput({ result }: { result: BuilderResult }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <OutputCard title="Folder Structure" icon={FolderTree} copyValue={result.folderStructure.join("\n")}>
        <pre className="max-h-[520px] overflow-auto rounded-lg border border-white/10 bg-black/40 p-4 text-sm leading-7 text-muted-foreground">
          {result.folderStructure.join("\n")}
        </pre>
      </OutputCard>

      <div className="grid gap-4">
        {builderCards.map((card) => {
          const value = result[card.key];
          const copyValue = Array.isArray(value) ? value.join("\n") : value;
          return (
            <OutputCard key={card.key} title={`✓ ${card.title}`} icon={card.icon} copyValue={copyValue}>
              {Array.isArray(value) ? (
                <ul className="space-y-2">
                  {value.map((item) => (
                    <li key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-6 text-muted-foreground">{value}</p>
              )}
            </OutputCard>
          );
        })}
      </div>
    </div>
  );
}
