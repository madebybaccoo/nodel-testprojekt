export interface CartItem {
  id: string;
  qty: number;
}

export interface Cart {
  items: CartItem[];
  add(id: string): void;
  clear(): void;
  onChange(fn: () => void): void;
}

const KEY = "kaffeebar-cart";

export function loadCart(): Cart {
  let items: CartItem[] = [];
  try {
    items = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    items = [];
  }
  const listeners: (() => void)[] = [];

  const save = () => {
    localStorage.setItem(KEY, JSON.stringify(items));
    listeners.forEach((fn) => fn());
  };

  return {
    get items() {
      return items;
    },
    add(id) {
      const found = items.find((i) => i.id === id);
      if (found) found.qty++;
      else items.push({ id, qty: 1 });
      save();
    },
    clear() {
      items = [];
      save();
    },
    onChange(fn) {
      listeners.push(fn);
    },
  };
}
