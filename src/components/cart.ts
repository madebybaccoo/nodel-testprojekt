import type { Cart } from "../lib/storage";
import { drinks } from "./menu";
import { formatPrice, total } from "../lib/price";

// TODO: Menge pro Getränk mit + / - ändern können
// TODO: Leerer Warenkorb braucht einen freundlichen Hinweis statt einer leeren Liste

export function renderCart(el: HTMLElement, cart: Cart) {
  const draw = () => {
    const lines = cart.items.map((item) => {
      const drink = drinks.find((d) => d.id === item.id);
      if (!drink) return "";
      return `<li>${item.qty}× ${drink.name} <b>${formatPrice(drink.price * item.qty)}</b></li>`;
    });

    el.innerHTML = `
      <h2>Warenkorb</h2>
      <ul class="cart">${lines.join("")}</ul>
      <p class="sum">Summe: <b>${formatPrice(total(cart.items, drinks))}</b></p>
    `;
  };

  cart.onChange(draw);
  draw();
}
