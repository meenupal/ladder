import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  Wrench,
  Factory,
  Building2,
  Home,
  Hammer,
  Hotel,
  Warehouse,
  Download,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { HeroSlider } from "@/components/site/HeroSlider";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProductGrid } from "@/components/site/ProductGrid";
import { categories, products } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import catalogueRailingImg from "@/assets/ladders/rail-7step-a.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mizu Ladder — Aluminium, Kitchen, Hybrid & Railing Ladders" },
      {
        name: "description",
        content:
          "Shop Mizu Ladder aluminium, kitchen, hybrid and railing ladders plus iron boards. Every ladder tested upto 400kg static load and built to the EN 131 design standard.",
      },
      { property: "og:title", content: "Mizu Ladder — Built for the Confident Climb" },
      {
        property: "og:description",
        content:
          "Premium ladders and home utility products from Mizu Ladder, straight from our current product catalogue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const trust = [
  {
    Icon: ShieldCheck,
    title: "EN 131 design standard",
    body: "Every frame designed to this safety standard",
  },
  { Icon: Wrench, title: "Load tested to 400kg", body: "Every ladder tested in static condition" },
  { Icon: Factory, title: "Made in India", body: "Manufactured at our Greater Noida facility" },
];

const industries = [
  { Icon: Home, label: "Residential" },
  { Icon: Building2, label: "Commercial" },
  { Icon: Hammer, label: "Construction" },
  { Icon: Warehouse, label: "Warehousing" },
  { Icon: Factory, label: "Facilities" },
  { Icon: Hotel, label: "Hospitality" },
];

const reasons = [
  {
    title: "Double-strength riveted joints",
    body: "Every hinge and joint uses double strength riveted fabrication rather than a single rivet, so the fold stays tight over time.",
  },
  {
    title: "Anti-skid, everywhere it counts",
    body: "Wide aluminium anti-skid treads and anti-slip wide foot covers on every ladder in the range, not just the flagship models.",
  },
  {
    title: "Extruded aluminium fabrication",
    body: "Heavy duty extruded aluminium with additional gasket bracing on our aluminium and railing ranges for a rigid climb.",
  },
  {
    title: "One catalogue, every dimension",
    body: "Ladder height, platform height and catalogue number are published for every SKU — no guessing which size fits your ceiling.",
  },
];

const faqs = [
  {
    q: "What load capacity do Mizu Ladder ladders carry?",
    a: "Every Mizu Ladder aluminium, hybrid and railing ladder is tested upto 400kg weight loaded in static condition, as published in our current catalogue.",
  },
  {
    q: "What's the difference between the Pluto and Magnum series?",
    a: "Both are extruded-aluminium ladders built to the same feature set and load rating. Pluto uses a natural aluminium finish; Magnum uses a matte black finish. Choose whichever suits your space.",
  },
  {
    q: "Are Mizu Ladder ladders suitable for kitchen use?",
    a: "Yes — our Kitchen Ladders range (Mini Pluto and Mini Magnum) is a compact 3-step ladder designed for kitchens, pantries and bookshelves, sized for ladies and kids to use.",
  },
  {
    q: "What does 'Hybrid' mean in the Hybrid Ladders range?",
    a: "Hybrid Ladders use a heavy-duty steel frame with a rust-proof finish — available in PVC Coated or Powder Coated options — combining steel strength with a protective coating.",
  },
  {
    q: "How do I become a Mizu Ladder dealer?",
    a: "Submit the dealer enquiry form with your business details and territory. Our team will respond with pricing and stocking information.",
  },
  {
    q: "Do you supply bulk orders for institutions?",
    a: "Yes — use the bulk enquiry form on our Contact page with your required products and quantities, and our team will get back to you.",
  },
];

function HomePage() {
  const featured = products.filter((p) => !p.comingSoon).slice(0, 8);

  return (
    <>
      <HeroSlider />

      <section className="border-b border-border bg-muted/50">
        <div className="section-shell grid gap-6 py-8 sm:grid-cols-3">
          {trust.map(({ Icon, title, body }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-muted-foreground">{body}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Shop by category"
          title="Every range, one standard of build"
          description="From a 3-step kitchen ladder to a 10-step railing ladder — every Mizu Ladder product is tested to the same load protocol."
          action={
            <Button asChild variant="outline">
              <Link to="/shop">
                View all products <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                width={800}
                height={800}
                className="aspect-[4/3] w-full bg-muted object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-4">
                <h3 className="text-base font-semibold group-hover:text-primary">{c.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="The range"
            title="Featured products"
            description="A closer look at products across the Mizu Ladder range."
          />
          <ProductGrid products={featured} columns="sm:grid-cols-2 lg:grid-cols-4" className="mt-8" />
        </div>
      </section>

      <section className="section-shell grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
          <img
            src={catalogueRailingImg}
            alt="A Mizu Ladder railing ladder from the current product range"
            loading="lazy"
            width={1400}
            height={1400}
            className="aspect-square w-full object-contain p-6"
          />
        </div>
        <div className="rounded-xl border border-border bg-card p-8">
          <span className="eyebrow">Product catalogue</span>
          <h2 className="mt-3 text-3xl">The full Mizu Ladder range in one PDF</h2>
          <p className="mt-3 text-muted-foreground">
            Every SKU with dimensions, load ratings and pricing — straight from our current
            catalogue.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gradient-ember shadow-ember hover:opacity-90">
              <Link to="/catalogue">
                <Download className="size-4" /> View catalogue
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Request a printed copy</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-steel py-16 text-charcoal-foreground sm:py-20">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-primary-soft">Where Mizu Ladder works</span>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Built for daily use, wherever height gets in the way
            </h2>
            <p className="mt-3 text-charcoal-foreground/70">
              Mizu Ladder ladders and iron boards are designed for everyday use across homes, offices and
              facilities.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {industries.map(({ Icon, label }) => (
              <div
                key={label}
                className="rounded-xl border border-charcoal-foreground/10 bg-charcoal-foreground/5 p-5 text-center transition-colors hover:border-primary/60"
              >
                <Icon className="mx-auto size-7 text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Why Mizu Ladder"
          title="We build the boring parts properly"
          description="A ladder fails at one joint. So every joint gets the same attention, on every SKU."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title}>
              <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold">{r.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="FAQs" title="Answers before you ask" />
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="rounded-xl border border-border bg-card p-8 shadow-lift">
            <span className="eyebrow">Find the right product</span>
            <h2 className="mt-3 text-2xl">Not sure which ladder fits?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us the height you need to reach and what you'll use it for — our team will point
              you to the right range.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-ember shadow-ember hover:opacity-90">
                <Link to="/contact">Contact us</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/shop">Browse the shop</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
