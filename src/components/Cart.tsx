import type { CartItem } from "../types";

type Props = {
  items: CartItem[];
  onIncrement: (productId: string) => void;
  onRemove: (productId: string) => void;
};

export default function Cart({ items, onIncrement, onRemove }: Props) {
  return (
    <section aria-labelledby="cart-heading">
      <h2 id="cart-heading">Cart</h2>

      <div aria-label="Cart item count">Items: {items.length}</div>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table aria-label="Cart table">
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="right">Price</th>
              <th align="right">Qty</th>
              <th align="right">Line total</th>
              <th align="left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.product.id}>
                <td>{item.product.name}</td>
                <td align="right">${item.product.price.toFixed(2)}</td>
                <td align="right">
                  <span aria-label={`Quantity for ${item.product.name}`}>
                    {item.quantity}
                  </span>
                </td>
                <td align="right">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </td>
                <td>
                  <button
                    type="button"
                    aria-label={`Increment ${item.product.name}`}
                    onClick={() => onIncrement(item.product.id)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.product.name}`}
                    onClick={() => onRemove(item.product.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
