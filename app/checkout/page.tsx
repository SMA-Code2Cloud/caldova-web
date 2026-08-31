import { getFeaturedItems } from "@/lib/catalog";

export default function CheckoutPage() {
  const items = getFeaturedItems();

  return (
    <section className="card">
      <h1>Checkout</h1>
      <p className="muted">Select a medication or care item and choose where we should send order updates.</p>
      <form action="/api/checkout" method="post">
        <input name="email" placeholder="you@company.com" required type="email" />
        <select name="sku" defaultValue={items[0]?.slug}>
          {items.map((item) => (
            <option key={item.slug} value={item.slug}>{item.name}</option>
          ))}
        </select>
        <input name="returnTo" type="hidden" value="/account?placed=1" />
        <button type="submit">Place order</button>
      </form>
    </section>
  );
}
