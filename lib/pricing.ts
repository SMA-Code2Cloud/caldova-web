export function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency"
  }).format(cents / 100);
}

export function orderTotal(lines: Array<{ priceCents: number; quantity: number }>) {
  const subtotal = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  const service = Math.round(subtotal * 0.08);
  return { subtotal, service, total: subtotal + service };
}
