import { createFileRoute, Link } from "@tanstack/react-router";
import { Crumbs } from "@/components/site/Crumbs";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQs — Mizu Ladder" },
      {
        name: "description",
        content: "Frequently asked questions about Mizu Ladder ladders, iron boards and ordering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "How much weight can a Mizu Ladder ladder hold?",
    a: "Every Mizu Ladder aluminium, hybrid and railing ladder is tested upto 400kg weight loaded in static condition, as published in our current catalogue.",
  },
  {
    q: "What's the difference between the Pluto and Magnum series?",
    a: "Both are extruded-aluminium ladders built to the same feature set and load rating. Pluto uses a natural aluminium finish; Magnum uses a matte black finish.",
  },
  {
    q: "Are Mizu Ladder ladders suitable for kitchen use?",
    a: "Yes — our Kitchen Ladders range (Mini Pluto and Mini Magnum) is a compact 3-step ladder designed for kitchens, pantries and bookshelves, sized for ladies and kids to use.",
  },
  {
    q: "What does 'Hybrid' mean in the Hybrid Ladders range?",
    a: "Hybrid Ladders use a heavy-duty steel frame with a rust-proof finish — available in PVC Coated or Powder Coated options.",
  },
  {
    q: "Do your ladders meet safety standards?",
    a: "Our ladders are designed to meet or exceed the EN 131 safety standard and go through a multi-point quality assurance process.",
  },
  {
    q: "How do I choose the right ladder height?",
    a: "Check the ladder height and platform height listed on each product page against the height you need to reach, or contact us for guidance.",
  },
  {
    q: "Can I place a bulk or dealer order?",
    a: "Yes — use the Bulk enquiry or Dealer enquiry forms on our Contact and Dealers pages and our team will get back to you.",
  },
  {
    q: "Do prices include tax?",
    a: "All prices shown are M.R.P. inclusive of applicable taxes, as listed in our current catalogue.",
  },
];

function FaqPage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "FAQs" }]} />
      <h1 className="mt-4 text-4xl">Frequently asked questions</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Answers to common questions about Mizu Ladder products, sizing and ordering.
      </p>

      <div className="mt-10 max-w-3xl">
        <Accordion type="single" collapsible>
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

      <div className="mt-14 max-w-2xl rounded-xl border border-border bg-card p-8">
        <SectionHeading eyebrow="Still have questions?" title="Talk to our team" />
        <div className="mt-6">
          <Button asChild size="lg" className="bg-gradient-ember hover:opacity-90">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
