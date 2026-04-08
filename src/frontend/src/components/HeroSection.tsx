import { TICKER_ITEMS } from "@/data/products";
import { useCountUp } from "@/hooks/useLuxe";
import { useEffect, useRef, useState } from "react";

const HERO_CARDS = [
  {
    name: "Chronograph Watch",
    price: "$349",
    rating: 4.9,
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=700&fit=crop&auto=format",
    rotate: "rotate-[3deg]",
    animClass: "animate-card-1",
    floatClass: "animate-float",
    zIndex: "z-30",
    offset: "top-0 left-0",
  },
  {
    name: "Noise-Canceling Headphones",
    price: "$299",
    rating: 4.8,
    badge: "#1 Trending",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=700&fit=crop&auto=format",
    rotate: "rotate-[-2deg]",
    animClass: "animate-card-2",
    floatClass: "animate-float-delayed",
    zIndex: "z-20",
    offset: "top-16 left-8",
  },
  {
    name: "Leather Messenger Bag",
    price: "$249",
    rating: 4.8,
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=700&fit=crop&auto=format",
    rotate: "rotate-[1deg]",
    animClass: "animate-card-3",
    floatClass: "animate-float-slow",
    zIndex: "z-10",
    offset: "top-32 left-16",
  },
];

const STATS = [
  { label: "Products", value: 500, suffix: "+" },
  { label: "Top Brands", value: 50, suffix: "+" },
  { label: "Happy Buyers", value: 12, suffix: "K+" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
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

function HeroProductCard({
  card,
  index,
}: { card: (typeof HERO_CARDS)[0]; index: number }) {
  return (
    /* Entrance wrapper — handles slide-in, preserves tilt */
    <div
      className={`${card.animClass} absolute ${card.offset} ${card.zIndex} ${card.rotate}`}
      style={{ width: 200 }}
      data-ocid={`hero-card-${index}`}
    >
      {/* Float wrapper — handles vertical oscillation */}
      <div className={`${card.floatClass} relative`}>
        {/* Ground shadow — shrinks/grows opposite to card position */}
        <div className={`card-ground-shadow card-ground-shadow-${index + 1}`} />

        {/* Ambient glow halo — pulses with float */}
        <div className={`card-glow-halo card-glow-halo-${index + 1}`} />

        {/* Card itself */}
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-card/80 backdrop-blur-sm card-float-shadow card-shimmer">
          <div className="relative h-44 overflow-hidden">
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 text-xs px-2 py-0.5 rounded-full bg-gold text-black font-semibold font-body">
              {card.badge}
            </span>
          </div>
          <div className="p-3">
            <p className="text-xs font-body font-medium text-foreground truncate">
              {card.name}
            </p>
            <div className="flex items-center justify-between mt-1">
              <StarRating rating={card.rating} />
              <span className="text-gold text-sm font-semibold font-body">
                {card.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroStats({ triggered }: { triggered: boolean }) {
  const counts = [
    useCountUp(STATS[0].value, triggered),
    useCountUp(STATS[1].value, triggered),
    useCountUp(STATS[2].value, triggered),
  ];

  return (
    <div className="flex items-center gap-8 pt-8 border-t border-white/10">
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          className="animate-fade-up"
          style={{ animationDelay: `${1200 + i * 150}ms` }}
        >
          <p className="text-2xl font-display font-bold text-gradient-gold">
            {counts[i]}
            {stat.suffix}
          </p>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function LiveTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-black/40 backdrop-blur-sm overflow-hidden"
      data-ocid="live-ticker"
    >
      <div className="flex items-center py-2 px-4 gap-3">
        <span className="flex-shrink-0 text-xs font-body font-semibold text-gold uppercase tracking-widest">
          Just Added
        </span>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex gap-6 animate-ticker whitespace-nowrap">
            {doubled.map((item, i) => (
              <div
                key={`ticker-${item.name}-${i}`}
                className="flex items-center gap-2 flex-shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-6 h-6 rounded object-cover border border-white/10"
                />
                <span className="text-xs text-foreground/90 font-body">
                  {item.name}
                </span>
                <span className="text-xs text-gold font-semibold font-body">
                  {item.price}
                </span>
                <span className="text-white/20 text-xs">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Sparkle particles
function Sparkles() {
  const positions = [
    { top: "15%", left: "55%", delay: "0s", size: 16 },
    { top: "40%", left: "85%", delay: "0.8s", size: 12 },
    { top: "65%", left: "60%", delay: "1.6s", size: 10 },
    { top: "25%", left: "70%", delay: "2.4s", size: 14 },
    { top: "55%", left: "45%", delay: "0.4s", size: 8 },
  ];

  return (
    <>
      {positions.map((pos, i) => (
        <div
          key={`sparkle-${i}-${pos.delay}`}
          className="absolute pointer-events-none animate-sparkle"
          style={{
            top: pos.top,
            left: pos.left,
            animationDelay: pos.delay,
            width: pos.size,
            height: pos.size,
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="var(--gold)"
            style={{ width: pos.size, height: pos.size, opacity: 0.6 }}
          >
            <path d="M12 1l2.39 7.26H22l-6.19 4.5 2.36 7.24L12 15.87l-6.17 4.13 2.36-7.24L2 8.26h7.61L12 1z" />
          </svg>
        </div>
      ))}
    </>
  );
}

export function HeroSection({
  onBrowse,
  onCategories,
}: { onBrowse: () => void; onCategories: () => void }) {
  const [statsTriggered, setStatsTriggered] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setStatsTriggered(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const words = ["Discover", "Exceptional", "Products."];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden noise-overlay"
      style={{
        background:
          "linear-gradient(135deg, #08080d 0%, #0d0d18 40%, #0f0d0a 100%)",
      }}
      data-ocid="hero-section"
    >
      {/* Grid background */}
      <div className="absolute inset-0 luxe-grid opacity-60" />

      {/* Radial gold glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-radial-pulse pointer-events-none"
        style={{
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(ellipse at center, rgba(201,169,110,0.08) 0%, rgba(201,169,110,0.03) 40%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute top-20 right-1/4 pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(130,100,200,0.05) 0%, transparent 60%)",
          borderRadius: "50%",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-16 items-center py-24">
          {/* Left: Text */}
          <div className="space-y-6 max-w-xl">
            {/* Eyebrow */}
            <div className="animate-fade-up delay-200">
              <span className="inline-flex items-center gap-2 text-xs font-body font-semibold uppercase tracking-[0.25em] text-gold border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse inline-block" />
                Curated for Excellence
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-light leading-[1.05] tracking-tight">
              {words.map((word, i) => (
                <span key={word} className="inline-block mr-3 overflow-hidden">
                  <span
                    className={`inline-block animate-word-reveal ${
                      i === 2 ? "text-gradient-gold italic" : "text-foreground"
                    }`}
                    style={{ animationDelay: `${300 + i * 200}ms` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up delay-900 text-lg text-muted-foreground font-body font-light leading-relaxed">
              Handpicked premium items from the world's finest brands — fashion,
              tech, accessories, and lifestyle.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-up delay-1000">
              <button
                type="button"
                onClick={onBrowse}
                className="px-7 py-3.5 rounded-full font-body font-semibold text-sm text-black transition-smooth hover:scale-105 hover:shadow-gold animate-pulse-gold"
                style={{
                  background:
                    "linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%)",
                }}
                data-ocid="hero-cta-browse"
              >
                Browse Collection
              </button>
              <button
                type="button"
                onClick={onCategories}
                className="px-7 py-3.5 rounded-full font-body font-semibold text-sm border border-gold/40 text-gold transition-smooth hover:bg-gold/10 hover:border-gold hover:scale-105"
                data-ocid="hero-cta-categories"
              >
                View Categories
              </button>
            </div>

            {/* Stats */}
            <div ref={statsRef}>
              <HeroStats triggered={statsTriggered} />
            </div>
          </div>

          {/* Right: Floating product cards */}
          <div
            className="relative hidden lg:block h-[520px]"
            data-ocid="hero-cards-stack"
          >
            {/* Background glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                width: "400px",
                height: "400px",
                background:
                  "radial-gradient(ellipse at center, rgba(201,169,110,0.12) 0%, transparent 70%)",
                borderRadius: "50%",
              }}
            />
            {/* Stacked cards */}
            <div className="absolute inset-0">
              {HERO_CARDS.map((card, i) => (
                <HeroProductCard key={card.name} card={card} index={i} />
              ))}
            </div>
            {/* Sparkles */}
            <Sparkles />
          </div>
        </div>
      </div>

      {/* Live ticker */}
      <LiveTicker />

      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-1400 z-10">
        <span className="text-xs font-body text-muted-foreground uppercase tracking-widest">
          Scroll
        </span>
        <div className="animate-scroll-bounce">
          <svg
            aria-hidden="true"
            className="w-4 h-4 text-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
