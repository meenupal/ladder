import { createFileRoute } from "@tanstack/react-router";
import { BadgePercent, MapPinned, PackageCheck, LineChart } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroLifestyle from "@/assets/hero-lifestyle.jpg";

export const Route = createFileRoute("/dealers")({
  head: () => ({
    meta: [
      { title: "Dealer & Bulk Enquiry — Mizu Ladder" },
      {
        name: "description",
        content:
          "Interested in stocking Mizu Ladder ladders and iron boards, or buying in bulk for a project? Send your details and our team will get in touch.",
      },
      { property: "og:title", content: "Mizu Ladder Dealer & Bulk Enquiry" },
      {
        property: "og:description",
        content: "Get in touch about stocking Mizu Ladder products or bulk orders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DealersPage,
});

const benefits = [
  {
    Icon: BadgePercent,
    title: "Dealer pricing",
    body: "Get in touch and our team will share current dealer pricing for your territory.",
  },
  {
    Icon: MapPinned,
    title: "Local stocking",
    body: "Tell us your city or district and we'll confirm what we can support in your area.",
  },
  {
    Icon: PackageCheck,
    title: "New product updates",
    body: "Dealers are kept informed as new ranges — like our upcoming steel ladder and cloth stand — become available.",
  },
  {
    Icon: LineChart,
    title: "Direct support",
    body: "A single point of contact for orders, availability and product questions.",
  },
];

function DealersPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-charcoal">
        <img
          src={heroLifestyle}
          alt=""
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-35"
        />
        <div className="relative section-shell py-16 lg:py-20">
          <span className="eyebrow text-primary-soft">Dealer &amp; bulk enquiry</span>
          <h1 className="mt-3 max-w-xl text-4xl text-charcoal-foreground sm:text-5xl">
            Stock Mizu Ladder in your store
          </h1>
          <p className="mt-4 max-w-lg text-charcoal-foreground/75">
            Send us your details below and our team will get back to you with pricing, availability
            and next steps.
          </p>
        </div>
      </section>

      <div className="section-shell py-8">
        <Crumbs items={[{ label: "Dealers" }]} />
      </div>

      <section className="section-shell pb-16">
        <SectionHeading eyebrow="Why partner with Mizu Ladder" title="What to expect as a dealer" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ Icon, title, body }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="section-shell max-w-2xl">
          <SectionHeading eyebrow="Get in touch" title="Dealer enquiry form" />
          <div className="mt-8 rounded-xl border border-border bg-card p-8 shadow-lift">
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="d-name" className="text-sm font-medium">
                  Full name
                </label>
                <Input id="d-name" required maxLength={100} className="mt-1.5" />
              </div>
              <div>
                <label htmlFor="d-firm" className="text-sm font-medium">
                  Firm name
                </label>
                <Input id="d-firm" required maxLength={120} className="mt-1.5" />
              </div>
              <div>
                <label htmlFor="d-phone" className="text-sm font-medium">
                  Phone
                </label>
                <Input id="d-phone" type="tel" required maxLength={15} className="mt-1.5" />
              </div>
              <div>
                <label htmlFor="d-city" className="text-sm font-medium">
                  City
                </label>
                <Input id="d-city" required maxLength={80} className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="d-msg" className="text-sm font-medium">
                  Which ranges interest you?
                </label>
                <Textarea id="d-msg" rows={3} maxLength={1000} className="mt-1.5" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-ember shadow-ember hover:opacity-90 sm:col-span-2"
              >
                Submit enquiry
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
