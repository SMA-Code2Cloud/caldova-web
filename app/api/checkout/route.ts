import { NextResponse } from "next/server";
import { createOrder } from "@/lib/orders";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "");
  const sku = String(form.get("sku") ?? "");
  const returnTo = String(form.get("returnTo") ?? "/account");

  const order = createOrder(email, sku);
  const url = new URL(returnTo, request.url);
  url.searchParams.set("order", order.id);

  return NextResponse.redirect(url, 303);
}
