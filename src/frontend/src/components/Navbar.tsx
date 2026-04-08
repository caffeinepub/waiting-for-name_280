interface NavbarProps {
  wishlistCount: number;
  onBrowse: () => void;
}

export function Navbar({ wishlistCount, onBrowse }: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-card/90 backdrop-blur-md border-b border-border shadow-xs"
      data-ocid="navbar"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="font-display text-xl font-semibold text-gradient-gold tracking-widest group-hover:opacity-80 transition-smooth">
              LUXE
            </span>
            <span className="w-1 h-1 rounded-full bg-gold" />
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: "Collections", href: "#collections" },
              { label: "Products", href: "#products" },
              { label: "Reviews", href: "#reviews" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-body text-muted-foreground hover:text-gold transition-smooth"
                data-ocid={`nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Wishlist */}
            <button
              type="button"
              aria-label={`Wishlist (${wishlistCount} items)`}
              onClick={onBrowse}
              className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-border text-muted-foreground hover:border-gold/40 hover:text-gold transition-smooth"
              data-ocid="nav-wishlist"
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
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-black text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "var(--gold)" }}
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* CTA */}
            <button
              type="button"
              onClick={onBrowse}
              className="hidden sm:flex px-4 py-2 rounded-xl text-black text-xs font-body font-semibold transition-smooth hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, var(--gold-light), var(--gold-dark))",
              }}
              data-ocid="nav-browse-cta"
            >
              Browse
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
