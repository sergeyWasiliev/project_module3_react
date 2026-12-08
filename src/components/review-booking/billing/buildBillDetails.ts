import { MEAL_ADD_ON_ITEMS } from '../meal-add-ons/MealAddOnsContainer/mealAddOnItems.ts'
import { formatRupee, formatRupeeDiscount } from '../../../utils/formatRupee.ts'

export const EXTRA_BAGGAGE_PRICE = 500
export const PROMO_DISCOUNT_RATE = 0.1
export const CGST_SGST_RATE = 0.05

export interface BillLine {
  label: string
  amount: string
  isDiscount?: boolean
}

export interface BillDetails {
  lines: BillLine[]
  total: number
}

export interface BuildBillDetailsInput {
  baseFare: number
  addedMealIds: ReadonlySet<string>
  extraBaggageAdded: boolean
  promoCode: string
}

export function buildBillDetails({
  baseFare,
  addedMealIds,
  extraBaggageAdded,
  promoCode,
}: BuildBillDetailsInput): BillDetails {
  const lines: BillLine[] = [
    { label: 'Base Ticket Fare', amount: formatRupee(baseFare) },
  ]

  let subtotal = baseFare

  for (const item of MEAL_ADD_ON_ITEMS) {
    if (!addedMealIds.has(item.id)) {
      continue
    }
    lines.push({ label: item.name, amount: formatRupee(item.amount) })
    subtotal += item.amount
  }

  if (extraBaggageAdded) {
    lines.push({ label: 'Extra Baggage', amount: formatRupee(EXTRA_BAGGAGE_PRICE) })
    subtotal += EXTRA_BAGGAGE_PRICE
  }

  const gstAmount = baseFare * CGST_SGST_RATE
  lines.push({ label: 'CGST & SGST', amount: formatRupee(gstAmount) })

  const hasPromo = promoCode.trim().length > 0
  let total = subtotal + gstAmount

  if (hasPromo) {
    const discountAmount = subtotal * PROMO_DISCOUNT_RATE
    lines.push({
      label: 'Discount (10%)',
      amount: formatRupeeDiscount(discountAmount),
      isDiscount: true,
    })
    total = subtotal + gstAmount - discountAmount
  }

  return { lines, total }
}