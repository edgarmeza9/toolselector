import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { getDb, getIsoNow } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const db = getDb();
  const rows = db
    .prepare("SELECT id, name, description, updated_at FROM projects ORDER BY updated_at DESC")
    .all();
  return NextResponse.json({ projects: rows });
}

export async function POST(request: Request) {
  const body = await request.json();
  const id = nanoid();
  const now = getIsoNow();
  const db = getDb();

  db.prepare(
    `INSERT INTO projects (id, name, description, draft_interview_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(id, body.name, body.description || "", null, now, now);

  return NextResponse.json({ id });
}
