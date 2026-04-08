import { CTASection } from "@/components/CTASection";
import { FeaturedSection } from "@/components/FeaturedSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProductModal } from "@/components/ProductModal";
import { ProductsSection } from "@/components/ProductsSection";
import { TrustSection } from "@/components/TrustSection";
import { useProducts, useScrollReveal, useWishlist } from "@/hooks/useLuxe";
import type { Product } from "@/types";
import { useEffect, useState } from "react";

export default function App() {
  const { wishlist, toggle: toggleWishlist } = useWishlist();
  const { search, setSearch, category, setCategory, sort, setSort, filtered } =
    useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useScrollReveal();

  // Close modal on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCollections = () => {
    document
      .getElementById("collections")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar wishlistCount={wishlist.size} onBrowse={scrollToProducts} />

      <main>
        <HeroSection
          onBrowse={scrollToProducts}
          onCategories={scrollToCollections}
        />

        <FeaturedSection />

        <ProductsSection
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={setCategory}
          sort={sort}
          onSort={setSort}
          products={filtered}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onProductClick={setSelectedProduct}
        />

        <TrustSection />

        <CTASection onBrowse={scrollToProducts} />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlist.has(selectedProduct.id) : false
        }
        onToggleWishlist={toggleWishlist}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Scroll to top */}
      <ScrollToTop />
    </div>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center shadow-gold transition-smooth hover:scale-110"
      style={{
        background:
          "linear-gradient(135deg, var(--gold-light), var(--gold-dark))",
      }}
      data-ocid="scroll-to-top"
    >
      <svg
        aria-hidden="true"
        className="w-4 h-4 text-black"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  );
}
