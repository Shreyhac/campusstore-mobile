// A10: ₹60 stays ₹60, but ₹12.5 is shown as ₹12.50.
export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `₹${price}` : `₹${price.toFixed(2)}`;
}
