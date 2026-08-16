import pistachio from "@/assets/p-pistachio.png";
import strawberry from "@/assets/p-strawberry.png";
import chocolate from "@/assets/p-chocolate.png";
import mango from "@/assets/p-mango.png";
import cookie from "@/assets/p-cookie.png";
import box from "@/assets/p-box.png";

/**
 * COMMERCE DATA LAYER (mock)
 * -------------------------------------------------------------
 * This module is intentionally free of any visual/game concerns.
 * It mirrors the shape a real catalog API would return so it can
 * later be swapped for the EVORA ecommerce backend without any
 * change to the presentation layer.
 */

export type WorldId =
  | "cookies-world"
  | "macaron-garden"
  | "bubbly-lab"
  | "gift-avenue"
  | "limited-magic";

export interface World {
  id: WorldId;
  name: string;
  tagline: string;
  emoji: string;
  /** token name used for accenting, defined in styles.css */
  accent: "berry" | "mint" | "sky" | "sun" | "grape";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  world: WorldId;
  price: number;
  compareAt?: number;
  image: string;
  short: string;
  description: string;
  notes: string[];
  badge?: string;
  rating: number;
  reviews: number;
}

export const worlds: World[] = [
  {
    id: "cookies-world",
    name: "Cookies World",
    tagline: "Warm, crumbly, golden",
    emoji: "🍪",
    accent: "sun",
  },
  {
    id: "macaron-garden",
    name: "Macaron Garden",
    tagline: "Pastel blooms & shells",
    emoji: "🌸",
    accent: "berry",
  },
  {
    id: "bubbly-lab",
    name: "Bubbly Lab",
    tagline: "Fizzy experiments",
    emoji: "🫧",
    accent: "sky",
  },
  {
    id: "gift-avenue",
    name: "Gift Avenue",
    tagline: "Boxes made to wow",
    emoji: "🎁",
    accent: "mint",
  },
  {
    id: "limited-magic",
    name: "Limited Magic",
    tagline: "Here today, gone soon",
    emoji: "✨",
    accent: "grape",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "pistachio-jewel",
    name: "Pistachio Jewel",
    world: "macaron-garden",
    price: 14,
    image: pistachio,
    short: "Sicilian pistachio ganache in a glossy shell",
    description:
      "A jewel of the Macaron Garden. Slow-whipped Sicilian pistachio ganache set inside a mirror-glazed shell, finished with edible gold leaf harvested from the Shimmer Hills.",
    notes: ["Sicilian pistachio", "Brown butter", "Gold leaf"],
    badge: "Bestseller",
    rating: 4.9,
    reviews: 1284,
  },
  {
    id: "p2",
    slug: "strawberry-cloud",
    name: "Strawberry Cloud",
    world: "bubbly-lab",
    price: 12,
    compareAt: 15,
    image: strawberry,
    short: "Weightless strawberry mousse, picked from a pink cloud",
    description:
      "Whipped until it almost floats away. Fresh strawberry mousse over a vanilla cloud base, topped with a single sun-ripened berry from the drifting orchards.",
    notes: ["Fresh strawberry", "Vanilla cream", "Airy mousse"],
    badge: "Cloud pick",
    rating: 4.8,
    reviews: 942,
  },
  {
    id: "p3",
    slug: "chocolate-bomb",
    name: "Chocolate Bomb",
    world: "limited-magic",
    price: 18,
    image: chocolate,
    short: "70% cocoa sphere with a molten caramel core",
    description:
      "Crack the glossy shell and the Chocolate Bomb releases a warm caramel core with a whisper of sea salt. Dusted with starflake gold from the Limited Magic vault.",
    notes: ["70% cocoa", "Salted caramel", "Starflake gold"],
    badge: "Limited",
    rating: 5,
    reviews: 611,
  },
  {
    id: "p4",
    slug: "mango-passion",
    name: "Mango Passion",
    world: "bubbly-lab",
    price: 13,
    image: mango,
    short: "Tropical mango dome with passionfruit centre",
    description:
      "Sunshine in a dome. Alphonso mango mousse wrapped around a tart passionfruit heart, finished with a mirror glaze that catches the Bubbly World light.",
    notes: ["Alphonso mango", "Passionfruit", "Mirror glaze"],
    rating: 4.7,
    reviews: 508,
  },
  {
    id: "p5",
    slug: "cookie-macaron",
    name: "Cookie Macaron",
    world: "cookies-world",
    price: 11,
    image: cookie,
    short: "Cookie dough shells hugging vanilla bean cream",
    description:
      "The friendliest crossover in the kingdom. Chocolate-chip cookie shells with a soft chew, filled generously with Madagascan vanilla bean cream.",
    notes: ["Cookie dough", "Vanilla bean", "Chocolate chips"],
    badge: "New",
    rating: 4.8,
    reviews: 366,
  },
  {
    id: "p6",
    slug: "build-your-bubbly-box",
    name: "Build Your Bubbly Box",
    world: "gift-avenue",
    price: 42,
    image: box,
    short: "Choose 12 treasures, we wrap the magic",
    description:
      "The signature gift of Gift Avenue. Pick twelve treats from any world and we pack them in a pastel keepsake box with a mint ribbon and a hand-written note.",
    notes: ["12 pieces", "Keepsake box", "Free note card"],
    badge: "Gift",
    rating: 4.9,
    reviews: 1730,
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getWorld = (id: WorldId) => worlds.find((w) => w.id === id)!;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
