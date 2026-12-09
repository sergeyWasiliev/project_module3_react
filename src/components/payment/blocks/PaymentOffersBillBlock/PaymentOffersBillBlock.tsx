/**
 * Чек на оплате. Тот же OffersBillContainer, но без кнопок перехода.
 * Багаж и промокод по-прежнему пишутся в bookingDraft через колбэки PaymentPageContent.
 */
import OffersBillContainer from '../../../review-booking/offers-and-bill/OffersBillContainer/OffersBillContainer.tsx'
import type { BillDetails } from '../../../review-booking/billing/buildBillDetails.ts'

export interface PaymentOffersBillBlockProps {
  bill: BillDetails
  extraBaggageAdded: boolean
  promoCode: string
  onExtraBaggageToggle: () => void
  onPromoCodeChange: (value: string) => void
}

export default function PaymentOffersBillBlock({
  bill,
  extraBaggageAdded,
  promoCode,
  onExtraBaggageToggle,
  onPromoCodeChange,
}: PaymentOffersBillBlockProps) {
  return (
    <OffersBillContainer
      bill={bill}
      extraBaggageAdded={extraBaggageAdded}
      onExtraBaggageToggle={onExtraBaggageToggle}
      promoCode={promoCode}
      onPromoCodeChange={onPromoCodeChange}
      onCancel={() => undefined}
      showCheckoutActions={false}
    />
  )
}