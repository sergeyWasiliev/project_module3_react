import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import {
  createEmptyPassengerContact,
  type PassengerContactDraft,
} from '../../types/passengerContactTypes.ts'

export type PassengerContactField = keyof PassengerContactDraft

export interface BookingDraftState {
  bookingKey: string | null
  passengers: PassengerContactDraft[]
  addedMealIds: string[]
  extraBaggageAdded: boolean
  promoCode: string
}

const initialState: BookingDraftState = {
  bookingKey: null,
  passengers: [],
  addedMealIds: [],
  extraBaggageAdded: false,
  promoCode: '',
}

function resizePassengers(
  passengers: PassengerContactDraft[],
  passengerCount: number,
): PassengerContactDraft[] {
  const next = passengers.slice(0, passengerCount)
  while (next.length < passengerCount) {
    next.push(createEmptyPassengerContact())
  }
  return next
}

const bookingDraftSlice = createSlice({
  name: 'bookingDraft',
  initialState,
  reducers: {
    ensureBookingDraft(
      state,
      action: PayloadAction<{ bookingKey: string; passengerCount: number }>,
    ) {
      const { bookingKey, passengerCount } = action.payload

      if (state.bookingKey !== bookingKey) {
        state.bookingKey = bookingKey
        state.passengers = Array.from({ length: passengerCount }, createEmptyPassengerContact)
        state.addedMealIds = []
        state.extraBaggageAdded = false
        state.promoCode = ''
        return
      }

      if (state.passengers.length !== passengerCount) {
        state.passengers = resizePassengers(state.passengers, passengerCount)
      }
    },
    updatePassengerField(
      state,
      action: PayloadAction<{
        passengerIndex: number
        field: PassengerContactField
        value: string
      }>,
    ) {
      const { passengerIndex, field, value } = action.payload
      const row = state.passengers[passengerIndex - 1]
      if (!row) {
        return
      }
      row[field] = value
    },
    setAddedMealIds(state, action: PayloadAction<string[]>) {
      state.addedMealIds = action.payload
    },
    toggleMealId(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.addedMealIds.includes(id)) {
        state.addedMealIds = state.addedMealIds.filter((item) => item !== id)
      } else {
        state.addedMealIds = [...state.addedMealIds, id]
      }
    },
    setExtraBaggageAdded(state, action: PayloadAction<boolean>) {
      state.extraBaggageAdded = action.payload
    },
    setPromoCode(state, action: PayloadAction<string>) {
      state.promoCode = action.payload
    },
  },
})

export const {
  ensureBookingDraft,
  updatePassengerField,
  setAddedMealIds,
  toggleMealId,
  setExtraBaggageAdded,
  setPromoCode,
} = bookingDraftSlice.actions

export default bookingDraftSlice.reducer