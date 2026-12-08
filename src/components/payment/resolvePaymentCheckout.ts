import type { BookingDraftState } from '../../store/slices/bookingDraftSlice.ts'
import type {
  PaymentPassengerSnapshot,
  PaymentRouteState,
} from './paymentRouteState.ts'

export function paymentBookingKey(route: PaymentRouteState): string {
  return `${route.trainId}-${route.classCode}`
}

export type ResolvedPaymentCheckout = {
  addedMealIds: string[]
  extraBaggageAdded: boolean
  promoCode: string
}

export function resolvePaymentCheckout(
  route: PaymentRouteState,
  draft: BookingDraftState,
): ResolvedPaymentCheckout {
  const bookingKey = paymentBookingKey(route)

  if (draft.bookingKey === bookingKey) {
    return {
      addedMealIds: draft.addedMealIds,
      extraBaggageAdded: draft.extraBaggageAdded,
      promoCode: draft.promoCode,
    }
  }

  return {
    addedMealIds: route.addedMealIds,
    extraBaggageAdded: route.extraBaggageAdded,
    promoCode: route.promoCode,
  }
}

export function resolvePaymentPassengers(
  route: PaymentRouteState,
  draft: BookingDraftState,
): PaymentPassengerSnapshot[] {
  const bookingKey = paymentBookingKey(route)

  if (draft.bookingKey === bookingKey && draft.passengers.length > 0) {
    return draft.passengers.map(({ fullName, email, dateOfBirth }) => ({
      fullName,
      email,
      dateOfBirth,
    }))
  }

  return route.passengers
}