import { createFileRoute } from "@tanstack/react-router";
import { ProductBrowser } from "@/components/site/ProductBrowser";
import { Crumbs } from "@/components/site/Crumbs";
import { categories, products } from "@/data/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Ladders & Iron Boards — Mizu Ladder" },
      {
        name: "description",
        content:
          "Browse every Mizu Ladder product: aluminium, kitchen, hybrid and railing ladders plus iron boards. Filter by category and price.",
      },
      { property: "og:title", content: "Shop All Products — Mizu Ladder" },
      {
        property: "og:description",
        content: "The complete Mizu Ladder range with filters, sorting and full specifications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Shop" }]} />
      <h1 className="mt-4 text-4xl">All products</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {products.length} products across {categories.length} ranges, all built to the same
        catalogue specification.
      </p>
      <div className="mt-10">
        <ProductBrowser items={products} categoryFilters={categories} />
      </div>
    </div>
  );
}
