import type { MenuItem } from "@/lib/catalog";
import { formatMoney } from "@/lib/pricing";

export function MenuGrid({ items }: { items: MenuItem[] }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <a className="card" href={`/menu/${item.slug}`} key={item.slug} style={{ textDecoration: "none" }}>
          <h3>{item.name}</h3>
          <p className="muted">{item.description}</p>
          <strong>{formatMoney(item.priceCents)}</strong>
        </a>
      ))}
    </div>
  );
}
