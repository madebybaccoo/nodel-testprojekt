import { describe, expect, it } from "vitest";
import { formatPrice, total } from "../src/lib/price";
import { drinks } from "../src/components/menu";

describe("formatPrice", () => {
  it("zeigt Cent als Euro", () => {
    expect(formatPrice(340)).toBe("3,40 €");
  });
});

describe("total", () => {
  it("rechnet ohne Rabatt bei 2 Getränken", () => {
    expect(total([{ id: "espresso", qty: 2 }], drinks)).toBe(440);
  });

  // Schlägt fehl, solange der Rabatt-Fehler in price.ts nicht behoben ist
  it("gibt ab 3 Getränken 10 % Rabatt", () => {
    expect(total([{ id: "espresso", qty: 3 }], drinks)).toBe(594);
  });
});
