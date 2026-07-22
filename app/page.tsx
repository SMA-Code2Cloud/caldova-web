import { Hero } from "@/components/Hero";
import { MenuGrid } from "@/components/MenuGrid";
import { getFeaturedItems } from "@/lib/catalog";

export default function HomePage() {
  const items = getFeaturedItems();

  return (
    <>
      <Hero />
      <section style={{ marginTop: 48 }}>
        <h2>Built for lunch windows that disappear fast</h2>
        <p className="muted">Choose a meal, pick a curbside bot, and get live handoff updates from kitchen to sidewalk.</p>
        <MenuGrid items={items} />
      </section>
    </>
  );
}
