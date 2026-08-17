import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Gauge,
  Ruler,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  ShoppingCart,
  Check,
} from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { ProductGrid } from "@/components/site/ProductGrid";
import {
  getProduct,
  getCategory,
  productsByCategory,
  formatINR,
  type Product,
} from "@/data/catalog";
import { useStore, shareProduct } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found — Mizu Ladder" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — Mizu Ladder`;
    return {
      meta: [
        { title },
        { name: "description", content: product.shortDescription.slice(0, 158) },
        { property: "og:title", content: title },
        { property: "og:description", content: product.shortDescription.slice(0, 158) },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.shortDescription,
            brand: { "@type": "Brand", name: "Mizu Ladder" },
            ...(!product.comingSoon
              ? {
                  offers: {
                    "@type": "Offer",
                    price: product.price,
                    priceCurrency: "INR",
                    availability: "https://schema.org/InStock",
                  },
                }
              : {}),
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const category = getCategory(product.category);
  const related = productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.slug);

  return (
    <div className="section-shell py-8 sm:py-12">
      <Crumbs
        items={[
          { label: "Shop", to: "/shop" },
          ...(category
            ? [{ label: category.name, to: "/category/$slug", params: { slug: category.slug } }]
            : []),
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <div
            className="overflow-hidden rounded-xl border border-border bg-muted"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <img
              src={product.gallery[active]}
              alt={`${product.name} — view ${active + 1}`}
              width={1200}
              height={1200}
              className={cn(
                "aspect-square w-full object-contain p-6 transition-transform duration-500",
                zoom && "scale-125",
              )}
            />
          </div>
          {product.gallery.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {product.gallery.map((g, i) => (
                <button
                  key={g + i}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === active}
                  className={cn(
                    "size-20 overflow-hidden rounded-lg border-2 bg-muted transition-colors",
                    i === active ? "border-primary" : "border-border hover:border-primary/50",
                  )}
                >
                  <img
                    src={g}
                    alt=""
                    loading="lazy"
                    width={160}
                    height={160}
                    className="size-full object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {product.badges.map((b) => (
              <Badge key={b} variant="secondary">
                {b}
              </Badge>
            ))}
          </div>
          <h1 className="mt-3 text-3xl sm:text-4xl">{product.name}</h1>

          <p className="mt-5 text-muted-foreground">{product.shortDescription}</p>

          <div className="mt-6 rounded-xl border border-border bg-muted/40 p-5">
            {!product.comingSoon ? (
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold">{formatINR(product.price)}</span>
              </div>
            ) : (
              <p className="text-xl font-bold text-primary">Coming soon — register your interest</p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">M.R.P. inclusive of all taxes</p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <div className="flex items-center gap-3">
                {!product.comingSoon && (
                  <div className="flex shrink-0 items-center rounded-md border border-input">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex size-11 items-center justify-center text-lg font-semibold hover:bg-accent"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold" aria-live="polite">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="flex size-11 items-center justify-center text-lg font-semibold hover:bg-accent"
                    >
                      +
                    </button>
                  </div>
                )}
                <Button
                  size="lg"
                  disabled={product.comingSoon}
                  onClick={() => addToCart(product, qty)}
                  className="flex-1 bg-gradient-ember shadow-ember hover:opacity-90 disabled:opacity-50 sm:flex-initial"
                >
                  <ShoppingCart className="size-4" />{" "}
                  {product.comingSoon ? "Coming soon" : "Add to cart"}
                </Button>
              </div>
              <div className="flex gap-3">
                <Button
                  size="lg"
                  variant="outline"
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wishlisted}
                  onClick={() => toggleWishlist(product)}
                  className="min-h-11 min-w-11 flex-1 sm:flex-initial"
                >
                  <Heart className={cn("size-4", wishlisted && "fill-primary text-primary")} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  aria-label="Share this product"
                  onClick={() => shareProduct(product.name, window.location.href)}
                  className="min-h-11 min-w-11 flex-1 sm:flex-initial"
                >
                  <Share2 className="size-4" />
                </Button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="outline" className="flex-1">
                <a href="https://wa.me/919891852347" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="flex-1">
                <a href="tel:+919891852347">
                  <Phone className="size-4" /> Call us
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { Icon: ShieldCheck, t: "EN 131 design standard" },
              { Icon: Gauge, t: "400kg static load tested" },
              { Icon: Ruler, t: "Full dimensions published" },
            ].map(({ Icon, t }) => (
              <div
                key={t}
                className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm"
              >
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Tabs defaultValue="features" className="mt-16">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="features">Features</TabsTrigger>
          {product.specs.length > 0 && <TabsTrigger value="specs">Specifications</TabsTrigger>}
          <TabsTrigger value="apps">Applications</TabsTrigger>
          <TabsTrigger value="enquiry">Enquiry</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="mt-6 max-w-3xl">
          <ul className="space-y-3">
            {product.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-muted-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </TabsContent>

        {product.specs.length > 0 && (
          <TabsContent value="specs" className="mt-6 max-w-3xl">
            <dl className="divide-y divide-border rounded-xl border border-border">
              {product.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-1 gap-1 p-4 text-sm sm:grid-cols-2 sm:gap-4 sm:items-baseline">
                  <dt className="font-medium">{s.label}</dt>
                  <dd className="text-muted-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
          </TabsContent>
        )}

        <TabsContent value="apps" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.applications.map((a) => (
              <div
                key={a}
                className="rounded-xl border border-border bg-muted/40 p-5 text-sm font-semibold"
              >
                {a}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="enquiry" className="mt-6 max-w-2xl">
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="p-name" className="text-sm font-medium">
                Name
              </label>
              <Input id="p-name" required maxLength={100} className="mt-1.5" />
            </div>
            <div>
              <label htmlFor="p-phone" className="text-sm font-medium">
                Phone
              </label>
              <Input id="p-phone" type="tel" required maxLength={15} className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-qty" className="text-sm font-medium">
                Quantity required
              </label>
              <Input id="p-qty" type="number" min={1} className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="p-msg" className="text-sm font-medium">
                Message
              </label>
              <Textarea id="p-msg" rows={4} maxLength={1000} className="mt-1.5" />
            </div>
            <Button
              type="submit"
              size="lg"
              className="bg-gradient-ember hover:opacity-90 sm:col-span-2"
            >
              Send enquiry
            </Button>
          </form>
        </TabsContent>
      </Tabs>

      {related.length > 0 && (
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl">Related products</h2>
            {category && (
              <Link
                to="/category/$slug"
                params={{ slug: category.slug }}
                className="text-sm font-semibold text-primary hover:underline"
              >
                View {category.name}
              </Link>
            )}
          </div>
          <ProductGrid products={related} columns="sm:grid-cols-2 lg:grid-cols-4" className="mt-6" />
        </section>
      )}
    </div>
  );
}
