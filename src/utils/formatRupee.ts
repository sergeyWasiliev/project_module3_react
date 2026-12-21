/**
 * Формат строки в рупиях для чека: «₹800.00» и скидка «-₹100.00».
 */
// Сумма с символом ₹
export function formatRupee(amount: number): string {
  return `₹${amount.toFixed(2)}`
}

// Строка скидки в чеке со знаком минус
export function formatRupeeDiscount(amount: number): string {
  return `-₹${amount.toFixed(2)}`
}