import type { Cart } from "../lib/storage";
import { formatPrice } from "../lib/price";

export interface Drink {
  id: string;
  name: string;
  price: number; // in Cent
  size: "klein" | "groß";
}

export const drinks: Drink[] = [
  { id: "espresso", name: "Espresso", price: 220, size: "klein" },
  { id: "cappuccino", name: "Cappuccino", price: 340, size: "groß" },
  { id: "flat-white", name: "Flat White", price: 380, size: "groß" },
  { id: "chai", name: "Chai Latte", price: 360, size: "groß" },
  { id: "kakao", name: "Heiße Schokolade", price: 320, size: "groß" },
];

export function renderMenu(el: HTMLElement, cart: Cart) {
  el.innerHTML = `
    <h2>Getränke</h2>
    <ul class="menu">
      ${drinks
        .map(
          (d) => `
        <li>
          <span>${d.name} <small>${d.size}</small></span>
          <button data-id="${d.id}">${formatPrice(d.price)}</button>
        </li>`,
        )
        .join("")}
    </ul>
  `;

  el.querySelectorAll<HTMLButtonElement>("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.add(btn.dataset.id!);
    });
  });
}
