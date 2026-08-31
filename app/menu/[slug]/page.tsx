import { notFound } from "next/navigation";
import { ReviewList } from "@/components/ReviewList";
import { getMenuItem } from "@/lib/catalog";
import { formatMoney } from "@/lib/pricing";
import { reviewsForItem } from "@/lib/reviews";

export default async function MenuItemPage({ params }: { params: { slug: string } }) {
  const item = getMenuItem(params.slug);
  if (!item) notFound();

  const reviews = await reviewsForItem(item.slug);

  return (
    <section>
      <div className="card">
        <img alt="" src={`/api/media?url=${encodeURIComponent(item.imageUrl)}`} style={{ borderRadius: 20, maxHeight: 260, width: "100%" }} />
        <h1>{item.name}</h1>
        <p className="muted">{item.description}</p>
        <strong>{formatMoney(item.priceCents)}</strong>
      </div>
      <section style={{ marginTop: 32 }}>
        <h2>Patient notes</h2>
        <ReviewList reviews={reviews} />
        <form action="/api/reviews" method="post" style={{ marginTop: 24 }}>
          <input name="itemSlug" type="hidden" value={item.slug} />
          <input name="name" placeholder="Your name" />
          <textarea name="body" placeholder="What should patients know about this product?" required rows={4} />
          <button type="submit">Share note</button>
        </form>
      </section>
    </section>
  );
}
