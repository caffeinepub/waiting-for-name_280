import type { FeaturedCollection, Product, Testimonial } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Leather Bifold Wallet",
    category: "Accessories",
    badge: "Popular",
    price: 89,
    rating: 4.8,
    reviews: 342,
    description:
      "Full-grain leather bifold wallet with RFID blocking technology and 6 card slots.",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Full-grain leather",
      "RFID blocking",
      "6 card slots",
      "Bill compartment",
    ],
  },
  {
    id: 2,
    name: "Chronograph Watch",
    category: "Accessories",
    badge: "Best Seller",
    price: 349,
    rating: 4.9,
    reviews: 218,
    description:
      "Swiss-movement chronograph with sapphire crystal glass and 100m water resistance.",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Swiss movement",
      "Sapphire crystal",
      "100m water resistant",
      "Stainless steel",
    ],
  },
  {
    id: 3,
    name: "Merino Wool Sweater",
    category: "Fashion",
    badge: "New",
    price: 159,
    rating: 4.7,
    reviews: 156,
    description:
      "Ultra-fine 18.5 micron merino wool. Naturally temperature-regulating and odor resistant.",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "18.5 micron merino",
      "Temperature regulating",
      "Odor resistant",
      "Machine washable",
    ],
  },
  {
    id: 4,
    name: "Noise-Canceling Headphones",
    category: "Tech",
    badge: "Popular",
    price: 299,
    originalPrice: 379,
    rating: 4.8,
    reviews: 891,
    description:
      "Industry-leading noise cancellation with 30-hour battery life and multipoint connection.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Active noise cancellation",
      "30hr battery",
      "Multipoint connect",
      "Hi-Res Audio",
    ],
  },
  {
    id: 5,
    name: "Premium Sunglasses",
    category: "Accessories",
    badge: "New",
    price: 195,
    rating: 4.6,
    reviews: 127,
    description:
      "Italian-crafted frames with UV400 polarized lenses and titanium hinges.",
    image:
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Italian crafted",
      "UV400 polarized",
      "Titanium hinges",
      "Anti-scratch coating",
    ],
  },
  {
    id: 6,
    name: "Cashmere Scarf",
    category: "Fashion",
    badge: "Limited",
    price: 129,
    rating: 4.9,
    reviews: 94,
    description:
      "Grade-A Mongolian cashmere, exceptionally soft and warm. Hand-finished edges.",
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Grade-A cashmere",
      "Hand-finished",
      "Mongolian origin",
      "Gift box included",
    ],
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    category: "Tech",
    badge: "Popular",
    price: 189,
    rating: 4.7,
    reviews: 445,
    description:
      "Premium tactile switches with PBT doubleshot keycaps and per-key RGB backlighting.",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Tactile switches",
      "PBT keycaps",
      "Per-key RGB",
      "Detachable cable",
    ],
  },
  {
    id: 8,
    name: "Ceramic Pour-Over Set",
    category: "Lifestyle",
    badge: "New",
    price: 79,
    rating: 4.8,
    reviews: 203,
    description:
      "Hand-thrown ceramic pour-over dripper with matching mug. Artisan crafted in Japan.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Artisan ceramic",
      "Japanese made",
      "Includes mug",
      "Dishwasher safe",
    ],
  },
  {
    id: 9,
    name: "Oxford Premium Shirt",
    category: "Fashion",
    badge: "Popular",
    price: 119,
    rating: 4.6,
    reviews: 312,
    description:
      "Two-ply Oxford weave cotton. Cut for a modern tailored fit with mother-of-pearl buttons.",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Two-ply Oxford cotton",
      "Tailored fit",
      "Pearl buttons",
      "Wrinkle resistant",
    ],
  },
  {
    id: 10,
    name: "Smart Watch Series 8",
    category: "Tech",
    badge: "Best Seller",
    price: 399,
    rating: 4.9,
    reviews: 1247,
    description:
      "Advanced health tracking, GPS, crash detection and 18-hour battery. Always-on display.",
    image:
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Always-on display",
      "GPS tracking",
      "Health sensors",
      "18hr battery",
    ],
  },
  {
    id: 11,
    name: "Leather Messenger Bag",
    category: "Accessories",
    badge: "Limited",
    price: 249,
    rating: 4.8,
    reviews: 178,
    description:
      "Full-grain Italian leather with padded laptop sleeve and antique brass hardware.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Italian leather",
      'Laptop sleeve 15"',
      "Brass hardware",
      "YKK zippers",
    ],
  },
  {
    id: 12,
    name: "Artisan Coffee Blend",
    category: "Lifestyle",
    badge: "Popular",
    price: 45,
    rating: 4.7,
    reviews: 567,
    description:
      "Single-origin Ethiopian and Colombian blend. Notes of dark chocolate and bergamot.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=700&fit=crop&auto=format",
    affiliateLink: "https://amazon.com",
    features: [
      "Single-origin",
      "Small-batch roasted",
      "Dark chocolate notes",
      "Whole bean or ground",
    ],
  },
];

export const FEATURED: FeaturedCollection[] = [
  {
    id: 1,
    tag: "New Season",
    title: "Spring Fashion Edit",
    description: "Elevated essentials crafted from the world's finest fabrics.",
    gradient: "from-amber-900/80 via-stone-800/60 to-transparent",
    icon: "✦",
    affiliateLink: "https://amazon.com",
  },
  {
    id: 2,
    tag: "Curated",
    title: "Everyday Carry",
    description: "Precision-crafted accessories for the modern professional.",
    gradient: "from-slate-900/80 via-slate-800/60 to-transparent",
    icon: "◈",
    affiliateLink: "https://amazon.com",
  },
  {
    id: 3,
    tag: "Tech Picks",
    title: "Premium Tech",
    description: "Audio, computing, and wearables at the pinnacle of design.",
    gradient: "from-zinc-900/80 via-zinc-800/60 to-transparent",
    icon: "◉",
    affiliateLink: "https://amazon.com",
  },
  {
    id: 4,
    tag: "Lifestyle",
    title: "The Good Life",
    description: "Artisan goods and ritual objects for intentional living.",
    gradient: "from-stone-900/80 via-stone-800/60 to-transparent",
    icon: "❋",
    affiliateLink: "https://amazon.com",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Alexandra Chen",
    location: "New York, USA",
    rating: 5,
    text: "The curation here is exceptional. I found my Chronograph Watch through LUXE and it exceeded every expectation. The affiliate links always led to genuine products.",
    avatar: "A",
  },
  {
    id: 2,
    name: "James Whitmore",
    location: "London, UK",
    rating: 5,
    text: "Finally, a product discovery site that respects quality. The merino sweater I purchased has been a wardrobe staple for two seasons now.",
    avatar: "J",
  },
  {
    id: 3,
    name: "Sofia Alvarez",
    location: "Barcelona, Spain",
    rating: 5,
    text: "The leather messenger bag is absolutely stunning in person. LUXE's product descriptions are honest and the curation is clearly done with deep expertise.",
    avatar: "S",
  },
];

export const TICKER_ITEMS = [
  {
    name: "Smart Watch Series 8",
    price: "$399",
    image:
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Chronograph Watch",
    price: "$349",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Noise-Canceling Headphones",
    price: "$299",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Leather Messenger Bag",
    price: "$249",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Premium Sunglasses",
    price: "$195",
    image:
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Mechanical Keyboard",
    price: "$189",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=60&h=60&fit=crop&auto=format",
  },
  {
    name: "Merino Wool Sweater",
    price: "$159",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=60&h=60&fit=crop&auto=format",
  },
];
