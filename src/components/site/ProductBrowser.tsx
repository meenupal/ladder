import { useMemo, useState } from "react";
import { formatINR, type Product } from "@/data/catalog";
import { ProductGrid } from "@/components/site/ProductGrid";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const PAGE_SIZE = 8;

export function ProductBrowser({
  items,
  categoryFilters,
}: {
  items: Product[];
  categoryFilters?: { slug: string; name: string }[];
}) {
  const maxPrice = Math.max(20000, ...items.map((p) => p.price));
  const [sort, setSort] = useState("featured");
  const [price, setPrice] = useState<number[]>([maxPrice]);
  const [cats, setCats] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = items.filter((p) => p.price <= price[0]! || p.comingSoon);
    if (cats.length) list = list.filter((p) => cats.includes(p.category));
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [items, price, cats, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const toggleCat = (slug: string) => {
    setPage(1);
    setCats((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside className="min-w-0 space-y-8">
        {categoryFilters && categoryFilters.length > 1 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Category
            </h2>
            <div className="mt-4 space-y-3">
              {categoryFilters.map((c) => (
                <label key={c.slug} className="flex cursor-pointer items-center gap-3 text-sm">
                  <Checkbox
                    checked={cats.includes(c.slug)}
                    onCheckedChange={() => toggleCat(c.slug)}
                    aria-label={c.name}
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>
        )}
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Max price
          </h2>
          <Slider
            className="mt-5"
            min={1000}
            max={maxPrice}
            step={500}
            value={price}
            onValueChange={(v) => {
              setPrice(v);
              setPage(1);
            }}
          />
          <p className="mt-3 text-sm text-muted-foreground">
            Up to {formatINR(price[0] ?? maxPrice)}
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Showing {visible.length} of {filtered.length} products
          </p>
          <Select
            value={sort}
            onValueChange={(v) => {
              setSort(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-52" aria-label="Sort products">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
              <SelectItem value="name-asc">Name: A to Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {visible.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">
            No products match these filters.
          </p>
        ) : (
          <ProductGrid products={visible} columns="sm:grid-cols-2 xl:grid-cols-3" className="mt-6" />
        )}

        {pages > 1 && (
          <nav className="mt-10 flex justify-center gap-2" aria-label="Pagination">
            {Array.from({ length: pages }).map((_, i) => (
              <Button
                key={i}
                variant={current === i + 1 ? "default" : "outline"}
                size="icon"
                className={
                  current === i + 1 ? "min-h-11 min-w-11 bg-gradient-ember" : "min-h-11 min-w-11"
                }
                onClick={() => setPage(i + 1)}
                aria-current={current === i + 1 ? "page" : undefined}
                aria-label={`Page ${i + 1}`}
              >
                {i + 1}
              </Button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
