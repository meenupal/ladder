import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [{ title: "Your Wishlist — Mizu Ladder" }],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Wishlist" }]} />
      <h1 className="mt-4 text-3xl sm:text-4xl">Your wishlist</h1>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-16 text-center">
          <Heart className="size-10 text-muted-foreground" aria-hidden="true" />
          <p className="text-muted-foreground">You haven't saved anything yet.</p>
          <Button asChild className="bg-gradient-ember hover:opacity-90">
            <Link to="/shop">Browse products</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
