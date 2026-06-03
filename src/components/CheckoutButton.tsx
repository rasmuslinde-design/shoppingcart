type Props = {
  disabled: boolean;
  onCheckout?: () => void;
};

export default function CheckoutButton({ disabled, onCheckout }: Props) {
  return (
    <button type="button" disabled={disabled} onClick={onCheckout}>
      Checkout
    </button>
  );
}
