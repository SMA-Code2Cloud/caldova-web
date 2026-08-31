import { orderTotal } from "@/lib/pricing";

export type Order = {
  id: string;
  customerEmail: string;
  status: "queued" | "preparing" | "rolling" | "delivered" | "cancelled";
  lines: Array<{ sku: string; name: string; priceCents: number; quantity: number }>;
};

const orders = new Map<string, Order>([
  [
    "RB-2026-1042",
    {
      id: "RB-2026-1042",
      customerEmail: "maya@caldova.io",
      status: "rolling",
      lines: [{ sku: "ginger-soba-bowl", name: "Ginger Soba Bowl", priceCents: 1395, quantity: 1 }]
    }
  ]
]);

export function createOrder(email: string, sku: string) {
  const order: Order = {
    id: `RB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    customerEmail: email,
    status: "queued",
    lines: [{ sku, name: "Market order", priceCents: 1295, quantity: 1 }]
  };
  orders.set(order.id, order);
  return { ...order, totals: orderTotal(order.lines) };
}

export function findOrder(id: string) {
  return orders.get(id);
}

export function updateOrderStatus(id: string, status: Order["status"]) {
  const order = orders.get(id);
  if (!order) return undefined;
  order.status = status;
  return order;
}
