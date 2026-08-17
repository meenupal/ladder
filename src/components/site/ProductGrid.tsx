import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/site/ProductCard";
import { cn } from "@/lib/utils";

/**
 * Renders products as a horizontally swipeable, scroll-snapped slider on
 * mobile (no grid, no wrapping — one hand, one thumb) and switches to a
 * regular multi-column grid from the `sm` breakpoint up.
 */
export function ProductGrid({
  products,
  columns = "sm:grid-cols-2 lg:grid-cols-4",
  className,
}: {
  products: Product[];
  columns?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-4",
        "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:pb-0",
        columns,
        className,
      )}
    >
      {products.map((p) => (
        <div
          key={p.slug}
          className="w-[74%] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink sm:snap-align-none"
        >
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
