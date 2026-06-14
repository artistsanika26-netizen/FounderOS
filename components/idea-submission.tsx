"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFounder } from "@/components/founder-provider";
import { deriveStartupName } from "@/lib/startup";

const example = "AI-powered attendance system for colleges.";

export function IdeaSubmission() {
  const router = useRouter();
  const { idea, setFounderIdea, toast } = useFounder();
  const [draft, setDraft] = React.useState(idea || "");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) {
      toast({
        title: "Add a startup idea",
        description: "The founder agents need a short concept to work from.",
        tone: "error"
      });
      return;
    }

    setFounderIdea(draft);
    toast({
      title: "Startup idea saved",
      description: deriveStartupName(draft),
      tone: "success"
    });
    router.push("/analyst");
  };

  return (
    <section className="container py-10 sm:py-14">
      <div className="mb-8 max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-muted-foreground">
          <Lightbulb className="h-4 w-4 text-accent" />
          Founder intake
        </div>
        <h1 className="text-4xl font-semibold sm:text-5xl">Describe the venture signal.</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Give the agents a plain-language startup idea. Short is fine; specific is better.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Startup Idea</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-5">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={`Describe your startup idea...\n\nExample: ${example}`}
                aria-label="Describe your startup idea"
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">{draft.trim().length} characters</p>
                <Button type="submit" size="lg">
                  <Sparkles className="h-5 w-5" />
                  Generate Startup Plan
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6 shadow-glow">
          <p className="text-sm font-medium text-primary">Example</p>
          <p className="mt-4 text-2xl font-semibold leading-9">{example}</p>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            The next screen runs the Venture Analyst Agent, then the Architect and Builder agents
            can continue from the same saved idea.
          </p>
        </div>
      </div>
    </section>
  );
}
