import { MessageCircle, Phone } from "lucide-react";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/919891852347"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mizu Ladder on WhatsApp"
        className="inline-flex size-12 items-center justify-center rounded-full bg-[oklch(0.72_0.17_150)] text-white shadow-lift transition-transform hover:scale-105"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
      </a>
      <a
        href="tel:+919891852347"
        aria-label="Call Mizu Ladder sales"
        className="inline-flex size-12 items-center justify-center rounded-full bg-gradient-ember text-primary-foreground shadow-ember transition-transform hover:scale-105"
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}
