import type { Category, SortOption } from "@/types";
import type { Product } from "@/types";
import { useEffect, useRef } from "react";
import { ProductCard } from "./ProductCard";

const CATEGORIES: Category[] = [
  "All",
  "Fashion",
  "Accessories",
  "Tech",
  "Lifestyle",
];
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
];

interface ProductsSectionProps {
  search: string;
  onSearch: (v: string) => void;
  category: Category;
  onCategory: (c: Category) => void;
  sort: SortOption;
  onSort: (s: SortOption) => void;
  products: Product[];
  wishlist: Set<number>;
  onToggleWishlist: (id: number) => void;
  onProductClick: (p: Product) => void;
}

export function ProductsSection({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
  products,
  wishlist,
  onToggleWishlist,
  onProductClick,
}: ProductsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Attach a native DOM 'input' listener to reliably catch the browser's
  // built-in clear button on <input type="search">, which fires a native
  // 'input' event that React's synthetic onChange does NOT always pick up.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const handleNativeInput = (e: Event) => {
      onSearch((e.target as HTMLInputElement).value);
    };
    el.addEventListener("input", handleNativeInput);
    return () => el.removeEventListener("input", handleNativeInput);
  }, [onSearch]);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 bg-background"
      data-ocid="products-section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.25em] text-gold">
            Our Collection
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mt-2 mb-3">
            Premium <span className="text-gradient-gold italic">Products</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Each item is hand-selected for quality, craftsmanship, and value.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 reveal">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              ref={inputRef}
              type="search"
              defaultValue={search}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-smooth"
              data-ocid="search-input"
            />
          </div>

          {/* Category tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => onCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-body font-medium transition-smooth ${
                  category === cat
                    ? "bg-gold text-black"
                    : "bg-card border border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                }`}
                data-ocid={`category-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortOption)}
            className="px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm font-body focus:outline-none focus:border-gold/50 transition-smooth cursor-pointer"
            data-ocid="sort-select"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground font-body mb-6">
          {products.length} product{products.length !== 1 ? "s" : ""} found
        </p>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 reveal" data-ocid="products-empty">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-display text-2xl text-foreground mb-2">
              No products found
            </h3>
            <p className="text-muted-foreground font-body">
              Try adjusting your search or filter criteria
            </p>
            <button
              type="button"
              onClick={() => {
                onSearch("");
                onCategory("All");
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="mt-4 px-6 py-2.5 rounded-xl border border-gold/40 text-gold text-sm font-body font-semibold hover:bg-gold/10 transition-smooth"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="reveal">
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onClick={onProductClick}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
