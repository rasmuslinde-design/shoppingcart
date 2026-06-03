type Props = {
  code: string;
  onChange: (next: string) => void;
};

export default function DiscountForm({ code, onChange }: Props) {
  return (
    <section aria-labelledby="discount-heading">
      <h2 id="discount-heading">Discount</h2>
      <label>
        Coupon code
        <input
          aria-label="Coupon code"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type ALE20"
        />
      </label>
    </section>
  );
}
