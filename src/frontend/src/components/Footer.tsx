import { useState } from "react";

const FOOTER_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Products", href: "#products" },
  { label: "Reviews", href: "#reviews" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl font-semibold text-gradient-gold tracking-wide">
                LUXE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-xs mb-5">
              Curated premium products for the discerning buyer. We partner with
              trusted sellers to bring you the finest in fashion, accessories,
              tech, and lifestyle.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {["Instagram", "Twitter", "Pinterest"].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  aria-label={social}
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-border text-muted-foreground hover:border-gold/40 hover:text-gold transition-smooth"
                  data-ocid={`social-${social.toLowerCase()}`}
                >
                  <span className="text-xs font-body font-semibold">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-body font-semibold text-foreground text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground font-body hover:text-gold transition-smooth"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-body font-semibold text-foreground text-sm mb-2 uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-xs text-muted-foreground font-body mb-4">
              Get weekly curated picks delivered to your inbox.
            </p>
            {subscribed ? (
              <p className="text-sm text-gold font-body font-semibold">
                ✓ You're subscribed!
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-2"
                data-ocid="newsletter-form"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-background border border-border text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-smooth"
                  data-ocid="newsletter-input"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-black text-xs font-body font-semibold transition-smooth hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--gold-light), var(--gold-dark))",
                  }}
                  data-ocid="newsletter-submit"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-body">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground font-body text-center sm:text-right max-w-xs">
            * LUXE participates in affiliate programs. We may earn commissions
            from qualifying purchases at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
