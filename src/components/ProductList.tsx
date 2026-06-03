import type { Product } from "../types";

type Props = {
  products: Product[];
  onAddToCart: (product: Product) => void;
};

export default function ProductList({ products, onAddToCart }: Props) {
  return (
    <section aria-labelledby="products-heading">
      <h2 id="products-heading">Products</h2>
      <ul aria-label="Product list">
        {products.map((p) => (
          <li key={p.id}>
            <span>
              {p.name} — ${p.price.toFixed(2)}
            </span>
            <button
              type="button"
              aria-label={`Add ${p.name} to cart`}
              onClick={() => onAddToCart(p)}
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
