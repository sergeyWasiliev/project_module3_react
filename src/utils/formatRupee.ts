export function formatRupee(amount: number): string {
  return `₹${amount.toFixed(2)}`
}

export function formatRupeeDiscount(amount: number): string {
  return `-₹${amount.toFixed(2)}`
}