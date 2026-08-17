import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, Heart, ShoppingCart, Phone, X, ChevronRight } from "lucide-react";
import logo from "@/assets/mizu-logo-full.png";
import { categories, products, formatINR } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About Us", to: "/about" },
  { label: "Catalogue", to: "/catalogue" },
  { label: "Contact Us", to: "/contact" },
];

export function Header() {
  const navigate = useNavigate();
  const { cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  const goToShop = () => {
    setSearchOpen(false);
    navigate({ to: "/shop" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-charcoal text-charcoal-foreground">
        <div className="section-shell flex h-9 items-center justify-between text-xs">
          <p className="truncate">Premium Quality Products &middot; Trusted Solutions</p>
          <a
            href="tel:+919891852347"
            className="hidden items-center gap-2 hover:text-primary-soft sm:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            +91 98918 52347
          </a>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-border bg-background transition-shadow",
          scrolled && "shadow-lift",
        )}
      >
        <div className="section-shell flex h-24 items-center gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-1.5" aria-label="Mizu Ladder home">
            <img src={logo} alt="Mizu" className="h-16 w-auto md:h-[4.5rem]" width={112} height={112} />
            <span className="font-display hidden text-2xl font-bold tracking-tight text-foreground sm:inline">
              Ladder
            </span>
          </Link>

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className="rounded-md px-4 py-2.5 text-base font-semibold text-foreground transition-colors hover:text-primary"
                aria-expanded={megaOpen}
              >
                Categories
              </button>
              {megaOpen && (
                <div className="absolute left-0 top-full w-[42rem] rounded-xl border border-border bg-popover p-3 shadow-lift">
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        to="/category/$slug"
                        params={{ slug: c.slug }}
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent"
                      >
                        <img
                          src={c.image}
                          alt=""
                          loading="lazy"
                          width={48}
                          height={48}
                          className="size-12 rounded-md bg-muted object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                            {c.name}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {c.tagline}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {navLinks.slice(1).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-md px-4 py-2.5 text-base font-semibold text-foreground transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <Popover open={searchOpen} onOpenChange={setSearchOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Search products"
                  className="min-h-11 min-w-11"
                  onClick={() => setSearchOpen((o) => !o)}
                >
                  <Search className="size-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 p-3 sm:w-96">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (results.length === 1) {
                      setSearchOpen(false);
                      navigate({ to: "/product/$slug", params: { slug: results[0]!.slug } });
                    } else {
                      goToShop();
                    }
                  }}
                  className="flex items-center gap-2"
                >
                  <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <Input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search ladders, iron boards..."
                    className="h-9 border-0 px-0 shadow-none focus-visible:ring-0"
                  />
                </form>
                {query.trim() && (
                  <div className="mt-3 max-h-80 space-y-1 overflow-y-auto border-t border-border pt-3">
                    {results.length === 0 ? (
                      <p className="px-1 py-2 text-sm text-muted-foreground">
                        No products found for "{query}".
                      </p>
                    ) : (
                      <>
                        {results.map((p) => (
                          <Link
                            key={p.slug}
                            to="/product/$slug"
                            params={{ slug: p.slug }}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent"
                          >
                            <img
                              src={p.image}
                              alt=""
                              loading="lazy"
                              width={40}
                              height={40}
                              className="size-10 shrink-0 rounded-md bg-muted object-cover"
                            />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium text-foreground">
                                {p.name}
                              </span>
                              <span className="block text-xs text-muted-foreground">
                                {p.comingSoon ? "Coming soon" : formatINR(p.price)}
                              </span>
                            </span>
                          </Link>
                        ))}
                        <button
                          type="button"
                          onClick={goToShop}
                          className="w-full rounded-lg p-2 text-left text-sm font-semibold text-primary hover:bg-accent"
                        >
                          View all results in Shop
                        </button>
                      </>
                    )}
                  </div>
                )}
              </PopoverContent>
            </Popover>
            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={`Wishlist${wishlist.length ? ` (${wishlist.length} items)` : ""}`}
              className="relative hidden min-h-11 min-w-11 sm:inline-flex"
            >
              <Link to="/wishlist">
                <Heart className="size-5" />
                {wishlist.length > 0 && (
                  <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={`Cart${cartCount ? ` (${cartCount} items)` : ""}`}
              className="relative min-h-11 min-w-11"
            >
              <Link to="/cart">
                <ShoppingCart className="size-5" />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button
              asChild
              className="ml-1 hidden bg-gradient-ember shadow-ember hover:opacity-90 lg:inline-flex"
            >
              <Link to="/dealers">Dealer enquiry</Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="min-h-11 min-w-11 lg:hidden"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto p-0">
                <div className="flex items-center justify-between border-b border-border p-4">
                  <div className="flex items-center gap-1.5">
                    <img src={logo} alt="Mizu" className="h-14 w-auto" width={96} height={96} />
                    <span className="font-display text-xl font-bold tracking-tight">Ladder</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close menu"
                    onClick={() => setMobileOpen(false)}
                  >
                    <X className="size-5" />
                  </Button>
                </div>
                <nav className="p-3" aria-label="Mobile">
                  {navLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold hover:bg-accent"
                    >
                      {l.label}
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </Link>
                  ))}
                  <Link
                    to="/dealers"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold hover:bg-accent"
                  >
                    Dealer enquiry
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold hover:bg-accent"
                  >
                    Wishlist
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </Link>
                  <p className="px-3 pb-2 pt-5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Categories
                  </p>
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      to="/category/$slug"
                      params={{ slug: c.slug }}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm hover:bg-accent"
                    >
                      {c.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <div className="h-1 hazard-stripe" aria-hidden="true" />
    </header>
  );
}
