interface CTASectionProps {
  onBrowse: () => void;
}

export function CTASection({ onBrowse }: CTASectionProps) {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0f0d0a 100%)",
      }}
      data-ocid="cta-section"
    >
      {/* Grid */}
      <div className="absolute inset-0 luxe-grid opacity-40" />
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(201,169,110,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
        <div className="reveal max-w-2xl mx-auto">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.25em] text-gold">
            Exclusive Access
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground mt-4 mb-4 leading-tight">
            Discover Products <br />
            <span className="text-gradient-gold italic">Worth Owning</span>
          </h2>
          <p className="text-muted-foreground font-body mb-8 text-lg">
            Join 12,000+ buyers who trust LUXE to find exceptional products
            every week.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBrowse}
              className="px-8 py-4 rounded-full text-black font-body font-semibold transition-smooth hover:scale-105 hover:shadow-gold"
              style={{
                background:
                  "linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%)",
              }}
              data-ocid="cta-browse-btn"
            >
              Browse Collection →
            </button>
            <a
              href="#reviews"
              className="px-8 py-4 rounded-full border border-gold/30 text-gold font-body font-semibold text-sm transition-smooth hover:bg-gold/10 hover:border-gold"
              data-ocid="cta-reviews-link"
            >
              Read Reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
