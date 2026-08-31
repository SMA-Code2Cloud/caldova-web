import { Hero } from "@/components/Hero";
import { MenuGrid } from "@/components/MenuGrid";
import { getFeaturedItems } from "@/lib/catalog";

export default function HomePage() {
  const items = getFeaturedItems();

  return (
    <>
      <Hero />
      <section style={{ marginTop: 48 }}>
        <h2>Built for time-sensitive prescription fulfillment</h2>
        <p className="muted">Choose a medication or care item, pick a curbside bot, and get live updates from the pharmacy fulfillment queue to the patient.</p>
        <MenuGrid items={items} />
      </section>
    </>
  );
}
