import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function getCartRows() {
  const table = screen.queryByRole("table", { name: /cart table/i });
  if (!table) return [];
  return within(table).getAllByRole("row").slice(1); // skip header row
}

describe("Smart Shopping Cart", () => {
  it("Test 1: Adding a product to the cart increases the cart item count.", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByLabelText(/cart item count/i)).toHaveTextContent(
      "Items: 0",
    );

    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );

    expect(screen.getByLabelText(/cart item count/i)).toHaveTextContent(
      "Items: 1",
    );
  });

  it("Test 2: Clicking the increment button increases the quantity of that specific item, instead of adding a duplicate row.", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );

    expect(getCartRows()).toHaveLength(1);
    expect(screen.getByLabelText(/quantity for apple/i)).toHaveTextContent("1");

    await user.click(screen.getByRole("button", { name: /increment apple/i }));

    expect(getCartRows()).toHaveLength(1);
    expect(screen.getByLabelText(/quantity for apple/i)).toHaveTextContent("2");
  });

  it("Test 3: Removing an item completely deletes it from the cart array/UI.", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );
    expect(getCartRows()).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: /remove apple/i }));

    expect(getCartRows()).toHaveLength(0);
    expect(screen.getByLabelText(/cart item count/i)).toHaveTextContent(
      "Items: 0",
    );
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it("Test 4: The system correctly calculates the total price based on item prices and quantities.", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Apple $1.50 x2, Bread $2.20 x1 => subtotal/total $5.20
    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );
    await user.click(screen.getByRole("button", { name: /increment apple/i }));

    await user.click(
      screen.getByRole("button", { name: /add bread to cart/i }),
    );

    expect(screen.getByLabelText("Subtotal")).toHaveTextContent(
      "Subtotal: $5.20",
    );
    expect(screen.getByLabelText("Total")).toHaveTextContent("Total: $5.20");
  });

  it('Test 5: Entering the coupon code "ALE20" successfully applies a 20% discount to the total price.', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Apple $1.50 x2 => $3.00 subtotal, discounted => $2.40
    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );
    await user.click(screen.getByRole("button", { name: /increment apple/i }));

    await user.type(screen.getByLabelText(/coupon code/i), "ALE20");

    expect(screen.getByLabelText("Subtotal")).toHaveTextContent(
      "Subtotal: $3.00",
    );
    expect(screen.getByLabelText("Total")).toHaveTextContent("Total: $2.40");
  });

  it('Test 6: The "Checkout" button is disabled when the cart is empty, and enabled when it contains items.', async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkout = screen.getByRole("button", { name: /checkout/i });
    expect(checkout).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: /add apple to cart/i }),
    );

    expect(checkout).toBeEnabled();
  });
});
