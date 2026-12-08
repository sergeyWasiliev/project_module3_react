import BookingCheckoutActions from '../../../shared/BookingCheckoutActions/BookingCheckoutActions.tsx'
import s from './PaymentMethodBlock.module.css'

export interface PaymentMethodBlockProps {
  onCancel: () => void
}

export default function PaymentMethodBlock({ onCancel }: PaymentMethodBlockProps) {
  return (
    <section className={s.block} aria-label="Payment method" data-node-id="271-1639">
      <header className={s.header}>
        <h2 className={s.title}>Payment Method</h2>
        <p className={s.subtitle}>Please enter your payment method</p>
      </header>

      <div className={s.credit_card}>
        <div className={s.credit_card_header}>
          <p className={s.radio_label}>
            <span className={s.radio_mark} aria-hidden />
            Credit Card
          </p>
          <p className={s.card_brands}>Visa · Mastercard</p>
        </div>

        <div
          className={s.form_placeholder}
          aria-label="Payment card fields placeholder"
        >
          <fieldset className={s.form_field_stub}>
            <legend className={s.field_label}>Card Number</legend>
            <div className={s.field_input_stub}>FormInput — 0000 0000 0000 0000</div>
          </fieldset>
          <fieldset className={s.form_field_stub}>
            <legend className={s.field_label}>Expiration Date</legend>
            <div className={s.field_input_stub}>FormInput — MM / YY</div>
          </fieldset>
          <fieldset className={s.form_field_stub}>
            <legend className={s.field_label}>Cardholder</legend>
            <div className={s.field_input_stub}>FormInput — Cardholder name</div>
          </fieldset>
          <fieldset className={s.form_field_stub}>
            <legend className={s.field_label}>CVC</legend>
            <div className={s.field_input_stub}>FormInput — CVC</div>
          </fieldset>
        </div>
      </div>

      <div className={s.alt_method}>
        <span className={s.alt_method_mark} aria-hidden />
        <p className={s.alt_method_name}>PayPal</p>
      </div>

      <div className={s.alt_method} aria-label="Bitcoin payment placeholder">
        <span className={s.alt_method_mark} aria-hidden />
        <p className={s.alt_method_name}>Bitcoin</p>
      </div>

      <BookingCheckoutActions onCancel={onCancel} showSafeDataBadge />
    </section>
  )
}