import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts } from "pdf-lib";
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

  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([612, 792]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSize = 10;
  const margin = 40;
  const maxWidth = 612 - margin * 2;
  const lineHeight = fontSize * 1.4;
  const text = String(row.recipe_markdown);

  let y = 792 - margin;
  text.split("\n").forEach((line) => {
    const words = line.split(" ");
    let current = "";

    words.forEach((word) => {
      const testLine = current ? `${current} ${word}` : word;
      const width = font.widthOfTextAtSize(testLine, fontSize);
      if (width > maxWidth) {
        page.drawText(current, { x: margin, y, size: fontSize, font });
        y -= lineHeight;
        current = word;
      } else {
        current = testLine;
      }
    });

    if (current) {
      page.drawText(current, { x: margin, y, size: fontSize, font });
      y -= lineHeight;
    }

    if (y < margin) {
      y = 792 - margin;
      page = pdfDoc.addPage([612, 792]);
    }
  });

  const pdfBytes = await pdfDoc.save();

  return new NextResponse(pdfBytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=ai-recipe-${versionId}.pdf`
    }
  });
}
