/**
 * Узкий снимок пассажира и допов для сводки на payment и success.
 * Это не store, а форма данных между функциями.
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