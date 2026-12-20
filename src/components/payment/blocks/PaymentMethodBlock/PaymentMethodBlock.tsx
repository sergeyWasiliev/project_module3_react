/**
 * Блок «Payment Method» на странице оплаты: три способа, поля карты, кнопки Book/Cancel.
 * Выбор способа — локальный state (в Redux не пишем).
 */
import { useState } from 'react'
import BookingCheckoutActions from '../../../shared/BookingCheckoutActions/BookingCheckoutActions.tsx'
import BitcoinLogo from '../../payment-method/BitcoinLogo/BitcoinLogo.tsx'
import CardBrandLogos from '../../payment-method/CardBrandLogos/CardBrandLogos.tsx'
import PayPalLogo from '../../payment-method/PayPalLogo/PayPalLogo.tsx'
import CreditCardFields from '../../payment-method/CreditCardFields/CreditCardFields.tsx'
import RadioOption from '../../payment-method/RadioOption/RadioOption.tsx'
import s from './PaymentMethodBlock.module.css'

// Способ оплаты живёт в локальном state этого блока, не в Redux
const PAYMENT_METHOD_CREDIT_CARD = 'credit_card'
const PAYMENT_METHOD_PAYPAL = 'paypal'
const PAYMENT_METHOD_BITCOIN = 'bitcoin'
const PAYMENT_METHOD_RADIO_NAME = 'payment_method'

type PaymentMethodId =
  | typeof PAYMENT_METHOD_CREDIT_CARD
  | typeof PAYMENT_METHOD_PAYPAL
  | typeof PAYMENT_METHOD_BITCOIN

export interface PaymentMethodBlockProps {
  onCancel: () => void
}

export default function PaymentMethodBlock({ onCancel }: PaymentMethodBlockProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>(
    PAYMENT_METHOD_CREDIT_CARD,
  )

  const isCreditCard = paymentMethod === PAYMENT_METHOD_CREDIT_CARD
  const isPayPal = paymentMethod === PAYMENT_METHOD_PAYPAL
  const isBitcoin = paymentMethod === PAYMENT_METHOD_BITCOIN

  return (
    <section className={s.block} aria-label="Payment method">
      <header className={s.header}>
        <h2 className={s.title}>Payment Method</h2>
        <p className={s.subtitle}>Please enter your payment method</p>
      </header>

      <div className={s.methods}>
        <RadioOption
          name={PAYMENT_METHOD_RADIO_NAME}
          value={PAYMENT_METHOD_CREDIT_CARD}
          label="Credit Card"
          checked={isCreditCard}
          onChange={(value) => setPaymentMethod(value as PaymentMethodId)}
          variant="panel"
          // Логотипы брендов только у выбранного способа
          trailing={isCreditCard ? <CardBrandLogos /> : undefined}
        >
          <CreditCardFields />
        </RadioOption>

        <RadioOption
          name={PAYMENT_METHOD_RADIO_NAME}
          value={PAYMENT_METHOD_PAYPAL}
          label="PayPal"
          checked={isPayPal}
          onChange={(value) => setPaymentMethod(value as PaymentMethodId)}
          trailing={isPayPal ? <PayPalLogo /> : undefined}
        >
          <p className={s.method_followup}>
            You will be redirected to PayPal to complete your payment securely.
          </p>
        </RadioOption>

        <RadioOption
          name={PAYMENT_METHOD_RADIO_NAME}
          value={PAYMENT_METHOD_BITCOIN}
          label="Bitcoin"
          checked={isBitcoin}
          onChange={(value) => setPaymentMethod(value as PaymentMethodId)}
          trailing={isBitcoin ? <BitcoinLogo /> : undefined}
        >
          <p className={s.method_followup}>
            Pay with Bitcoin at the wallet address shown on the next step.
          </p>
        </RadioOption>
      </div>

      <BookingCheckoutActions onCancel={onCancel} showSafeDataBadge />
    </section>
  )
}