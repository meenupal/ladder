import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingCart, Trash2, MessageCircle } from "lucide-react";
import { Crumbs } from "@/components/site/Crumbs";
import { formatINR } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [{ title: "Your Cart — Mizu Ladder" }],
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQty } = useStore();

  const whatsappMessage = encodeURIComponent(
    `Hi Mizu Ladder, I'd like to order:\n${cart
      .map((l) => `- ${l.name} x${l.qty} (${formatINR(l.price * l.qty)})`)
      .join("\n")}\n\nTotal: ${formatINR(cartTotal)}`,
  );

  return (
    <div className="section-shell py-10 sm:py-14">
      <Crumbs items={[{ label: "Cart" }]} />
      <h1 className="mt-4 text-3xl sm:text-4xl">Your cart</h1>

      {cart.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-16 text-center">
          <ShoppingCart className="size-10 text-muted-foreground" aria-hidden="true" />
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Button asChild className="bg-gradient-ember hover:opacity-90">
            <Link to="/shop">Browse products</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <ul className="space-y-4 lg:col-span-2">
            {cart.map((line) => (
              <li
                key={line.slug}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
              >
                <img
                  src={line.image}
                  alt=""
                  width={80}
                  height={80}
                  className="size-20 shrink-0 rounded-lg bg-muted object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    to="/product/$slug"
                    params={{ slug: line.slug }}
                    className="font-semibold hover:text-primary"
                  >
                    {line.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{formatINR(line.price)} each</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center rounded-md border border-input">
                      <button
                        type="button"
                        onClick={() => updateQty(line.slug, line.qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex size-9 items-center justify-center font-semibold hover:bg-accent"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(line.slug, line.qty + 1)}
                        aria-label="Increase quantity"
                        className="flex size-9 items-center justify-center font-semibold hover:bg-accent"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(line.slug)}
                      aria-label={`Remove ${line.name} from cart`}
                      className="flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
                <p className="shrink-0 font-bold">{formatINR(line.price * line.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="h-fit rounded-xl border border-border bg-muted/40 p-5">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-semibold text-foreground">{formatINR(cartTotal)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Inclusive of all taxes · Freight quoted separately
            </p>
            <Button asChild size="lg" className="mt-5 w-full bg-gradient-ember hover:opacity-90">
              <a
                href={`https://wa.me/919891852347?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" /> Checkout on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="mt-3 w-full">
              <Link to="/contact">Request a callback instead</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
