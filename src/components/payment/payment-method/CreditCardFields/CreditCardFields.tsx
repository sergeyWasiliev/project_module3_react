/**
 * Четыре поля карты внутри RadioOption (children), только при выбранной карте.
 */
import FormInput from '../../../shared/FormInput/FormInput.tsx'
import s from './CreditCardFields.module.css'

const INPUT_SURFACE = 'var(--color-white)'

export default function CreditCardFields() {
  return (
    <div className={s.fields}>
      <div className={s.row}>
        <FormInput
          description="Card Number"
          type="text"
          name="card_number"
          placeholder="0000 0000 0000 0000"
          autoComplete="cc-number"
          compact
          bgColor={INPUT_SURFACE}
        />
        <FormInput
          description="Expration Date"
          type="text"
          name="expiration_date"
          placeholder="MM / YY"
          autoComplete="cc-exp"
          compact
          bgColor={INPUT_SURFACE}
        />
      </div>

      <div className={s.row}>
        <FormInput
          description="Cardholder"
          type="text"
          name="cardholder"
          placeholder="Cardholder name"
          autoComplete="cc-name"
          compact
          bgColor={INPUT_SURFACE}
        />
        <FormInput
          description="CVC"
          type="password"
          name="cvc"
          placeholder="CVC"
          autoComplete="cc-csc"
          compact
          bgColor={INPUT_SURFACE}
        />
      </div>
    </div>
  )
}