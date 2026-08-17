import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/catalog";

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      { title: "Mizu Ladder Product Catalogue — View & Download" },
      {
        name: "description",
        content:
          "Download the complete Mizu Ladder product catalogue: every ladder range, dimension and price in one PDF.",
      },
      { property: "og:title", content: "Mizu Ladder Product Catalogue" },
      {
        property: "og:description",
        content: "Every Mizu Ladder SKU with dimensions and pricing in a single PDF download.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Catalogue" }]} />
      <div className="mx-auto mt-10 max-w-2xl">
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-lift sm:p-12">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FileText className="size-8" />
          </div>
          <span className="eyebrow mt-6 inline-block">Product catalogue</span>
          <h1 className="mt-3 text-3xl sm:text-4xl">The complete Mizu Ladder range, in one PDF</h1>
          <p className="mt-4 text-muted-foreground">
            Dimensions, load ratings, step counts and pricing for every SKU across the range —
            download the full catalogue below.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
            {categories.map((c) => (
              <li key={c.slug} className="rounded-full border border-border px-3 py-1">
                {c.name}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-ember shadow-ember hover:opacity-90"
            >
              <a href="/downloads/mizu-ladder-catalogue.pdf" download>
                <Download className="size-4" /> Download catalogue (PDF)
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/downloads/mizu-ladder-catalogue.pdf" target="_blank" rel="noopener noreferrer">
                Open full PDF
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
