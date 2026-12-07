export type ProductTag = "new" | "seasonal" | "vegan" | "signature";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  tags: ProductTag[];
  available: boolean;
  featured?: boolean;
  bestseller?: boolean;
};

/** Sample menu content — swap for the real menu once the brand assets land. */
export const products: Product[] = [
  {
    slug: "brown-butter-pistachio",
    name: "Brown Butter Pistachio",
    tagline: "48-hour dough, toasted pistachio, salted honey glaze.",
    price: 95,
    image: "/images/donut-pistachio.jpg",
    tags: ["signature"],
    available: true,
    featured: true,
    bestseller: true,
  },
  {
    slug: "strawberry-milk",
    name: "Strawberry Milk",
    tagline: "Fresh strawberry glaze, vanilla bean, freeze-dried crumb.",
    price: 85,
    image: "/images/donut-strawberry.jpg",
    tags: ["seasonal"],
    available: true,
    featured: true,
    bestseller: true,
  },
  {
    slug: "dark-cocoa-nib",
    name: "Dark Cocoa Nib",
    tagline: "70% single-origin chocolate, cocoa nib crunch, sea salt.",
    price: 90,
    image: "/images/donut-chocolate.jpg",
    tags: ["signature"],
    available: true,
    featured: true,
    bestseller: true,
  },
  {
    slug: "the-original-glaze",
    name: "The Original Glaze",
    tagline: "Our first theory: pillowy brioche, thin vanilla glaze.",
    price: 70,
    image: "/images/donut-classic.jpg",
    tags: [],
    available: false,
    featured: true,
  },
  {
    slug: "lemon-curd",
    name: "Lemon Curd",
    tagline: "Sicilian lemon, candied zest, a whisper of sea salt.",
    price: 88,
    image: "/images/donut-lemon.jpg",
    tags: ["seasonal"],
    available: true,
  },
  {
    slug: "matcha-white-chocolate",
    name: "Matcha White",
    tagline: "Ceremonial matcha, white chocolate, bitter dust.",
    price: 92,
    image: "/images/donut-matcha.jpg",
    tags: ["signature"],
    available: true,
    bestseller: true,
  },
  {
    slug: "cinnamon-sugar",
    name: "Cinnamon Sugar",
    tagline: "No glaze, just butter, cane sugar and Saigon cinnamon.",
    price: 65,
    image: "/images/donut-cinnamon.jpg",
    tags: ["vegan"],
    available: true,
  },
  {
    slug: "raspberry-jam",
    name: "Raspberry Jam",
    tagline: "Filled to the edge with slow-cooked raspberry.",
    price: 82,
    image: "/images/donut-raspberry.jpg",
    tags: ["seasonal"],
    available: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const bestSellers = products.filter((p) => p.bestseller);
