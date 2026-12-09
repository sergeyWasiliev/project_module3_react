/**
 * Деньги в рупиях для чека: «₹800.00» и скидка «-₹100.00».
 */
export function formatRupee(amount: number): string {
  return `₹${amount.toFixed(2)}`
}

export function formatRupeeDiscount(amount: number): string {
  return `-₹${amount.toFixed(2)}`
}