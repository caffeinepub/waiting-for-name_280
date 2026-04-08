import { FEATURED } from "@/data/products";

const COLLECTION_IMAGES = [
  "/assets/generated/product-sweater.dim_600x700.jpg",
  "/assets/generated/product-wallet.dim_600x700.jpg",
  "/assets/generated/product-headphones.dim_600x700.jpg",
  "/assets/generated/product-coffee.dim_600x700.jpg",
];

export function FeaturedSection() {
  return (
    <section
      id="collections"
      className="py-20 bg-muted/30"
      data-ocid="featured-section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.25em] text-gold">
            Curated Edits
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mt-2">
            Featured{" "}
            <span className="text-gradient-gold italic">Collections</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED.map((collection, i) => (
            <div
              key={collection.id}
              className="reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <a
                href={collection.affiliateLink}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="group relative block rounded-2xl overflow-hidden border border-border card-shimmer transition-smooth hover:border-gold/40 hover:-translate-y-1 hover:shadow-gold-sm"
                data-ocid={`collection-card-${collection.id}`}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={COLLECTION_IMAGES[i]}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${collection.gradient}`}
                  />

                  {/* Icon badge */}
                  <div
                    className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm"
                    style={{
                      background: "rgba(201,169,110,0.2)",
                      border: "1px solid rgba(201,169,110,0.4)",
                      color: "var(--gold)",
                    }}
                  >
                    {collection.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 bg-card">
                  <p className="text-xs text-gold font-body font-semibold uppercase tracking-wider mb-1">
                    {collection.tag}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {collection.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed mb-3">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gold font-body font-semibold group-hover:gap-2.5 transition-smooth">
                    Shop Now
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
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
