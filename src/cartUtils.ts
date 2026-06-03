import type { CartItem, Product } from "./types";

export function addToCart(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((i) => i.product.id === product.id);
  if (!existing) return [...items, { product, quantity: 1 }];
  return items.map((i) =>
    i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
  );
}

export function incrementQuantity(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items.map((i) =>
    i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i,
  );
}

export function removeFromCart(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items.filter((i) => i.product.id !== productId);
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

export function applyDiscountCode(subtotal: number, code: string): number {
  const normalized = code.trim().toUpperCase();
  if (normalized === "ALE20") return roundMoney(subtotal * 0.8);
  return roundMoney(subtotal);
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
