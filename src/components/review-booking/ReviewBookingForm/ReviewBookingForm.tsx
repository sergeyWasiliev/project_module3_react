/**
 * Форма на review: пассажиры, еда, чек в bookingDraft; Continue открывает /payment через paymentAllowed.
 */
import { type FormEvent, useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard.tsx'
import PassengerContactCard from '../PassengerContactCard/PassengerContactCard.tsx'
import MealAddOnsContainer from '../meal-add-ons/MealAddOnsContainer/MealAddOnsContainer.tsx'
import OffersBillContainer from '../offers-and-bill/OffersBillContainer/OffersBillContainer.tsx'
import BookingPolicyLinks from '../../shared/BookingPolicyLinks/BookingPolicyLinks.tsx'
import { buildBillDetails } from '../billing/buildBillDetails.ts'
import { createEmptyPassengerContact } from '../../../types/passengerContactTypes.ts'
import { useAppDispatch, useAppSelector } from '../../../store/hook.ts'
import {
  ensureBookingDraft,
  setExtraBaggageAdded,
  setPaymentAllowed,
  setPromoCode,
  toggleMealId,
  updatePassengerField,
} from '../../../store/slices/bookingDraftSlice.ts'
import type { Train, TrainClass } from '../../../types/trainsTypes.ts'
import s from './ReviewBookingForm.module.css'

export interface ReviewBookingFormProps {
  train: Train
  travelClass: TrainClass
}

export default function ReviewBookingForm({
  train,
  travelClass,
}: ReviewBookingFormProps) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  // Сколько анкет рисовать — из поиска. Текст анкет, еда и промокод — из черновика
  const passengerCount = useAppSelector((state) => state.searchForm.passengers)
  const bookingDraft = useAppSelector((state) => state.bookingDraft)

  const trainId = train.id
  const classCode = travelClass.type

  // Подготовить или сбросить черновик под этот поезд
  useEffect(() => {
    dispatch(
      ensureBookingDraft({ trainId, classCode, passengerCount }),
    )
  }, [trainId, classCode, passengerCount])

  const addedMealIds = useMemo(
    () => new Set(bookingDraft.addedMealIds),
    [bookingDraft.addedMealIds],
  )

  const toggleMeal = useCallback(
    (id: string) => {
      dispatch(toggleMealId(id))
    },
    [],
  )

  const toggleExtraBaggage = useCallback(() => {
    dispatch(setExtraBaggageAdded(!bookingDraft.extraBaggageAdded))
  }, [bookingDraft.extraBaggageAdded])

  const handleCancel = useCallback(() => {
    navigate('/search-results')
  }, [navigate])

  const bill = useMemo(
    () =>
      buildBillDetails({
        baseFare: travelClass.price,
        addedMealIds,
        extraBaggageAdded: bookingDraft.extraBaggageAdded,
        promoCode: bookingDraft.promoCode,
      }),
    [
      travelClass.price,
      addedMealIds,
      bookingDraft.extraBaggageAdded,
      bookingDraft.promoCode,
    ],
  )

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      dispatch(setPaymentAllowed(true))
      navigate('/payment')
    },
    [navigate],
  )

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <BoardingDetailsCard train={train} travelClass={travelClass} />
      {Array.from({ length: passengerCount }, (_, index) => {
        const passengerIndex = index + 1
        const values =
          bookingDraft.passengers[index] ?? createEmptyPassengerContact()

        return (
          <PassengerContactCard
            key={passengerIndex}
            passengerIndex={passengerIndex}
            values={values}
            onFieldChange={(field, value) =>
              dispatch(
                updatePassengerField({ passengerIndex, field, value }),
              )
            }
          />
        )
      })}
      <MealAddOnsContainer addedIds={addedMealIds} onToggleMeal={toggleMeal} />
      <OffersBillContainer
        bill={bill}
        extraBaggageAdded={bookingDraft.extraBaggageAdded}
        onExtraBaggageToggle={toggleExtraBaggage}
        promoCode={bookingDraft.promoCode}
        onPromoCodeChange={(value) => dispatch(setPromoCode(value))}
        onCancel={handleCancel}
      />
      <BookingPolicyLinks />
    </form>
  )
}