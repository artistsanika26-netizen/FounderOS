import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  BrainCircuit,
  CheckCircle2,
  Compass,
  Database,
  Layers3,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wand2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeroCanvas } from "@/components/hero-canvas";

const workflow = ["Idea", "Validation", "Architecture", "Build", "Launch"];

const features = [
  {
    icon: BrainCircuit,
    title: "Venture analysis",
    body: "Assess market opportunity, audience, competitors, risks, and an opportunity score."
  },
  {
    icon: Layers3,
    title: "MVP architecture",
    body: "Convert raw concepts into features, schemas, APIs, technical choices, and roadmap."
  },
  {
    icon: Blocks,
    title: "Build guidance",
    body: "Generate a practical starter plan for frontend, backend, database, and deployment."
  },
  {
    icon: ShieldCheck,
    title: "Founder memory",
    body: "Save generated work locally so each iteration is ready for the next agent."
  }
];

export default function LandingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <HeroCanvas />
        <div className="founder-grid absolute inset-0 -z-10 opacity-70" />
        <div className="container relative z-10 flex min-h-[calc(100svh-148px)] flex-col justify-center py-16 sm:py-20">
          <div className="max-w-4xl animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-sm text-muted-foreground shadow-glow backdrop-blur">
              <Sparkles className="h-4 w-4 text-primary" />
              Founder-grade AI agents for the messy zero-to-one phase
            </div>
            <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
              From Idea to MVP with AI Co-Founders.
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-muted-foreground sm:text-xl">
              FounderOS × Codex helps entrepreneurs validate ideas, design products,
              and generate deployable MVPs.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/idea">
                  <Wand2 className="h-5 w-5" />
                  Start Building
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/dashboard">
                  <Compass className="h-5 w-5" />
                  View Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 py-10 sm:py-12">
        <div className="container">
          <div className="grid gap-3 sm:grid-cols-5">
            {workflow.map((step, index) => (
              <div
                key={step}
                className="relative rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-glow"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-foreground">{step}</span>
                  {index < workflow.length - 1 ? (
                    <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" />
                  ) : (
                    <Rocket className="h-4 w-4 text-accent" />
                  )}
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${((index + 1) / workflow.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium text-primary">Agent operating system</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Strategy, product, and engineering in one founder workflow.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-card/78">
                <CardHeader>
                  <feature.icon className="h-6 w-6 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{feature.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
              <div className="flex flex-wrap gap-3">
                {["Prompt-aware agents", "Structured outputs", "Local history", "PDF exports"].map(
                  (item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {item}
                    </span>
                  )
                )}
              </div>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                Move from a blank page to a founder-ready operating brief: market
                signal, product design, build plan, and dashboard snapshots that
                can travel with every iteration.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
              <Database className="h-6 w-6 text-accent" />
              <p className="mt-5 text-2xl font-semibold">Built for deployable MVP motion.</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Next.js App Router, TypeScript, Tailwind, shadcn-style primitives,
                Lucide icons, and a Vercel-friendly API route.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <span>FounderOS × Codex</span>
          <span>Idea to validation to MVP launch.</span>
        </div>
      </footer>
    </>
  );
}
