import {
  BarChart3,
  Boxes,
  BrainCircuit,
  ClipboardCheck,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Rocket,
  Route,
  ShieldAlert,
  Target,
  Users
} from "lucide-react";
import type { AgentType } from "@/lib/types";

export const agentMeta = {
  analyst: {
    title: "Venture Analyst Agent",
    eyebrow: "Market signal",
    description: "Analyze market opportunity, audience, competitors, risks, and opportunity score.",
    icon: BarChart3,
    action: "Analyze Venture",
    nextHref: "/architect",
    nextLabel: "Open Product Architect"
  },
  architect: {
    title: "Product Architect Agent",
    eyebrow: "MVP blueprint",
    description: "Generate features, stack, schema suggestions, API surface, and roadmap.",
    icon: Layers3,
    action: "Design MVP",
    nextHref: "/builder",
    nextLabel: "Open Codex Builder"
  },
  builder: {
    title: "Codex Builder Agent",
    eyebrow: "Implementation plan",
    description: "Turn the product blueprint into starter implementation guidance.",
    icon: Code2,
    action: "Generate Build Plan",
    nextHref: "/dashboard",
    nextLabel: "Open Dashboard"
  }
} satisfies Record<AgentType, Record<string, unknown>>;

export const analystCards = [
  { key: "marketOpportunity", title: "Market Opportunity", icon: BrainCircuit },
  { key: "competitorAnalysis", title: "Competitor Analysis", icon: GitBranch },
  { key: "targetAudience", title: "Target Audience", icon: Users },
  { key: "risks", title: "Risks", icon: ShieldAlert }
] as const;

export const architectTabs = [
  { value: "features", title: "MVP Features", icon: ClipboardCheck },
  { value: "stack", title: "Tech Stack", icon: Boxes },
  { value: "schema", title: "Database Schema", icon: Database },
  { value: "apis", title: "API Endpoints", icon: Route },
  { value: "roadmap", title: "Roadmap", icon: Rocket }
] as const;

export const builderCards = [
  { key: "frontendStructure", title: "Frontend Structure", icon: ClipboardCheck },
  { key: "backendStructure", title: "Backend Structure", icon: Route },
  { key: "databaseSetup", title: "Database Setup", icon: Database },
  { key: "deploymentStrategy", title: "Deployment Strategy", icon: Rocket }
] as const;
