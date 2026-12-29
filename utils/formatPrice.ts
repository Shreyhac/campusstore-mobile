// A10: ₹60 stays ₹60, but ₹12.5 is shown as ₹12.50.
export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `₹${price}` : `₹${price.toFixed(2)}`;
}

// A13: totals always show two decimals, e.g. ₹130.00.
export function formatTotal(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}
