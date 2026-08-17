import { createFileRoute } from "@tanstack/react-router";
import { Crumbs } from "@/components/site/Crumbs";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mizu Ladder" },
      { name: "description", content: "How Mizu Ladder collects, uses and protects your information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="mt-4 text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: January 2026</p>

      <div className="mt-8 max-w-3xl space-y-6 text-muted-foreground">
        <p>
          This Privacy Policy explains how Mizu Ladder ("we", "us", "our") collects, uses and protects
          information when you visit this website or contact us about our products.
        </p>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Information we collect</h2>
          <p className="mt-2">
            When you use our contact, dealer or product enquiry forms, we may collect your name,
            email address, phone number and any message details you provide. Basic browsing
            information may be collected automatically to help us improve the site.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">How we use information</h2>
          <p className="mt-2">
            We use the information you provide to respond to enquiries and improve our products and
            website. We do not sell your personal information to third parties.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Cart &amp; wishlist data</h2>
          <p className="mt-2">
            Items you add to your cart or wishlist on this site are stored locally in your browser
            and are not transmitted to us unless you submit them through an enquiry form.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground">Contact</h2>
          <p className="mt-2">
            If you have questions about this policy, contact us at{" "}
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
