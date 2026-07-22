import { NextResponse } from "next/server";
import { findOrder, updateOrderStatus, type Order } from "@/lib/orders";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const order = findOrder(params.id);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  return NextResponse.json(order);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const payload = await request.json();
  const status = String(payload.status ?? "queued") as Order["status"];
  const order = updateOrderStatus(params.id, status);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json(order);
}
