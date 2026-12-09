/**
 * Offers, промокод, багаж и строки чека.
 * Сам чек не считает: получает готовый bill. Промокод и багаж меняет через колбэки родителя,
 * а родитель пишет их в bookingDraft.
 * На payment те же блоки, но без кнопок Continue/Cancel (showCheckoutActions = false).
 */
import { useCallback } from 'react'
import offerTagIcon from '../../../../media/offer-tag-icon.svg'
import type { BillDetails } from '../../billing/buildBillDetails.ts'
import { findPromoByCode, PROMO_OFFERS } from '../../billing/promoCodes.ts'
import BookingCheckoutActions from '../../../shared/BookingCheckoutActions/BookingCheckoutActions.tsx'
import { formatRupee } from '../../../../utils/formatRupee.ts'
import s from './OffersBillContainer.module.css'

export interface OffersBillContainerProps {
  bill: BillDetails
  extraBaggageAdded: boolean
  onExtraBaggageToggle: () => void
  promoCode: string
  onPromoCodeChange: (value: string) => void
  onCancel: () => void
  showCheckoutActions?: boolean
}

export default function OffersBillContainer({
  bill,
  extraBaggageAdded,
  onExtraBaggageToggle,
  promoCode,
  onPromoCodeChange,
  onCancel,
  showCheckoutActions = true,
}: OffersBillContainerProps) {
  const activePromo = findPromoByCode(promoCode)

  // Apply подставляет код в то же поле, что и ручной ввод. Второй код заменяет первый
  const applyOffer = useCallback(
    (code: string) => {
      onPromoCodeChange(code)
    },
    [onPromoCodeChange],
  )

  const removeOffer = useCallback(() => {
    onPromoCodeChange('')
  }, [onPromoCodeChange])

  return (
    <section className={s.container} aria-label="Offers and bill">
      <article className={s.card}>
        <h2 className={s.offers_heading}>Offers</h2>
        <ul className={s.offers_list}>
          {PROMO_OFFERS.map((offer) => {
            const isApplied =
              activePromo !== undefined && activePromo.code === offer.code
            return (
              <li key={offer.id} className={s.offer_row}>
                <div className={s.offer_text_wrap}>
                  <img className={s.offer_icon} src={offerTagIcon} alt="" />
                  <p className={s.offer_text}>{offer.text}</p>
                </div>
                <button
                  type="button"
                  className={`${s.offer_action} ${isApplied ? s.offer_action_remove : ''}`}
                  onClick={() =>
                    isApplied ? removeOffer() : applyOffer(offer.code)
                  }
                >
                  {isApplied ? 'Remove' : 'Apply'}
                </button>
              </li>
            )
          })}
        </ul>
      </article>

      <div className={s.extras_row}>
        <article className={s.extra_card}>
          <h3 className={s.extra_heading}>Apply Code</h3>
          <input
            type="text"
            className={s.promo_code_input}
            name="promoCode"
            placeholder="Enter Code"
            autoComplete="off"
            value={promoCode}
            onChange={(e) => onPromoCodeChange(e.target.value)}
          />
        </article>

        <article className={s.extra_card}>
          <h3 className={s.extra_heading}>Extra Baggage</h3>
          <button
            type="button"
            className={`${s.outline_action} ${extraBaggageAdded ? s.outline_action_remove : s.outline_action_add}`}
            onClick={onExtraBaggageToggle}
          >
            {extraBaggageAdded ? 'Remove' : 'Add to Ticket'}
          </button>
        </article>
      </div>

      <article className={s.card}>
        <h2 className={s.bill_heading}>Bill details</h2>
        <dl className={s.bill_lines}>
          {bill.lines.map((line) => (
            <div key={line.label} className={s.bill_row}>
              <dt className={s.bill_label}>{line.label}</dt>
              <dd
                className={`${s.bill_amount} ${line.isDiscount ? s.bill_discount : ''}`}
              >
                {line.amount}
              </dd>
            </div>
          ))}
        </dl>
        <div className={s.bill_total_row}>
          <span className={s.bill_total_label}>Total Charge</span>
          <span className={s.bill_total_amount}>{formatRupee(bill.total)}</span>
        </div>
      </article>

      {showCheckoutActions ? <BookingCheckoutActions onCancel={onCancel} /> : null}
    </section>
  )
}