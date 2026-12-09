/**
 * Готовит текст билета: имя, возраст если есть дата, услуги, email если заполнен.
 * Пустые поля не подменяются заглушками и на экране не показываются.
 */
import { MEAL_ADD_ON_ITEMS } from '../review-booking/meal-add-ons/MealAddOnsContainer/mealAddOnItems.ts'
import { formatPassengerAgeLabel } from '../../utils/formatPassengerAgeLabel.ts'
import type {
  PaymentCheckoutSnapshot,
  PaymentPassengerSnapshot,
} from './paymentTypes.ts'

export type PaymentTravellerRow = {
  name: string
  ageLabel?: string
}

export type PaymentExtraServiceRow = {
  label: string
  quantity: number
}

export type PaymentTicketSummary = {
  travellers: PaymentTravellerRow[]
  extraServices: PaymentExtraServiceRow[]
  ticketEmail?: string
}

// Без имени пассажира строку не показываем. Возраст — только если дата валидная
function resolveTravellerRow(
  passenger: PaymentPassengerSnapshot,
): PaymentTravellerRow | undefined {
  const name = passenger.fullName.trim()
  if (name.length === 0) {
    return undefined
  }

  const ageLabel = formatPassengerAgeLabel(passenger.dateOfBirth)
  return ageLabel ? { name, ageLabel } : { name }
}

function resolveTicketEmail(
  passengers: PaymentPassengerSnapshot[],
): string | undefined {
  const email = passengers.find((item) => item.email.trim().length > 0)?.email
  return email && email.trim().length > 0 ? email.trim() : undefined
}

export function buildPaymentTicketSummary(
  checkout: PaymentCheckoutSnapshot,
  passengers: PaymentPassengerSnapshot[],
): PaymentTicketSummary {
  const travellers = passengers
    .map((passenger) => resolveTravellerRow(passenger))
    .filter((row): row is PaymentTravellerRow => row !== undefined)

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