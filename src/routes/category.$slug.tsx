import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductBrowser } from "@/components/site/ProductBrowser";
import { Crumbs } from "@/components/site/Crumbs";
import { getCategory, productsByCategory } from "@/data/catalog";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Category not found — Mizu Ladder" }, { name: "robots", content: "noindex" }],
      };
    }
    const { category } = loaderData;
    const title = `${category.name} — Mizu Ladder`;
    return {
      meta: [
        { title },
        { name: "description", content: category.description.slice(0, 158) },
        { property: "og:title", content: title },
        { property: "og:description", content: category.description.slice(0, 158) },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const items = productsByCategory(category.slug);

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-charcoal">
        <img
          src={category.banner}
          alt=""
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-70"
        />
        <div className="relative section-shell py-16 sm:py-20">
          <span className="eyebrow text-primary-soft">{category.tagline}</span>
          <h1 className="mt-3 max-w-2xl text-4xl text-charcoal-foreground sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-charcoal-foreground/80">{category.description}</p>
        </div>
      </section>

      <div className="section-shell py-8">
        <Crumbs items={[{ label: "Shop", to: "/shop" }, { label: category.name }]} />
      </div>

      <div className="section-shell pb-16">
        {items.length > 0 ? (
          <ProductBrowser items={items} />
        ) : (
          <p className="py-10 text-center text-muted-foreground">
            No products listed in this category yet.
          </p>
        )}
      </div>

      <section className="border-t border-border bg-muted/40 py-14">
        <div className="section-shell max-w-3xl">
          <h2 className="text-2xl">Choosing the right {category.name.toLowerCase()}</h2>
          <p className="mt-4 text-muted-foreground">
            Start with the working height you actually need — check the ladder height and platform
            height listed on each product page against your ceiling or shelf height.
          </p>
          <p className="mt-4 text-muted-foreground">
            Every Mizu Ladder {category.name.toLowerCase().replace(/s$/, "")} in this range ships with
            anti-skid treads and anti-slip foot covers. Full dimensions and catalogue numbers for
            this range are listed in the downloadable catalogue.
          </p>
        </div>
      </section>
    </div>
  );
}
