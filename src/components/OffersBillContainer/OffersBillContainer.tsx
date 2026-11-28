import { useCallback, useState } from 'react'
import offerTagIcon from '../../media/offer-tag-icon.svg'
import { BILL_DETAILS_LINES, BILL_TOTAL } from './billDetailsMock.ts'
import s from './OffersBillContainer.module.css'

const OFFERS = [
  { id: 'booknow', text: '50% off up to ₹100 | Use code BOOKNOW' },
  { id: 'firsttime', text: '20% off | Use code FIRSTTIME' },
] as const

export default function OffersBillContainer() {
  const [appliedOfferIds, setAppliedOfferIds] = useState<Set<string>>(
    () => new Set(),
  )
  const [extraBaggageAdded, setExtraBaggageAdded] = useState(false)

  const toggleOffer = useCallback((id: string) => {
    setAppliedOfferIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  return (
    <section className={s.container} aria-label="Offers and bill">
      <article className={s.card}>
        <h2 className={s.offers_heading}>Offers</h2>
        <ul className={s.offers_list}>
          {OFFERS.map((offer) => {
            const isApplied = appliedOfferIds.has(offer.id)
            return (
              <li key={offer.id} className={s.offer_row}>
                <div className={s.offer_text_wrap}>
                  <img className={s.offer_icon} src={offerTagIcon} alt="" />
                  <p className={s.offer_text}>{offer.text}</p>
                </div>
                <button
                  type="button"
                  className={`${s.offer_action} ${isApplied ? s.offer_action_remove : ''}`}
                  onClick={() => toggleOffer(offer.id)}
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
          />
        </article>

        <article className={s.extra_card}>
          <h3 className={s.extra_heading}>Extra Baggage</h3>
          <button
            type="button"
            className={`${s.outline_action} ${extraBaggageAdded ? s.outline_action_remove : s.outline_action_add}`}
            onClick={() => setExtraBaggageAdded((value) => !value)}
          >
            {extraBaggageAdded ? 'Remove' : 'Add to Ticket'}
          </button>
        </article>
      </div>

      <article className={s.card}>
        <h2 className={s.bill_heading}>Bill details</h2>
        <dl className={s.bill_lines}>
          {BILL_DETAILS_LINES.map((line) => (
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
          <span className={s.bill_total_amount}>{BILL_TOTAL}</span>
        </div>
      </article>

      <div className={s.checkout}>
        <p className={s.checkout_note}>
          Discounts, offers and price concessions will be applied later during
          payment
        </p>
        <button type="button" className={s.book_btn}>
          Book Now
        </button>
        <button type="button" className={s.cancel_btn}>
          Cancel
        </button>
      </div>
    </section>
  )
}