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

export interface BookingDraftState {
  trainId: number | null
  classCode: string | null
  passengers: PassengerContactDraft[]
  addedMealIds: string[]
  extraBaggageAdded: boolean
  promoCode: string
  // После Book Now на review можно открыть /payment
  paymentAllowed: boolean
}

const initialState: BookingDraftState = {
  trainId: null,
  classCode: null,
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

// Тот же поезд и класс, что уже в черновике
function isSameBookingSelection(
  state: BookingDraftState,
  trainId: number,
  classCode: string,
): boolean {
  return state.trainId === trainId && state.classCode === classCode
}

const bookingDraftSlice = createSlice({
  name: 'bookingDraft',
  initialState,
  reducers: {
    // Вызываем при клике по классу: привязать черновик к поезду и числу пассажиров
    ensureBookingDraft(
      state,
      action: PayloadAction<{
        trainId: number
        classCode: string
        passengerCount: number
      }>,
    ) {
      const { trainId, classCode, passengerCount } = action.payload

      // Другой поезд или класс — начинаем с чистого листа
      if (!isSameBookingSelection(state, trainId, classCode)) {
        state.trainId = trainId
        state.classCode = classCode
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
    // Поле в форме пассажира (имя, email, дата); индекс как в массиве, с 0
    updatePassengerField(
      state,
      action: PayloadAction<{
        passengerIndex: number
        field: PassengerContactField
        value: string
      }>,
    ) {
      const { passengerIndex, field, value } = action.payload
      const row = state.passengers[passengerIndex]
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
    // Чекбокс дополнительного багажа
    setExtraBaggageAdded(state, action: PayloadAction<boolean>) {
      state.extraBaggageAdded = action.payload
    },
    // Введённый или выбранный промокод
    setPromoCode(state, action: PayloadAction<string>) {
      state.promoCode = action.payload
    },
    // true после Book Now — открывается /payment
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