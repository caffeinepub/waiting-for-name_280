import { TESTIMONIALS } from "@/data/products";

const TRUST_BADGES = [
  { icon: "🚚", title: "Free Shipping", desc: "On orders over $100" },
  { icon: "🔒", title: "Secure Checkout", desc: "SSL encrypted & safe" },
  { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
  { icon: "✓", title: "Verified Products", desc: "Hand-curated quality" },
];

export function TrustSection() {
  return (
    <section
      id="reviews"
      className="py-20 bg-background"
      data-ocid="trust-section"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Trust badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {TRUST_BADGES.map((badge, i) => (
            <div
              key={badge.title}
              className="reveal flex flex-col items-center text-center p-5 rounded-2xl bg-card border border-border"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="text-3xl mb-3">{badge.icon}</span>
              <h4 className="font-body font-semibold text-foreground text-sm mb-1">
                {badge.title}
              </h4>
              <p className="text-xs text-muted-foreground font-body">
                {badge.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12 reveal">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.25em] text-gold">
            Social Proof
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mt-2">
            What Our{" "}
            <span className="text-gradient-gold italic">Buyers Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="reveal p-6 rounded-2xl bg-card border border-border"
              style={{ transitionDelay: `${i * 120}ms` }}
              data-ocid={`testimonial-${t.id}`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    aria-hidden="true"
                    className="w-4 h-4 star-filled"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-sm text-foreground font-body leading-relaxed mb-5 italic opacity-90">
                "{t.text}"
              </blockquote>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-black font-semibold font-body text-sm flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--gold-light), var(--gold-dark))",
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-body font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
