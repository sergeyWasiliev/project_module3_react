/**
 * Промокоды BOOKNOW и FIRSTTIME.
 */
export const PROMO_BOOKNOW_MAX_DISCOUNT = 100

export interface PromoOffer {
  id: string
  code: string
  text: string
  discountLabel: string
}

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'booknow',
    code: 'BOOKNOW',
    text: '50% off up to ₹100 | Use code BOOKNOW',
    discountLabel: 'Discount (BOOKNOW)',
  },
  {
    id: 'firsttime',
    code: 'FIRSTTIME',
    text: '20% off | Use code FIRSTTIME',
    discountLabel: 'Discount (FIRSTTIME)',
  },
]

// « booknow » и «BookNow» считаем одним кодом
export function normalizePromoCode(input: string): string {
  return input.trim().toUpperCase()
}

// Совпадение с BOOKNOW / FIRSTTIME после normalize
export function findPromoByCode(input: string): PromoOffer | undefined {
  const normalized = normalizePromoCode(input)
  if (!normalized) {
    return undefined
  }
  return PROMO_OFFERS.find((offer) => offer.code === normalized)
}

// Скидка от суммы билета, еды и багажа, без налога
export function calculatePromoDiscount(
  subtotal: number,
  promo: PromoOffer,
): number {
  if (promo.code === 'BOOKNOW') {
    return Math.min(subtotal * 0.5, PROMO_BOOKNOW_MAX_DISCOUNT)
  }
  if (promo.code === 'FIRSTTIME') {
    return subtotal * 0.2
  }
  return 0
}