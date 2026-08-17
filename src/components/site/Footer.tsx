import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone, Globe, Download } from "lucide-react";
import logo from "@/assets/mizu-logo-full.png";
import { categories } from "@/data/catalog";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { label: "Shop all", to: "/shop" },
  { label: "About Mizu Ladder", to: "/about" },
  { label: "Dealer enquiry", to: "/dealers" },
  { label: "Contact", to: "/contact" },
];

const support = [
  { label: "Product enquiry", to: "/contact" },
  { label: "Catalogue", to: "/catalogue" },
  { label: "FAQs", to: "/faq" },
  { label: "Privacy policy", to: "/privacy-policy" },
  { label: "Terms & conditions", to: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-steel text-charcoal-foreground">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="inline-flex items-center gap-2 rounded-xl bg-background p-3">
            <img
              src={logo}
              alt="Mizu"
              className="h-16 w-auto"
              width={112}
              height={112}
              loading="lazy"
            />
            <span className="font-display text-2xl font-bold tracking-tight text-foreground">
              Ladder
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm text-charcoal-foreground/70">
            Mizu Ladder designs and supplies premium aluminium, hybrid and railing ladders and iron boards,
            engineered for stability, safety and everyday reliability.
          </p>
          <div className="mt-6 space-y-2 text-sm text-charcoal-foreground/80">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              E-88, Site-4, UPSIDC Industrial Area, Greater Noida, Gautam Budh Nagar, U.P. - 201308
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href="tel:+919891852347" className="hover:text-primary">
                +91 98918 52347
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href="mailto:hello@mizuladder.in" className="hover:text-primary">
                hello@mizuladder.in
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href="https://www.mizuladder.in" className="hover:text-primary">
                www.mizuladder.in
              </a>
            </p>
          </div>
          <div className="mt-6 flex gap-2">
            {[
              { Icon: Facebook, label: "Facebook" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-lg bg-charcoal-foreground/10 transition-colors hover:bg-primary"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Categories</h3>
          <ul className="mt-4 space-y-2 text-sm text-charcoal-foreground/75">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-primary">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-charcoal-foreground/75">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">Support</h3>
          <ul className="mt-4 space-y-2 text-sm text-charcoal-foreground/75">
            {support.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="hover:text-primary">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Catalogue</h3>
          <p className="mt-4 text-sm text-charcoal-foreground/70">
            The complete Mizu Ladder product catalogue — every range, dimension and price in one PDF.
          </p>
          <Button asChild className="mt-4 w-full bg-gradient-ember hover:opacity-90">
            <a href="/downloads/mizu-ladder-catalogue.pdf" download>
              <Download className="size-4" /> Download catalogue
            </a>
          </Button>
          <div className="mt-6 overflow-hidden rounded-lg border border-charcoal-foreground/15">
            <iframe
              title="Mizu Ladder facility location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.44%2C28.45%2C77.56%2C28.51&layer=mapnik"
              className="h-32 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal-foreground/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs text-charcoal-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Mizu Ladder. All rights reserved.</p>
          <p className="flex flex-wrap gap-3">
            <Link to="/privacy-policy" className="hover:text-primary">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms &amp; conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
