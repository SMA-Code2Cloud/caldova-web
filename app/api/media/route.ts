import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const source = searchParams.get("url");

  if (!source) {
    return NextResponse.json({ error: "Missing media URL" }, { status: 400 });
  }

  const upstream = await fetch(source, { cache: "no-store" });
  const contentType = upstream.headers.get("content-type") ?? "application/octet-stream";
  const bytes = await upstream.arrayBuffer();

  return new NextResponse(bytes, {
    headers: {
      "content-type": contentType,
      "cache-control": "public, max-age=300"
    }
  });
}
