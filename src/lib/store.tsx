import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product } from "@/data/catalog";

export type CartLine = {
  slug: string;
  name: string;
  image: string;
  price: number;
  qty: number;
};

type StoreState = {
  cart: CartLine[];
  wishlist: string[];
};

const CART_KEY = "mizo-cart";
const WISHLIST_KEY = "mizo-wishlist";

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type StoreContextValue = {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (slug: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>({ cart: [], wishlist: [] });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState({
      cart: readStorage<CartLine[]>(CART_KEY, []),
      wishlist: readStorage<string[]>(WISHLIST_KEY, []),
    });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  }, [state.cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist));
  }, [state.wishlist, hydrated]);

  const addToCart = (product: Product, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((l) => l.slug === product.slug);
      const cart = existing
        ? s.cart.map((l) => (l.slug === product.slug ? { ...l, qty: l.qty + qty } : l))
        : [
            ...s.cart,
            {
              slug: product.slug,
              name: product.name,
              image: product.image,
              price: product.price,
              qty,
            },
          ];
      return { ...s, cart };
    });
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (slug: string) => {
    setState((s) => ({ ...s, cart: s.cart.filter((l) => l.slug !== slug) }));
  };

  const updateQty = (slug: string, qty: number) => {
    setState((s) => ({
      ...s,
      cart:
        qty <= 0
          ? s.cart.filter((l) => l.slug !== slug)
          : s.cart.map((l) => (l.slug === slug ? { ...l, qty } : l)),
    }));
  };

  const clearCart = () => setState((s) => ({ ...s, cart: [] }));

  const toggleWishlist = (product: Product) => {
    setState((s) => {
      const has = s.wishlist.includes(product.slug);
      if (has) {
        toast(`${product.name} removed from wishlist`);
        return { ...s, wishlist: s.wishlist.filter((slug) => slug !== product.slug) };
      }
      toast.success(`${product.name} added to wishlist`);
      return { ...s, wishlist: [...s.wishlist, product.slug] };
    });
  };

  const isWishlisted = (slug: string) => state.wishlist.includes(slug);

  const cartCount = useMemo(() => state.cart.reduce((n, l) => n + l.qty, 0), [state.cart]);
  const cartTotal = useMemo(
    () => state.cart.reduce((n, l) => n + l.qty * l.price, 0),
    [state.cart],
  );

  const value: StoreContextValue = {
    cart: state.cart,
    wishlist: state.wishlist,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}

export async function shareProduct(name: string, url: string) {
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({ title: name, url });
      return;
    } catch {
      // user cancelled or share failed — fall through to clipboard
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard");
  } catch {
    toast.error("Couldn't copy the link — copy it from the address bar");
  }
}
