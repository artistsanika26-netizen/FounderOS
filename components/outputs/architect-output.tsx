"use client";

import { architectTabs } from "@/lib/agent-copy";
import type { ArchitectResult } from "@/lib/types";
import { OutputCard } from "@/components/output-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ArchitectOutput({ result }: { result: ArchitectResult }) {
  return (
    <Tabs defaultValue="features">
      <TabsList>
        {architectTabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            <tab.icon className="h-4 w-4" />
            {tab.title}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="features">
        <ListCard title="MVP Features" items={result.mvpFeatures} />
      </TabsContent>
      <TabsContent value="stack">
        <ListCard title="Recommended Tech Stack" items={result.techStack} />
      </TabsContent>
      <TabsContent value="schema">
        <div className="grid gap-4 md:grid-cols-2">
          {result.databaseSchema.map((table) => (
            <OutputCard
              key={table.table}
              title={table.table}
              copyValue={`${table.table}\n${table.fields.join("\n")}`}
            >
              <ul className="space-y-2 text-sm text-muted-foreground">
                {table.fields.map((field) => (
                  <li key={field} className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
                    {field}
                  </li>
                ))}
              </ul>
            </OutputCard>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="apis">
        <div className="grid gap-4 md:grid-cols-2">
          {result.apiEndpoints.map((endpoint) => (
            <OutputCard
              key={`${endpoint.method}-${endpoint.path}`}
              title={`${endpoint.method.toUpperCase()} ${endpoint.path}`}
              copyValue={`${endpoint.method.toUpperCase()} ${endpoint.path}: ${endpoint.purpose}`}
            >
              <p className="text-sm leading-6 text-muted-foreground">{endpoint.purpose}</p>
            </OutputCard>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="roadmap">
        <ListCard title="Development Roadmap" items={result.roadmap} numbered />
      </TabsContent>
    </Tabs>
  );
}

function ListCard({
  title,
  items,
  numbered = false
}: {
  title: string;
  items: string[];
  numbered?: boolean;
}) {
  return (
    <OutputCard title={title} copyValue={items.join("\n")}>
      {numbered ? (
        <ol className="space-y-3 text-sm text-muted-foreground">
          {items.map((item, index) => (
            <li key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/[0.03] p-3">
              <span className="text-primary">{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      )}
    </OutputCard>
  );
}
