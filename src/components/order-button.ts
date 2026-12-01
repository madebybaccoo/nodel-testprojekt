import type { Cart } from "../lib/storage";

export function renderOrderButton(el: HTMLElement, cart: Cart) {
  const btn = document.createElement("button");
  btn.className = "order";
  btn.textContent = "Bestellen";

  btn.addEventListener("click", () => {
    if (cart.items.length === 0) {
      alert("Dein Warenkorb ist leer.");
      return;
    }
    // Noch kein Backend: Bestellung wird nur angezeigt
    alert("Danke! Deine Bestellung ist eingegangen.");
    cart.clear();
  });

  el.appendChild(btn);
}
