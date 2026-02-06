import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { getDb, getIsoNow } from "@/lib/db";
import { InterviewSchema, CanvasSchema, RecommendationSchema } from "@/lib/schema";
import { buildCanvas, buildRecommendations } from "@/lib/engine";
import { buildRecipeReport } from "@/lib/report";
import OpenAI from "openai";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, created_at, canvas_json, recommendations_json, recipe_markdown FROM versions WHERE project_id = ? ORDER BY created_at DESC"
    )
    .all(params.id)
    .map((row) => ({
      ...row,
      canvas: JSON.parse(row.canvas_json),
      recommendations: JSON.parse(row.recommendations_json)
    }));

  return NextResponse.json({ versions: rows });
}

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const interview = InterviewSchema.parse(body.interview || {});
  const canvas = buildCanvas(interview);
  CanvasSchema.parse(canvas);
  const recommendations = buildRecommendations(interview, canvas);
  RecommendationSchema.parse(recommendations);
  let recipe = buildRecipeReport(canvas, recommendations, interview);

  if (process.env.OPENAI_API_KEY) {
    try {
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a senior AI product advisor. Provide a concise advisory note on feasibility, risks, and next steps."
          },
          {
            role: "user",
            content: `Problem: ${canvas.problemSummary}\nConstraints: ${canvas.constraints}\nRecommendation: ${recommendations.primaryApproach}`
          }
        ],
        temperature: 0.2
      });
      const advisorNote = response.choices[0]?.message?.content?.trim();
      if (advisorNote) {
        recipe += `\n## Advisor note (LLM-assisted)\\n${advisorNote}\\n`;
      }
    } catch (error) {
      recipe +=
        \"\\n## Advisor note (LLM-assisted)\\nOpenAI call failed; falling back to rule-based report.\\n\";
    }
  }

  const db = getDb();
  const now = getIsoNow();
  const id = nanoid();

  db.prepare(
    `INSERT INTO versions (id, project_id, interview_json, canvas_json, recommendations_json, recipe_markdown, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    params.id,
    JSON.stringify(interview),
    JSON.stringify(canvas),
    JSON.stringify(recommendations),
    recipe,
    now
  );

  db.prepare("UPDATE projects SET updated_at = ? WHERE id = ?").run(now, params.id);

  return NextResponse.json({ id });
}
