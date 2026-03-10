export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const articles: Article[] = [
  {
    slug: "first-light-highlands",
    title: "First Light Over the Highlands: A Winter Morning at Loch Alder",
    excerpt:
      "The world outside is still dark when you wake. Then, slowly, the loch begins to glow — a ribbon of silver beneath mountains turning from black to blue to gold.",
    date: "December 2024",
    category: "Seasonal",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    readTime: "6 min read",
  },
  {
    slug: "farm-to-table",
    title: "Farm to Table: The Producers Behind Our Menus",
    excerpt:
      "Meet the farmers, fishermen, and foragers who supply our kitchens — and discover why provenance matters more than ever.",
    date: "November 2024",
    category: "Food & Drink",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    readTime: "8 min read",
  },
  {
    slug: "walled-garden-seasons",
    title: "The Walled Garden: Seasons at Aldworth Manor",
    excerpt:
      "A year in the life of our head gardener, from the first snowdrops of February to the last dahlias of October.",
    date: "October 2024",
    category: "Behind the Scenes",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    readTime: "5 min read",
  },
  {
    slug: "restoring-beechwood",
    title: "Restoring Heritage: The Architecture of Beechwood Hall",
    excerpt:
      "How an eighteen-month restoration brought a Queen Anne house back to life — without losing its soul.",
    date: "September 2024",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80",
    readTime: "7 min read",
  },
  {
    slug: "cornish-winter-guide",
    title: "A Cornish Winter: Why the Off-Season is the Best Season",
    excerpt:
      "Storm-watching from Trevose, firelit evenings, and empty beaches. Our guide to Cornwall when the crowds have gone.",
    date: "August 2024",
    category: "Travel Guide",
    image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=800&q=80",
    readTime: "6 min read",
  },
];
