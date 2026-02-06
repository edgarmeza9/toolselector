import { NextResponse } from "next/server";
import { getDb, getIsoNow } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const db = getDb();
  const project = db
    .prepare("SELECT id, name, description, draft_interview_json FROM projects WHERE id = ?")
    .get(params.id);

  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    project: {
      ...project,
      draft_interview: project.draft_interview_json
        ? JSON.parse(project.draft_interview_json)
        : null
    }
  });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const db = getDb();
  const now = getIsoNow();
  db.prepare(
    "UPDATE projects SET draft_interview_json = ?, updated_at = ? WHERE id = ?"
  ).run(JSON.stringify(body.draft_interview || {}), now, params.id);

  return NextResponse.json({ status: "ok" });
}
