import { useMemo, useState } from "react";
import "./App.css";
import Cart from "./components/Cart";
import CheckoutButton from "./components/CheckoutButton";
import DiscountForm from "./components/DiscountForm";
import ProductList from "./components/ProductList";
import {
  addToCart,
  applyDiscountCode,
  calculateSubtotal,
  incrementQuantity,
  removeFromCart,
} from "./cartUtils";
import type { CartItem, Product } from "./types";

const PRODUCTS: Product[] = [
  { id: "apple", name: "Apple", price: 1.5 },
  { id: "bread", name: "Bread", price: 2.2 },
  { id: "milk", name: "Milk", price: 1.99 },
];

export default function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [code, setCode] = useState("");

  const subtotal = useMemo(() => calculateSubtotal(items), [items]);
  const total = useMemo(
    () => applyDiscountCode(subtotal, code),
    [subtotal, code],
  );

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>Smart Shopping Cart</h1>

      <div style={{ display: "grid", gap: 16 }}>
        <ProductList
          products={PRODUCTS}
          onAddToCart={(product) =>
            setItems((prev) => addToCart(prev, product))
          }
        />

        <Cart
          items={items}
          onIncrement={(productId) =>
            setItems((prev) => incrementQuantity(prev, productId))
          }
          onRemove={(productId) =>
            setItems((prev) => removeFromCart(prev, productId))
          }
        />

        <DiscountForm code={code} onChange={setCode} />

        <section aria-label="Totals">
          <div aria-label="Subtotal">Subtotal: ${subtotal.toFixed(2)}</div>
          <div aria-label="Total">Total: ${total.toFixed(2)}</div>
        </section>

        <CheckoutButton disabled={items.length === 0} />
      </div>
    </main>
  );
}
