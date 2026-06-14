# FounderOS x Codex

FounderOS x Codex is a modern Next.js application for first-time founders who want to transform startup ideas into validated MVP plans with AI-powered agents.

## Local setup

1. Install dependencies:

```bash
pnpm install
```

2. Create `.env.local` from `.env.example` and set `OPENAI_API_KEY`.

3. Run the app:

```bash
pnpm dev
```

## OpenAI integration

The API route at `app/api/agents/route.ts` uses the OpenAI Responses API. The default model is configured with `OPENAI_MODEL=gpt-5.5`, and can be changed without code edits.

## Vercel

Set `OPENAI_API_KEY` and `OPENAI_MODEL` in Vercel project environment variables, then deploy normally as a Next.js project.
