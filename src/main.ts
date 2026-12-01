import "./styles/main.css";
import { renderMenu } from "./components/menu";
import { renderCart } from "./components/cart";
import { renderOrderButton } from "./components/order-button";
import { loadCart } from "./lib/storage";

const app = document.querySelector<HTMLDivElement>("#app")!;

const cart = loadCart();

app.innerHTML = `
  <header class="top">
    <img src="/logo.svg" alt="" width="40" height="40" />
    <h1>Kaffeebar</h1>
  </header>
  <main class="layout">
    <section id="menu"></section>
    <aside id="cart"></aside>
  </main>
`;

renderMenu(document.querySelector("#menu")!, cart);
renderCart(document.querySelector("#cart")!, cart);
renderOrderButton(document.querySelector("#cart")!, cart);
