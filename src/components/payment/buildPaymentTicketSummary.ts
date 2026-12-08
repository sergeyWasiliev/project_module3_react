import { MEAL_ADD_ON_ITEMS } from '../review-booking/meal-add-ons/MealAddOnsContainer/mealAddOnItems.ts'
import { formatPassengerAgeLabel } from '../../utils/formatPassengerAgeLabel.ts'
import {
  PAYMENT_DEFAULT_PASSENGER_AGE,
  PAYMENT_DEFAULT_PASSENGER_NAME,
  PAYMENT_DEFAULT_TICKET_EMAIL,
} from './paymentBookingDefaults.ts'
import type { ResolvedPaymentCheckout } from './resolvePaymentCheckout.ts'
import type { PaymentPassengerSnapshot } from './paymentRouteState.ts'

export type PaymentTravellerRow = {
  name: string
  ageLabel: string
}

export type PaymentExtraServiceRow = {
  label: string
  quantity: number
}

export type PaymentTicketSummary = {
  travellers: PaymentTravellerRow[]
  extraServices: PaymentExtraServiceRow[]
  ticketEmail: string
}

function resolveTravellerRow(
  passenger: PaymentPassengerSnapshot | undefined,
): PaymentTravellerRow {
  const name =
    passenger?.fullName && passenger.fullName.length > 0
      ? passenger.fullName
      : PAYMENT_DEFAULT_PASSENGER_NAME

  const ageLabel =
    formatPassengerAgeLabel(passenger?.dateOfBirth ?? '') ??
    PAYMENT_DEFAULT_PASSENGER_AGE

  return { name, ageLabel }
}

function resolveTicketEmail(passengers: PaymentPassengerSnapshot[]): string {
  const email = passengers.find((item) => item.email.length > 0)?.email
  return email && email.length > 0 ? email : PAYMENT_DEFAULT_TICKET_EMAIL
}

export function buildPaymentTicketSummary(
  checkout: ResolvedPaymentCheckout,
  passengers: PaymentPassengerSnapshot[],
): PaymentTicketSummary {
  const travellers =
    passengers.length > 0
      ? passengers.map((passenger) => resolveTravellerRow(passenger))
      : [resolveTravellerRow(undefined)]

  const extraServices: PaymentExtraServiceRow[] = []

  if (checkout.extraBaggageAdded) {
    extraServices.push({ label: 'Extra Baggage', quantity: 1 })
  }

  for (const mealId of checkout.addedMealIds) {
    const meal = MEAL_ADD_ON_ITEMS.find((item) => item.id === mealId)
    if (meal) {
      extraServices.push({ label: meal.name, quantity: 1 })
    }
  }

  return {
    travellers,
    extraServices,
    ticketEmail: resolveTicketEmail(passengers),
  }
}