import type { Review } from "@/lib/reviews";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="muted">No guest notes yet.</p>;
  }

  return (
    <div className="grid">
      {reviews.map((review) => (
        <article className="card" key={review.id}>
          <strong>{review.name}</strong>
          <div dangerouslySetInnerHTML={{ __html: review.body }} />
        </article>
      ))}
    </div>
  );
}
