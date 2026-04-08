import type { Product } from "@/types";

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
  onClose: () => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          className={`w-4 h-4 ${i <= Math.round(rating) ? "star-filled" : "star-empty"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ProductModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onClose,
}: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="product-modal"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-2xl bg-card rounded-3xl overflow-hidden border border-border shadow-2xl animate-fade-up"
        data-ocid="modal-content"
      >
        {/* Close */}
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-muted/80 border border-border text-muted-foreground hover:text-foreground hover:border-gold/40 transition-smooth"
          data-ocid="modal-close"
        >
          <svg
            aria-hidden="true"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="grid sm:grid-cols-2">
          {/* Image */}
          <div className="relative h-64 sm:h-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20" />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col">
            <p className="text-xs text-muted-foreground font-body uppercase tracking-widest mb-1">
              {product.category}
            </p>
            <h2 className="font-display text-2xl font-semibold text-foreground leading-tight mb-2">
              {product.name}
            </h2>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} />
              <span className="text-sm text-muted-foreground font-body">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
              {product.description}
            </p>

            {/* Features */}
            <ul className="space-y-1.5 mb-6">
              {product.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-xs font-body text-foreground/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-4">
                {product.originalPrice && (
                  <span className="text-muted-foreground line-through font-body">
                    ${product.originalPrice}
                  </span>
                )}
                <span className="text-3xl font-display font-bold text-gradient-gold">
                  ${product.price}
                </span>
              </div>

              <div className="flex gap-3">
                <a
                  href={product.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-body font-semibold text-sm text-black transition-smooth hover:scale-[1.02] hover:shadow-gold"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%)",
                  }}
                  data-ocid="modal-buy-btn"
                >
                  Buy Now
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4"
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
                <button
                  type="button"
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  onClick={() => onToggleWishlist(product.id)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-smooth ${isWishlisted ? "border-red-400/60 bg-red-400/10 text-red-400" : "border-border text-muted-foreground hover:border-gold/40"}`}
                  data-ocid="modal-wishlist-btn"
                >
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5"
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
              </div>

              <p className="mt-3 text-xs text-muted-foreground font-body text-center">
                * Affiliate link — we may earn a commission
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
