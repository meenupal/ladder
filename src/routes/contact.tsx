import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Mizu Ladder — Sales, Bulk & Dealer Enquiries" },
      {
        name: "description",
        content:
          "Talk to Mizu Ladder about retail orders, bulk institutional supply or dealer enquiries. Call, WhatsApp or send an enquiry to our Greater Noida facility.",
      },
      { property: "og:title", content: "Contact Mizu Ladder" },
      {
        property: "og:description",
        content: "Sales, bulk supply and dealer enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function Field({
  id,
  label,
  type = "text",
  max = 100,
}: {
  id: string;
  label: string;
  type?: string;
  max?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input id={id} type={type} required maxLength={max} className="mt-1.5" />
    </div>
  );
}

function ContactPage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Contact" }]} />
      <h1 className="mt-4 text-4xl">Talk to Mizu Ladder</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Retail orders, institutional supply or a dealer enquiry — pick the form that fits.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <Tabs defaultValue="general">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="bulk">Bulk enquiry</TabsTrigger>
            <TabsTrigger value="dealer">Dealer enquiry</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-6">
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <Field id="g-name" label="Name" />
              <Field id="g-email" label="Email" type="email" max={255} />
              <Field id="g-phone" label="Phone" type="tel" max={15} />
              <Field id="g-city" label="City" max={80} />
              <div className="sm:col-span-2">
                <label htmlFor="g-msg" className="text-sm font-medium">
                  Message
                </label>
                <Textarea id="g-msg" rows={5} maxLength={1000} className="mt-1.5" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-ember hover:opacity-90 sm:col-span-2"
              >
                Send message
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="bulk" className="mt-6">
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <Field id="b-org" label="Organisation" max={120} />
              <Field id="b-name" label="Contact person" />
              <Field id="b-phone" label="Phone" type="tel" max={15} />
              <Field id="b-email" label="Email" type="email" max={255} />
              <div className="sm:col-span-2">
                <label htmlFor="b-req" className="text-sm font-medium">
                  Requirement (products and quantities)
                </label>
                <Textarea id="b-req" rows={5} maxLength={1000} className="mt-1.5" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-ember hover:opacity-90 sm:col-span-2"
              >
                Send bulk enquiry
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="dealer" className="mt-6">
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <Field id="dl-firm" label="Firm name" max={120} />
              <Field id="dl-name" label="Contact name" />
              <Field id="dl-phone" label="Phone" type="tel" max={15} />
              <Field id="dl-terr" label="Territory / city" max={120} />
              <div className="sm:col-span-2">
                <label htmlFor="dl-msg" className="text-sm font-medium">
                  Tell us about your business
                </label>
                <Textarea id="dl-msg" rows={4} maxLength={1000} className="mt-1.5" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-ember hover:opacity-90 sm:col-span-2"
              >
                Send dealer enquiry
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">Reach us</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                E-88, Site-4, UPSIDC Industrial Area, Greater Noida, Gautam Budh Nagar, U.P. -
                201308
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="tel:+919891852347" className="hover:text-primary">
                  +91 98918 52347
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="mailto:hello@mizuladder.in" className="hover:text-primary">
                  hello@mizuladder.in
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href="https://wa.me/919891852347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="Mizu Ladder facility location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.44%2C28.45%2C77.56%2C28.51&layer=mapnik"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
