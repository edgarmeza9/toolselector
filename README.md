# AI Tool Selection for Business Problems

A production-ready, problem-first web application that guides business users through a structured interview to decide if and how AI should be used. The app produces an **AI Use Case Canvas**, a tool selection recommendation, and an **AI Recipe** report with architecture, prompts, evaluation, and implementation guidance.

## Features

- **Guided Interview** with 10 stages focused on business context, data readiness, risk, and constraints.
- **AI Use Case Canvas** generated from interview answers and validated by a strict schema.
- **Tool & Approach Selection Engine** with justifications, trade-offs, and alternatives.
- **AI Recipe Report** in Markdown with Mermaid architecture diagram and prompting strategy.
- **Local persistence** with SQLite for projects and versioned analyses.
- **Server-side OpenAI usage** (optional) for an advisor note, never exposing API keys to the client.
- **Markdown + PDF export** for the AI Recipe.

## Tech Stack

- Next.js + TypeScript
- SQLite via `better-sqlite3`
- Zod schema validation
- OpenAI SDK (server-side only)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Environment Variables

Set your OpenAI API key to enable the optional advisor note generation:

```bash
export OPENAI_API_KEY=your_key_here
```

## Project Structure

- `src/app` – Next.js pages and API routes
- `src/lib` – Database, schema, selection engine, and report generator
- `src/data/example-use-cases.json` – Five example use cases

## Example Use Cases Included

1. Claims intake triage
2. Vendor contract review
3. Inventory demand forecasting
4. Customer feedback synthesis
5. Invoice data extraction

## Prompt Templates

Prompt templates are editable in `src/lib/prompts.ts`.

## Notes

- The tool explicitly recommends **no AI** when risks or constraints outweigh benefits.
- PDF export is a text-first representation of the Markdown recipe.

## Scripts

- `npm run dev` – Start local development
- `npm run build` – Production build
- `npm run start` – Start production server
- `npm run lint` – Lint the codebase
