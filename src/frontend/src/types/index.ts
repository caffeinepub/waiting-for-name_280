// Product and data types for LUXE

export type Category = "All" | "Fashion" | "Accessories" | "Tech" | "Lifestyle";
export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";
export type Badge = "New" | "Sale" | "Popular" | "Limited" | "Best Seller";

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, "All">;
  badge: Badge;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  affiliateLink: string;
  features: string[];
}

export interface FeaturedCollection {
  id: number;
  tag: string;
  title: string;
  description: string;
  gradient: string;
  icon: string;
  affiliateLink: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}
