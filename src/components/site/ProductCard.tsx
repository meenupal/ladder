import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { formatINR, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.slug);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lift">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden bg-muted"
        aria-label={product.name}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="aspect-square w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badges
            .filter((b) => b === "Popular choice" || b === "Coming soon")
            .map((b) => (
              <Badge
                key={b}
                className={
                  b === "Coming soon" ? "bg-charcoal text-charcoal-foreground" : "bg-gradient-ember"
                }
              >
                {b}
              </Badge>
            ))}
        </div>
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wishlisted}
        className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
      >
        <Heart className={cn("size-4", wishlisted && "fill-primary text-primary")} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {product.category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto pt-4">
          {!product.comingSoon ? (
            <p className="text-lg font-bold">{formatINR(product.price)}</p>
          ) : (
            <p className="text-sm font-semibold text-primary">Coming soon</p>
          )}
          <div className="mt-3 flex gap-2">
            <Button asChild variant="outline" className="flex-1">
              <Link to="/product/$slug" params={{ slug: product.slug }}>
                View <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              disabled={product.comingSoon}
              onClick={() => addToCart(product)}
              aria-label="Add to cart"
              className="min-h-11 min-w-11 bg-gradient-ember px-3 hover:opacity-90 disabled:opacity-40"
            >
              <ShoppingCart className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
