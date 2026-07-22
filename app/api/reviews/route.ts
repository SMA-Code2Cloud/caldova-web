import { NextResponse } from "next/server";
import { addReview, reviewsForItem } from "@/lib/reviews";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const itemSlug = searchParams.get("itemSlug") ?? "";
  return NextResponse.json(await reviewsForItem(itemSlug));
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let itemSlug = "";
  let name = "";
  let body = "";

  if (contentType.includes("application/json")) {
    const payload = await request.json();
    itemSlug = String(payload.itemSlug ?? "");
    name = String(payload.name ?? "");
    body = String(payload.body ?? "");
  } else {
    const form = await request.formData();
    itemSlug = String(form.get("itemSlug") ?? "");
    name = String(form.get("name") ?? "");
    body = String(form.get("body") ?? "");
  }

  await addReview({ itemSlug, name, body });
  return NextResponse.redirect(new URL(`/menu/${itemSlug}`, request.url), 303);
}
