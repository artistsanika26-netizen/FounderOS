import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createFallbackResult } from "@/lib/fallback-results";
import { agentPrompts, agentSchemas } from "@/lib/prompts";
import type { AgentType } from "@/lib/types";

export const runtime = "nodejs";

type AgentRequest = {
  agent?: AgentType;
  idea?: string;
};

const allowedAgents: AgentType[] = ["analyst", "architect", "builder"];

export async function POST(request: Request) {
  let fallbackAgent: AgentType | undefined;
  let fallbackIdea = "";

  try {
    const body = (await request.json()) as AgentRequest;
    const agent = body.agent;
    const idea = body.idea?.trim();

    if (!agent || !allowedAgents.includes(agent)) {
      return NextResponse.json({ error: "Unknown founder agent." }, { status: 400 });
    }

    if (!idea) {
      return NextResponse.json({ error: "Please submit a startup idea first." }, { status: 400 });
    }

    fallbackAgent = agent;
    fallbackIdea = idea;

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        result: createFallbackResult(agent, idea),
        notice:
          "Demo output generated because OPENAI_API_KEY is missing. Add a key to use live OpenAI agents."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const prompt = agentPrompts[agent](idea);
    const schema = agentSchemas[agent];

    // Strict JSON schemas keep the UI predictable while still letting the model reason freely.
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      input: [
        {
          role: "developer",
          content: [
            {
              type: "input_text",
              text: "You are FounderOS x Codex, a practical startup operating system. Return concise, founder-ready output only."
            }
          ]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: prompt }]
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: `${agent}_output`,
          strict: true,
          schema
        }
      },
      max_output_tokens: 2200
    } as never);

    const outputText = (response as { output_text?: string }).output_text;

    if (!outputText) {
      return NextResponse.json(
        { error: "The agent did not return a usable response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ result: JSON.parse(outputText) });
  } catch (error) {
    if (fallbackAgent && fallbackIdea && isFallbackEligible(error)) {
      return NextResponse.json({
        result: createFallbackResult(fallbackAgent, fallbackIdea),
        notice: `${formatAgentError(error)} Demo output was generated so you can keep testing the workflow.`
      });
    }

    const message = formatAgentError(error);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

function isFallbackEligible(error: unknown) {
  const status = typeof error === "object" && error !== null && "status" in error
    ? Number((error as { status?: unknown }).status)
    : undefined;

  return status === 401 || status === 403 || status === 404 || status === 429;
}

function formatAgentError(error: unknown) {
  const status = typeof error === "object" && error !== null && "status" in error
    ? Number((error as { status?: unknown }).status)
    : undefined;
  const message = error instanceof Error ? error.message : "Unknown error";

  if (status === 401) {
    return "OpenAI rejected the API key. Check .env.local, restart the dev server, or create a new key.";
  }

  if (status === 403) {
    return "OpenAI denied access for this project or model. Check project permissions or try a model your key can use.";
  }

  if (status === 404 && message.toLowerCase().includes("model")) {
    return "The configured OpenAI model is not available to this key. Update OPENAI_MODEL in .env.local.";
  }

  if (status === 429) {
    return "OpenAI quota is exhausted for this project. Add billing or use another API key with available credits.";
  }

  return `Founder agent failed: ${message}`;
}
