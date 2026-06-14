import type { AgentResultMap, AgentType } from "@/lib/types";
import { deriveStartupName } from "@/lib/startup";

export function createFallbackResult<T extends AgentType>(
  agent: T,
  idea: string
): AgentResultMap[T] {
  const name = deriveStartupName(idea);

  const results: AgentResultMap = {
    analyst: {
      marketOpportunity: `${name} targets an operational workflow where teams already feel measurable pain. The strongest early opportunity is to focus on one narrow buyer segment, prove time savings, and turn the first pilots into repeatable case studies.`,
      targetAudience:
        "Primary users are budget-aware operators, founders, administrators, or team leads who need a faster way to manage the workflow described in the idea. Early adopters should be reachable through direct outreach and willing to test a lightweight MVP.",
      competitorAnalysis:
        "Expect competition from spreadsheets, generic workflow tools, legacy software, and a few AI-native startups. The wedge should be speed, simple onboarding, domain-specific automation, and founder-led support.",
      risks:
        "Key risks include weak willingness to pay, unclear data access, crowded positioning, integration complexity, and overbuilding before validation. Start with manual concierge pilots before automating every edge case.",
      opportunityScore: 72
    },
    architect: {
      mvpFeatures: [
        "Founder/admin onboarding with idea-specific workspace setup",
        "Core workflow capture and status tracking",
        "AI-assisted recommendations and summaries",
        "User dashboard with key metrics and next actions",
        "Exportable reports for stakeholders"
      ],
      techStack: [
        "Next.js App Router with TypeScript",
        "Tailwind CSS and shadcn-style components",
        "PostgreSQL with Prisma or Drizzle",
        "OpenAI Responses API for agent outputs",
        "Vercel for hosting and environment management"
      ],
      databaseSchema: [
        {
          table: "users",
          fields: ["id uuid primary key", "email text unique", "name text", "created_at timestamp"]
        },
        {
          table: "ventures",
          fields: [
            "id uuid primary key",
            "user_id uuid references users(id)",
            "name text",
            "idea text",
            "status text",
            "readiness_score integer"
          ]
        },
        {
          table: "agent_outputs",
          fields: [
            "id uuid primary key",
            "venture_id uuid references ventures(id)",
            "agent text",
            "payload jsonb",
            "created_at timestamp"
          ]
        }
      ],
      apiEndpoints: [
        { method: "POST", path: "/api/ventures", purpose: "Create or update a startup idea." },
        { method: "POST", path: "/api/agents", purpose: "Run a founder agent for an idea." },
        { method: "GET", path: "/api/ventures/:id", purpose: "Load dashboard data and deliverables." },
        { method: "POST", path: "/api/exports", purpose: "Generate report exports." }
      ],
      roadmap: [
        "Validate the top user segment with 5 to 10 interviews.",
        "Build the intake, dashboard, and one core workflow.",
        "Add AI agent outputs and local history.",
        "Run pilot onboarding with 3 early users.",
        "Measure retention, time saved, and willingness to pay."
      ]
    },
    builder: {
      folderStructure: [
        "app/",
        "app/api/agents/route.ts",
        "app/dashboard/page.tsx",
        "components/",
        "components/ui/",
        "lib/",
        "lib/prompts.ts",
        "lib/types.ts",
        "prisma/schema.prisma",
        ".env.example"
      ],
      frontendStructure: [
        "Idea intake page with validation and examples",
        "Agent result cards with copy and export actions",
        "Dashboard showing readiness, status, timeline, and deliverables",
        "Reusable card, button, tabs, textarea, badge, and progress components"
      ],
      backendStructure: [
        "POST /api/agents for AI-generated structured outputs",
        "Persistence layer for ventures and agent outputs",
        "Error handling for auth, quota, and model access",
        "Export endpoint for generated reports"
      ],
      databaseSetup:
        "Start with PostgreSQL tables for users, ventures, and agent_outputs. Store AI responses as JSONB so the schema can evolve while the MVP is still validating.",
      deploymentStrategy:
        "Deploy to Vercel, set OPENAI_API_KEY and OPENAI_MODEL as environment variables, connect a managed Postgres database, and run migrations during release."
    }
  };

  return results[agent] as AgentResultMap[T];
}
