import type { Product } from "../types";
import { getAdminProducts } from "../utils/adminStorage";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const staticProducts: Product[] = [
  // TSHIRTS
  { id: 300, name: "Benz", category: "tshirts", price: 1250, description: "Bold Benz design on soft breathable cotton.", images: ["/tshirtnew/benz.jpeg"], sizes: ["XS","S","M","L","XL"], colors: ["White","Black","Grey","Navy"], featured: true, rating: 4.7, reviews: 293 },
  { id: 301, name: "Court of Arms", category: "tshirts", price: 1400, description: "Court of Arms graphic tee with a relaxed streetwear fit.", images: ["/tshirtnew/Court-of-Arms.png"], sizes: ["XS","S","M","L","XL"], colors: ["White","Black","Grey","Navy"], badge: "Best Seller", featured: true, rating: 4.5, reviews: 136 },
  { id: 302, name: "Eternal", category: "tshirts", price: 1100, description: "Eternal logo tee — clean and timeless.", images: ["/tshirtnew/eternal.jpeg"], sizes: ["XS","S","M","L","XL"], colors: ["White","Black","Grey","Navy"], badge: "New Arrival", featured: true, rating: 4.5, reviews: 35 },
  { id: 303, name: "Flag", category: "tshirts", price: 800, description: "Flag print tee inspired by heritage style.", images: ["/tshirtnew/flag.png"], sizes: ["XS","S","M","L","XL"], colors: ["White","Black","Grey","Navy"], originalPrice: 950, featured: true, rating: 4, reviews: 117 },
  { id: 304, name: "Nairobi Sketch", category: "tshirts", price: 800, description: "Nairobi Sketch — artistic cityscape on cotton.", images: ["/tshirtnew/Nairobi-Sketch.png"], sizes: ["XS","S","M","L","XL"], colors: ["White","Black","Grey","Navy"], originalPrice: 1000, featured: true, rating: 4.6, reviews: 50 },
  { id: 305, name: "Pull", category: "tshirts", price: 950, description: "Classic pullover tee — pick your colour.", images: ["/tshirtnew/pull-black.jpeg","/tshirtnew/pull-brown.jpeg","/tshirtnew/pull-grey.jpeg","/tshirtnew/pull-red.jpeg"], sizes: ["XS","S","M","L","XL"], colors: ["Black","Brown","Grey","Red"], featured: true, rating: 4.5, reviews: 238 },

  // HOODIES
  { id: 500, name: "Classic Pullover Hoodie", category: "hoodies", price: 2200, description: "The essential pullover hoodie in heavyweight fleece. Kangaroo pocket and adjustable drawcord.", images: ["/hoddies/hoddie1.png","/hoddies/hoddie2.png","/hoddies/hoddie3.png","/hoddies/hoddie4.png","/hoddies/hoddie5.png","/hoddies/hoddie6.png","/hoddies/hoddie7.png"], sizes: ["S","M","L","XL","XXL"], colors: ["Pink","Cream","Brown","Sand","Grey","Black","Light Brown"], badge: "Best Seller", featured: true, rating: 4.8, reviews: 245 },
];

const mixedProducts: Product[] = shuffle(staticProducts);

export function getAllProducts(): Product[] { return [...mixedProducts, ...getAdminProducts()]; }
export function getProductBadge(product: Product): { label: string; type: string } | null {
  if (product.originalPrice && product.originalPrice > product.price) {
    const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    return { label: `${pct}% OFF`, type: "sale" };
  }
  if (product.badge) {
    const map: Record<string, string> = { "Best Seller": "bestseller", "New Arrival": "new", "Trending": "trending" };
    return { label: product.badge, type: map[product.badge] || "default" };
  }
  return null;
}
export const getProductById = (id: number): Product | undefined => getAllProducts().find((p) => p.id === id);
export const getProductsByCategory = (category: string): Product[] => getAllProducts().filter((p) => p.category === category);
export const getFeaturedProducts = (): Product[] => getAllProducts().filter((p) => p.featured);
export const getRelatedProducts = (product: Product, count = 4): Product[] => getAllProducts().filter((p) => p.category === product.category && p.id !== product.id).slice(0, count);
export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase();
  return getAllProducts().filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
};
export const sortProducts = (items: Product[], sort: string): Product[] => {
  const sorted = [...items];
  switch (sort) {
    case "price-asc": return sorted.sort((a, b) => a.price - b.price);
    case "price-desc": return sorted.sort((a, b) => b.price - a.price);
    case "name-asc": return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc": return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case "rating": return sorted.sort((a, b) => b.rating - a.rating);
    case "newest": return sorted.sort((a, b) => b.id - a.id);
    case "popular": return sorted.sort((a, b) => b.reviews - a.reviews);
    default: return sorted;
  }
};
