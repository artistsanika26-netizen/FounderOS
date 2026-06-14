import type { AgentType } from "@/lib/types";

export const agentPrompts: Record<AgentType, (idea: string) => string> = {
  analyst: (idea) => `Analyze the following startup idea.

Provide:
1. Market opportunity
2. Target audience
3. Competitor analysis
4. Risks and challenges
5. Opportunity score out of 100

Startup Idea:
${idea}`,

  architect: (idea) => `Act as a senior product architect.

Design an MVP for this startup idea.

Provide:
1. Core MVP features
2. Recommended technology stack
3. Database schema
4. Required APIs
5. Development roadmap

Startup Idea:
${idea}`,

  builder: (idea) => `Act as an expert software engineer.

Generate a starter implementation plan for the following startup idea.

Include:
1. Folder structure
2. Frontend components required
3. Backend endpoints
4. Database tables
5. Deployment instructions

Startup Idea:
${idea}`
};

export const agentSchemas: Record<AgentType, Record<string, unknown>> = {
  analyst: {
    type: "object",
    additionalProperties: false,
    required: [
      "marketOpportunity",
      "targetAudience",
      "competitorAnalysis",
      "risks",
      "opportunityScore"
    ],
    properties: {
      marketOpportunity: { type: "string" },
      targetAudience: { type: "string" },
      competitorAnalysis: { type: "string" },
      risks: { type: "string" },
      opportunityScore: { type: "number", minimum: 0, maximum: 100 }
    }
  },
  architect: {
    type: "object",
    additionalProperties: false,
    required: ["mvpFeatures", "techStack", "databaseSchema", "apiEndpoints", "roadmap"],
    properties: {
      mvpFeatures: { type: "array", items: { type: "string" } },
      techStack: { type: "array", items: { type: "string" } },
      databaseSchema: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["table", "fields"],
          properties: {
            table: { type: "string" },
            fields: { type: "array", items: { type: "string" } }
          }
        }
      },
      apiEndpoints: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["method", "path", "purpose"],
          properties: {
            method: { type: "string" },
            path: { type: "string" },
            purpose: { type: "string" }
          }
        }
      },
      roadmap: { type: "array", items: { type: "string" } }
    }
  },
  builder: {
    type: "object",
    additionalProperties: false,
    required: [
      "folderStructure",
      "frontendStructure",
      "backendStructure",
      "databaseSetup",
      "deploymentStrategy"
    ],
    properties: {
      folderStructure: { type: "array", items: { type: "string" } },
      frontendStructure: { type: "array", items: { type: "string" } },
      backendStructure: { type: "array", items: { type: "string" } },
      databaseSetup: { type: "string" },
      deploymentStrategy: { type: "string" }
    }
  }
};
