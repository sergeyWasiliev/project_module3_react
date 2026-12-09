/**
 * Имена трёх способов оплаты. Хранятся в локальном state PaymentMethodBlock, не в Redux.
 */
export const PAYMENT_METHOD_CREDIT_CARD = 'credit_card'
export const PAYMENT_METHOD_PAYPAL = 'paypal'
export const PAYMENT_METHOD_BITCOIN = 'bitcoin'

export type PaymentMethodId =
  | typeof PAYMENT_METHOD_CREDIT_CARD
  | typeof PAYMENT_METHOD_PAYPAL
  | typeof PAYMENT_METHOD_BITCOIN

export const PAYMENT_METHOD_RADIO_NAME = 'payment_method'