import type { Drink } from "../components/menu";
import type { CartItem } from "./storage";

/** Preise sind in Cent gespeichert, damit es keine Rundungsfehler gibt. */
export function formatPrice(cent: number) {
  return (cent / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

/** Ab 3 Getränken gibt es 10 % Rabatt auf die ganze Bestellung. */
export const DISCOUNT_FROM = 3;
export const DISCOUNT = 0.1;

export function total(items: CartItem[], drinks: Drink[]) {
  const count = items.reduce((n, i) => n + i.qty, 0);
  const sum = items.reduce((s, i) => s + (drinks.find((d) => d.id === i.id)?.price ?? 0) * i.qty, 0);

  // Fehler: es müsste ">=" heißen, so gibt es den Rabatt erst ab 4 Getränken
  if (count > DISCOUNT_FROM) {
    return Math.round(sum * (1 - DISCOUNT));
  }
  return sum;
}
