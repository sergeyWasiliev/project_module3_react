/**
 * Типы для сводки билета на payment и success.
 */
export type PaymentPassengerSnapshot = {
  fullName: string
  email: string
  dateOfBirth: string
}

export type PaymentCheckoutSnapshot = {
  addedMealIds: string[]
  extraBaggageAdded: boolean
  promoCode: string
}