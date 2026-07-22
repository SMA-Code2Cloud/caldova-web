export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
};

const menu: MenuItem[] = [
  {
    slug: "ginger-soba-bowl",
    name: "Ginger Soba Bowl",
    description: "Buckwheat noodles, sesame greens, roasted mushrooms, and ginger miso dressing.",
    priceCents: 1395,
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
  },
  {
    slug: "lime-chicken-wrap",
    name: "Lime Chicken Wrap",
    description: "Citrus chicken, avocado crema, pickled onion, and greens in a warm tortilla.",
    priceCents: 1245,
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47"
  },
  {
    slug: "market-grain-box",
    name: "Market Grain Box",
    description: "Farro, squash, herbed chickpeas, cucumber, and green tahini.",
    priceCents: 1195,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  }
];

export function getFeaturedItems() {
  return menu;
}

export function getMenuItem(slug: string) {
  return menu.find((item) => item.slug === slug);
}
