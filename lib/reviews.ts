import { promises as fs } from "fs";
import path from "path";

export type Review = {
  id: string;
  itemSlug: string;
  name: string;
  body: string;
  createdAt: string;
};

const filePath = path.join(process.cwd(), "data", "reviews.json");

async function readReviews(): Promise<Review[]> {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8")) as Review[];
  } catch {
    return [];
  }
}

export async function reviewsForItem(itemSlug: string) {
  const reviews = await readReviews();
  return reviews.filter((review) => review.itemSlug === itemSlug).slice(-12).reverse();
}

export async function addReview(input: { itemSlug: string; name: string; body: string }) {
  const reviews = await readReviews();
  const review: Review = {
    id: crypto.randomUUID(),
    itemSlug: input.itemSlug,
    name: input.name.trim() || "Guest",
    body: input.body.trim(),
    createdAt: new Date().toISOString()
  };

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify([...reviews, review], null, 2));
  return review;
}
