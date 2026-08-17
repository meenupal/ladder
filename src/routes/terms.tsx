import { createFileRoute } from "@tanstack/react-router";
import { Crumbs } from "@/components/site/Crumbs";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Mizu Ladder" },
      { name: "description", content: "Terms and conditions for using the Mizu Ladder website." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Terms & Conditions" }]} />
      <h1 className="mt-4 text-4xl">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: January 2026</p>

      <div className="mt-8 max-w-3xl space-y-6 text-muted-foreground">
        <p>By using this website, you agree to the following terms.</p>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Product information</h2>
          <p className="mt-2">
            Product names, specifications, dimensions and prices on this site are drawn from our
            current product catalogue and are subject to change without prior notice. Please confirm
            current pricing and availability with our team before ordering.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Pricing</h2>
          <p className="mt-2">
            Prices shown are M.R.P. inclusive of applicable taxes unless stated otherwise. This
            website is enquiry-based — the cart and WhatsApp checkout send an order enquiry and do
            not constitute a confirmed payment transaction.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Intellectual property</h2>
          <p className="mt-2">
            The Mizu Ladder name, logo and product imagery on this site are the property of Mizu Ladder and may
            not be reproduced without permission.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            For questions about these terms, contact us at{" "}
            <a href="mailto:hello@mizuladder.in" className="text-primary hover:underline">
              hello@mizuladder.in
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
