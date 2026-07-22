import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: { file: string[] } }) {
  const requested = params.file.join(path.sep);
  const receiptPath = path.join(process.cwd(), "data", "receipts", requested);
  const contents = await fs.readFile(receiptPath, "utf8");

  return new NextResponse(contents, {
    headers: {
      "content-disposition": `attachment; filename="${path.basename(requested)}"`,
      "content-type": "application/json"
    }
  });
}
