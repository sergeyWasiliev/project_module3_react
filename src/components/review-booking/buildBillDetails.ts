/**
 * Строки «Bill details» и итог для review и payment.
 */
import { MEAL_ADD_ON_ITEMS } from './MealAddOnsContainer/mealAddOnItems.ts'
import { formatRupee, formatRupeeDiscount } from '../../utils/formatRupee.ts'

import {
  calculatePromoDiscount,
  findPromoByCode,
} from './promoCodes.ts'

export const EXTRA_BAGGAGE_PRICE = 500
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
  // Цена одного места в выбранном классе
  baseFare: number
  passengerCount: number
  addedMealIds: readonly string[]
  extraBaggageAdded: boolean
  promoCode: string
}

// Строки чека и итог к оплате
export function buildBillDetails({
  baseFare,
  passengerCount,
  addedMealIds,
  extraBaggageAdded,
  promoCode,
}: BuildBillDetailsInput): BillDetails {
  const safePassengerCount = Math.max(1, passengerCount)
  const ticketFare = baseFare * safePassengerCount
  const baseFareLabel =
    safePassengerCount > 1
      ? `Base Ticket Fare (×${safePassengerCount})`
      : 'Base Ticket Fare'

  const lines: BillLine[] = [
    { label: baseFareLabel, amount: formatRupee(ticketFare) },
  ]

  // CGST/SGST — только от суммы билетов (все пассажиры)
  let subtotal = ticketFare

  for (const item of MEAL_ADD_ON_ITEMS) {
    if (!addedMealIds.includes(item.id)) {
      continue
    }
    lines.push({ label: item.name, amount: formatRupee(item.amount) })
    subtotal += item.amount
  }

  if (extraBaggageAdded) {
    lines.push({ label: 'Extra Baggage', amount: formatRupee(EXTRA_BAGGAGE_PRICE) })
    subtotal += EXTRA_BAGGAGE_PRICE
  }

  const gstAmount = ticketFare * CGST_SGST_RATE
  lines.push({ label: 'CGST & SGST', amount: formatRupee(gstAmount) })

  const promo = findPromoByCode(promoCode)
  let total = subtotal + gstAmount

  if (promo) {
    const discountAmount = calculatePromoDiscount(subtotal, promo)
    lines.push({
      label: promo.discountLabel,
      amount: formatRupeeDiscount(discountAmount),
      isDiscount: true,
    })
    total = subtotal + gstAmount - discountAmount
  }

  return { lines, total }
}