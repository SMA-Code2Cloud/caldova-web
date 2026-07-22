import { NextResponse } from "next/server";
import { preferencesForRequest } from "@/lib/preferences";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let payload: Record<string, unknown>;

  if (contentType.includes("application/json")) {
    payload = await request.json();
  } else {
    const form = await request.formData();
    payload = { delivery: { handoff: String(form.get("handoff") ?? "curbside") } };
  }

  const preferences = preferencesForRequest(payload);
  return NextResponse.json({ preferences, saved: true });
}
