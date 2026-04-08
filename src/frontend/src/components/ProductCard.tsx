import type { Product } from "@/types";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
  onClick: (product: Product) => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          className={`w-3 h-3 ${i <= Math.round(rating) ? "star-filled" : "star-empty"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const BADGE_STYLES: Record<string, string> = {
  New: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Sale: "bg-red-500/20 text-red-400 border-red-500/30",
  Popular: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Limited: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Best Seller": "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onClick,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const badgeClass =
    BADGE_STYLES[product.badge] ??
    "bg-amber-500/20 text-amber-400 border-amber-500/30";

  return (
    <div
      className="group relative bg-card rounded-2xl overflow-hidden border border-border card-shimmer transition-smooth hover:border-gold/40 hover:-translate-y-1 hover:shadow-gold-sm"
      data-ocid={`product-card-${product.id}`}
    >
      {/* Image - clickable area */}
      <button
        type="button"
        className="relative h-56 w-full overflow-hidden bg-muted block text-left"
        onClick={() => onClick(product)}
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={imgError ? "/assets/images/placeholder.svg" : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-body font-semibold px-2.5 py-1 rounded-full border ${badgeClass}`}
        >
          {product.badge}
        </span>

        {/* Original price tag if on sale */}
        {product.originalPrice && (
          <div className="absolute bottom-3 right-3 bg-red-500 text-white text-xs font-semibold font-body px-2 py-0.5 rounded-full">
            {Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) *
                100,
            )}
            % OFF
          </div>
        )}
      </button>

      {/* Wishlist button */}
      <button
        type="button"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-smooth bg-black/40 backdrop-blur-sm border border-white/10 hover:border-gold/60 hover:bg-gold/10"
        onClick={() => onToggleWishlist(product.id)}
        data-ocid={`wishlist-btn-${product.id}`}
      >
        <svg
          aria-hidden="true"
          className={`w-4 h-4 transition-smooth ${isWishlisted ? "text-red-400" : "text-muted-foreground"}`}
          fill={isWishlisted ? "currentColor" : "none"}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </button>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-body font-semibold text-foreground text-sm leading-tight mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground font-body line-clamp-2 mb-3">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} />
            <span className="text-xs text-muted-foreground font-body">
              ({product.reviews})
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground font-body line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-gold font-semibold font-body">
              ${product.price}
            </span>
          </div>
        </div>

        <a
          href={product.affiliateLink}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-body font-semibold transition-smooth border border-gold/30 text-gold hover:bg-gold hover:text-black"
          data-ocid={`buy-btn-${product.id}`}
        >
          View Product
          <svg
            aria-hidden="true"
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
