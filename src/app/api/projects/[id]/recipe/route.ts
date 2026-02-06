import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const url = new URL(request.url);
  const versionId = url.searchParams.get("version");
  if (!versionId) {
    return NextResponse.json({ error: "Missing version" }, { status: 400 });
  }

  const db = getDb();
  const row = db
    .prepare(
      "SELECT recipe_markdown FROM versions WHERE id = ? AND project_id = ?"
    )
    .get(versionId, params.id);

  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return new NextResponse(row.recipe_markdown, {
    headers: {
      "Content-Type": "text/markdown",
      "Content-Disposition": `attachment; filename=ai-recipe-${versionId}.md`
    }
  });
}
