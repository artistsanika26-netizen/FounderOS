export type AgentType = "analyst" | "architect" | "builder";

export type AnalystResult = {
  marketOpportunity: string;
  targetAudience: string;
  competitorAnalysis: string;
  risks: string;
  opportunityScore: number;
};

export type ArchitectResult = {
  mvpFeatures: string[];
  techStack: string[];
  databaseSchema: Array<{
    table: string;
    fields: string[];
  }>;
  apiEndpoints: Array<{
    method: string;
    path: string;
    purpose: string;
  }>;
  roadmap: string[];
};

export type BuilderResult = {
  folderStructure: string[];
  frontendStructure: string[];
  backendStructure: string[];
  databaseSetup: string;
  deploymentStrategy: string;
};

export type AgentResultMap = {
  analyst: AnalystResult;
  architect: ArchitectResult;
  builder: BuilderResult;
};

export type FounderResults = Partial<AgentResultMap>;

export type HistoryRecord = {
  id: string;
  idea: string;
  startupName: string;
  createdAt: string;
  updatedAt: string;
  results: FounderResults;
};
