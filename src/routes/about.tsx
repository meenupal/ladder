import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Target, Eye, Award } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import heroLifestyle from "@/assets/hero-lifestyle.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Mizu Ladder — Premium Ladders & Access Solutions" },
      {
        name: "description",
        content:
          "Mizu Ladder specialises in premium aluminium and hybrid ladders, manufactured in Greater Noida and tested to the EN 131 design standard.",
      },
      { property: "og:title", content: "About Mizu Ladder" },
      {
        property: "og:description",
        content: "Mizu Ladder specialises exclusively in premium aluminium and hybrid ladders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    Icon: ShieldCheck,
    title: "About Us",
    body: "At Mizu Ladder, we don't just sell ladders — we provide the tools for you to reach your goals safely and efficiently. Our company was born from a simple yet crucial realisation: the need for reliable, lightweight and durable access solutions in homes and workplaces. We saw a gap in the market for ladders that blended uncompromising strength with user-friendly design. This vision led us to specialise in premium aluminium and hybrid ladders, harnessing aluminium's unique properties of high strength-to-weight ratio and natural resistance to corrosion.",
  },
  {
    Icon: Target,
    title: "Mission",
    body: "To be a trusted provider of safe, durable and innovative ladders, empowering our customers to work confidently and reach their highest potential.",
  },
  {
    Icon: Eye,
    title: "Vision",
    body: "Our vision is simple yet profound: to set a genuine benchmark for safety and innovation in access equipment. We aim to be recognised for redefining user confidence at height — where every task requiring elevation is performed with stability, comfort and peace of mind.",
  },
  {
    Icon: Award,
    title: "Quality Standards",
    body: "Quality is the foundation upon which every Mizu Ladder ladder is built. We operate under a multi-point quality assurance system to ensure every product that leaves our facility meets high standards of structural integrity and performance. Our ladders are designed to meet or exceed stringent national and international safety standards, including EN 131, and are tested for stability, load bearing and life cycle durability.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-charcoal">
        <img
          src={heroLifestyle}
          alt=""
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="relative section-shell py-20">
          <span className="eyebrow text-primary-soft">Our story</span>
          <h1 className="mt-3 max-w-3xl text-4xl text-charcoal-foreground sm:text-5xl">
            Reliability is our heritage. Quality is our tradition.
          </h1>
        </div>
      </section>

      <div className="section-shell py-8">
        <Crumbs items={[{ label: "About" }]} />
      </div>

      <section className="section-shell grid gap-8 pb-16 sm:grid-cols-2">
        {pillars.map(({ Icon, title, body }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-6">
            <div className="inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>

      <section className="section-shell pb-16">
        <div className="rounded-xl border border-border bg-muted/40 p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Manufactured in India</h2>
          <p className="mt-2 text-muted-foreground">
            Mizu Ladder products are manufactured at our facility at E-88, Site-4, UPSIDC Industrial Area,
            Greater Noida, Gautam Budh Nagar, U.P. - 201308.
          </p>
        </div>
      </section>
    </div>
  );
}
