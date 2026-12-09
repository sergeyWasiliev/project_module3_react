/**
 * Черновик бронирования: пассажиры, еда, багаж, промокод.
 * Используется на страницах review-booking и payment.
 */
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import {
  createEmptyPassengerContact,
  type PassengerContactDraft,
} from '../../types/passengerContactTypes.ts'

export type PassengerContactField = keyof PassengerContactDraft

// bookingKey — поезд + класс (например "22426-3A")
export interface BookingDraftState {
  bookingKey: string | null
  passengers: PassengerContactDraft[]
  addedMealIds: string[]
  extraBaggageAdded: boolean
  promoCode: string
  // true только после Continue на review — guard для /payment
  paymentAllowed: boolean
}

const initialState: BookingDraftState = {
  bookingKey: null,
  passengers: [],
  addedMealIds: [],
  extraBaggageAdded: false,
  promoCode: '',
  paymentAllowed: false,
}

// Подгоняет число карточек пассажиров: лишних обрезаем, недостающих добиваем пустыми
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
    // Вызываем при входе на review/payment: привязать черновик к поезду и числу пассажиров
    ensureBookingDraft(
      state,
      action: PayloadAction<{ bookingKey: string; passengerCount: number }>,
    ) {
      const { bookingKey, passengerCount } = action.payload

      // Другой поезд или класс — начинаем с чистого листа
      if (state.bookingKey !== bookingKey) {
        state.bookingKey = bookingKey
        state.passengers = Array.from({ length: passengerCount }, createEmptyPassengerContact)
        state.addedMealIds = []
        state.extraBaggageAdded = false
        state.promoCode = ''
        state.paymentAllowed = false
        return
      }

      // Тот же поезд — только выровнять количество анкет под поиск
      if (state.passengers.length !== passengerCount) {
        state.passengers = resizePassengers(state.passengers, passengerCount)
      }
    },
    // Поле в форме пассажира (имя, email, дата); passengerIndex как на UI — с 1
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
    // Клик по блюду: добавить id в заказ или убрать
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
    setPaymentAllowed(state, action: PayloadAction<boolean>) {
      state.paymentAllowed = action.payload
    },
  },
})

export const {
  ensureBookingDraft,
  updatePassengerField,
  toggleMealId,
  setExtraBaggageAdded,
  setPromoCode,
  setPaymentAllowed,
} = bookingDraftSlice.actions

export default bookingDraftSlice.reducer