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